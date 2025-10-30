# 项目最佳实践代码整理

本文档整理了项目中写得好的代码部分，供学习和参考使用。

---

## 一、工具函数设计

### 1.1 类名合并工具 - `cn()`

**文件位置**: `src/lib/utils.ts`

```typescript
import type { ClassValue } from 'clsx';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}
```

**为什么这段代码写得好？**

1. ✅ **单一职责**：只做一件事 - 合并类名
2. ✅ **可扩展性**：使用展开运算符接收任意数量参数
3. ✅ **类型安全**：使用 TypeScript 类型
4. ✅ **库组合**：结合 clsx 和 twMerge 的优点
5. ✅ **实用性强**：是 Tailwind CSS 项目的标准工具函数

**使用示例**：

```typescript
// 基础用法
cn('px-2 py-1', 'text-red-500')
// => 'px-2 py-1 text-red-500'

// 条件类名
cn('button', isActive && 'active')
// => isActive 为 true 时：'button active'

// 冲突类名合并（后面的覆盖前面的）
cn('px-2', 'px-4')
// => 'px-4'

// 对象形式
cn('button', { 'active': isActive, 'disabled': isDisabled })

// 数组形式
cn(['button', 'primary'], 'large')
```

**练习任务**：
- [ ] 创建一个新项目，实现 `cn()` 函数
- [ ] 写测试用例覆盖各种使用场景
- [ ] 在实际组件中使用它

---

## 二、自定义 React Hook

### 2.1 移动端检测 Hook - `useIsMobile()`

**文件位置**: `src/lib/use-mobile.ts`

```typescript
import * as React from 'react';

const MOBILE_BREAKPOINT = 768;

export function useIsMobile() {
    const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined);

    React.useEffect(() => {
        const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
        const onChange = () => {
            setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
        };
        mql.addEventListener('change', onChange);
        setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
        return () => mql.removeEventListener('change', onChange);
    }, []);

    return !!isMobile;
}
```

**为什么这段代码写得好？**

1. ✅ **正确使用 useEffect**：有清理函数，避免内存泄漏
2. ✅ **响应式设计**：使用 `matchMedia` API 监听视口变化
3. ✅ **性能优化**：空依赖数组，只在挂载时执行一次
4. ✅ **类型安全**：明确的 TypeScript 类型
5. ✅ **初始化处理**：立即执行 `setIsMobile`，不等待事件触发
6. ✅ **返回值转换**：使用 `!!` 将 undefined 转换为 boolean

**使用示例**：

```typescript
function MyComponent() {
    const isMobile = useIsMobile();
    
    return (
        <div>
            {isMobile ? (
                <MobileView />
            ) : (
                <DesktopView />
            )}
        </div>
    );
}
```

**练习任务**：
- [ ] 扩展这个 Hook，支持自定义断点
- [ ] 创建 `useIsTablet()` Hook（断点 768-1024px）
- [ ] 创建 `useWindowSize()` Hook 返回实时的窗口尺寸

**进阶练习**：

```typescript
// 练习 1：支持自定义断点
export function useMediaQuery(query: string) {
    const [matches, setMatches] = React.useState(false);
    
    React.useEffect(() => {
        const mql = window.matchMedia(query);
        const onChange = () => setMatches(mql.matches);
        mql.addEventListener('change', onChange);
        setMatches(mql.matches);
        return () => mql.removeEventListener('change', onChange);
    }, [query]);
    
    return matches;
}

// 使用
const isSmallScreen = useMediaQuery('(max-width: 640px)');

// 练习 2：响应式值 Hook
export function useResponsiveValue<T>(mobileValue: T, desktopValue: T): T {
    const isMobile = useIsMobile();
    return isMobile ? mobileValue : desktopValue;
}

// 使用
const columns = useResponsiveValue(1, 3);
```

---

## 三、组件设计模式

### 3.1 组件组合模式 - `AppLayout`

**文件位置**: `src/components/AppLayout/index.tsx`

```typescript
import type { FC, PropsWithChildren } from 'react';
import { cn } from '@/lib/utils';
import { AppAsider } from '../AppAsider';
import { AppFooter } from '../AppFooter';

type Props = {
    className?: string;
};

const AppLayout: FC<PropsWithChildren<Props>> = ({ children, className }) => {
    return (
        <div className={cn('min-h-screen flex', className)}>
            <AppAsider />
            <main className="flex flex-1 flex-col">
                <header className="bg-gray-800 p-4 text-white">
                    <h1 className="text-2xl">Welcome to My App</h1>
                </header>
                <section className="flex-1 p-4">
                    {children}
                </section>
                <AppFooter />
            </main>
        </div>
    );
};

export { AppLayout };
```

**为什么这段代码写得好？**

1. ✅ **命名导出**：使用 `export { AppLayout }` 而非 `export default`
2. ✅ **类型安全**：使用 `PropsWithChildren<Props>` 类型
3. ✅ **组件组合**：将复杂布局拆分为多个子组件
4. ✅ **样式扩展**：支持通过 `className` 覆盖样式
5. ✅ **语义化 HTML**：使用 `header`, `main`, `section` 标签
6. ✅ **Flexbox 布局**：简洁的响应式布局

**使用示例**：

```typescript
// 基础用法
<AppLayout>
    <h1>Hello World</h1>
</AppLayout>

// 自定义样式
<AppLayout className="bg-gray-100">
    <h1>Hello World</h1>
</AppLayout>
```

**练习任务**：
- [ ] 创建一个 `DashboardLayout` 组件，包含侧边栏、顶部导航和主内容区
- [ ] 实现一个 `AuthLayout` 组件，用于登录/注册页面
- [ ] 创建一个 `ErrorLayout` 组件，用于错误页面

**进阶练习 - 可配置布局**：

```typescript
type LayoutProps = {
    showSidebar?: boolean;
    showHeader?: boolean;
    showFooter?: boolean;
    className?: string;
};

const ConfigurableLayout: FC<PropsWithChildren<LayoutProps>> = ({
    children,
    showSidebar = true,
    showHeader = true,
    showFooter = true,
    className
}) => {
    return (
        <div className={cn('min-h-screen flex', className)}>
            {showSidebar && <AppAsider />}
            <main className="flex flex-1 flex-col">
                {showHeader && (
                    <header className="bg-gray-800 p-4 text-white">
                        <h1 className="text-2xl">Welcome to My App</h1>
                    </header>
                )}
                <section className="flex-1 p-4">
                    {children}
                </section>
                {showFooter && <AppFooter />}
            </main>
        </div>
    );
};
```

---

### 3.2 样式变体组件 - `Button`

**文件位置**: `src/components/ui/button.tsx`

```typescript
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
        destructive: "bg-destructive text-white shadow-xs hover:bg-destructive/90",
        outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3",
        lg: "h-10 rounded-md px-6",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & {
  asChild?: boolean
}) {
  const Comp = asChild ? Slot : "button"
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
```

**为什么这段代码写得好？**

1. ✅ **样式变体管理**：使用 `cva` 管理多种样式变体
2. ✅ **类型安全**：使用 `VariantProps` 自动推导变体类型
3. ✅ **组件多态性**：通过 `asChild` 支持将子组件作为根元素
4. ✅ **默认值**：提供合理的默认变体
5. ✅ **样式覆盖**：支持通过 `className` 覆盖样式
6. ✅ **可访问性**：包含 `disabled` 状态的样式

**使用示例**：

```typescript
// 基础用法
<Button>Click me</Button>

// 不同变体
<Button variant="destructive">Delete</Button>
<Button variant="outline">Cancel</Button>
<Button variant="ghost">Skip</Button>

// 不同尺寸
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>

// 图标按钮
<Button size="icon">
    <IconTrash />
</Button>

// 作为链接使用（使用 Slot）
<Button asChild>
    <Link to="/home">Go Home</Link>
</Button>

// 自定义样式
<Button className="rounded-full">
    Round Button
</Button>
```

**练习任务**：
- [ ] 创建一个 `Badge` 组件，支持不同的颜色变体（success, warning, error）
- [ ] 创建一个 `Card` 组件，支持不同的阴影大小变体
- [ ] 创建一个 `Input` 组件，支持不同的尺寸和状态（error, success）

**进阶练习 - 创建复合组件**：

```typescript
// AlertCard 组件
const alertVariants = cva(
  "rounded-lg border p-4",
  {
    variants: {
      variant: {
        info: "bg-blue-50 border-blue-200 text-blue-900",
        success: "bg-green-50 border-green-200 text-green-900",
        warning: "bg-yellow-50 border-yellow-200 text-yellow-900",
        error: "bg-red-50 border-red-200 text-red-900",
      },
    },
    defaultVariants: {
      variant: "info",
    },
  }
)

function Alert({
  variant,
  title,
  children,
  className,
  ...props
}: {
  variant?: VariantProps<typeof alertVariants>['variant']
  title?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn(alertVariants({ variant, className }))} {...props}>
      {title && <h4 className="font-semibold mb-2">{title}</h4>}
      <div>{children}</div>
    </div>
  )
}

// 使用
<Alert variant="success" title="Success">
    Your operation was successful!
</Alert>
```

---

### 3.3 Context + Hook 模式 - `Form`

**文件位置**: `src/components/ui/form.tsx`

```typescript
import * as React from "react"
import { useFormContext } from "react-hook-form"

// 创建 Context
type FormFieldContextValue = {
  name: string
}

const FormFieldContext = React.createContext<FormFieldContextValue>(
  {} as FormFieldContextValue
)

// 自定义 Hook
const useFormField = () => {
  const fieldContext = React.useContext(FormFieldContext)
  const { getFieldState } = useFormContext()
  
  if (!fieldContext) {
    throw new Error("useFormField should be used within <FormField>")
  }
  
  const fieldState = getFieldState(fieldContext.name)
  
  return {
    name: fieldContext.name,
    ...fieldState,
  }
}

// 使用 Context 的组件
function FormLabel({ className, ...props }: React.ComponentProps<"label">) {
  const { error } = useFormField()
  
  return (
    <label
      className={cn(
        "text-sm font-medium",
        error && "text-destructive",
        className
      )}
      {...props}
    />
  )
}
```

**为什么这段代码写得好？**

1. ✅ **Context API**：优雅地跨组件传递状态
2. ✅ **自定义 Hook**：封装复杂的逻辑
3. ✅ **错误处理**：在 Hook 中检查 Context 是否存在
4. ✅ **类型安全**：明确的类型定义
5. ✅ **关注点分离**：Context 提供数据，Hook 处理逻辑

**练习任务**：
- [ ] 创建一个 `ThemeContext` 和 `useTheme()` Hook
- [ ] 创建一个 `AuthContext` 和 `useAuth()` Hook
- [ ] 创建一个 `NotificationContext` 和 `useNotification()` Hook

**进阶练习 - 完整的 Theme Provider**：

```typescript
type Theme = 'light' | 'dark' | 'system'

type ThemeContextValue = {
  theme: Theme
  setTheme: (theme: Theme) => void
}

const ThemeContext = React.createContext<ThemeContextValue | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = React.useState<Theme>('system')
  
  React.useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove('light', 'dark')
    
    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
      root.classList.add(systemTheme)
    } else {
      root.classList.add(theme)
    }
  }, [theme])
  
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = React.useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}

// 使用
function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  return (
    <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      Toggle Theme
    </button>
  )
}
```

---

## 四、路由设计

### 4.1 嵌套路由 + 懒加载

**文件位置**: `src/index.tsx`

```typescript
import { lazy, Suspense } from 'react';
import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/AppLayout';

// 懒加载模块
const AboutMain = lazy(() => import('./modules/about').then(module => ({ default: module.Main })));

root.render(
    <BrowserRouter>
        <Routes>
            <Route
                path="/"
                element={(
                    <AppLayout>
                        <Suspense fallback={<div>Loading...</div>}>
                            <Outlet />
                        </Suspense>
                    </AppLayout>
                )}
            >
                <Route index element={<div>Welcome</div>} />
                <Route path="about" element={<AboutMain />} />
                <Route path="contact" element={<div>this is contact page</div>} />
                <Route path="*" element={<div>Page Not Found</div>} />
            </Route>
        </Routes>
    </BrowserRouter>,
);
```

**为什么这段代码写得好？**

1. ✅ **代码分割**：使用 `lazy()` 懒加载模块
2. ✅ **加载状态**：使用 `Suspense` 处理加载中状态
3. ✅ **嵌套路由**：使用 `Outlet` 实现布局嵌套
4. ✅ **404 处理**：使用 `path="*"` 捕获未匹配路由
5. ✅ **首页路由**：使用 `index` 属性定义默认子路由

**练习任务**：
- [ ] 创建一个多级嵌套路由结构
- [ ] 实现路由守卫（需要登录才能访问）
- [ ] 添加路由过渡动画

**进阶练习 - 路由配置化**：

```typescript
// routes.tsx
type RouteConfig = {
  path: string
  element: React.ReactNode
  children?: RouteConfig[]
  protected?: boolean
}

const routes: RouteConfig[] = [
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { path: '', element: <Home /> },
      { path: 'about', element: <About /> },
      {
        path: 'dashboard',
        element: <DashboardLayout />,
        protected: true,
        children: [
          { path: '', element: <DashboardHome /> },
          { path: 'profile', element: <Profile /> },
          { path: 'settings', element: <Settings /> },
        ],
      },
    ],
  },
  { path: '/login', element: <Login /> },
  { path: '*', element: <NotFound /> },
]

// 渲染路由
function renderRoutes(routes: RouteConfig[]) {
  return routes.map((route) => (
    <Route
      key={route.path}
      path={route.path}
      element={
        route.protected ? (
          <ProtectedRoute>{route.element}</ProtectedRoute>
        ) : (
          route.element
        )
      }
    >
      {route.children && renderRoutes(route.children)}
    </Route>
  ))
}

// 使用
<Routes>{renderRoutes(routes)}</Routes>
```

---

## 五、配置文件设计

### 5.1 Vite 配置 - 代码分割

**文件位置**: `vite.config.mjs`

```javascript
const vendors = ['react', 'react-dom', 'react-router-dom'];

export default defineConfig({
    build: {
        rollupOptions: {
            output: {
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
});
```

**为什么这段代码写得好？**

1. ✅ **性能优化**：将第三方库打包到单独的 chunk
2. ✅ **缓存优化**：vendor chunk 不经常变化，利用浏览器缓存
3. ✅ **可维护性**：通过数组配置，易于添加/删除库
4. ✅ **灵活性**：可以根据需要调整分包策略

**练习任务**：
- [ ] 配置 UI 库单独打包（如 @radix-ui）
- [ ] 配置图表库单独打包（如 recharts）
- [ ] 实现按路由分包

**进阶练习 - 智能分包**：

```javascript
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // React 生态
          if (id.includes('react')) {
            return 'react-vendor'
          }
          
          // UI 库
          if (id.includes('@radix-ui') || id.includes('lucide-react')) {
            return 'ui-vendor'
          }
          
          // 工具库
          if (id.includes('lodash') || id.includes('dayjs')) {
            return 'utils-vendor'
          }
          
          // 图表库
          if (id.includes('recharts') || id.includes('d3')) {
            return 'charts-vendor'
          }
          
          // 其他 node_modules
          if (id.includes('node_modules')) {
            return 'vendor'
          }
        },
      },
    },
  },
})
```

---

### 5.2 TypeScript 配置 - 路径别名

**文件位置**: `tsconfig.json`

```json
{
    "compilerOptions": {
        "baseUrl": ".",
        "paths": {
            "@/*": ["./src/*"]
        }
    }
}
```

**配合 Vite 配置**：

```javascript
// vite.config.mjs
export default defineConfig({
    resolve: {
        alias: {
            '@': '/src',
        },
    },
});
```

**为什么这段代码写得好？**

1. ✅ **简化导入**：`import { cn } from '@/lib/utils'` 而非 `../../lib/utils`
2. ✅ **可维护性**：重构目录结构时不需要修改大量导入路径
3. ✅ **可读性**：清晰地表明文件位置
4. ✅ **IDE 支持**：配合 IDE 的自动完成和跳转功能

**练习任务**：
- [ ] 添加更多路径别名（如 `@components`, `@lib`, `@assets`）
- [ ] 配置 ESLint 规则，强制使用路径别名
- [ ] 配置 Jest/Vitest 支持路径别名

---

## 六、测试设计

### 6.1 工具函数测试

**文件位置**: `src/lib/__tests__/utils.test.ts`

```typescript
import { describe, expect, test } from 'vitest';
import { cn } from '../utils';

describe('cn with conditional classes', () => {
    test('connect classnames', () => {
        expect(cn('text-red-500', 'bg-blue-500', 'text-lg'))
            .toBe('text-red-500 bg-blue-500 text-lg');
    });

    test('handle multiple classnames', () => {
        expect(cn('p-2', 'p-1')).toBe('p-1');
        expect(cn('text-xl', 'text-sm')).toBe('text-sm');
    });
});
```

**为什么这段代码写得好？**

1. ✅ **清晰的描述**：使用 `describe` 和 `test` 组织测试
2. ✅ **单一职责**：每个测试只测试一个功能点
3. ✅ **可读性强**：测试用例名称清晰描述了测试内容
4. ✅ **覆盖场景**：测试了基础用法和边界情况

**练习任务**：
- [ ] 为 `useIsMobile()` Hook 写测试
- [ ] 为 `Button` 组件写测试
- [ ] 实现快照测试（Snapshot Testing）

**进阶练习 - React Hook 测试**：

```typescript
import { renderHook, waitFor } from '@testing-library/react'
import { useIsMobile } from '../use-mobile'

describe('useIsMobile', () => {
  test('should return false for desktop width', () => {
    // 模拟桌面宽度
    window.innerWidth = 1024
    const { result } = renderHook(() => useIsMobile())
    expect(result.current).toBe(false)
  })
  
  test('should return true for mobile width', () => {
    // 模拟移动端宽度
    window.innerWidth = 375
    const { result } = renderHook(() => useIsMobile())
    expect(result.current).toBe(true)
  })
  
  test('should update when window is resized', async () => {
    window.innerWidth = 1024
    const { result } = renderHook(() => useIsMobile())
    expect(result.current).toBe(false)
    
    // 触发 resize
    window.innerWidth = 375
    window.dispatchEvent(new Event('resize'))
    
    await waitFor(() => {
      expect(result.current).toBe(true)
    })
  })
})
```

---

## 七、样式设计

### 7.1 Tailwind CSS 动态配置

**文件位置**: `tailwind.config.js`

```javascript
const getSizeTokens = () => {
    const sizes = {};
    for (let i = 0; i <= 200; i += 0.5) {
        sizes[i] = `${i / 4}rem`;
    }
    return sizes;
};

const sizeTokens = getSizeTokens();

module.exports = {
    theme: {
        extend: {
            width: sizeTokens,
            height: sizeTokens,
            // ...
        },
    },
};
```

**为什么这段代码写得好？**

1. ✅ **动态生成**：通过循环生成大量工具类
2. ✅ **精细控制**：0.5 的步长提供精确的尺寸控制
3. ✅ **rem 单位**：使用 rem 确保可访问性
4. ✅ **可复用**：一次定义，多处使用（width, height, gap 等）

**使用示例**：

```typescript
// 现在可以使用
<div className="w-50 h-50">  {/* 12.5rem x 12.5rem */}
<div className="w-100.5">     {/* 25.125rem */}
```

**练习任务**：
- [ ] 创建颜色调色板生成器
- [ ] 创建字体大小生成器
- [ ] 创建间距生成器

**进阶练习 - 设计系统**：

```javascript
// tailwind.config.js
const colors = {
  primary: {
    50: '#eff6ff',
    100: '#dbeafe',
    // ... 生成整套色阶
    900: '#1e3a8a',
  },
}

const spacing = {
  px: '1px',
  0: '0',
  0.5: '0.125rem',
  1: '0.25rem',
  // ... 设计系统的标准间距
  96: '24rem',
}

const typography = {
  'display-1': ['72px', { lineHeight: '90px', fontWeight: '700' }],
  'display-2': ['60px', { lineHeight: '72px', fontWeight: '700' }],
  'heading-1': ['48px', { lineHeight: '56px', fontWeight: '600' }],
  // ... 设计系统的标准排版
}

module.exports = {
  theme: {
    extend: {
      colors,
      spacing,
      fontSize: typography,
    },
  },
}
```

---

## 八、代码组织原则

### 8.1 命名导出 vs 默认导出

✅ **推荐：命名导出**

```typescript
// ✅ Good
export { AppLayout };
export { Button };
export { cn };

// 导入
import { AppLayout } from './components/AppLayout';
```

❌ **避免：默认导出**

```typescript
// ❌ Avoid
export default AppLayout;

// 导入时名称可以随意
import Layout from './components/AppLayout';  // 不一致
import MyLayout from './components/AppLayout';  // 混乱
```

**为什么命名导出更好？**

1. ✅ 重构友好：重命名组件时 IDE 可以自动更新所有导入
2. ✅ 可读性强：导入语句明确显示了使用的组件
3. ✅ 避免冲突：不会因为随意命名导致混乱
4. ✅ Tree Shaking：更容易被工具识别和优化

---

### 8.2 类型定义

✅ **推荐：使用 type**

```typescript
// ✅ Good
type Props = {
    className?: string;
    children: React.ReactNode;
};

type Theme = 'light' | 'dark' | 'system';
```

**什么时候使用 interface？**

```typescript
// interface 适合需要扩展的场景
interface BaseProps {
    className?: string;
}

interface ButtonProps extends BaseProps {
    variant?: 'default' | 'primary';
}

// 或者库的公共 API
interface PublicAPI {
    open: () => void;
    close: () => void;
}
```

---

### 8.3 组件文件结构

✅ **推荐的文件结构**

```
components/
├── Button/
│   ├── index.tsx         # 导出组件
│   ├── Button.tsx        # 组件实现
│   ├── Button.test.tsx   # 测试
│   └── Button.stories.tsx # Storybook 故事（如果使用）
```

或者简单组件：

```
components/
└── Button.tsx  # 单文件组件
```

---

## 九、学习路径建议

### 初级（1-2 周）

- [ ] 理解并实现 `cn()` 工具函数
- [ ] 学习 `useIsMobile()` Hook 的实现
- [ ] 创建简单的 `AppLayout` 组件
- [ ] 使用 Tailwind CSS 实现响应式布局

### 中级（3-4 周）

- [ ] 实现带样式变体的 `Button` 组件
- [ ] 学习 Context + Hook 模式
- [ ] 实现嵌套路由和懒加载
- [ ] 配置 Vite 的代码分割

### 高级（1-2 月）

- [ ] 创建完整的组件库
- [ ] 实现复杂的表单组件（使用 react-hook-form）
- [ ] 编写全面的测试用例
- [ ] 优化打包配置和性能

---

## 十、实战练习项目

### 项目 1：个人博客

**技术要求**：
- 使用 React Router 实现路由
- 实现文章列表、详情页
- 使用 Markdown 渲染文章
- 响应式设计

**可以练习的技能**：
- 路由设计
- 组件组合
- 数据获取和状态管理
- Tailwind CSS 布局

### 项目 2：待办事项应用

**技术要求**：
- 使用 Zustand 状态管理
- 实现增删改查功能
- 使用 react-hook-form 处理表单
- 数据持久化（LocalStorage）

**可以练习的技能**：
- 状态管理
- 表单处理
- 自定义 Hook
- 测试驱动开发

### 项目 3：Dashboard 仪表板

**技术要求**：
- 使用 recharts 实现图表
- 实现响应式布局
- 使用 Context 管理主题
- 实现暗黑模式切换

**可以练习的技能**：
- 复杂布局
- 数据可视化
- 主题管理
- 性能优化

---

## 十一、推荐资源

### 学习资源

- **React 官方文档**: https://react.dev/
- **TypeScript 手册**: https://www.typescriptlang.org/docs/
- **Tailwind CSS 文档**: https://tailwindcss.com/docs
- **shadcn/ui**: https://ui.shadcn.com/
- **React Router**: https://reactrouter.com/

### 工具和库

- **ahooks**: React Hooks 库
- **react-hook-form**: 表单处理
- **zustand**: 状态管理
- **clsx + tailwind-merge**: 类名管理

---

**文档更新日期**: 2025-10-30

