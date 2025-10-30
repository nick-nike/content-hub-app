# 故障排除文档

## 问题：服务器一直重启

### 症状

运行 `pnpm dev` 后，Vite 开发服务器不断重启，显示以下错误：

```bash
[vite] .env changed, restarting server...
[vite] .env changed, restarting server...
[vite] .env changed, restarting server...
...
Error [ERR_SERVER_ALREADY_LISTEN]: Listen method has been called more than once without closing.
```

### 根本原因

有两个主要问题导致了无限重启循环：

1. **空的 `.env` 文件存在**
   - 项目根目录有一个空的 `.env` 文件
   - Vite 默认会监听 `.env` 文件的变化

2. **`vite-plugin-environment` 插件冲突**
   - 该插件会监听环境变量文件
   - 与 Vite 内置的环境变量支持产生冲突
   - 导致文件监听的无限循环

### 解决方案

#### 1. 删除空的 `.env` 文件

```bash
rm -f .env
```

#### 2. 更新 `vite.config.mjs`

**之前的配置：**
```javascript
import EnvironmentPlugin from 'vite-plugin-environment';

export default defineConfig({
    plugins: [react(), EnvironmentPlugin('all'), tailwindcss()],
    server: {
        port: 8080,
        open: true,
    },
});
```

**修复后的配置：**
```javascript
// 移除 vite-plugin-environment 导入

export default defineConfig({
    plugins: [react(), tailwindcss()], // 移除 EnvironmentPlugin
    server: {
        port: 8080,
        open: true,
        watch: {
            // 忽略 .env 文件的监听
            ignored: ['**/.env', '**/.env.*'],
        },
    },
});
```

#### 3. 更新 `src/config.ts`

使用 Vite 内置的环境变量支持：

**之前的代码：**
```typescript
export const config = {
    ENV: process.env.ENV,
    isDev: window.location.port.length > 3,
};
```

**修复后的代码：**
```typescript
export const config = {
    ENV: import.meta.env.MODE,      // Vite 内置：'development' 或 'production'
    isDev: import.meta.env.DEV,     // Vite 内置：boolean
};
```

#### 4. 从 `package.json` 移除不需要的依赖

```bash
# 该包已经从 package.json 中移除
vite-plugin-environment
```

### 验证修复

运行以下命令验证问题已解决：

```bash
pnpm dev
```

应该看到：
```
  VITE v6.3.5  ready in 597 ms

  ➜  Local:   http://localhost:8080/
  ➜  Network: use --host to expose
```

服务器应该稳定运行，不再重启。

---

## 使用 Vite 环境变量

### Vite 内置环境变量

Vite 提供了开箱即用的环境变量支持：

| 变量 | 类型 | 说明 |
|------|------|------|
| `import.meta.env.MODE` | `string` | 应用运行的模式（development/production） |
| `import.meta.env.DEV` | `boolean` | 是否在开发模式 |
| `import.meta.env.PROD` | `boolean` | 是否在生产模式 |
| `import.meta.env.BASE_URL` | `string` | 应用的基础 URL |
| `import.meta.env.SSR` | `boolean` | 是否在服务端渲染 |

### 创建自定义环境变量

如果需要自定义环境变量：

#### 1. 创建 `.env` 文件（可选）

```bash
# .env.development
VITE_API_URL=http://localhost:3000/api
VITE_APP_TITLE=My App Dev

# .env.production
VITE_API_URL=https://api.example.com
VITE_APP_TITLE=My App
```

**重要规则：**
- ✅ 必须以 `VITE_` 开头才能在客户端访问
- ✅ 不以 `VITE_` 开头的变量只能在 Vite 配置文件中访问
- ⚠️ 不要在 `.env` 文件中存储敏感信息

#### 2. 在代码中使用

```typescript
// src/config.ts
export const config = {
    apiUrl: import.meta.env.VITE_API_URL,
    appTitle: import.meta.env.VITE_APP_TITLE,
    isDev: import.meta.env.DEV,
};
```

#### 3. TypeScript 类型支持

创建类型定义文件：

```typescript
// src/@types/vite-env.d.ts
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string
  readonly VITE_APP_TITLE: string
  // 添加更多自定义环境变量...
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
```

#### 4. 在 `.gitignore` 中添加

```
# 本地环境变量（包含敏感信息）
.env.local
.env.*.local

# 生产环境变量（如果不想提交）
.env.production
```

---

## 其他常见问题

### Q1: 端口被占用

**问题：** `Port 8080 is in use, trying another one...`

**解决方案：**

```bash
# 方法 1: 找到并杀死占用端口的进程
lsof -ti:8080 | xargs kill -9

# 方法 2: 使用不同的端口
pnpm dev --port 3000

# 方法 3: 修改 vite.config.mjs
server: {
    port: 3000,  // 改为其他端口
}
```

### Q2: ESLint 错误导致无法启动

**问题：** `'HTMLElement' is not defined`

**解决方案：**

```bash
# 安装 globals 包
pnpm add -D globals

# 更新 eslint.config.mjs
import globals from 'globals';

globals: {
    ...globals.browser,
    ...globals.es2021,
    ...globals.node,
}
```

### Q3: 依赖版本冲突

**问题：** `WARN Issues with peer dependencies found`

**解决方案：**

```bash
# 清理并重新安装
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Q4: 热更新不工作

**问题：** 修改代码后浏览器不自动刷新

**解决方案：**

```javascript
// vite.config.mjs
server: {
    hmr: {
        overlay: true,  // 显示错误覆盖层
    },
    watch: {
        usePolling: true,  // 如果在 Docker 或虚拟机中运行
    },
}
```

### Q5: 构建失败

**问题：** `pnpm build` 失败

**解决方案：**

```bash
# 1. 检查 TypeScript 错误
pnpm lint:ts

# 2. 检查 ESLint 错误
pnpm lint

# 3. 清理并重新构建
rm -rf dist
pnpm build

# 4. 查看详细错误信息
pnpm build --debug
```

---

## 开发流程最佳实践

### 1. 启动项目

```bash
# 1. 安装依赖
pnpm install

# 2. 检查代码
pnpm lint

# 3. 运行测试
pnpm test

# 4. 启动开发服务器
pnpm dev
```

### 2. 添加新功能

```bash
# 1. 创建新分支
git checkout -b feature/new-feature

# 2. 开发功能
# ... 编写代码 ...

# 3. 检查代码质量
pnpm lint
pnpm lint:ts

# 4. 运行测试
pnpm test

# 5. 提交代码
git add .
git commit -m "feat: add new feature"
```

### 3. 构建生产版本

```bash
# 1. 确保所有测试通过
pnpm test

# 2. 构建
pnpm build

# 3. 预览构建结果
pnpm preview

# 4. 检查构建产物
ls -lh dist/
```

---

## 性能优化建议

### 1. 开发服务器优化

```javascript
// vite.config.mjs
export default defineConfig({
    server: {
        // 预热常用文件
        warmup: {
            clientFiles: ['./src/components/**/*.tsx'],
        },
    },
    optimizeDeps: {
        // 预构建大型依赖
        include: ['react', 'react-dom', 'react-router-dom'],
    },
});
```

### 2. 构建优化

```javascript
// vite.config.mjs
export default defineConfig({
    build: {
        // 代码分割
        rollupOptions: {
            output: {
                manualChunks: {
                    'react-vendor': ['react', 'react-dom', 'react-router-dom'],
                    'ui-vendor': ['@radix-ui/react-dialog', '@radix-ui/react-dropdown-menu'],
                },
            },
        },
        // 压缩选项
        minify: 'terser',
        terserOptions: {
            compress: {
                drop_console: true,  // 移除 console.log
            },
        },
    },
});
```

---

## 调试技巧

### 1. 启用 Vite 调试模式

```bash
# 查看详细日志
DEBUG=vite:* pnpm dev

# 或设置环境变量
export DEBUG=vite:*
pnpm dev
```

### 2. 查看依赖预构建信息

```bash
# 强制重新预构建
pnpm dev --force

# 查看预构建的依赖
ls -la node_modules/.vite/deps/
```

### 3. 分析构建产物

```bash
# 安装分析工具
pnpm add -D rollup-plugin-visualizer

# 在 vite.config.mjs 中添加
import { visualizer } from 'rollup-plugin-visualizer';

plugins: [
    react(),
    tailwindcss(),
    visualizer({ open: true }),  // 构建后自动打开分析页面
],
```

---

## 获取帮助

如果遇到其他问题：

1. **查看 Vite 文档**: https://vitejs.dev/
2. **查看 React 文档**: https://react.dev/
3. **搜索 GitHub Issues**: https://github.com/vitejs/vite/issues
4. **Stack Overflow**: 搜索错误信息

---

**文档更新日期**: 2025-10-30  
**问题解决状态**: ✅ 已解决

