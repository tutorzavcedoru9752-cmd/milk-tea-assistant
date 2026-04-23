import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import { supabase } from './supabaseClient.js';
import { authMiddleware, signToken } from './auth.js';
import { parseDateKey, toDateKey } from './dateUtils.js';

const app = express();
const port = Number(process.env.API_PORT || 3001);

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/api/auth/register', async (req, res) => {
  const { phone, password, nickname } = req.body || {};
  if (!phone || !password || !nickname) {
    res.status(400).json({ message: '手机号、昵称和密码均为必填。' });
    return;
  }

  const { data: existingUser, error: queryError } = await supabase
    .from('users')
    .select('id')
    .eq('phone', phone)
    .maybeSingle();

  if (queryError) {
    res.status(500).json({ message: '查询用户失败。', detail: queryError.message });
    return;
  }
  if (existingUser) {
    res.status(409).json({ message: '该手机号已注册。' });
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const { data: user, error: insertError } = await supabase
    .from('users')
    .insert({ phone, nickname, password_hash: passwordHash })
    .select('id, phone, nickname')
    .single();

  if (insertError || !user) {
    res.status(500).json({ message: '注册失败。', detail: insertError?.message });
    return;
  }

  const token = signToken({ userId: user.id, phone: user.phone, nickname: user.nickname });
  res.json({ token, user });
});

app.post('/api/auth/login', async (req, res) => {
  const { phone, password } = req.body || {};
  if (!phone || !password) {
    res.status(400).json({ message: '手机号和密码均为必填。' });
    return;
  }

  const { data: user, error } = await supabase
    .from('users')
    .select('id, phone, nickname, password_hash')
    .eq('phone', phone)
    .maybeSingle();

  if (error) {
    res.status(500).json({ message: '登录失败。', detail: error.message });
    return;
  }
  if (!user) {
    res.status(401).json({ message: '手机号或密码错误。' });
    return;
  }

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) {
    res.status(401).json({ message: '手机号或密码错误。' });
    return;
  }

  const publicUser = { id: user.id, phone: user.phone, nickname: user.nickname };
  const token = signToken({ userId: user.id, phone: user.phone, nickname: user.nickname });
  res.json({ token, user: publicUser });
});

app.get('/api/profile', authMiddleware, async (req, res) => {
  const { userId } = req.user;
  const { data: user, error } = await supabase
    .from('users')
    .select('id, phone, nickname')
    .eq('id', userId)
    .single();

  if (error) {
    res.status(500).json({ message: '读取用户信息失败。', detail: error.message });
    return;
  }
  res.json({ user });
});

app.get('/api/records', authMiddleware, async (req, res) => {
  const { userId } = req.user;
  const { data, error } = await supabase
    .from('daily_records')
    .select('record_date, status, brand_name, price')
    .eq('user_id', userId)
    .order('record_date', { ascending: true });

  if (error) {
    res.status(500).json({ message: '读取记录失败。', detail: error.message });
    return;
  }

  const records = {};
  for (const item of data || []) {
    const dateKey = toDateKey(item.record_date);
    records[dateKey] = {
      date: dateKey,
      status: item.status,
      brandName: item.brand_name || undefined,
      price: typeof item.price === 'number' ? item.price : item.price ? Number(item.price) : undefined,
    };
  }

  res.json({ records });
});

app.put('/api/records/:dateKey', authMiddleware, async (req, res) => {
  const { userId } = req.user;
  const { dateKey } = req.params;
  const { status, brandName, price } = req.body || {};

  if (!['none', 'drink'].includes(status)) {
    res.status(400).json({ message: 'status 仅支持 none 或 drink。' });
    return;
  }

  const recordDate = parseDateKey(dateKey);
  if (!recordDate) {
    res.status(400).json({ message: '日期格式错误，应为 YYYY-M-D。' });
    return;
  }

  const payload = {
    user_id: userId,
    record_date: recordDate,
    status,
    brand_name: status === 'drink' ? (brandName || null) : null,
    price: status === 'drink' && typeof price === 'number' ? price : null,
  };

  const { error } = await supabase
    .from('daily_records')
    .upsert(payload, { onConflict: 'user_id,record_date' });

  if (error) {
    res.status(500).json({ message: '保存记录失败。', detail: error.message });
    return;
  }

  res.json({ ok: true });
});

app.listen(port, () => {
  console.log(`API server running at http://localhost:${port}`);
});
