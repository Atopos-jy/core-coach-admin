# 权限显示实现流程图

## 整体架构

```
┌─────────────────────────────────────────────────────────────┐
│                    全局状态管理 (useModel)                    │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Tag Model (src/models/tag.ts)                       │  │
│  │  ├── tagList: TagInfo[]                              │  │
│  │  ├── fetchTagList()                                  │  │
│  │  └── getDefaultTag()                                 │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            ▲
                            │ 导入
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
        ▼                   ▼                   ▼
   ┌─────────┐         ┌─────────┐         ┌─────────┐
   │ 用户列表 │         │用户详情 │         │其他页面 │
   │  List   │         │ Detail  │         │ Pages   │
   └─────────┘         └─────────┘         └─────────┘
```

## 用户列表页面流程

```
用户列表页面 (List/index.tsx)
│
├─ 1. 导入 tag model
│  └─ const { tagList, fetchTagList } = useModel('tag');
│
├─ 2. 初始化加载标签列表
│  └─ useEffect(() => {
│       fetchTagList({ current: 1, pageSize: 100 });
│     }, []);
│
├─ 3. 表格列定义
│  └─ columns: ProColumns<UserInfo>[]
│     └─ 会员标签列
│        └─ render: (_, record) => {
│             const tag = tagList.find(t => t.id === record.tagId);
│             // 处理三种情况：
│             // 1. 标签已删除 → 显示"已删除"
│             // 2. 标签已禁用 → 显示灰色标签
│             // 3. 标签正常 → 显示彩色标签
│           }
│
└─ 4. 渲染表格
   └─ <ProTable columns={columns} ... />
```

## 用户详情页面流程

```
用户详情页面 (Detail/index.tsx)
│
├─ 1. 导入 tag model
│  └─ const { tagList, fetchTagList } = useModel('tag');
│
├─ 2. 初始化加载标签列表
│  └─ useEffect(() => {
│       fetchTagList({ current: 1, pageSize: 100 });
│     }, []);
│
├─ 3. 创建权限获取函数
│  └─ const getUserPermissions = () => {
│       if (!coachInfo?.tagId) return [];
│       const tag = tagList.find(t => t.id === coachInfo.tagId);
│       return tag?.features || [];
│     }
│
├─ 4. 显示会员标签
│  └─ <ProCard title="会员标签与权限">
│     ├─ 标签信息
│     │  └─ 显示标签名称、颜色、状态
│     │
│     └─ 权限列表
│        └─ 遍历 getUserPermissions()
│           └─ 显示每个权限标签
│
└─ 5. 渲染详情卡片
   └─ <ProCard ... />
```

## 数据流向

### 场景 1: 用户列表中显示标签

```
用户数据 (UserInfo)
  │
  ├─ id: 1
  ├─ nick_name: "用户1"
  └─ tag_id: 1002 ◄─────┐
                        │
                        │ 查找
                        │
                    标签列表 (tagList)
                        │
                    ┌───┴───┬───┬───┐
                    │       │   │   │
                  1000    1001 1002 1003
                    │       │   │   │
                    │       │   └─► VIP会员
                    │       │       ├─ name: "VIP会员"
                    │       │       ├─ color: "#1677ff"
                    │       │       └─ features: [...]
                    │       │
                    └─ 显示为蓝色标签 "VIP会员"
```

### 场景 2: 用户详情中显示权限

```
用户数据 (coachInfo)
  │
  └─ tagId: 1002
     │
     ├─ 查找标签
     │  └─ tagList.find(t => t.id === 1002)
     │
     └─ 获取权限
        └─ tag.features
           │
           ├─ "查看动作库"
           ├─ "查看游戏"
           ├─ "视频学习"
           ├─ "课程预约"
           └─ "个人中心"
              │
              └─ 显示为多个青色标签
```

## 代码执行流程

### 用户列表

```typescript
// 1. 组件挂载
useEffect(() => {
  fetchTagList({ current: 1, pageSize: 100 });
}, []);
// ↓ 调用 tag model 的 fetchTagList
// ↓ 发送 GET /api/tag/list 请求
// ↓ 获取标签列表，存储到 tagList 状态

// 2. 表格渲染
<ProTable columns={columns} ... />
// ↓ 遍历用户数据
// ↓ 对每个用户，执行 render 函数
// ↓ render 函数中：
//   - 获取 record.tagId
//   - 在 tagList 中查找对应标签
//   - 根据标签状态返回不同的 JSX

// 3. 显示结果
// ┌─────────────────┐
// │ 用户1 │ VIP会员  │  ← 蓝色标签
// │ 用户2 │ 试用用户 │  ← 绿色标签
// │ 用户3 │ 已删除   │  ← 灰色标签
// └─────────────────┘
```

### 用户详情

```typescript
// 1. 组件挂载
useEffect(() => {
  fetchTagList({ current: 1, pageSize: 100 });
}, []);
// ↓ 加载标签列表到 tagList

// 2. 获取用户详情
useEffect(() => {
  fetchCoachDetail();
}, [id]);
// ↓ 调用 getCoachDetail(id)
// ↓ 获取用户信息，存储到 coachInfo

// 3. 获取权限
const getUserPermissions = () => {
  const tag = tagList.find((t) => t.id === coachInfo.tagId);
  return tag?.features || [];
};
// ↓ 返回权限数组

// 4. 渲染权限
{
  getUserPermissions().map((permission, index) => (
    <Tag key={index} color="cyan">
      {permission}
    </Tag>
  ));
}
// ↓ 显示结果
// ┌──────────────────────────────────────┐
// │ 拥有权限                              │
// │ ┌────────┐ ┌────────┐ ┌────────┐    │
// │ │查看动作库│ │查看游戏│ │视频学习│ ... │
// │ └────────┘ └────────┘ └────────┘    │
// └──────────────────────────────────────┘
```

## 关键数据结构

### UserInfo (用户信息)

```typescript
interface UserInfo {
  id: number; // 用户ID
  nick_name: string; // 昵称
  tag_id?: number; // ◄─ 关键：标签ID
  status: number; // 状态
  // ... 其他字段
}
```

### TagInfo (标签信息)

```typescript
interface TagInfo {
  id: number; // 标签ID
  name: string; // 标签名称
  color: string; // 标签颜色
  features?: string[]; // ◄─ 关键：权限列表
  status: number; // 标签状态
  isDefault?: boolean; // 是否默认标签
  // ... 其他字段
}
```

## 查询流程

```
用户列表页面
  │
  ├─ 需要显示用户的标签和权限
  │
  ├─ 第一步：获取用户列表
  │  └─ GET /admin/users
  │     └─ 返回 UserInfo[] (包含 tag_id)
  │
  ├─ 第二步：获取标签列表
  │  └─ GET /api/tag/list
  │     └─ 返回 TagInfo[] (包含 features)
  │
  └─ 第三步：在内存中关联
     └─ 对每个用户：
        ├─ 获取 tagId
        ├─ 在 tagList 中查找
        └─ 获取标签的 features
```

## 性能考虑

### 优化点

1. **缓存标签列表**

   - 使用 `useModel('tag')` 缓存在全局状态
   - 避免每个页面都重新请求

2. **批量加载**

   - 一次性加载所有标签：`pageSize: 100`
   - 避免分页请求

3. **内存查询**

   - 使用 `Array.find()` 在内存中查询
   - 不需要额外的 API 请求

4. **条件渲染**
   - 只在需要时计算权限
   - 避免不必要的计算

### 时间复杂度

```
用户列表显示标签：O(n * m)
  n = 用户数量
  m = 标签数量

例如：50 个用户 × 5 个标签 = 250 次查询
但由于是内存查询，速度非常快 (< 1ms)
```

## 扩展方案

### 方案 1: 添加权限列到表格

```typescript
{
  title: '权限',
  dataIndex: 'tagId',
  render: (_, record) => {
    const tag = tagList.find(t => t.id === record.tagId);
    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
        {tag?.features?.map((f, i) => (
          <Tag key={i} color="cyan" style={{ fontSize: 12 }}>
            {f}
          </Tag>
        ))}
      </div>
    );
  },
}
```

### 方案 2: 创建权限组件

```typescript
// src/components/PermissionTags/index.tsx
interface PermissionTagsProps {
  tagId?: number;
  tagList: TagInfo[];
}

const PermissionTags: React.FC<PermissionTagsProps> = ({ tagId, tagList }) => {
  const tag = tagList.find((t) => t.id === tagId);
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
      {tag?.features?.map((f, i) => (
        <Tag key={i} color="cyan">
          {f}
        </Tag>
      ))}
    </div>
  );
};

export default PermissionTags;
```

### 方案 3: 权限统计

```typescript
// 统计用户拥有的权限
const getPermissionStats = () => {
  const permissionMap = new Map<string, number>();

  tagList.forEach((tag) => {
    tag.features?.forEach((feature) => {
      permissionMap.set(
        feature,
        (permissionMap.get(feature) || 0) + tag.userCount || 0,
      );
    });
  });

  return Array.from(permissionMap.entries());
};
```

## 总结

权限显示的核心是通过 `tagId` 关联用户和标签，然后从标签的 `features` 字段获取权限列表。这种设计：

- ✅ 简洁高效
- ✅ 易于维护
- ✅ 支持动态更新
- ✅ 性能优良
- ✅ 易于扩展
