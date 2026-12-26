# Six Degrees 前端

Six Degrees 后端的独立 Vue 3 前端项目，使用 Vite 构建，通过 REST API 与后端交互。

- 框架：Vue 3（`<script setup>`）
- 构建工具：Vite
- 路由：Vue Router 4
- 状态管理：Pinia
- HTTP 客户端：Axios（统一响应拦截与 JWT 请求头）
- Node.js：建议 20.19+（本机已验证 v24.19.0）

## 功能

- 注册：`userId` + `password`，前端校验两次密码一致及字段规则
- 登录：`userId` + `password`，JWT 保存在 `localStorage` 的 `six-degrees-token-v2`
- 当前用户页（`/profile`）：展示 `id`、`userId`、`deleted`、`createTime`、`updateTime`
- 刷新页面后通过 `GET /api/auth/me` 恢复登录状态
- 退出登录清除 Token 并回到登录页
- 统一错误处理：400 字段校验错误映射到表单；401 清除 Token 并跳转登录页；409 提示用户 ID 已存在；网络错误提示无法连接服务器

当前后端只提供认证接口（注册、登录、当前用户），没有业务页面；登录后默认进入 `/profile`，不再保留人物列表和管理员功能。旧版 Token 存储在 `six-degrees-token` 下，前端启动时会自动清除。

## 开发

先启动后端服务（`http://localhost:8080`），然后在本目录执行：

```powershell
npm install
npm run dev
```

开发服务器地址为 `http://localhost:5173`，`/api` 请求由 Vite 代理到后端，无需后端配置 CORS。

后端没有默认账号，首次使用请先打开 `http://localhost:5173/register` 注册，再在 `http://localhost:5173/login` 登录。

## 路由

| 路径 | 页面 | 说明 |
| --- | --- | --- |
| `/login` | 登录 | 公开页面，已登录访问会跳转 `/profile` |
| `/register` | 注册 | 公开页面，已登录访问会跳转 `/profile` |
| `/profile` | 当前用户 | 需要登录，未登录访问会跳转 `/login` |
| `/` | 重定向 | 重定向到 `/profile` |

## 构建

```powershell
npm run build
```

产物输出到 `dist/`。生产部署建议由 Nginx 托管 `dist/` 并将 `/api` 反向代理到后端：

```nginx
location / {
    try_files $uri $uri/ /index.html;
}

location /api/ {
    proxy_pass http://127.0.0.1:8080;
}
```

## 目录结构

```text
src/
├─ api/          # Axios 实例与认证接口封装
├─ router/       # 路由与登录守卫
├─ stores/       # Pinia 登录状态
├─ utils/        # 通用工具（字段错误提取等）
├─ views/        # 页面组件（登录、注册、当前用户）
├─ App.vue
├─ main.js
└─ style.css
```

接口约定见后端仓库的 `docs/frontend-api.md`，本次改造说明见 `docs/frontend-login-refactor-plan.md`。
