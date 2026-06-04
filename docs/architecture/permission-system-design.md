# 权限系统架构设计

**最后更新**: 2026 年 6 月 4 日  
**状态**: 规范文档

---

## 目录

- [核心概念](#核心概念)
- [三层权限架构](#三层权限架构)
- [权限数据流](#权限数据流)
- [使用规范](#使用规范)
- [常见场景](#常见场景)

---

## 核心概念

### 权限三分模型

系统中的权限分为三个独立的层级，每层职责清晰：

```
┌──────────────────────────────────────────────────────┐
│              菜单权限 (Menu Permission)               │
│  ├─ 问题: 用户能访问哪些页面/菜单？                  │
│  ├─ 来源: 后端菜单表 (menu_permission)                │
│  ├─ 返回: AuthInfoResponse.menus[]                    │
│  └─ 检查: access.canAccessMenu('user')                │
└──────────────────────────────────────────────────────┘
                        ↓
┌──────────────────────────────────────────────────────┐
│             API权限 (API Permission)                 │
│  ├─ 问题: 用户能执行什么操作？                       │
│  ├─ 来源: 后端权限表 (api_permission)                 │
│  ├─ 返回: AuthInfoResponse.permissions[]              │
│  ├─ 格式: admin:module:action (e.g., admin:user:delete) │
│  └─ 检查: access.hasPermission('admin:user:delete')   │
└──────────────────────────────────────────────────────┘
                        ↓
┌──────────────────────────────────────────────────────┐
│            业务权限 (Business Permission)             │
│  ├─ 问题: 用户能看到什么功能？                       │
│  ├─ 来源: 用户标签 (tag) 和标签功能列表 (tag.features) │
│  ├─ 返回: tag.features[]                              │
│  ├─ 格式: 自由文本 (e.g., "查看动作库", "查看游戏")   │
│  └─ 检查: tag?.features?.includes('查看动作库')       │
└──────────────────────────────────────────────────────┘
```

---

## 三层权限架构

### 1. 菜单权限 (Menu Permission)

**定义**: 决定用户在侧边栏看到哪些菜单项，能访问哪些页面。

**来源**:

- 后端菜单权限关系表
- 返回字段: `AuthInfoResponse.menus[]`

**数据结构**:

```typescript
interface AuthMenuItem {
  id: number; // 菜单ID
  parent_id: number; // 父菜单ID
  name: string; // 菜单名称 (显示在侧边栏)
  menu_type: 1 | 2; // 菜单类型: 1=目录, 2=菜单
  route_path: string; // 路由路径 (e.g., /user, /user/list)
  component: string; // 组件路径
  icon: string; // 菜单图标
  sort: number; // 排序
  status?: number; // 菜单状态: 0=禁用, 1=启用
  hide_in_menu?: 0 | 1; // 是否在菜单中隐藏
  children?: AuthMenuItem[]; // 子菜单
}
```

**使用方式**:

```typescript
// ✅ 菜单由 Umi Pro 自动渲染（基于返回的 menus 数据）
// 不需要在代码中手动检查菜单权限

// 如果需要手动检查，使用规范命名:
const canAccessUserMenu = access.canAccessMenu('user');
const canAccessSettingsMenu = access.canAccessMenu('settings');
```

**注意**:

- ❌ 不要使用 `access.canAccess('user')` (Umi Pro 的通用方法)
- ✅ 使用 `access.canAccessMenu('user')` (明确指出是菜单权限检查)

---

### 2. API 权限 (API Permission)

**定义**: 决定用户能执行什么操作（增删改查），用于保护后端 API 和前端操作按钮。

**来源**:

- 后端权限表 (api_permission)
- 返回字段: `AuthInfoResponse.permissions[]`
- 返回数据: `['admin:user:list', 'admin:user:delete', ...]`

**命名规范** (必须严格遵守):

```
格式: admin:module:action

示例:
├─ admin:user:list          (查询用户列表)
├─ admin:user:detail        (查看用户详情)
├─ admin:user:create        (创建用户)
├─ admin:user:update        (更新用户)
├─ admin:user:delete        (删除用户)
├─ admin:user:status        (修改用户状态)
├─ admin:role:auth          (分配角色权限)
├─ admin:game:property:list (查询游戏类型)
└─ ...
```

**使用方式**:

```typescript
const access = useAccess();

// ✅ 正确用法：用于 UI 操作控制
if (access.hasPermission('admin:user:delete')) {
  // 显示删除按钮
}

// ✅ 禁用操作
<Button disabled={!access.hasPermission('admin:user:update')}>编辑</Button>;

// ✅ 条件渲染
{
  access.hasPermission('admin:user:create') && (
    <Button type="primary">新增用户</Button>
  );
}
```

**权限检查模式**:

| 场景 | 检查方式 | 示例代码 |
| --- | --- | --- |
| 显示/隐藏按钮 | 条件渲染 | `{access.hasPermission(...) && <Button>}` |
| 禁用输入框 | disabled 属性 | `<Input disabled={!access.hasPermission(...)} />` |
| 禁用开关 | disabled 属性 | `<Switch disabled={!access.hasPermission(...)} />` |
| 过滤表格列 | useColumnPermission Hook | `filterColumns(allColumns)` |
| 工具栏操作 | 条件渲染 | `toolBarRender={() => [...]}` |

---

### 3. 业务权限 (Business Permission)

**定义**: 用于展示用户拥有的功能权限，基于用户所属标签。

**来源**:

- 用户标签表 (tag)
- 标签的功能列表 (tag.features)
- 查询方式: 通过 `useModel('tag')` 获取 tagList

**数据结构**:

```typescript
interface TagInfo {
  id: number;
  name: string;              // 标签名称 (e.g., "VIP会员")
  code: string;              // 标签代码
  color: string;             // 标签颜色
  features?: string[];       // 功能权限列表 ← 业务权限
  status: number;            // 标签状态: 0=禁用, 1=启用
  isDefault?: boolean;       // 是否默认标签
}

// 示例数据:
{
  id: 1002,
  name: 'VIP会员',
  features: [
    '查看动作库',
    '查看游戏',
    '视频学习',
    '课程预约',
    '个人中心'
  ]
}
```

**使用方式**:

```typescript
const { tagList, fetchTagList } = useModel('tag');

useEffect(() => {
  fetchTagList({ current: 1, pageSize: 100 });
}, []);

// 获取用户的业务权限
const getUserBusinessPermissions = () => {
  const tag = tagList.find((t) => t.id === userInfo?.tagId);
  return tag?.features || [];
};

// 使用业务权限
const permissions = getUserBusinessPermissions();
permissions.map((p) => <Tag>{p}</Tag>);
```

**应用场景**:

- 用户详情页显示拥有的权限
- 用户列表页显示会员标签
- 权限文档中列出用户拥有的功能

---

## 权限数据流

### 完整流程图

```
用户登录
  ↓
login() → 获取 Token (accessToken, refreshToken)
  ↓
页面刷新/初始化
  ↓
fetchAndCacheAuthInfo()
  ├─ GET /admin/auth/info
  ├─ 返回 AuthInfoResponse:
  │  ├─ userId
  │  ├─ username
  │  ├─ role_name
  │  ├─ menus: AuthMenuItem[]        ← 菜单权限
  │  ├─ permissions: string[]         ← API权限 (admin:*)
  │  └─ ...
  │
  └─ setUserInfo() → 缓存到 localStorage
      ├─ permissions → getUserInfo().permissions
      ├─ menus → getUserInfo().menus
      └─ role_name → getUserInfo().role_name

前端应用初始化
  ├─ Umi Pro 读取 menus
  │  └─ 自动渲染菜单和路由
  │
  ├─ useAccess() 初始化
  │  ├─ permissions → access.hasPermission()
  │  └─ menus → access.canAccessMenu()
  │
  └─ useModel('tag') 加载业务权限
     └─ tagList → tag.features
```

### 数据存储位置

```
localStorage
├─ accessToken              (API调用)
├─ refreshToken             (Token刷新)
├─ userInfo
│  ├─ userId
│  ├─ username
│  ├─ permissions[]         ← 来源: AuthInfoResponse
│  ├─ menus[]               ← 来源: AuthInfoResponse
│  ├─ role_name
│  └─ ...
│
内存状态 (useModel)
├─ tagList[]                ← 来源: /api/v1/admin/tags/list
└─ tag.features[]           ← 来源: tag.features

当前用户权限
├─ 菜单权限: access.canAccessMenu('user')       ← menus
├─ API权限: access.hasPermission('admin:user:delete')  ← permissions
└─ 业务权限: tag?.features?.includes('查看动作库')     ← tagList
```

---

## 使用规范

### 规范 1: 命名一致性

```typescript
// ✅ 菜单权限检查 (必须使用 canAccessMenu)
const canAccessUser = access.canAccessMenu('user');
const canAccessSettings = access.canAccessMenu('settings');

// ✅ API权限检查 (必须使用 hasPermission)
const canDeleteUser = access.hasPermission('admin:user:delete');
const canCreateRole = access.hasPermission('admin:role:create');

// ❌ 不要混用
const wrong1 = access.canAccess('user'); // 用途不清
const wrong2 = access.hasPermission('user'); // user是菜单不是API权限
```

### 规范 2: 权限检查顺序

检查权限时的优先级：

```
1️⃣ 菜单权限 (最高优先级)
   用户无菜单 → 访问被拒绝 → 显示 403

2️⃣ API权限 (中优先级)
   用户无权限 → 按钮隐藏/禁用

3️⃣ 业务权限 (最低优先级)
   用户无权限 → 数据不显示/灰显

示例代码:
const PermissionCheck = () => {
  const access = useAccess();

  // 1️⃣ 菜单权限 (Umi Pro自动处理，用户无权限时直接看不到菜单)
  // 2️⃣ API权限 (在页面中手动检查)
  if (!access.hasPermission('admin:user:delete')) {
    return null;  // 隐藏删除按钮
  }

  // 3️⃣ 业务权限 (通过标签系统)
  const { tagList } = useModel('tag');
  const tag = tagList.find(t => t.id === userId);
  if (!tag?.features?.includes('查看游戏')) {
    return null;  // 隐藏游戏模块
  }

  return <DeleteButton />;
};
```

### 规范 3: API 权限命名

所有 API 权限必须遵循格式：`admin:module:action`

```typescript
// ✅ 正确
'admin:user:list';
'admin:user:delete';
'admin:role:create';
'admin:game:property:update';

// ❌ 错误
'user:list'; // 缺少 admin 前缀
'admin:delete'; // 缺少模块
'delete_user'; // 格式错误
'admin:user:delete:batch'; // 用动作而不是格式

// ⚠️ 特殊情况 (虽然不推荐，但可以接受)
'admin:game:favorite:batch-delete'; // 使用 batch- 前缀表示批量操作
```

---

## 常见场景

### 场景 1: 显示/隐藏操作按钮

```typescript
// 用户列表中的删除按钮
{
  access.hasPermission('admin:user:delete') && (
    <Button type="link" danger onClick={handleDelete}>
      删除
    </Button>
  );
}
```

### 场景 2: 禁用状态开关

```typescript
// 标签编辑中的状态开关
<Switch
  checked={record.status === 1}
  disabled={!access.hasPermission('admin:tag:status')}
  onChange={handleStatusChange}
/>
```

### 场景 3: 过滤表格列

```typescript
// 根据权限动态显示/隐藏表格列
const { filterColumns } = useColumnPermission({
  status: 'admin:user:status',
  option: ['admin:user:update', 'admin:user:delete'],
});
const columns = filterColumns(allColumns);
```

### 场景 4: 工具栏新增按钮

```typescript
toolBarRender={() => [
  access.hasPermission('admin:user:create') && (
    <Button type="primary" onClick={handleAdd}>
      新增用户
    </Button>
  ),
]}
```

### 场景 5: 显示用户拥有的业务权限

```typescript
// 用户详情页显示权限
const { tagList, fetchTagList } = useModel('tag');

useEffect(() => {
  fetchTagList({ current: 1, pageSize: 100 });
}, []);

const getUserPermissions = () => {
  const tag = tagList.find((t) => t.id === userInfo?.tagId);
  return tag?.features || [];
};

return (
  <div>
    <h3>拥有权限</h3>
    {getUserPermissions().map((p, i) => (
      <Tag key={i} color="cyan">
        {p}
      </Tag>
    ))}
  </div>
);
```

---

## 检查清单

### 开发新功能时

- [ ] 确定是否需要菜单权限（在菜单表中配置）
- [ ] 确定需要的 API 权限（使用 `admin:module:action` 格式）
- [ ] 在前端页面中添加 `access.hasPermission()` 检查
- [ ] 在后端 API 中添加权限验证
- [ ] 测试无权限用户是否能看到按钮/访问接口

### 代码审查清单

- [ ] 是否使用了 `access.canAccessMenu()` 检查菜单权限
- [ ] 是否使用了 `access.hasPermission()` 检查 API 权限
- [ ] 是否有混用两种权限检查的情况
- [ ] 删除操作是否都有权限检查
- [ ] 权限名称是否遵循命名规范

---

## 相关文件

| 文件                               | 说明               |
| ---------------------------------- | ------------------ |
| `src/access.ts`                    | 权限检查 Hook 定义 |
| `src/types/login.ts`               | 认证信息类型定义   |
| `src/services/login.ts`            | 登录和认证服务     |
| `src/utils/storage.ts`             | localStorage 操作  |
| `permissions.md`                   | API 权限完整清单   |
| `src/hooks/useColumnPermission.ts` | 表格列权限过滤     |

---

## 总结

| 权限类型 | 命名规范 | 检查方法 | 使用场景 |
| --- | --- | --- | --- |
| 菜单权限 | 不需要 | `access.canAccessMenu('menu_name')` | 菜单显示/页面访问 |
| API 权限 | `admin:module:action` | `access.hasPermission('admin:module:action')` | 按钮显示/操作禁用 |
| 业务权限 | 自由文本 | `tag?.features?.includes('权限名')` | 功能权限展示 |
