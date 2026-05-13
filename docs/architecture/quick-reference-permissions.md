# 权限显示快速参考

## 三行代码实现权限显示

### 1. 导入 tag model

```typescript
const { tagList, fetchTagList } = useModel('tag');
```

### 2. 加载标签列表

```typescript
useEffect(() => {
  fetchTagList({ current: 1, pageSize: 100 });
}, []);
```

### 3. 显示权限

```typescript
const tag = tagList.find((t) => t.id === tagId);
const permissions = tag?.features || [];
```

---

## 常用代码片段

### 获取用户的标签

```typescript
const tag = tagList.find((t) => t.id === coachInfo?.tagId);
```

### 获取用户的权限

```typescript
const permissions = tag?.features || [];
```

### 显示权限标签

```typescript
{
  permissions.map((permission, index) => (
    <Tag key={index} color="cyan">
      {permission}
    </Tag>
  ));
}
```

### 显示标签信息

```typescript
<Tag color={tag?.color}>{tag?.name}</Tag>
```

### 处理标签不存在

```typescript
if (!tag) {
  return <Tag color="#d9d9d9">已删除</Tag>;
}
```

### 处理标签禁用

```typescript
if (tag?.status === 0) {
  return (
    <Tag color={tag.color} style={{ opacity: 0.5 }}>
      {tag.name}
    </Tag>
  );
}
```

---

## 在不同页面中使用

### 用户列表页面

```typescript
// src/pages/User/List/index.tsx
import { useModel } from '@umijs/max';

const CoachList: React.FC = () => {
  const { tagList, fetchTagList } = useModel('tag');

  useEffect(() => {
    fetchTagList({ current: 1, pageSize: 100 });
  }, []);

  const columns: ProColumns<UserInfo>[] = [
    {
      title: '会员标签',
      render: (_, record) => {
        const tag = tagList.find(t => t.id === record.tagId);
        return <Tag color={tag?.color}>{tag?.name}</Tag>;
      },
    },
  ];

  return <ProTable columns={columns} ... />;
};
```

### 用户详情页面

```typescript
// src/pages/User/Detail/index.tsx
import { useModel } from '@umijs/max';

const CoachDetail: React.FC = () => {
  const { tagList, fetchTagList } = useModel('tag');
  const [coachInfo, setCoachInfo] = useState<UserInfo | null>(null);

  useEffect(() => {
    fetchTagList({ current: 1, pageSize: 100 });
  }, []);

  const getUserPermissions = () => {
    const tag = tagList.find((t) => t.id === coachInfo?.tagId);
    return tag?.features || [];
  };

  return (
    <div>
      <h3>会员标签</h3>
      <Tag color={tag?.color}>{tag?.name}</Tag>

      <h3>拥有权限</h3>
      {getUserPermissions().map((p, i) => (
        <Tag key={i} color="cyan">
          {p}
        </Tag>
      ))}
    </div>
  );
};
```

### 其他页面

```typescript
// 任何需要显示权限的页面都可以按照相同的方式实现
const { tagList, fetchTagList } = useModel('tag');

useEffect(() => {
  fetchTagList({ current: 1, pageSize: 100 });
}, []);

// 然后使用 tagList 查询权限
```

---

## 权限列表

| 标签名称     | 权限                                               |
| ------------ | -------------------------------------------------- |
| 基础问答功能 | 个人中心                                           |
| 核心教练     | 查看动作库、查看教案、教案导、会员中心、个人中心   |
| VIP 会员     | 查看动作库、查看游戏、视频学习、课程预约、个人中心 |
| 试用用户     | 查看动作库、查看游戏、视频学习                     |
| 普通会员     | 查看动作库、会员中心                               |

---

## 调试技巧

### 查看标签列表

```typescript
console.log('tagList:', tagList);
```

### 查看用户信息

```typescript
console.log('coachInfo:', coachInfo);
```

### 查看权限

```typescript
console.log('permissions:', getUserPermissions());
```

### 查看特定用户的标签

```typescript
const tag = tagList.find((t) => t.id === coachInfo?.tagId);
console.log('user tag:', tag);
```

---

## 常见错误

### ❌ 错误 1: 忘记加载标签列表

```typescript
// 错误
const tag = tagList.find((t) => t.id === tagId); // tagList 为空
```

### ✅ 正确做法

```typescript
useEffect(() => {
  fetchTagList({ current: 1, pageSize: 100 });
}, []);
```

### ❌ 错误 2: 直接访问 features

```typescript
// 错误
const permissions = tag.features; // 可能为 undefined
```

### ✅ 正确做法

```typescript
const permissions = tag?.features || [];
```

### ❌ 错误 3: 没有处理标签不存在的情况

```typescript
// 错误
<Tag color={tag.color}>{tag.name}</Tag> // tag 可能为 undefined
```

### ✅ 正确做法

```typescript
if (!tag) return <Tag>已删除</Tag>;
<Tag color={tag.color}>{tag.name}</Tag>;
```

---

## 性能优化

### 1. 使用 useMemo 缓存权限

```typescript
const permissions = useMemo(() => {
  const tag = tagList.find((t) => t.id === coachInfo?.tagId);
  return tag?.features || [];
}, [coachInfo?.tagId, tagList]);
```

### 2. 创建权限组件避免重复代码

```typescript
// src/components/PermissionTags/index.tsx
const PermissionTags: React.FC<{ tagId?: number }> = ({ tagId }) => {
  const { tagList } = useModel('tag');
  const tag = tagList.find((t) => t.id === tagId);
  return (
    <>
      {tag?.features?.map((p, i) => (
        <Tag key={i} color="cyan">
          {p}
        </Tag>
      ))}
    </>
  );
};
```

### 3. 批量加载标签

```typescript
// 一次性加载所有标签，避免分页
fetchTagList({ current: 1, pageSize: 100 });
```

---

## 相关文件

- 📄 `src/types/user.ts` - 类型定义
- 📄 `src/models/tag.ts` - Tag Model
- 📄 `src/pages/User/List/index.tsx` - 用户列表
- 📄 `src/pages/User/Detail/index.tsx` - 用户详情
- 📄 `mock/tag.ts` - Mock 数据
- 📚 `docs/architecture/user-permissions-display.md` - 详细文档
- 📚 `docs/architecture/permissions-implementation-flow.md` - 流程图

---

## 总结

权限显示的核心步骤：

1. **导入**: `const { tagList, fetchTagList } = useModel('tag');`
2. **加载**: `fetchTagList({ current: 1, pageSize: 100 });`
3. **查询**: `const tag = tagList.find(t => t.id === tagId);`
4. **显示**: `tag?.features?.map(f => <Tag>{f}</Tag>)`

就这么简单！🎉
