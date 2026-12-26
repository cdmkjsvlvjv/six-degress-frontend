# Six Degrees 前端

Six Degrees 后端的独立 Vue 3 前端项目，使用 Vite 构建，通过 REST API 与后端交互。

- 框架：Vue 3（`<script setup>`）
- 构建工具：Vite
- 路由：Vue Router 4
- 状态管理：Pinia
- HTTP 客户端：Axios（统一响应拦截与 JWT 请求头）
- Node.js：建议 20.19+（本机已验证 v24.19.0）

## 功能

- 登录 / 注册（JWT 存于 `localStorage`，刷新页面后通过 `/api/auth/me` 校验登录状态）
- 人物列表：按姓名关键词搜索、新增人物、管理员删除
- 人物详情
- 统一错误处理：401 清除 Token 并跳转登录页，403 不退出登录，400 字段校验错误按字段展示，404/409 等按后端 `message` 提示

## 开发

先启动后端服务（`http://localhost:8080`），然后在本目录执行：

```powershell
npm install
npm run dev
```

开发服务器地址为 `http://localhost:5173`，`/api` 请求由 Vite 代理到后端，无需后端配置 CORS。

登录页地址为 `http://localhost:5173/login`，注册页为 `http://localhost:5173/register`。本地管理员默认账号：`admin` / `Admin@123456`（仅用于本地开发）。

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
├─ utils/        # 通用工具（错误处理等）
├─ views/        # 页面组件（登录、注册、人物列表、人物详情）
├─ App.vue
├─ main.js
└─ style.css
```

接口约定见后端仓库的 `docs/frontend-api.md`，项目创建说明见 `docs/vue-frontend-setup.md`。
