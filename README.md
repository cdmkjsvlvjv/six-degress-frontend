# Six Degrees 前端

Six Degrees 后端的独立 Vue 3 前端项目，使用 Vite 构建，通过 REST API 与后端交互。

- 框架：Vue 3（`<script setup>`）
- 构建工具：Vite
- 路由：Vue Router 4
- 状态管理：Pinia
- HTTP 客户端：Axios（统一响应拦截与 JWT 请求头）
- Node.js：建议 20.19+（本机已验证 v24.19.0）

## 开发

先启动后端服务（`http://localhost:8080`），然后在本目录执行：

```powershell
npm install
npm run dev
```

开发服务器地址为 `http://localhost:5173`，`/api` 请求由 Vite 代理到后端，无需后端配置 CORS。

登录页地址为 `http://localhost:5173/login`。本地管理员默认账号：`admin` / `Admin@123456`（仅用于本地开发）。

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
├─ api/          # Axios 实例与接口封装
├─ router/       # 路由与登录守卫
├─ stores/       # Pinia 状态
├─ views/        # 页面组件
├─ App.vue
├─ main.js
└─ style.css
```

Token 保存在 `localStorage` 的 `six-degrees-token` 键中；退出登录或接口返回 401 时会清除。完整创建说明见后端仓库的 `docs/vue-frontend-setup.md`。
