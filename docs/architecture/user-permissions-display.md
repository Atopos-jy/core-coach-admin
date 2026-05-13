# 用户权限显示实现指南

## 概述

本文档说明如何在用户列表和用户详情页面中显示用户的权限信息。权限通过用户关联的标签（Tag）来管理。

## 核心原理

### 数据关系

```
用户 (UserInfo)
  ├── tagId (会员标签ID)
  └── 标签 (TagInfo)
      ├── id
      ├── name (标签名称)
      ├── color (标签颜色)
      ├── features (权限列表) ← 这是权限信息
      └── status (标签状态)
```

### 权限获取流程

1. 获取用户信息 → 得到 `tagId`
2. 根据 `tagId` 在标签列表中查找对应标签
3. 从标签的 `features` 字段获取权限列表
4. 在 UI 中展示权限

## 实现方式

### 1. 用户列表页面 (List View)

**文件**: `src/pages/User/List/index.tsx`

#### 步骤 1: 导入 tag model

```typescript
const { tagList, fetchTagList } = useModel('tag');
```

#### 步骤 2: 初始化时加载标签列表

```typescript
useEffect(() => {
  fetchTagList({ current: 1, pageSize: 100 });
}, []);
```

#### 步骤 3: 在表格列中显示标签

```typescript
{
  title: '会员标签',
  dataIndex: 'tagId',
  width: 120,
  search: false,
  render: (_, record) => {
    if (!record.tagId) return '-';
    const tag = tagList.find((t) => t.id === record.tagId);

    // 标签已被删除
    if (!tag) {
      return (
        <Tag color="#d9d9d9" style={{ color: '#999' }}>
          已删除
        </Tag>
      );
    }

    // 标签已禁用
    if (tag.status === 0) {
      return (
        <Tag
          color={tag.color}
          style={{
            opacity: 0.5,
            filter: 'grayscale(50%)',
          }}
        >
          {tag.name}
        </Tag>
      );
    }

    // 正常标签
    return <Tag color={tag.color}>{tag.name}</Tag>;
  },
}
```

#### 步骤 4: 添加权限列（可选）

```typescript
{
  title: '权限',
  dataIndex: 'tagId',
  width: 200,
  search: false,
  render: (_, record) => {
    if (!record.tagId) return '-';
    const tag = tagList.find((t) => t.id === record.tagId);
    if (!tag || !tag.features) return '-';

    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
        {tag.features.map((feature, index) => (
          <Tag key={index} color="cyan" style={{ fontSize: 12 }}>
            {feature}
          </Tag>
        ))}
      </div>
    );
  },
}
```

### 2. 用户详情页面 (Detail View)

**文件**: `src/pages/User/Detail/index.tsx`

#### 步骤 1: 导入 tag model

```typescript
import { useModel, useNavigate, useParams } from '@umijs/max';

const { tagList, fetchTagList } = useModel('tag');
```

#### 步骤 2: 初始化时加载标签列表

```typescript
useEffect(() => {
  // 初始化时加载标签列表
  fetchTagList({ current: 1, pageSize: 100 });
}, []);
```

#### 步骤 3: 创建获取权限的辅助函数

```typescript
// 获取用户的权限列表
const getUserPermissions = () => {
  if (!coachInfo?.tagId) return [];
  const tag = tagList.find((t) => t.id === coachInfo.tagId);
  return tag?.features || [];
};
```

#### 步骤 4: 在详情页面中显示权限

```typescript
<ProCard title="会员标签与权限" style={{ marginTop: 16 }}>
  <Row gutter={[24, 24]}>
    {/* 会员标签 */}
    <Col xs={24} md={12}>
      <div className="flex items-start">
        <div className="flex-1">
          <div className="text-base font-semibold text-gray-900 mb-3">
            会员标签
          </div>
          {coachInfo?.tagId ? (
            (() => {
              const tag = tagList.find((t) => t.id === coachInfo.tagId);
              if (!tag) {
                return (
                  <Tag color="#d9d9d9" style={{ color: '#999' }}>
                    已删除
                  </Tag>
                );
              }
              return (
                <div>
                  <Tag
                    color={tag.color}
                    style={{
                      opacity: tag.status === 0 ? 0.5 : 1,
                      filter: tag.status === 0 ? 'grayscale(50%)' : 'none',
                    }}
                  >
                    {tag.name}
                  </Tag>
                  {tag.isDefault && (
                    <Tag color="blue" style={{ marginLeft: 8 }}>
                      默认标签
                    </Tag>
                  )}
                  {tag.status === 0 && (
                    <Tag color="red" style={{ marginLeft: 8 }}>
                      已禁用
                    </Tag>
                  )}
                </div>
              );
            })()
          ) : (
            <span className="text-gray-500">未设置标签</span>
          )}
        </div>
      </div>
    </Col>

    {/* 权限列表 */}
    <Col xs={24} md={12}>
      <div className="flex-1">
        <div className="text-base font-semibold text-gray-900 mb-3">
          拥有权限
        </div>
        {getUserPermissions().length > 0 ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {getUserPermissions().map((permission, index) => (
              <Tag key={index} color="cyan">
                {permission}
              </Tag>
            ))}
          </div>
        ) : (
          <span className="text-gray-500">
            {coachInfo?.tagId ? '该标签无权限' : '未设置标签，无权限'}
          </span>
        )}
      </div>
    </Col>
  </Row>
</ProCard>
```

## 权限列表示例

根据 mock 数据，不同标签拥有的权限如下：

### 基础问答功能（默认标签）

- 个人中心

### 核心教练

- 查看动作库
- 查看教案
- 教案导
- 会员中心
- 个人中心

### VIP 会员

- 查看动作库
- 查看游戏
- 视频学习
- 课程预约
- 个人中心

### 试用用户

- 查看动作库
- 查看游戏
- 视频学习

### 普通会员

- 查看动作库
- 会员中心

## 关键代码片段

### 查找标签

```typescript
const tag = tagList.find((t) => t.id === record.tagId);
```

### 获取权限

```typescript
const permissions = tag?.features || [];
```

### 处理标签不存在的情况

```typescript
if (!tag) {
  return <Tag color="#d9d9d9">已删除</Tag>;
}
```

### 处理标签禁用的情况

```typescript
if (tag.status === 0) {
  return (
    <Tag
      color={tag.color}
      style={{
        opacity: 0.5,
        filter: 'grayscale(50%)',
      }}
    >
      {tag.name}
    </Tag>
  );
}
```

## 性能优化

### 1. 缓存标签列表

使用 `useModel('tag')` 获取的 `tagList` 已经被缓存在全局状态中，避免重复请求。

### 2. 批量加载

在页面初始化时一次性加载所有标签：

```typescript
fetchTagList({ current: 1, pageSize: 100 });
```

### 3. 避免重复渲染

使用 `useEffect` 的依赖数组确保只在必要时重新加载：

```typescript
useEffect(() => {
  fetchTagList({ current: 1, pageSize: 100 });
}, []); // 空依赖数组，只在组件挂载时执行一次
```

## 常见问题

### Q: 如何在其他页面显示权限？

A: 按照相同的步骤：

1. 导入 `useModel('tag')`
2. 在 `useEffect` 中调用 `fetchTagList()`
3. 使用 `tagList.find()` 查找标签
4. 从标签的 `features` 获取权限

### Q: 如何动态更新权限？

A: 权限是通过标签的 `features` 字段定义的。要更新权限：

1. 编辑标签的 `features` 字段
2. 调用更新标签的 API
3. 重新加载标签列表：`fetchTagList()`

### Q: 如何处理标签被删除的情况？

A: 代码已经处理了这种情况：

```typescript
if (!tag) {
  return <Tag color="#d9d9d9">已删除</Tag>;
}
```

### Q: 权限列表为空时如何显示？

A: 代码已经处理了这种情况：

```typescript
{getUserPermissions().length > 0 ? (
  // 显示权限列表
) : (
  <span className="text-gray-500">该标签无权限</span>
)}
```

## 相关文件

- `src/types/user.ts` - UserInfo 和 TagInfo 类型定义
- `src/models/tag.ts` - 标签全局状态管理
- `src/pages/User/List/index.tsx` - 用户列表页面
- `src/pages/User/Detail/index.tsx` - 用户详情页面
- `mock/tag.ts` - 标签 mock 数据
- `docs/architecture/default-tag-design.md` - 默认标签设计文档

## 总结

通过以下三个步骤，可以在任何页面显示用户的权限：

1. **导入 tag model**: `const { tagList, fetchTagList } = useModel('tag');`
2. **加载标签列表**: `fetchTagList({ current: 1, pageSize: 100 });`
3. **查找并显示权限**: `const tag = tagList.find(t => t.id === tagId); tag?.features`

这种方式充分利用了全局状态管理，避免了重复请求，提高了应用性能。
