# React Best Practices Skill

## 触发词

- React 优化
- 性能优化
- React 最佳实践
- 组件优化
- 重渲染优化

## 核心规则

### 1. 消除不必要的重渲染

**规则：** 不要在组件内部定义组件

```tsx
// ❌ 错误
function Parent() {
  function Child() {
    return <div>Child</div>;
  }
  return <Child />;
}

// ✅ 正确
function Child() {
  return <div>Child</div>;
}

function Parent() {
  return <Child />;
}
```

### 2. 使用 useMemo 优化计算

**规则：** 仅在计算密集型操作使用 useMemo，简单表达式不需要

```tsx
// ❌ 错误 - 简单计算不需要 useMemo
const fullName = useMemo(
  () => `${firstName} ${lastName}`,
  [firstName, lastName],
);

// ✅ 正确 - 复杂计算使用 useMemo
const filteredData = useMemo(() => {
  return data.filter((item) => item.status === 'active').map(transformItem);
}, [data]);
```

### 3. 使用 useCallback 优化事件处理

**规则：** 传递给子组件的回调函数需要 useCallback

```tsx
// ✅ 正确
const handleClick = useCallback(() => {
  doSomething();
}, [doSomething]);

return <Child onClick={handleClick} />;
```

### 4. 避免水合不匹配

**规则：** 服务端渲染和客户端渲染内容必须一致

```tsx
// ❌ 错误 - 使用浏览器 API 导致不匹配
const [width, setWidth] = useState(window.innerWidth);

// ✅ 正确 - 使用 useEffect 获取客户端数据
const [width, setWidth] = useState(0);
useEffect(() => {
  setWidth(window.innerWidth);
}, []);
```

### 5. 使用 React 18 特性

**规则：** 使用 useTransition 处理非紧急更新

```tsx
const [isPending, startTransition] = useTransition();

const handleSearch = (query: string) => {
  startTransition(() => {
    setSearchResults(filterResults(query));
  });
};
```

### 6. 动态导入优化 Bundle

**规则：** 重型组件使用动态导入

```tsx
// ✅ 正确 - 按需加载
const HeavyChart = lazy(() => import('./HeavyChart'));

function Dashboard() {
  return (
    <Suspense fallback={<Loading />}>
      <HeavyChart data={data} />
    </Suspense>
  );
}
```

### 7. 避免 Barrel File 导入

**规则：** 直接从源文件导入，不要通过 index.ts 导入

```tsx
// ❌ 错误 - 通过 barrel file 导入
import { Button, Input, Form } from '@/components';

// ✅ 正确 - 直接导入
import Button from '@/components/Button';
import Input from '@/components/Input';
import Form from '@/components/Form';
```

### 8. 使用 React.memo 优化组件

**规则：** 纯展示组件使用 React.memo

```tsx
// ✅ 正确
const UserCard = React.memo(({ user }: { user: User }) => {
  return (
    <div>
      <h3>{user.name}</h3>
      <p>{user.email}</p>
    </div>
  );
});
```
