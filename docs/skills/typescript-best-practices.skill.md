# TypeScript Best Practices Skill

## 触发词

- TypeScript 优化
- 类型优化
- TypeScript 最佳实践
- 修复类型错误
- 类型安全

## 核心规则

### 1. 禁止使用 any 类型

**规则：** 使用 unknown 替代 any，强制类型收窄

```ts
// ❌ 错误
function process(data: any) {
  return data.name;
}

// ✅ 正确
function process(data: unknown) {
  if (typeof data === 'object' && data !== null && 'name' in data) {
    return (data as { name: string }).name;
  }
}
```

### 2. 导出函数必须声明返回类型

**规则：** 所有导出的函数必须有明确的返回类型注解

```ts
// ❌ 错误
export function getUser(id: number) {
  return api.get(`/users/${id}`);
}

// ✅ 正确
export function getUser(id: number): Promise<User> {
  return api.get(`/users/${id}`);
}
```

### 3. 使用类型导入优化编译

**规则：** 仅用于类型的导入使用 import type

```ts
// ❌ 错误
import { User, fetchUser } from './types';

// ✅ 正确
import type { User } from './types';
import { fetchUser } from './api';
```

### 4. 避免深层嵌套泛型

**规则：** 提取复杂泛型为命名类型别名

```ts
// ❌ 错误
type Data = Record<string, Record<string, Array<Record<string, string>>>>;

// ✅ 正确
type Metadata = Record<string, string>;
type Item = Record<string, Metadata[]>;
type Data = Record<string, Item>;
```

### 5. 使用 const 断言保留字面量类型

**规则：** 需要精确类型时使用 as const

```ts
// ❌ 错误
const status = 'active'; // 类型: string

// ✅ 正确
const status = 'active' as const; // 类型: 'active'
```

### 6. 使用类型守卫进行运行时检查

**规则：** 使用类型守卫替代类型断言

```ts
// ❌ 错误
function getName(value: unknown): string {
  return (value as User).name;
}

// ✅ 正确
function isUser(value: unknown): value is User {
  return typeof value === 'object' && value !== null && 'name' in value;
}

function getName(value: unknown): string {
  if (isUser(value)) {
    return value.name;
  }
  throw new Error('Invalid user');
}
```

### 7. 启用严格模式配置

**规则：** tsconfig.json 必须启用以下选项

```json
{
  "compilerOptions": {
    "strict": true,
    "strictNullChecks": true,
    "noImplicitAny": true,
    "skipLibCheck": true,
    "isolatedModules": true
  }
}
```

### 8. 使用联合类型替代字符串字面量

**规则：** 定义明确的联合类型

```ts
// ❌ 错误
type Status = string;

// ✅ 正确
type Status = 'pending' | 'active' | 'inactive' | 'deleted';
```

### 9. 避免循环依赖

**规则：** 重构代码消除循环导入

```ts
// ❌ 错误 - A 导入 B，B 导入 A
// a.ts
import { funcB } from './b'

// b.ts
import { funcA } from './a'

// ✅ 正确 - 提取共享接口到独立文件
// types.ts
export interface SharedType { ... }

// a.ts
import type { SharedType } from './types'

// b.ts
import type { SharedType } from './types'
```

### 10. 使用 Omit/Pick 替代手动定义

**规则：** 基于现有类型派生新类型

```ts
// ❌ 错误
interface UserForm {
  name: string;
  email: string;
  age: number;
}

// ✅ 正确
type UserForm = Omit<User, 'id' | 'createdAt'>;
```
