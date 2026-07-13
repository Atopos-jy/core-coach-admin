# 代码注释规范（完整版）

## 核心原则

- **文件必须写头** - 所有文件第一行说明用途
- **导出必须写清** - 所有 export 函数必须多行 JSDoc
- **接口必须写参** - API 函数必须 @param @returns
- **Hook 必须写明** - 自定义 Hook 必须说明返回值
- **逻辑复杂必注** - 业务逻辑块必须单行注释
- **魔法值必注释** - 所有魔法数字/值必须注释
- **自解释代码不写** - 简单代码不需要注释
- **不写废话注释** - 注释要有实际价值

---

## 1. 文件头注释（必须，多行）

**规则**：所有文件第一行必须写，说明文件用途、所属模块、核心作用。

**适用范围**：所有 `.ts` `.tsx` `.js` `.jsx` `.css` 文件

**格式**：

```typescript
/**
 * 文件名: useGame.ts
 * 功能: 游戏管理模块状态与逻辑处理
 * 所属模块: 游戏管理
 * 核心作用: 提供游戏列表、状态切换、筛选查询能力
 * 作者: 你的名字
 * 创建时间: 2025-xx-xx
 */
```

**示例**：

```typescript
/**
 * 文件名: src/models/global.ts
 * 功能: 全局状态管理
 * 所属模块: 核心
 * 核心作用: 管理用户状态、标签权限、全局权限检查
 * 作者: Team
 * 创建时间: 2025-01-01
 */

import { DEFAULT_NAME } from '@/constants';
import type { TagInfo, UserInfo } from '@/types';
import { useState } from 'react';

const useGlobalModel = () => {
  // ...
};
```

---

## 2. API / 接口函数（必须，多行 JSDoc）

**规则**：所有 API 请求函数必须写多行 JSDoc，包含 `@description` `@param` `@returns`。

**格式**：

```typescript
/**
 * 获取游戏列表数据
 * @description 支持分页、筛选、状态查询
 * @param {Object} params - 请求参数
 * @param {number} params.page - 页码
 * @param {number} params.size - 每页条数
 * @param {number} [params.status] - 游戏状态（可选，0=禁用 1=启用）
 * @returns {Promise<GameListRes>} 游戏列表数据
 */
export async function getGameList(params) {
  // ...
}
```

**示例**：

```typescript
/**
 * 更新用户状态
 * @description 禁用用户后，小程序侧会直接拦截功能入口
 * @param {number} id - 用户ID
 * @param {0|1} status - 0=禁用 1=启用
 * @returns {Promise<void>}
 */
export const batchUpdateUserStatus = (data: {
  user_ids: number[];
  status: number;
}) => {
  return http.post<void>('/admin/users/status', data);
};
```

---

## 3. 导出函数 / 公共方法（必须，多行 JSDoc）

**规则**：所有带 `export` 的函数必须写多行 JSDoc，说明功能、参数、返回值。

**格式**：

```typescript
/**
 * 切换游戏启用/禁用状态
 * @param {string} id - 游戏ID
 * @param {0|1} status - 0=禁用 1=启用
 * @returns {Promise<boolean>} 是否操作成功
 */
export function changeGameStatus(id: string, status: 0 | 1): Promise<boolean> {
  // ...
}
```

**示例**：

```typescript
/**
 * 检查用户的标签权限是否有效
 * @description 条件：用户状态为启用 && 关联标签存在且启用
 * @param {UserInfo} user - 用户信息
 * @returns {boolean} 权限是否有效
 */
export const isUserTagValid = (user: UserInfo): boolean => {
  if (user.status !== 1) {
    return false;
  }
  if (!user.tagId) {
    return true;
  }
  const tag = tagList.find((t) => t.id === user.tagId);
  return tag ? tag.status === 1 : false;
};
```

---

## 4. 自定义 Hook（必须，多行 JSDoc）

**规则**：所有自定义 Hook 必须写多行 JSDoc，说明作用、返回值结构。

**格式**：

```typescript
/**
 * 游戏列表状态管理 Hook
 * @description 包含列表数据、加载状态、筛选、分页
 * @returns {Object} {
 *   list: GameItem[],           // 游戏列表
 *   loading: boolean,           // 加载状态
 *   pagination: Pagination,     // 分页信息
 *   queryFilter: QueryFilter,   // 查询筛选条件
 *   fetchList: Function,        // 获取列表方法
 *   updateStatus: Function      // 更新状态方法
 * }
 */
export function useGameTable() {
  // ...
}
```

**示例**：

```typescript
/**
 * 标签管理全局状态 Hook
 * @description 管理标签列表、编辑弹窗、CRUD 操作
 * @returns {Object} {
 *   tagList: TagInfo[],         // 标签列表
 *   total: number,              // 总数
 *   listLoading: boolean,       // 加载状态
 *   editModalVisible: boolean,  // 编辑弹窗显示状态
 *   selectedTagId: number|null, // 选中的标签ID
 *   fetchTagList: Function,     // 获取列表
 *   addTag: Function,           // 新增标签
 *   editTag: Function,          // 编辑标签
 *   removeTag: Function         // 删除标签
 * }
 */
const useTagModel = () => {
  // ...
};
```

---

## 5. 组件 Props / Interface 类型（必须，单行注释）

**规则**：所有 interface / type 定义必须注释每个字段的含义。

**格式**：

```typescript
interface GameItem {
  id: string; // 游戏ID
  name: string; // 游戏名称
  status: 0 | 1; // 0=禁用 1=启用
  createTime: string; // 创建时间
  updateTime: string; // 更新时间
}
```

**示例**：

```typescript
export interface UserInfo {
  id: number; // 用户ID
  user_id: number; // 用户ID
  open_id: string; // openId
  avatar_url: string; // 头像URL
  nick_name: string; // 昵称
  tag_id: number; // 标签ID
  status: number; // 状态
  max_login_count: number; // 最大登录设备数
  last_login_time: string; // 最后登录时间
  created_at: string; // 创建时间
  tagId?: number; // 会员标签ID（单个）
  maxDevices?: number; // 最大登录设备数
  registerTime: string; // 注册时间
  lastLoginTime: string; // 最后登录时间
  createdAt?: string; // 创建时间
  status: number; // 权限状态：0=禁用 1=启用
  tagStatus?: number; // 关联标签的状态（冗余字段）
}
```

---

## 6. 业务逻辑块（必须，单行注释）

**规则**：复杂的业务逻辑、循环、判断必须写单行注释说明意图。

**格式**：

```typescript
// 只保留状态=启用的游戏
const activeGames = gameList.filter((item) => item.status === 1);

// 按创建时间倒序排列
const sortedGames = activeGames.sort(
  (a, b) => new Date(b.createTime).getTime() - new Date(a.createTime).getTime(),
);
```

**示例**：

```typescript
/**
 * 处理用户标签权限状态切换
 */
const handleStatusChange = async (record: UserInfo, newStatus: number) => {
  // 如果要启用用户的标签权限，需要检查关联的标签是否有效
  if (newStatus === 1) {
    const tag = getUserTag(record);
    if (record.tagId && !tag) {
      message.error('无法启用：关联的标签已删除。请先更新用户的标签。');
      return;
    }
  }

  // 如果要禁用用户的标签权限，显示确认提示
  if (newStatus === 0) {
    Modal.confirm({
      title: '确认禁用用户权限',
      content: `禁用用户"${record.nick_name}"的标签权限后，小程序侧将直接拦截其功能入口。确定要继续吗？`,
      okText: '确定禁用',
      cancelText: '取消',
      okButtonProps: { danger: true },
      onOk: async () => {
        await performStatusUpdate(record.id, newStatus);
      },
    });
    return;
  }

  // 启用用户权限直接更新
  await performStatusUpdate(record.id, newStatus);
};
```

---

## 7. 魔法数字 / 魔法值（必须，单行注释）

**规则**：所有硬编码的数字、字符串必须注释说明含义。

**格式**：

```typescript
const STATUS = {
  ENABLE: 1, // 启用
  DISABLE: 0, // 禁用
};

const USER_ROLE = {
  ADMIN: 'super', // 超级管理员
  NORMAL: 'normal', // 普通管理员
};
```

**示例**：

```typescript
// 用户权限状态枚举
const USER_STATUS = {
  DISABLED: 0, // 禁用（用户无法使用标签对应的功能）
  ENABLED: 1, // 启用（用户可以使用标签对应的功能）
};

// 标签状态枚举
const TAG_STATUS = {
  DISABLED: 0, // 禁用
  ENABLED: 1, // 启用
};

// 分页默认配置
const DEFAULT_PAGINATION = {
  current: 1, // 默认第一页
  pageSize: 10, // 默认每页10条
};
```

---

## 8. 临时代码 / TODO / FIXME（必须，单行注释）

**规则**：所有临时代码、待完成项、已知问题必须标记。

**格式**：

```typescript
// TODO: 后续需要对接后端新接口
// FIXME: 修复多选状态不同步问题
// HACK: 临时方案，后续需要重构
// NOTE: 这里有个坑，需要特别注意
```

**示例**：

```typescript
/**
 * 执行状态更新
 */
const performStatusUpdate = async (userId: number, newStatus: number) => {
  try {
    await updateUserStatus(userId, newStatus);
    message.success(
      newStatus === 1 ? '用户权限已启用' : '用户权限已禁用，小程序侧已同步拦截',
    );
    // TODO: 后续需要实现实时通知小程序侧的机制
    actionRef.current?.reload();
  } catch (error) {
    // FIXME: 需要更详细的错误处理和日志记录
    message.error('状态更新失败');
  }
};
```

---

## 9. 不需要写注释的情况（避免乱写）

**以下情况不需要写注释**：

- ✗ 简单变量：`const name = 'xxx'`
- ✗ 简单 JSX：`<div>标题</div>`
- ✗ 自解释代码：`setIsLoading(true)`
- ✗ 简单条件：`if (!user) return`
- ✗ 无业务意义的工具函数（如防抖、节流）
- ✗ 重复的注释：代码已经很清楚了，不需要重复说

**示例**：

```typescript
// ✗ 不需要注释
const isLoading = false;
const handleClick = () => setOpen(true);
if (!data) return null;

// ✓ 需要注释
const STATUS_ENABLED = 1; // 启用状态
const handleStatusChange = (newStatus) => {
  // 检查标签权限是否有效
  if (!isUserTagValid(user)) {
    return;
  }
  updateStatus(newStatus);
};
```

---

## 10. 注释风格指南

### 多行注释（JSDoc）

```typescript
/**
 * 简短描述
 * @description 详细描述（可选）
 * @param {Type} paramName - 参数说明
 * @returns {Type} 返回值说明
 */
```

### 单行注释

```typescript
// 说明这行代码的意图或含义
```

### 不要写的注释

```typescript
// ✗ 废话注释
const name = 'John'; // 设置名字为 John

// ✗ 过度注释
const x = 1; // x 等于 1
const y = 2; // y 等于 2
const z = x + y; // z 等于 x 加 y

// ✓ 有价值的注释
const ADMIN_ROLE = 'super'; // 超级管理员角色标识
const userRole = getUserRole(); // 从 localStorage 获取用户角色
```

---

## 11. 快速检查清单

提交代码前，检查以下项目：

- [ ] 文件头注释是否完整？
- [ ] 所有 export 函数是否有 JSDoc？
- [ ] 所有 API 函数是否有 @param @returns？
- [ ] 所有 Hook 是否说明了返回值？
- [ ] 所有 interface/type 字段是否有注释？
- [ ] 复杂业务逻辑是否有单行注释？
- [ ] 所有魔法值是否有注释？
- [ ] 是否有 TODO/FIXME 需要处理？
- [ ] 是否有废话注释需要删除？

---

## 12. 一句话总结

**注释的目的**：帮助 6 个月后的你、帮助团队成员快速理解代码意图，而不是重复代码本身。

**好注释的标准**：

- 说明 **为什么** 而不是 **是什么**
- 说明 **业务含义** 而不是 **代码含义**
- 说明 **陷阱** 而不是 **显而易见**
