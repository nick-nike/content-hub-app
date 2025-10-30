# 项目技术文档

## 一、项目概述

这是一个基于 React + TypeScript + Vite 的现代化 Web 应用模板项目，采用了最新的前端技术栈和最佳实践。

### 核心技术栈

- **框架**: React 19.1.1
- **构建工具**: Vite 6.3.5
- **语言**: TypeScript 5.9.2
- **包管理器**: pnpm >=10
- **样式方案**: Tailwind CSS 4.1.12
- **UI 组件库**: shadcn/ui (基于 Radix UI)
- **路由**: React Router DOM 7.8.2
- **状态管理**: Zustand 5.0.8
- **表单处理**: React Hook Form 7.62.0 + Zod 4.1.3
- **测试框架**: Vitest 3.2.4
- **代码规范**: ESLint 9.34.0

---

## 二、项目目录结构详解

```
amt-web Sep 19/
├── codequality/                    # 代码质量配置文件夹
│   ├── quality-eslint-rules.json  # ESLint 规则配置
│   ├── quality-scanatsource-rules.json  # 源码扫描规则
│   ├── quality-unit-test-rules.json     # 单元测试规则
│   └── quality-wiz-rules.json          # Wiz 安全扫描规则
│
├── public/                         # 静态资源文件夹
│   └── favicon.ico                 # 网站图标
│
├── src/                            # 源代码目录
│   ├── @types/                     # TypeScript 类型定义
│   │   └── vite-env.d.ts          # Vite 环境变量类型
│   │
│   ├── assets/                     # 资源文件
│   │   ├── css/
│   │   │   └── global.css         # 全局样式文件（Tailwind CSS 配置）
│   │   └── images/
│   │       └── nike-filled.svg    # Logo 图标
│   │
│   ├── components/                 # React 组件
│   │   ├── AppAsider/             # 侧边栏组件
│   │   │   └── index.tsx
│   │   ├── AppFooter/             # 页脚组件
│   │   │   └── index.tsx
│   │   ├── AppLayout/             # 布局组件
│   │   │   └── index.tsx
│   │   └── ui/                    # shadcn/ui 组件库（41个组件）
│   │       ├── accordion.tsx      # 手风琴组件
│   │       ├── alert-dialog.tsx   # 警告对话框
│   │       ├── alert.tsx          # 提示组件
│   │       ├── button.tsx         # 按钮组件
│   │       ├── card.tsx           # 卡片组件
│   │       ├── dialog.tsx         # 对话框组件
│   │       ├── form.tsx           # 表单组件
│   │       ├── input.tsx          # 输入框组件
│   │       ├── select.tsx         # 选择器组件
│   │       ├── table.tsx          # 表格组件
│   │       └── ...                # 其他30+个UI组件
│   │
│   ├── lib/                        # 工具函数库
│   │   ├── __tests__/             # 测试文件
│   │   │   └── utils.test.ts      # 工具函数测试
│   │   ├── use-mobile.ts          # 移动端检测 Hook
│   │   └── utils.ts               # 工具函数
│   │
│   ├── modules/                    # 业务模块
│   │   └── about/                 # About 页面模块
│   │       └── index.tsx
│   │
│   ├── config.ts                   # 应用配置文件
│   └── index.tsx                   # 应用入口文件
│
├── components.json                 # shadcn/ui 配置文件
├── eslint.config.mjs              # ESLint 配置
├── index.html                      # HTML 入口文件
├── Jenkinsfile                     # Jenkins CI/CD 配置
├── package.json                    # 项目依赖配置
├── pnpm-lock.yaml                 # pnpm 锁定文件
├── quality-config.yaml            # 质量控制配置
├── README.md                       # 项目说明文档
├── tailwind.config.js             # Tailwind CSS 配置
├── tsconfig.json                   # TypeScript 配置
└── vite.config.mjs                # Vite 构建配置
```

---

## 三、核心文件详细解释

### 3.1 入口文件 - `src/index.tsx`

```typescript
// 导入全局样式
import './assets/css/global.css';

// React 核心库
import { lazy, Suspense } from 'react';
// React DOM - 用于渲染 React 组件到 DOM
import { createRoot } from 'react-dom/client';
// React Router - 路由相关组件
import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom';

// 应用布局组件
import { AppLayout } from './components/AppLayout';
// 配置文件
import { config } from './config';

// 懒加载 About 模块，提升首屏加载速度
// lazy() 返回一个 Promise，只在需要时才加载组件
const AboutMain = lazy(() => import('./modules/about').then(module => ({ default: module.Main })));

// 获取根 DOM 节点并创建 React 根实例
const root = createRoot(document.getElementById('root') as HTMLElement);

// 渲染应用
root.render(
    // BrowserRouter 提供路由功能
    <BrowserRouter>
        {/* Routes 定义所有路由规则 */}
        <Routes>
            {/* 根路由，使用 AppLayout 作为布局容器 */}
            <Route
                path="/"
                element={(
                    <AppLayout>
                        {/* Suspense 处理懒加载组件的加载状态 */}
                        <Suspense fallback={<div>Loading...</div>}>
                            {/* Outlet 渲染匹配的子路由 */}
                            <Outlet />
                        </Suspense>
                    </AppLayout>
                )}
            >
                {/* 首页路由 */}
                <Route index element={<div>Welcome</div>} />
                {/* About 页面路由 */}
                <Route path="about" element={<AboutMain />} />
                {/* Contact 页面路由 */}
                <Route path="contact" element={<div>this is contact page</div>} />
                {/* 404 页面 */}
                <Route path="*" element={<div>Page Not Found</div>} />
            </Route>
        </Routes>
    </BrowserRouter>,
);

// 打印当前运行环境
console.log(`React app is running on ${config.ENV} environment`);
```

**关键知识点：**
- `lazy()` 和 `Suspense`：React 代码分割和懒加载机制
- `createRoot()`：React 18+ 新的渲染 API
- `BrowserRouter`：基于 HTML5 History API 的路由
- `Outlet`：嵌套路由的占位符

---

### 3.2 配置文件 - `src/config.ts`

```typescript
// 应用配置对象
export const config = {
    // 从环境变量读取当前环境（development/production）
    ENV: process.env.ENV,
    // 通过端口号判断是否为开发环境
    // 开发环境端口通常是4位数（如8080），生产环境通常是80或443
    isDev: window.location.port.length > 3,
};
```

**关键知识点：**
- 环境变量通过 `vite-plugin-environment` 插件注入
- 简单的环境判断逻辑

---

### 3.3 布局组件 - `src/components/AppLayout/index.tsx`

```typescript
// FC 是 FunctionComponent 的简写
// PropsWithChildren 自动添加 children 属性
import type { FC, PropsWithChildren } from 'react';

// cn 工具函数，用于合并 Tailwind CSS 类名
import { cn } from '@/lib/utils';

import { AppAsider } from '../AppAsider';
import { AppFooter } from '../AppFooter';

// Props 类型定义
type Props = {
    className?: string;  // 可选的自定义样式类名
};

// AppLayout 组件定义
// PropsWithChildren<Props> 表示组件接收 Props 类型 + children 属性
const AppLayout: FC<PropsWithChildren<Props>> = ({ children, className }) => {
    return (
        // 主容器：最小高度100vh，使用 flex 布局
        <div className={cn('min-h-screen flex', className)}>
            {/* 侧边栏 */}
            <AppAsider />
            
            {/* 主内容区域：flex-1 占据剩余空间 */}
            <main className="flex flex-1 flex-col">
                {/* 头部 */}
                <header className="bg-gray-800 p-4 text-white">
                    <h1 className="text-2xl">Welcome to My App</h1>
                </header>
                
                {/* 内容区域：flex-1 占据剩余高度 */}
                <section className="flex-1 p-4">
                    {children}  {/* 渲染子组件 */}
                </section>
                
                {/* 页脚 */}
                <AppFooter />
            </main>
        </div>
    );
};

// 导出组件（使用命名导出，而非默认导出）
export { AppLayout };
```

**关键知识点：**
- TypeScript 类型定义：`FC`, `PropsWithChildren`
- Flexbox 布局：`flex`, `flex-1`, `flex-col`
- Tailwind CSS 工具类
- 组件组合模式

---

### 3.4 侧边栏组件 - `src/components/AppAsider/index.tsx`

```typescript
import type { FC } from 'react';
// Link 组件用于客户端路由导航，不会刷新页面
import { Link } from 'react-router-dom';

// 导入 Logo 图标
import iconNike from '@/assets/images/nike-filled.svg';

const AppAsider: FC = () => {
    return (
        <>
            {/* 侧边栏容器 */}
            <div className="absolute top-0 left-0 min-h-screen w-20 overflow-x-hidden overflow-y-auto bg-gray-200 transition-all hover:w-56">
                {/* 
                    absolute: 绝对定位
                    top-0 left-0: 定位到左上角
                    w-20: 默认宽度80px
                    hover:w-56: 鼠标悬停时宽度变为224px
                    transition-all: 所有变化都有过渡动画
                */}
                
                {/* Logo 区域 */}
                <div className="flex flex-col items-center pt-4">
                    <img src={iconNike} alt="Logo" className="mb-2 size-14" />
                    <span className="text-sm font-semibold">My App</span>
                </div>
                
                {/* 导航菜单 */}
                <nav className="mt-4">
                    <ul className="space-y-2">  {/* space-y-2: 子元素垂直间距 */}
                        <li>
                            <Link 
                                to="/" 
                                className="block rounded px-4 py-2 text-gray-700 hover:bg-gray-300"
                            >
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link 
                                to="/about" 
                                className="block rounded px-4 py-2 text-gray-700 hover:bg-gray-300"
                            >
                                About
                            </Link>
                        </li>
                        <li>
                            <Link 
                                to="/contact" 
                                className="block rounded px-4 py-2 text-gray-700 hover:bg-gray-300"
                            >
                                Contact
                            </Link>
                        </li>
                    </ul>
                </nav>
            </div>
            
            {/* 占位 div，防止内容被侧边栏遮挡 */}
            <div className="w-20" />
        </>
    );
};

export { AppAsider };
```

**关键知识点：**
- CSS 定位：`absolute` 配合 `top-0 left-0`
- 过渡动画：`transition-all`
- 响应式交互：`hover:` 修饰符
- React Router 导航：`Link` 组件
- Fragment (`<>...</>`)：不产生额外 DOM 节点

---

### 3.5 页脚组件 - `src/components/AppFooter/index.tsx`

```typescript
import type { FC } from 'react';

const AppFooter: FC = () => {
    return (
        // footer 语义化标签
        <footer className="bg-gray-800 p-4 text-center text-white">
            {/* &copy; 是版权符号 © 的 HTML 实体 */}
            <p>&copy; 2025 Your Company</p>
        </footer>
    );
};

export { AppFooter };
```

**关键知识点：**
- 语义化 HTML：`<footer>` 标签
- 简洁的函数组件结构

---

### 3.6 工具函数 - `src/lib/utils.ts`

```typescript
// ClassValue 是 clsx 库的类型，支持多种类名格式
import type { ClassValue } from 'clsx';
// clsx 用于条件性地组合类名
import { clsx } from 'clsx';
// twMerge 用于合并和去重 Tailwind CSS 类名
import { twMerge } from 'tailwind-merge';

/**
 * cn - 类名合并工具函数
 * 结合 clsx 和 twMerge 的优点：
 * 1. clsx 处理条件类名
 * 2. twMerge 智能合并 Tailwind 类名，避免冲突
 * 
 * 示例：
 * cn('px-2 py-1', 'px-4') => 'py-1 px-4' (后面的 px-4 覆盖前面的 px-2)
 * cn('text-red-500', condition && 'text-blue-500') => 根据条件动态切换
 */
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}
```

**关键知识点：**
- `clsx`：处理条件类名和对象形式类名
- `twMerge`：智能合并 Tailwind CSS 类名，避免冲突
- 展开运算符 `...`：接收任意数量参数
- 这是一个常用的 Tailwind CSS 工具函数模式

---

### 3.7 移动端检测 Hook - `src/lib/use-mobile.ts`

```typescript
import * as React from 'react';

// 移动端断点：768px（常见的平板和手机分界线）
const MOBILE_BREAKPOINT = 768;

/**
 * useIsMobile - 检测当前设备是否为移动端
 * 返回值：boolean，表示是否为移动端设备
 */
export function useIsMobile() {
    // 状态：isMobile，初始值为 undefined（首次渲染时未知）
    const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined);

    // useEffect 在组件挂载后执行
    React.useEffect(() => {
        // matchMedia 创建媒体查询对象
        // 查询条件：视口宽度小于 768px
        const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
        
        // 监听视口变化的回调函数
        const onChange = () => {
            setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
        };
        
        // 添加事件监听器
        mql.addEventListener('change', onChange);
        
        // 立即执行一次，设置初始值
        setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
        
        // 清理函数：组件卸载时移除监听器
        return () => mql.removeEventListener('change', onChange);
    }, []); // 空依赖数组：只在组件挂载时执行一次

    // 返回值：将 undefined 转换为 false
    return !!isMobile;
}
```

**关键知识点：**
- `useState`：React 状态管理
- `useEffect`：副作用处理和清理
- `matchMedia`：CSS 媒体查询 API
- 事件监听器的添加和清理
- 双重否定 `!!`：将 undefined 转换为 false

---

### 3.8 Button 组件 - `src/components/ui/button.tsx`

```typescript
import * as React from "react"
// Slot 组件允许子组件替换当前组件的根元素
import { Slot } from "@radix-ui/react-slot"
// cva 用于创建类变体
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * buttonVariants - 按钮样式变体定义
 * 使用 cva (class-variance-authority) 创建样式变体
 */
const buttonVariants = cva(
  // 基础样式（所有变体共享）
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      // variant 变体：不同的按钮类型
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
        destructive:
          "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline:
          "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline",
      },
      // size 变体：不同的按钮大小
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
      },
    },
    // 默认变体
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

/**
 * Button 组件
 * @param className - 自定义类名
 * @param variant - 按钮样式变体
 * @param size - 按钮大小
 * @param asChild - 是否将子组件作为根元素（使用 Slot）
 */
function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  // 如果 asChild 为 true，使用 Slot，否则使用 button
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"  // 用于测试和调试的数据属性
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
```

**关键知识点：**
- `class-variance-authority (cva)`：类型安全的样式变体管理
- `@radix-ui/react-slot`：组件组合模式
- TypeScript 联合类型和交叉类型
- CSS 选择器：`[&_svg]`（子元素选择器）
- Tailwind CSS 高级用法：`has-[]`, `focus-visible:`, `dark:`

---

### 3.9 Form 组件 - `src/components/ui/form.tsx`（部分）

```typescript
import * as React from "react"
import * as LabelPrimitive from "@radix-ui/react-label"
import { Slot } from "@radix-ui/react-slot"
import {
  Controller,
  FormProvider,
  useFormContext,
  useFormState,
  type ControllerProps,
  type FieldPath,
  type FieldValues,
} from "react-hook-form"

import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"

// Form 组件是 react-hook-form 的 FormProvider 别名
const Form = FormProvider

// FormFieldContext - 表单字段上下文
type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
  name: TName  // 字段名称
}

// 创建 Context
const FormFieldContext = React.createContext<FormFieldContextValue>(
  {} as FormFieldContextValue
)

/**
 * FormField - 表单字段组件
 * 包装 react-hook-form 的 Controller
 */
const FormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  ...props
}: ControllerProps<TFieldValues, TName>) => {
  return (
    // 提供字段名称给子组件
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  )
}

/**
 * useFormField - 自定义 Hook，获取表单字段信息
 * 返回字段的 id、name、状态等
 */
const useFormField = () => {
  const fieldContext = React.useContext(FormFieldContext)
  const itemContext = React.useContext(FormItemContext)
  const { getFieldState } = useFormContext()
  const formState = useFormState({ name: fieldContext.name })
  const fieldState = getFieldState(fieldContext.name, formState)

  // 如果不在 FormField 内使用，抛出错误
  if (!fieldContext) {
    throw new Error("useFormField should be used within <FormField>")
  }

  const { id } = itemContext

  return {
    id,
    name: fieldContext.name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    ...fieldState,  // 包含 error, invalid 等状态
  }
}

// FormItem - 表单项容器
function FormItem({ className, ...props }: React.ComponentProps<"div">) {
  // 生成唯一 id
  const id = React.useId()

  return (
    <FormItemContext.Provider value={{ id }}>
      <div
        data-slot="form-item"
        className={cn("grid gap-2", className)}
        {...props}
      />
    </FormItemContext.Provider>
  )
}
```

**关键知识点：**
- React Context API：跨组件传递数据
- `react-hook-form`：强大的表单处理库
- 泛型类型：`<TFieldValues extends FieldValues>`
- 自定义 Hook：`useFormField`
- `React.useId()`：生成唯一 ID

---

### 3.10 Vite 配置 - `vite.config.mjs`

```javascript
/// <reference types="vitest" />
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import EnvironmentPlugin from 'vite-plugin-environment';

// 需要单独打包的第三方库（提取为 vendor chunk）
const vendors = ['react', 'react-dom', 'react-router-dom', 'classnames', 'tailwind-merge'];

export default defineConfig({
    // Vite 插件
    plugins: [
        react(),  // React 支持
        EnvironmentPlugin('all'),  // 环境变量注入
        tailwindcss()  // Tailwind CSS 支持
    ],
    
    // 开发服务器配置
    server: {
        port: 8080,  // 端口号
        open: true,  // 自动打开浏览器
    },
    
    // 依赖优化
    optimizeDeps: {
        esbuildOptions: {
            target: 'esnext',  // 目标 ES 版本
        },
        exclude: [],  // 不需要预构建的依赖
    },
    
    // 路径别名
    resolve: {
        alias: {
            '@': '/src',  // @ 指向 src 目录
        },
    },
    
    // 全局变量定义
    define: {
        global: 'window',  // 将 global 指向 window（兼容某些库）
    },
    
    // 构建配置
    build: {
        target: 'esnext',
        emptyOutDir: true,  // 构建前清空输出目录
        rollupOptions: {
            output: {
                // 手动分块：将指定的 vendor 库提取到单独的 chunk
                manualChunks: (id) => {
                    if (id.includes('node_modules')) {
                        const isVendor = vendors.some((vendor) => id.includes(vendor));
                        if (isVendor) {
                            return 'vendor';
                        }
                    }
                },
            },
        },
    },
    
    // ESBuild 配置
    esbuild: {
        legalComments: 'none',  // 移除法律注释
    },
    
    // Vitest 测试配置
    test: {
        globals: true,  // 全局测试 API
        environment: 'jsdom',  // 使用 jsdom 模拟浏览器环境
        coverage: {
            provider: 'istanbul',  // 代码覆盖率工具
            reportsDirectory: './reports/coverage',  // 报告输出目录
            thresholds: {
                global: {
                    statements: 80,  // 语句覆盖率 >= 80%
                    branches: 80,    // 分支覆盖率 >= 80%
                    functions: 80,   // 函数覆盖率 >= 80%
                    lines: 80,       // 行覆盖率 >= 80%
                },
            },
            reporter: ['text', ['json', { file: 'coverage-summary.json' }], ['html', { subdir: 'lcov-report' }]],
            include: ['src/utils/**/*.{ts,tsx}'],  // 包含的文件
            exclude: ['**/setupTests.js', '**/vite.config.mjs', 'src/index.tsx'],  // 排除的文件
        },
    },
});
```

**关键知识点：**
- Vite 插件系统
- 路径别名配置
- 代码分割（Code Splitting）：`manualChunks`
- Rollup 配置
- Vitest 测试配置
- 代码覆盖率设置

---

### 3.11 TypeScript 配置 - `tsconfig.json`

```json
{
    "compilerOptions": {
        "lib": ["DOM"],  // 包含 DOM 类型定义
        "jsx": "react-jsx",  // JSX 编译模式（React 17+ 自动导入）
        "target": "esnext",  // 编译目标
        "module": "esnext",  // 模块系统
        "allowJs": false,  // 不允许 JS 文件
        "allowSyntheticDefaultImports": true,  // 允许从没有默认导出的模块导入
        "esModuleInterop": true,  // ES 模块互操作性
        "forceConsistentCasingInFileNames": true,  // 强制文件名大小写一致
        "moduleResolution": "node",  // 模块解析策略
        "noFallthroughCasesInSwitch": true,  // 禁止 switch 贯穿
        "resolveJsonModule": true,  // 允许导入 JSON
        "skipLibCheck": true,  // 跳过类型声明文件的检查
        "removeComments": true,  // 移除注释
        "strictNullChecks": true,  // 严格空值检查
        "strictFunctionTypes": false,  // 不严格检查函数类型
        "strict": true,  // 启用所有严格检查
        "baseUrl": ".",  // 基础路径
        "paths": {
            "@/*": ["./src/*"]  // 路径映射
        }
    },
    "exclude": ["node_modules", "dist"],  // 排除目录
    "include": ["src", "__mocks__"]  // 包含目录
}
```

**关键知识点：**
- TypeScript 编译选项
- 路径映射（Path Mapping）
- 严格模式配置
- JSX 配置

---

### 3.12 Tailwind CSS 配置 - `tailwind.config.js`

```javascript
// 动态生成尺寸 token（0 到 200，步长 0.5）
const getSizeTokens = () => {
    const sizes = {};
    for (let i = 0; i <= 200; i += 0.5) {
        sizes[i] = `${i / 4}rem`;  // 转换为 rem 单位
    }
    return sizes;
};

const sizeTokens = getSizeTokens();

/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./src/**/*.{html,js,ts,jsx,tsx}'],  // 扫描的文件
    darkMode: 'class',  // 暗黑模式：通过 class 切换
    theme: {
        extend: {
            // 扩展宽度
            width: {
                ...sizeTokens,
            },
            // 扩展高度
            height: {
                ...sizeTokens,
            },
            // 扩展定位
            inset: {
                ...sizeTokens,
            },
            // 扩展间距
            gap: {
                ...sizeTokens,
            },
            // 自定义颜色
            colors: {
                'black-11': '#111111',
            },
            // 最小/最大宽度和高度
            minWidth: {
                ...sizeTokens,
            },
            maxWidth: {
                ...sizeTokens,
            },
            minHeight: {
                ...sizeTokens,
            },
            maxHeight: {
                ...sizeTokens,
            },
            // 扩展外边距和内边距
            margin: {
                ...sizeTokens,
            },
            padding: {
                ...sizeTokens,
            },
        },
    },
};
```

**关键知识点：**
- Tailwind CSS 配置扩展
- 动态生成工具类
- 自定义尺寸系统
- 暗黑模式配置

---

### 3.13 ESLint 配置 - `eslint.config.mjs`

```javascript
// 导入基础配置
import { config as base } from '@eds-open/eslint-config-bundle/libs/index.js';
import { dirname } from 'path';
import { fileURLToPath } from 'url';

/**
 * @type {import('eslint').Linter.Config[]}
 */
const config = [
    ...base,  // 扩展基础配置
    {
        // 忽略的文件
        ignores: [
            '**/*.d.ts',  // 类型声明文件
            '**/components/ui/**/*',  // UI 组件（shadcn/ui）
            '**/dist/**/*',  // 构建输出
            'eslint.config.mjs',
            'vite.config.mjs'
        ],
    },
    {
        // 自定义规则
        rules: {
            // 每个函数最多 150 行（不包括空行和注释）
            'max-lines-per-function': ['error', { max: 150, skipBlankLines: true, skipComments: true }],
            // 关闭"变量先定义后使用"规则
            '@typescript-eslint/no-use-before-define': 'off',
        },
    },
    {
        // cosmos 测试文件的特殊规则
        files: ['**/*.fixture.tsx', '**/__mocks__/*'],
        rules: {
            'import/no-unused-modules': ['off'],
            'import/no-default-export': ['off'],
        },
    },
    {
        // Tailwind CSS 配置
        settings: {
            tailwindcss: {
                config: dirname(fileURLToPath(import.meta.url)) + '/src/assets/css/global.css',
            },
        },
    },
];

export default config;
```

**关键知识点：**
- ESLint 扁平配置（Flat Config）
- 规则覆盖
- 文件模式匹配
- Tailwind CSS 集成

---

## 四、技术特点总结

### 4.1 架构特点

1. **模块化设计**
   - 清晰的目录结构
   - 组件化开发
   - 业务模块分离

2. **类型安全**
   - 全面的 TypeScript 支持
   - 严格的类型检查
   - 类型推断和泛型

3. **性能优化**
   - 代码分割（Code Splitting）
   - 懒加载（Lazy Loading）
   - Tree Shaking
   - 依赖预构建

4. **开发体验**
   - 热模块替换（HMR）
   - 快速的构建速度
   - 完善的类型提示
   - ESLint + Prettier 代码规范

### 4.2 设计模式

1. **组件组合模式**
   - `AppLayout` 组合 `AppAsider` 和 `AppFooter`
   - `Slot` 组件允许子组件替换根元素

2. **Context 模式**
   - `FormFieldContext` 跨组件传递表单状态
   - 避免 props drilling

3. **自定义 Hook**
   - `useIsMobile` 封装响应式逻辑
   - `useFormField` 封装表单字段逻辑

4. **样式变体模式**
   - 使用 `cva` 管理组件样式变体
   - 类型安全的样式属性

### 4.3 最佳实践

1. **命名导出优于默认导出**
   - 更好的重构支持
   - 更清晰的导入语句

2. **Props 类型优先**
   - 使用 `type` 而非 `interface`
   - 明确的类型定义

3. **工具函数库**
   - `cn()` 函数统一处理类名
   - 可复用的工具函数

4. **测试覆盖**
   - 单元测试
   - 代码覆盖率要求

---

## 五、依赖说明

### 5.1 核心依赖

| 依赖 | 版本 | 说明 |
|------|------|------|
| react | ^19.1.1 | React 核心库 |
| react-dom | ^19.1.1 | React DOM 渲染 |
| react-router-dom | ^7.8.2 | 路由管理 |
| typescript | ^5.9.2 | TypeScript 编译器 |
| vite | ^6.3.5 | 构建工具 |

### 5.2 UI 库依赖

| 依赖 | 说明 |
|------|------|
| @radix-ui/react-* | 无障碍的 UI 原语组件 |
| lucide-react | 图标库 |
| tailwindcss | CSS 工具类框架 |
| class-variance-authority | 样式变体管理 |

### 5.3 工具库依赖

| 依赖 | 说明 |
|------|------|
| ahooks | React Hooks 库 |
| axios | HTTP 客户端 |
| dayjs | 日期处理 |
| zustand | 轻量级状态管理 |
| react-hook-form | 表单处理 |
| zod | 数据验证 |

### 5.4 开发依赖

| 依赖 | 说明 |
|------|------|
| eslint | 代码检查 |
| vitest | 测试框架 |
| husky | Git Hooks |
| lint-staged | 暂存文件检查 |

---

## 六、开发命令

```bash
# 安装依赖
pnpm install

# 开发模式（启动开发服务器）
pnpm dev

# 构建生产版本
pnpm build

# 预览生产构建
pnpm preview

# 运行测试（带覆盖率）
pnpm test

# ESLint 检查
pnpm lint

# TypeScript 类型检查
pnpm lint:ts
```

---

## 七、项目亮点

1. **现代化技术栈**：React 19 + TypeScript + Vite
2. **完善的工程化**：ESLint + Husky + Vitest
3. **优秀的 UI 组件库**：shadcn/ui（41个高质量组件）
4. **强大的类型系统**：全面的 TypeScript 支持
5. **性能优化**：代码分割、懒加载、预构建
6. **开发体验**：HMR、快速构建、完善的类型提示
7. **可维护性**：清晰的目录结构、模块化设计

---

## 八、学习建议

1. **从入口文件开始**：理解 `src/index.tsx` 的渲染流程
2. **学习组件组合**：研究 `AppLayout` 的组合模式
3. **掌握 Hooks**：理解 `useIsMobile` 的实现
4. **学习工具函数**：研究 `cn()` 的设计思路
5. **研究 UI 组件**：深入学习 `Button` 和 `Form` 组件
6. **理解配置文件**：掌握 Vite、TypeScript、Tailwind 配置

---

**文档生成日期**: 2025-10-30
**项目版本**: 1.0.0

