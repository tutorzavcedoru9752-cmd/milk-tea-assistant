# 奶茶戒断助手（前后端一体 + Supabase）

该项目已从纯前端改造为「React 前端 + Express 后端 + Supabase 在线数据库」。

## 1) 初始化 Supabase

1. 在 Supabase 新建项目。
2. 打开 SQL Editor，执行 `supabase/schema.sql`。
3. 在 Project Settings -> API 中复制：
   - `SUPABASE_URL`
   - `service_role` 对应的 `SUPABASE_SERVICE_ROLE_KEY`

## 2) 环境变量

复制 `.env.example` 为 `.env.local`，并填写真实值：

```bash
VITE_API_BASE_URL=http://localhost:3001
API_PORT=3001
JWT_SECRET=your-long-random-secret
SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
SUPABASE_SERVICE_ROLE_KEY=YOUR_SUPABASE_SERVICE_ROLE_KEY
```

## 3) 启动

```bash
npm install
npm run dev:full
```

- 前端：`http://localhost:3000`
- 后端：`http://localhost:3001`

## 4) API 说明

- `POST /api/auth/register` 注册
- `POST /api/auth/login` 登录
- `GET /api/profile` 获取用户信息（Bearer Token）
- `GET /api/records` 获取当用户所有打卡记录
- `PUT /api/records/:dateKey` 写入某天记录（`dateKey` 格式 `YYYY-M-D`）
