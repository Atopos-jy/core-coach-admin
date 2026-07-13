# 编码规范

## 目录规范

```
src/
├── config/        # 配置文件（主题配置）
├── components/    # 公共组件（可复用）
├── constants/     # 常量定义（权限码、日志字段映射等）
├── hooks/         # 自定义 Hooks
├── models/        # 全局状态（Umi Model）
├── pages/         # 页面组件
├── services/      # API 接口封装
├── router/        # 路由辅助
├── types/         # TypeScript 类型定义
├── utils/         # 工具函数（http / request / auth / storage / menu 等）
├── access.ts      # 权限配置
├── app.tsx        # 运行时配置（layout / 路由守卫 / 初装）
└── global.css     # 全局样式 + Tailwind 入口 + CSS 变量
```

## 命名规范

| 类型           | 规范       | 示例                        |
| -------------- | ---------- | --------------------------- |
| 文件夹（页面） | 大驼峰     | `User/List`                 |
| 文件夹（组件） | 大驼峰     | `HeaderActions`             |
| 文件           | 小驼峰     | `index.tsx`, `request.ts`   |
| 组件           | 大驼峰     | `UserList`, `CoachDetail`   |
| 变量           | 小驼峰     | `userInfo`, `levelList`     |
| 常量           | 大写下划线 | `API_BASE_URL`, `TOKEN_KEY` |
| 类型/接口      | 大驼峰     | `UserInfo`, `ApiResponse`   |
| 枚举           | 大驼峰     | `UserStatus`, `LogLevel`    |

## 路由规范

```ts
// .umirc.ts
{
  path: '/user',
  name: '用户管理',        // 必须：菜单显示名称
  icon: 'TeamOutlined',    // 必须：菜单图标
  component: './User/List',// 必须：组件路径
  hideInMenu: false,       // 可选：是否隐藏菜单
  access: 'canAdmin',      // 可选：权限控制
}
```

**要求：**

- 全部在 `.umirc.ts` 配置
- 必须带 `name` 和 `icon`
- 隐藏页面加 `hideInMenu: true`
- 需要权限控制加 `access`

## API 调用规范

```tsx
// ❌ 错误：页面直接调用
const res = await axios.get('/api/users');

// ❌ 错误：使用 fetch
const res = await fetch('/api/users');

// ✅ 正确：通过 services 层
import { getUserList } from '@/services';

const { data, loading } = useRequest(() => getUserList(params));
```

**封装位置：**

- API 方法定义：`src/services/*.ts`
- HTTP 方法封装：`src/utils/http.ts`
- Axios 实例：`src/utils/request.ts`

## 组件规范

```tsx
// ✅ 标准组件结构
import React from 'react';
import type { ActionType, ProColumns } from '@ant-design/pro-components';

interface UserListProps {
  /** 列表数据 */
  dataSource: UserInfo[];
  /** 加载状态 */
  loading?: boolean;
}

/**
 * 用户列表组件
 */
const UserList: React.FC<UserListProps> = ({ dataSource, loading }) => {
  return (
    // 使用 Tailwind 类名
    <div className="p-4 bg-white rounded-lg">
      {/* 使用 Ant Design 组件 */}
      <Table dataSource={dataSource} loading={loading} />
    </div>
  );
};

export default UserList;
```

**要求：**

- 使用函数组件 + TypeScript
- Props 必须有类型定义
- 组件必须有 JSDoc 注释
- 单文件代码不超过 300 行
- 默认导出组件

## 状态管理规范

**状态管理优先级（从高到低）：**

```tsx
// 1️⃣ 优先：Form.useWatch（Ant Design 表单字段监听）
const watchedColor = Form.useWatch('color', form);
const watchedName = Form.useWatch('name', form);

// 2️⃣ 次选：Umi 内置 hooks（全局状态、路由、请求等）
import { useModel, useRequest, useAccess } from 'umi';
const { initialState } = useModel('@@initialState');
const { data, loading } = useRequest(getUserList);

// 3️⃣ 最后：React.useState（组件内部状态）
const [visible, setVisible] = React.useState(false);
```

**规则：**

- ✅ **表单字段实时监听**：必须使用 `Form.useWatch`，禁止 `form.getFieldValue`
- ✅ **全局状态**：使用 Umi Model（`src/models/`）+ `useModel`
- ✅ **组件内部状态**：使用 `React.useState`
- ❌ **禁止**：在表单组件中用 `useState` 存储表单字段值（会导致不同步）

**示例：**

```tsx
// ❌ 错误：用 getFieldValue 读取表单值（不会触发重渲染）
<div style={{ color: form.getFieldValue('color') }}>
  {form.getFieldValue('name')}
</div>

// ✅ 正确：用 useWatch 监听表单字段
const watchedColor = Form.useWatch('color', form);
const watchedName = Form.useWatch('name', form);

<div style={{ color: watchedColor }}>
  {watchedName}
</div>

// ❌ 错误：用 useState 存储表单字段（会与表单状态不同步）
const [color, setColor] = useState('');
<Input onChange={(e) => setColor(e.target.value)} />

// ✅ 正确：表单字段由 Form 管理，用 useWatch 监听
<Form.Item name="color">
  <Input />
</Form.Item>
const watchedColor = Form.useWatch('color', form);
```

## 样式规范

```tsx
// ✅ 优先使用 Tailwind 类名
<div className="flex gap-4 p-6 bg-white rounded-lg">

// ✅ 使用 tailwind.config.js 中定义的主题色 token
<span className="text-primary">主题色文字</span>
<div className="bg-primary">主题色背景</div>

// ✅ 使用 global.css 中定义的 CSS 变量（用于 Ant Design 组件覆盖等无法用 Tailwind 的场景）
// global.css 中已定义：--primary-color, --primary-color-hover, --text-primary 等

// ✅ 使用 src/config/theme.ts 中的常量（用于 ConfigProvider Design Token）
import { loginDarkToken, PRIMARY_COLOR } from '@/config/theme';

// ❌ 禁止内联样式（除非动态值无法用 Tailwind 表达）
<div style={{ color: '#FF7A00' }}>  // 错误！
<div style={{ color: 'var(--primary-color)' }}>  // 错误！

// ✅ 动态值确实无法用 Tailwind 时，才允许内联样式
<div style={{ width: dynamicWidth }}>  // 可接受

// ✅ 复杂布局使用 CSS Modules（.module.css，camelCase 导出）
import styles from './index.module.css';
<div className={styles.complexLayout}>

// ✅ 需要覆盖 Ant Design 组件样式时，在 global.css 中用 :global() 选择器
// global.css:
// :global(.ant-btn-primary) { ... }
```

**样式优先级（从高到低）：**

1. **Tailwind 类名**（首选，覆盖 90% 场景）
2. **global.css 全局类**（用于跨页面复用的自定义类，如 `.login-forgot-link`）
3. **CSS Modules（`.module.css`）**（极复杂布局且 Tailwind 无法满足时使用）
4. **内联 style**（仅限动态计算值，禁止硬编码颜色/间距）

**主题色使用规则：**

| 场景 | 正确写法 | 错误写法 |
| --- | --- | --- |
| 文字颜色 | `className="text-primary"` | `style={{ color: '#FF7A00' }}` |
| 背景颜色 | `className="bg-primary"` | `style={{ background: '#FF7A00' }}` |
| ConfigProvider token | `import { PRIMARY_COLOR } from '@/config/theme'` | 直接写 `'#FF7A00'` |
| Ant Design 组件覆盖 | `global.css` 中用 CSS 变量 | 组件内写内联样式 |

## 类型规范

```ts
// ✅ 使用类型导入
import type { UserInfo, ApiResponse } from '@/types';

// ✅ 明确定义返回类型
function getUser(id: number): Promise<UserInfo> {
  return http.get(`/user/${id}`);
}

// ❌ 禁止使用 any
const data: any = {}; // 错误！

// ✅ 使用 unknown 或具体类型
const data: unknown = {};
const user: UserInfo = {};

// ✅ 使用联合类型替代枚举
type Status = 'active' | 'inactive' | 'pending';

// ✅ 接口命名以 I 开头或无前缀
interface UserInfo {
  id: number;
  name: string;
}
```

## Git 提交规范

```
feat: 新增功能
fix: 修复 bug
docs: 文档更新
style: 代码格式调整
refactor: 重构代码
test: 测试相关
chore: 构建/工具链更新
```

**示例：**

```
feat: 新增教练列表导出功能
fix: 修复登录验证码过期问题
docs: 更新 README 安装说明
refactor: 重构 HTTP 请求封装
```

## 错误处理规范

```tsx
// ✅ 使用统一错误处理
import { handleError } from '@/utils';

try {
  const res = await getUserList();
} catch (error) {
  handleError(error);
}

// ✅ 业务错误单独处理
try {
  const res = await login(values);
  message.success('登录成功');
} catch (error) {
  // 错误已在 request.ts 中统一处理
  // 这里只需要处理特殊逻辑
  refreshCaptcha();
}
```

## 代码行数限制

| 文件类型     | 最大行数 |
| ------------ | -------- |
| 页面组件     | 300 行   |
| 公共组件     | 200 行   |
| Service 文件 | 100 行   |
| Utils 文件   | 150 行   |

**超过限制时：**

- 拆分子组件
- 提取 hooks
- 分离工具函数
