# React Admin 测试用例文档

> 基于项目真实代码功能编写，覆盖认证系统、权限管理、API 请求层、业务页面、工具函数等全部模块。

---

## 一、用户认证系统

### 1.1 账号密码登录

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| AUTH-001 | 正常账号密码登录 | 已注册管理员账号 | 1. 访问 `/login`<br>2. 切换到账号密码登录<br>3. 输入正确账号、密码、图形验证码<br>4. 点击登录 | 登录成功，跳转 `/dashboard`，localStorage 写入 accessToken、refreshToken、sessionId、userInfo |
| AUTH-002 | 密码错误登录 | 已注册管理员账号 | 1. 输入正确账号<br>2. 输入错误密码<br>3. 输入正确验证码<br>4. 点击登录 | 登录失败，提示"用户名或密码错误"（业务码 1001），验证码自动刷新 |
| AUTH-003 | 验证码错误登录 | 已注册管理员账号 | 1. 输入正确账号密码<br>2. 输入错误验证码<br>3. 点击登录 | 登录失败，提示"验证码错误"（业务码 1003），验证码自动刷新 |
| AUTH-004 | 空字段提交 | 无 | 1. 不输入任何内容<br>2. 点击登录 | 表单校验提示必填项，不发起请求 |
| AUTH-005 | 记住我功能 | 已注册管理员账号 | 1. 勾选"记住我"<br>2. 正常登录成功 | localStorage 写入 `rememberedUsername`，值为当前账号 |
| AUTH-006 | 不勾选记住我 | localStorage 已有 rememberedUsername | 1. 不勾选"记住我"<br>2. 正常登录成功 | localStorage 中 `rememberedUsername` 被移除 |
| AUTH-007 | 登录失败后验证码刷新 | 无 | 1. 输入错误密码<br>2. 点击登录 | 登录失败后自动调用 `getCaptcha()` 刷新验证码图片 |

### 1.2 邮箱验证码登录

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| AUTH-008 | 发送邮箱验证码 | 无 | 1. 切换到邮箱登录<br>2. 输入邮箱地址<br>3. 点击发送验证码 | 调用 `POST /admin/auth/send-captcha`，提示发送成功，按钮进入倒计时 |
| AUTH-009 | 邮箱验证码登录成功 | 邮箱已注册 | 1. 输入正确邮箱和验证码<br>2. 点击登录 | 调用 `POST /admin/auth/email_login`，登录成功跳转 `/dashboard` |
| AUTH-010 | 邮箱验证码错误 | 无 | 1. 输入邮箱<br>2. 输入错误验证码<br>3. 点击登录 | 登录失败，提示验证码错误 |

### 1.3 Token 管理机制

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| AUTH-011 | 登录后 Token 存储 | 登录成功 | 检查 localStorage | `accessToken`、`refreshToken`、`accessTokenExpiresAt`、`refreshTokenExpiresAt`、`sessionId` 均已写入 |
| AUTH-012 | 主动刷新 Token | 已登录，accessToken 即将过期（<5 分钟） | 等待 `checkAndRefresh` 定时器触发（每 60 秒检查一次） | 自动调用 `POST /admin/auth/refresh`，新 Token 写入 localStorage |
| AUTH-013 | 被动刷新 Token（401 响应） | 已登录，accessToken 已过期 | 发起任意 API 请求，后端返回 401 | 拦截器自动调用刷新接口，用新 Token 重试原请求，用户无感知 |
| AUTH-014 | 并发请求时 Token 刷新队列 | accessToken 已过期 | 同时发起 3 个 API 请求，均收到 401 | 仅触发一次刷新请求，3 个请求排队等待，刷新后全部重试成功 |
| AUTH-015 | refreshToken 过期 | refreshToken 已过期 | 触发 Token 刷新 | 刷新失败，清除所有认证信息，跳转 `/login` |
| AUTH-016 | 无 refreshToken 时 401 处理 | localStorage 无 refreshToken | API 返回 401 | 不尝试刷新，直接 `redirectToLogin()` 跳转登录页 |

### 1.4 退出登录

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| AUTH-017 | 正常退出登录 | 已登录 | 点击顶部栏用户下拉 -> 退出登录 | 1. 调用 `POST /admin/auth/logout`<br>2. 停止 Token 刷新定时器<br>3. 清除 localStorage 中所有认证数据<br>4. 跳转 `/login`<br>5. 提示"已退出登录" |
| AUTH-018 | 退出 API 失败时本地清理 | 已登录，后端不可用 | 触发退出登录 | 即使 API 失败，仍清除本地认证数据并跳转登录页（`finally` 保证执行） |

### 1.5 路由守卫

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| AUTH-019 | 未登录访问受保护路由 | localStorage 无 accessToken | 直接访问 `/dashboard` | `getInitialState()` 检测未登录，跳转 `/login` |
| AUTH-020 | 未登录访问白名单路由 | localStorage 无 accessToken | 直接访问 `/login`、`/403`、`/404`、`/500` | 正常显示对应页面，不跳转 |
| AUTH-021 | 已登录访问 `/login` | 已登录状态 | 直接访问 `/login` | `onRouteChange()` 检测已登录，自动跳转 `/dashboard` |
| AUTH-022 | 路由切换时实时检查登录状态 | 已登录但 Token 刚过期 | 从当前页面切换到其他路由 | `onRouteChange()` 检测 `isLoggedIn()` 为 false，跳转 `/login` |

### 1.6 忘记密码

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| AUTH-023 | 忘记密码完整流程 | 无 | 1. 登录页点击"忘记密码"<br>2. 输入邮箱<br>3. 发送验证码<br>4. 输入验证码和新密码<br>5. 提交 | 调用 `POST /admin/auth/reset-password`，重置成功后可使用新密码登录 |
| AUTH-024 | 忘记密码表单校验 | 无 | 不输入任何内容直接提交 | 各字段校验提示：邮箱格式、验证码必填、密码长度等 |

---

## 二、权限管理系统

### 2.1 权限钩子 (access.ts)

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| PERM-001 | hasPermission 判断 - 有权限 | userInfo.permissions 包含 `admin:user:update` | 调用 `hasPermission('admin:user:update')` | 返回 `true` |
| PERM-002 | hasPermission 判断 - 无权限 | userInfo.permissions 不包含 `admin:user:delete` | 调用 `hasPermission('admin:user:delete')` | 返回 `false` |
| PERM-003 | userInfo 为空时降级 | localStorage 无 userInfo | 调用 `useAccess()` | `permissionSet` 为空 Set，`hasPermission()` 始终返回 `false` |
| PERM-004 | permissions 数组为空 | userInfo 存在但 permissions 为空数组 | 调用 `hasPermission('any:key')` | 返回 `false` |

### 2.2 页面按钮权限控制

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| PERM-005 | 用户管理 - 编辑按钮 | 账号有 `admin:user:update` 权限 | 进入用户列表页 | 编辑按钮可见可点击 |
| PERM-006 | 用户管理 - 无编辑权限 | 账号无 `admin:user:update` 权限 | 进入用户列表页 | 编辑按钮不渲染 |
| PERM-007 | 用户管理 - 删除按钮 | 账号有 `admin:user:delete` 权限 | 进入用户列表页 | 删除按钮可见 |
| PERM-008 | 用户管理 - 状态开关 | 账号有 `admin:user:status` 权限 | 进入用户列表页 | 状态 Switch 可操作 |
| PERM-009 | 标签管理 - 各操作按钮 | 有/无 `admin:tag:update/delete/status/transfer` 权限 | 进入标签列表页 | 对应按钮按权限显示/隐藏 |
| PERM-010 | 游戏管理 - 收藏/删除/导出 | 有/无对应权限 | 进入游戏列表页 | 按钮按权限条件渲染 |
| PERM-011 | 系统设置 - 管理员管理 | 有/无 `admin:admin:update/delete` 权限 | 进入管理员管理页 | 按钮按权限显示/隐藏 |

### 2.3 角色权限分配

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| PERM-012 | 分配菜单权限 | 有 `admin:role:assign` 权限 | 1. 角色管理 -> 分配权限<br>2. 左侧勾选菜单权限<br>3. 保存 | 角色关联的菜单权限更新 |
| PERM-013 | 分配 API 权限 | 有 `admin:role:assign` 权限 | 1. 角色管理 -> 分配权限<br>2. 右侧勾选 API 权限<br>3. 保存 | 角色关联的 API 权限更新 |
| PERM-014 | 全选/反选/清空操作 | 权限配置弹窗已打开 | 1. 点击"全选"<br>2. 点击"清空"<br>3. 点击"反选" | 全选：所有权限勾选<br>清空：所有权限取消<br>反选：已选取消、未选勾选 |

### 2.4 权限依赖自动补充

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| PERM-015 | 操作权限自动补充列表权限 | 权限配置弹窗 | 勾选 `admin:user:update` 权限并保存 | 自动补充 `admin:user:list` 权限 |
| PERM-016 | 删除权限自动补充列表权限 | 无 | 勾选 `admin:tag:delete` 并保存 | 自动补充 `admin:tag:list` |
| PERM-017 | 多个操作权限依赖同一列表权限 | 无 | 同时勾选 `admin:user:detail` 和 `admin:user:delete` | `admin:user:list` 仅补充一次（Set 去重） |
| PERM-018 | fillPermissionDeps 基于 key 补充 | 无 | 调用 `fillPermissionDeps(['admin:game:detail', 'admin:game:export'])` | 返回结果包含 `admin:game:list` |
| PERM-019 | fillPermissionDepsByIds 基于 ID 补充 | 有完整的 permissionList | 传入角色权限 ID 列表调用 | 自动补充依赖权限的 ID |

### 2.5 403 无权限处理

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| PERM-020 | API 返回 403（业务码） | 已登录但无权限 | 调用无权限的 API，后端返回 code=403 | 提示"无权限访问该资源"，跳转 `/403` 页面 |
| PERM-021 | HTTP 403 响应 | 已登录但无权限 | API 返回 HTTP 403 | 同上，跳转 `/403` 页面 |
| PERM-022 | `/403` 页面显示 | 无 | 访问 `/403` | 显示无权限提示页面 |

---

## 三、API 请求层

### 3.1 请求拦截器

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| API-001 | Token 自动注入 | 已登录，localStorage 有 accessToken | 发起任意 API 请求 | 请求头自动添加 `Authorization: Bearer <token>` |
| API-002 | 无 Token 时请求 | localStorage 无 accessToken | 发起 API 请求 | 请求头不包含 Authorization 字段 |

### 3.2 响应拦截器 - 成功处理

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| API-003 | 业务码 200 成功 | 无 | API 返回 `{ code: 200, data: {...}, success: true }` | 正常返回 response，http.ts 自动解包 data |
| API-004 | 业务码 0 成功 | 无 | API 返回 `{ code: 0, data: {...} }` | 同上，兼容 code=0 的成功响应 |

### 3.3 响应拦截器 - 错误处理

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| API-005 | 业务码 401 + 有 refreshToken | 已登录 | API 返回 code=401 | 自动刷新 Token 并重试请求 |
| API-006 | 业务码 401 + 无 refreshToken | refreshToken 已清除 | API 返回 code=401 | 不刷新，请求 reject |
| API-007 | 业务码 403 | 已登录 | API 返回 code=403 | 提示无权限，跳转 `/403` |
| API-008 | 业务码 500 | 已登录 | API 返回 code=500 | 提示服务器错误，跳转 `/500` |
| API-009 | HTTP 401 + 有 refreshToken | 已登录 | HTTP 状态码 401 | 自动刷新 Token 并重试 |
| API-010 | HTTP 401 + 无 refreshToken | 无 refreshToken | HTTP 状态码 401 | `redirectToLogin()` 跳转登录页，reject `AUTH_REDIRECT` |
| API-011 | HTTP 403 | 已登录 | HTTP 状态码 403 | 提示无权限，跳转 `/403` |
| API-012 | HTTP 500 | 已登录 | HTTP 状态码 500 | 提示服务器错误，跳转 `/500` |
| API-013 | 后端返回 message | 无 | API 返回 `{ message: "自定义错误" }` | 提示"自定义错误" |
| API-014 | 请求超时 | 网络慢 | API 响应超过 10 秒 | 提示"请求超时，请稍后重试" |
| API-015 | 网络断开 | 无网络连接 | 发起 API 请求 | 提示"网络连接失败，请检查网络" |
| API-016 | 网络异常 | 有网络但服务不可达 | 发起 API 请求 | 提示"网络异常，请稍后重试" |

### 3.4 文件上传与下载

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| API-017 | 文件上传 | 无 | 调用 `http.upload('/path', file)` | 正确发送 multipart/form-data 请求 |
| API-018 | 文件下载 | 无 | 调用 `http.download('/path')` | 返回 blob，浏览器触发文件下载 |
| API-019 | blob 响应直接返回 | 无 | 请求配置 `responseType: 'blob'` | 响应拦截器跳过业务码判断，直接返回 response |

### 3.5 HTTP 工具类

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| API-020 | http.get 解包 data | 无 | 调用 `http.get('/path')` | 返回 `response.data`（已解包 ApiResponse） |
| API-021 | http.post 解包 data | 无 | 调用 `http.post('/path', body)` | 同上 |
| API-022 | http.getPage 分页请求 | 无 | 调用 `http.getPage('/path', { page: 1, page_size: 10 })` | 正确拼接分页参数 |
| API-023 | http.getRaw 不解包 | 无 | 调用 `http.getRaw('/path')` | 返回完整 ApiResponse（含 code/message） |

---

## 四、业务页面测试

### 4.1 数据看板 (Dashboard)

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| PAGE-001 | 看板数据加载 | 已登录 | 访问 `/dashboard` | 显示 4 个统计卡片（教练总数、今日活跃、付费会员、新增用户）+ 最新动态时间线 |
| PAGE-002 | 快捷入口跳转 | 已登录 | 点击快捷入口中的"用户管理" | 跳转到 `/user` 页面 |
| PAGE-003 | 快捷入口权限控制 | 账号无 `admin:user:list` 权限 | 查看快捷入口 | "用户管理"入口不显示或不可点击 |

### 4.2 用户管理

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| PAGE-004 | 用户列表加载 | 有 `admin:user:list` 权限 | 访问 `/user` | ProTable 加载用户列表，显示分页 |
| PAGE-005 | 用户搜索 | 用户列表已加载 | 输入关键词搜索 | 列表按条件筛选 |
| PAGE-006 | 编辑用户 | 有 `admin:user:update` 权限 | 1. 点击编辑按钮<br>2. 修改会员标签/最大设备数<br>3. 保存 | 弹窗显示，保存成功后列表刷新 |
| PAGE-007 | 删除用户 | 有 `admin:user:delete` 权限 | 点击删除按钮并确认 | 调用删除 API，列表刷新 |
| PAGE-008 | 状态切换 | 有 `admin:user:status` 权限 | 点击状态 Switch | 调用状态更新 API，UI 切换 |
| PAGE-009 | 批量修改权限状态 | 有 `admin:user:status` 权限 | 1. 勾选多个用户<br>2. 批量操作 | 调用批量状态更新 API |
| PAGE-010 | 用户详情页 | 有 `admin:user:detail` 权限 | 点击用户进入 `/user/detail/:id` | 显示个人资料 + 操作日志表格 |

### 4.3 会员等级管理 (标签)

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| PAGE-011 | 标签列表加载 | 有 `admin:tag:list` 权限 | 访问 `/tag` | 显示标签列表（名称/标识/颜色/绑定功能/状态/关联用户数） |
| PAGE-012 | 新建标签 | 有 `admin:tag:create` 权限 | 1. 点击新建<br>2. 填写名称、标识、颜色、绑定功能<br>3. 保存 | 创建成功，列表刷新 |
| PAGE-013 | 编辑标签 | 有 `admin:tag:update` 权限 | 点击编辑，修改信息后保存 | 更新成功，列表刷新 |
| PAGE-014 | 删除标签 - 直接删除 | 有 `admin:tag:delete` 权限，标签无关联用户 | 点击删除 -> 确认 | 标签删除，列表刷新 |
| PAGE-015 | 删除标签 - 迁移用户后删除 | 有 `admin:tag:delete` 权限，标签有关联用户 | 1. 点击删除<br>2. 选择迁移目标标签<br>3. 确认迁移并删除 | 用户迁移到目标标签，原标签删除 |
| PAGE-016 | 标签状态切换 | 有 `admin:tag:status` 权限 | 点击状态 Switch | 状态更新，列表刷新 |
| PAGE-017 | 一键转移 | 有 `admin:tag:transfer` 权限 | 选择源标签和目标标签，执行转移 | 用户从源标签转移到目标标签 |

### 4.4 小程序技能管理

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| PAGE-018 | 双 Tab 切换 | 有 `admin:flow:list` 权限 | 访问 `/skill`，切换"问答页面技能"和"创作页面技能" | 两个 Tab 正确切换，各自显示对应列表 |
| PAGE-019 | 新建问答技能 | 有 `admin:flow:create` 权限 | 1. 切换到问答 Tab<br>2. 点击新建<br>3. 填写表单<br>4. 保存 | 创建成功，列表刷新 |
| PAGE-020 | 编辑技能 | 有 `admin:flow:update` 权限 | 点击编辑，修改后保存 | 更新成功 |
| PAGE-021 | 删除技能 | 有 `admin:flow:delete` 权限 | 点击删除并确认 | 删除成功 |
| PAGE-022 | 技能状态切换 | 有 `admin:flow:status` 权限 | 点击状态 Switch | 状态更新 |

### 4.5 动作库管理

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| PAGE-023 | 动作列表加载 | 有 `admin:action:list` 权限 | 访问 `/action` | 显示动作列表（名称/图片/二维码/状态/创建时间） |
| PAGE-024 | 新建动作 | 有 `admin:action:create` 权限 | 新建动作，上传图片，保存 | 创建成功 |
| PAGE-025 | 编辑动作 | 有 `admin:action:update` 权限 | 编辑动作信息，保存 | 更新成功 |
| PAGE-026 | 删除动作 | 有 `admin:action:delete` 权限 | 删除动作并确认 | 删除成功 |

### 4.6 游戏管理

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| PAGE-027 | 游戏列表加载 | 有 `admin:game:list` 权限 | 访问 `/game/list` | 显示游戏方案列表 |
| PAGE-028 | 游戏搜索筛选 | 有 `admin:game:list` 权限 | 输入搜索条件 | 列表按条件筛选 |
| PAGE-029 | 查看游戏详情 | 有 `admin:game:detail` 权限 | 点击游戏进入详情页 | 显示基础信息/活动空间/前期准备/游戏轮次/白话稿/背景音乐/原始内容 |
| PAGE-030 | 收藏游戏 | 有 `admin:game:favorite` 权限 | 点击收藏按钮 | 游戏加入管理员收藏 |
| PAGE-031 | 批量收藏 | 有 `admin:game:favorite` 权限 | 勾选多个游戏，批量收藏 | 批量收藏成功 |
| PAGE-032 | 删除游戏 | 有 `admin:game:delete` 权限 | 删除游戏并确认 | 删除成功 |
| PAGE-033 | 批量删除游戏 | 有 `admin:game:delete` 权限 | 勾选多个游戏，批量删除 | 批量删除成功 |
| PAGE-034 | 导出游戏列表 | 有 `admin:game:export` 权限 | 点击导出 | 下载 Excel 文件 |
| PAGE-035 | 管理员收藏列表 | 有 `admin:game-favorite:list` 权限 | 访问 `/game/admin` | 显示管理员收藏列表 |
| PAGE-036 | 删除收藏 | 有 `admin:game-favorite:delete` 权限 | 删除收藏并确认 | 收藏删除成功 |
| PAGE-037 | 批量删除收藏 | 有 `admin:game-favorite:batch-delete` 权限 | 勾选多个，批量删除 | 批量删除成功 |
| PAGE-038 | 导出收藏列表 | 有 `admin:game-favorite:export` 权限 | 点击导出 | 下载 Excel 文件 |
| PAGE-039 | 游戏类型管理 | 有 `admin:game-property:list` 权限 | 访问 `/game/property` | 显示游戏类型列表（名称/标识/描述/状态） |
| PAGE-040 | 游戏类型 CRUD | 有对应权限 | 新建/编辑/删除游戏类型 | 操作成功，列表刷新 |

### 4.7 音乐管理

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| PAGE-041 | 音乐列表加载 | 有 `admin:music:list` 权限 | 访问 `/music` | 显示音乐列表（名称/时长/状态/试听） |
| PAGE-042 | 上传音乐 | 有 `admin:music:create` 权限 | 1. 点击新增<br>2. 上传音频文件<br>3. 填写信息<br>4. 保存 | 上传成功，列表刷新 |
| PAGE-043 | 编辑音乐 | 有 `admin:music:update` 权限 | 编辑音乐信息，保存 | 更新成功 |
| PAGE-044 | 删除音乐 | 有 `admin:music:delete` 权限 | 删除音乐并确认 | 删除成功 |
| PAGE-045 | 音乐状态切换 | 有 `admin:music:status` 权限 | 点击状态 Switch | 状态更新 |
| PAGE-046 | 音乐试听 | 音乐已上传 | 点击试听按钮 | 播放音频 |

### 4.8 操作日志

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| PAGE-047 | 日志列表加载 | 有 `admin:log:list` 权限 | 访问 `/log` | 显示操作日志列表 |
| PAGE-048 | 日志搜索筛选 | 有 `admin:log:list` 权限 | 输入搜索条件（时间范围/操作类型等） | 列表按条件筛选 |
| PAGE-049 | 导出全部日志 | 有 `admin:log:export` 权限 | 点击"导出全部" | 下载包含全部日志的 Excel 文件 |
| PAGE-050 | 导出选中日志 | 有 `admin:log:export` 权限 | 1. 勾选部分日志<br>2. 点击"导出选中" | 下载包含选中日志的 Excel 文件 |

### 4.9 个人中心

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| PAGE-051 | 个人信息展示 | 已登录 | 访问 `/profile` | 显示当前用户头像、昵称、邮箱等信息 |
| PAGE-052 | 修改头像 | 已登录 | 1. 点击头像上传<br>2. 选择图片<br>3. 上传 | 调用头像上传 API，头像更新 |
| PAGE-053 | 修改昵称 | 已登录 | 1. 点击修改昵称<br>2. 输入新昵称<br>3. 保存 | 调用修改昵称 API，昵称更新 |
| PAGE-054 | 修改邮箱 | 已登录 | 1. 点击修改邮箱<br>2. 输入新邮箱和验证码<br>3. 保存 | 调用修改邮箱 API，邮箱更新 |
| PAGE-055 | 修改密码 | 已登录 | 1. 点击修改密码<br>2. 输入旧密码和新密码<br>3. 保存 | 调用修改密码 API，提示修改成功 |
| PAGE-056 | 消息通知列表 | 已登录 | 查看消息通知 | 显示通知列表，支持已读操作 |

### 4.10 系统设置 - 管理员管理

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| PAGE-057 | 管理员列表加载 | 有 `admin:admin:list` 权限 | 访问 `/settings/admin` | 显示管理员列表 |
| PAGE-058 | 新建管理员 | 有 `admin:admin:create` 权限 | 1. 点击新增<br>2. 填写账号/密码/角色等<br>3. 保存 | 创建成功，列表刷新 |
| PAGE-059 | 编辑管理员 | 有 `admin:admin:update` 权限 | 编辑管理员信息，保存 | 更新成功 |
| PAGE-060 | 删除管理员 | 有 `admin:admin:delete` 权限 | 删除管理员并确认 | 删除成功 |
| PAGE-061 | 重置管理员密码 | 有 `admin:admin:reset-password` 权限 | 点击重置密码 | 密码重置为默认值 |
| PAGE-062 | 管理员状态切换 | 有 `admin:admin:status` 权限 | 点击状态 Switch | 状态更新 |

### 4.11 系统设置 - 角色管理

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| PAGE-063 | 角色列表加载 | 有 `admin:role:list` 权限 | 访问 `/settings/role` | 显示角色列表 |
| PAGE-064 | 新建角色 | 有 `admin:role:create` 权限 | 新建角色，填写名称/描述，保存 | 创建成功 |
| PAGE-065 | 编辑角色 | 有 `admin:role:update` 权限 | 编辑角色信息，保存 | 更新成功 |
| PAGE-066 | 删除角色 | 有 `admin:role:delete` 权限 | 删除角色并确认 | 删除成功 |
| PAGE-067 | 角色状态切换 | 有 `admin:role:status` 权限 | 点击状态 Switch | 状态更新 |
| PAGE-068 | 分配角色权限 | 有 `admin:role:assign` 权限 | 打开权限配置弹窗，勾选菜单和 API 权限，保存 | 权限分配成功，自动补充依赖权限 |

### 4.12 系统设置 - 菜单管理

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| PAGE-069 | 菜单树加载 | 有 `admin:menu:list` 权限 | 访问 `/settings/menu` | 显示树形菜单列表 |
| PAGE-070 | 新建菜单 | 有 `admin:menu:create` 权限 | 新建菜单（选择父级/填写名称/路径/图标等），保存 | 创建成功 |
| PAGE-071 | 编辑菜单 | 有 `admin:menu:update` 权限 | 编辑菜单信息，保存 | 更新成功 |
| PAGE-072 | 删除菜单 | 有 `admin:menu:delete` 权限 | 删除菜单并确认 | 删除成功 |
| PAGE-073 | 菜单排序 | 有 `admin:menu:sort` 权限 | 拖拽菜单调整顺序 | 调用排序 API，顺序更新 |
| PAGE-074 | 菜单状态切换 | 有 `admin:menu:status` 权限 | 点击状态 Switch | 状态更新 |

### 4.13 系统设置 - API 权限管理

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| PAGE-075 | API 权限列表加载 | 有 `admin:permission:list` 权限 | 访问 `/settings/api-permission` | 左侧显示菜单树，右侧显示权限列表 |
| PAGE-076 | 按菜单筛选权限 | 有 `admin:permission:list` 权限 | 点击左侧菜单节点 | 右侧列表按菜单筛选 |
| PAGE-077 | 新建 API 权限 | 有 `admin:permission:create` 权限 | 新建权限（名称/key/HTTP 方法/路径/菜单），保存 | 创建成功 |
| PAGE-078 | 编辑 API 权限 | 有 `admin:permission:update` 权限 | 编辑权限信息，保存 | 更新成功 |
| PAGE-079 | 删除 API 权限 | 有 `admin:permission:delete` 权限 | 删除权限并确认 | 删除成功 |

### 4.14 异常页面

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| PAGE-080 | 403 页面 | 无 | 访问 `/403` | 显示无权限提示，提供返回首页链接 |
| PAGE-081 | 404 页面 | 无 | 访问不存在的路由 | 显示页面不存在提示 |
| PAGE-082 | 500 页面 | 无 | 访问 `/500` | 显示服务器错误提示 |

---

## 五、公共组件测试

### 5.1 Logo 组件

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| COMP-001 | Logo 展开显示 | 侧边栏展开 | 查看侧边栏顶部 | 显示 Logo 图片 + 标题文字 |
| COMP-002 | Logo 折叠显示 | 侧边栏折叠 | 点击折叠按钮 | 仅显示 Logo 图片，隐藏标题 |

### 5.2 HeaderActions 组件

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| COMP-003 | 面包屑导航 | 已登录，访问子页面 | 查看顶部面包屑 | 显示当前页面路径 |
| COMP-004 | 全屏切换 | 已登录 | 点击全屏按钮 | 页面进入/退出全屏模式 |
| COMP-005 | 通知下拉 | 已登录，有未读通知 | 点击通知图标 | 显示通知列表，显示未读数 |
| COMP-006 | 用户下拉菜单 | 已登录 | 点击用户头像 | 显示下拉菜单（个人中心/退出登录） |
| COMP-007 | 跳转个人中心 | 已登录 | 用户下拉 -> 个人中心 | 跳转 `/profile` |
| COMP-008 | 多标签页管理 | 已登录 | 访问多个页面 | 顶部显示已访问页面的标签页，支持切换和关闭 |

### 5.3 TagSelector 组件

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| COMP-009 | 标签选择器 - 单选 | 有启用的标签 | 点击选择一个标签 | 标签被选中 |
| COMP-010 | 标签选择器 - 取消选中 | 已选中一个标签 | 再次点击已选中的标签 | 标签取消选中 |
| COMP-011 | 仅显示启用标签 | 有启用和禁用的标签 | 打开标签选择器 | 只显示启用状态的标签 |
| COMP-012 | 排除指定标签 | 配置了 excludeIds | 打开标签选择器 | 被排除的标签不显示 |

---

## 六、全局状态管理 (Models) 测试

### 6.1 用户 Model

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| MODEL-001 | 获取用户列表 | 有权限 | 调用 model 的获取列表方法 | 返回用户列表数据 |
| MODEL-002 | 批量状态更新 | 有权限 | 调用批量状态更新方法 | API 调用成功，列表刷新 |

### 6.2 角色 Model

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| MODEL-003 | 角色列表缓存 | 无 | 两次调用获取角色列表 | 第二次从缓存读取，不重复请求 |
| MODEL-004 | 刷新角色缓存 | 角色列表已缓存 | 调用刷新方法 | 重新请求 API，更新缓存 |

### 6.3 菜单 Model

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| MODEL-005 | 菜单树转 Tree 数据 | 有菜单数据 | 调用转换方法 | 后端菜单格式正确转换为 Ant Design Tree 数据格式 |
| MODEL-006 | 菜单搜索过滤 | 有菜单数据 | 输入搜索关键词 | 菜单树按关键词过滤 |

### 6.4 通知 Model

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| MODEL-007 | 获取通知列表 | 已登录 | 调用获取通知方法 | 返回通知列表 |
| MODEL-008 | 标记已读 | 有未读通知 | 调用已读方法 | 通知标记为已读，未读数减少 |
| MODEL-009 | 清除通知 | 有通知 | 调用清除方法 | 通知被清除 |
| MODEL-010 | 未读计数 | 有未读通知 | 查看未读计数 | 返回正确的未读数量 |

### 6.5 标签页 Model

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| MODEL-011 | 添加标签页 | 已登录 | 访问新页面 | 标签页自动添加 |
| MODEL-012 | 关闭其他标签页 | 有多个标签页 | 调用关闭其他方法 | 仅保留当前标签页 |
| MODEL-013 | 关闭全部标签页 | 有多个标签页 | 调用关闭全部方法 | 所有标签页关闭 |

---

## 七、工具函数测试

### 7.1 storage.ts

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| UTIL-001 | setAccessToken / getAccessToken | 无 | 设置 Token 后读取 | 读取值与设置值一致 |
| UTIL-002 | setRefreshToken / getRefreshToken | 无 | 设置 Token 后读取 | 读取值与设置值一致 |
| UTIL-003 | setUserInfo / getUserInfo | 无 | 设置用户信息后读取 | JSON 序列化/反序列化正确，数据完整 |
| UTIL-004 | removeTokens | Token 已存储 | 调用 removeTokens | accessToken、refreshToken 及过期时间全部清除 |
| UTIL-005 | removeUserInfo | userInfo 已存储 | 调用 removeUserInfo | userInfo 和 sessionId 全部清除 |
| UTIL-006 | getUserInfo 解析异常 | localStorage 中 userInfo 为非法 JSON | 调用 getUserInfo | 不抛异常，返回 null |

### 7.2 auth.ts

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| UTIL-007 | setTokens 存储过期时间 | 无 | 调用 `setTokens(at, rt, 30, 7)` | `accessTokenExpiresAt` 约为 `Date.now() + 30*60*1000`<br>`refreshTokenExpiresAt` 约为 `Date.now() + 7*24*60*60*1000` |
| UTIL-008 | isAccessTokenExpired - 已过期 | accessTokenExpiresAt < Date.now() | 调用 `isAccessTokenExpired()` | 返回 `true` |
| UTIL-009 | isAccessTokenExpired - 未过期 | accessTokenExpiresAt > Date.now() | 调用 `isAccessTokenExpired()` | 返回 `false` |
| UTIL-010 | isAccessTokenExpired - 无过期时间 | accessTokenExpiresAt 不存在 | 调用 `isAccessTokenExpired()` | 返回 `false` |
| UTIL-011 | isAccessTokenExpiringSoon - 即将过期 | 距过期 < 5 分钟 | 调用 `isAccessTokenExpiringSoon()` | 返回 `true` |
| UTIL-012 | isAccessTokenExpiringSoon - 不会很快过期 | 距过期 > 5 分钟 | 调用 `isAccessTokenExpiringSoon()` | 返回 `false` |
| UTIL-013 | isRefreshTokenExpired - 已过期 | refreshTokenExpiresAt < Date.now() | 调用 `isRefreshTokenExpired()` | 返回 `true` |
| UTIL-014 | isRefreshTokenExpired - 无过期时间 | refreshTokenExpiresAt 不存在 | 调用 `isRefreshTokenExpired()` | 返回 `true`（默认过期） |
| UTIL-015 | isLoggedIn - 已登录且未过期 | 有 accessToken 且未过期 | 调用 `isLoggedIn()` | 返回 `true` |
| UTIL-016 | isLoggedIn - 无 Token | 无 accessToken | 调用 `isLoggedIn()` | 返回 `false` |
| UTIL-017 | isLoggedIn - Token 已过期 | 有 accessToken 但已过期 | 调用 `isLoggedIn()` | 返回 `false` |
| UTIL-018 | clearAuth | 认证数据已存储 | 调用 `clearAuth()` | 所有 Token 和用户信息从 localStorage 清除 |
| UTIL-019 | redirectToLogin | 已登录 | 调用 `redirectToLogin()` | 清除认证数据，跳转 `/login` |
| UTIL-020 | startTokenRefresher 重复调用 | 定时器已启动 | 再次调用 `startTokenRefresher()` | 不创建新定时器（`if (refresherTimer) return`） |
| UTIL-021 | stopTokenRefresher | 定时器已启动 | 调用 `stopTokenRefresher()` | 定时器清除，`isRefreshing` 重置为 false |

### 7.3 error.ts

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| UTIL-022 | handleHttpError 已知状态码 | 无 | 调用 `handleHttpError(401)` | 提示"登录已过期，请重新登录" |
| UTIL-023 | handleHttpError 未知状态码 | 无 | 调用 `handleHttpError(418)` | 提示默认消息"请求失败" |
| UTIL-024 | handleBusinessError 已知业务码 | 无 | 调用 `handleBusinessError(1001)` | 提示"用户名或密码错误" |
| UTIL-025 | handleBusinessError 未知业务码 | 无 | 调用 `handleBusinessError(9999)` | 提示"操作失败" |
| UTIL-026 | handleNetworkError - 离线 | navigator.onLine = false | 调用 `handleNetworkError()` | 提示"网络连接失败，请检查网络" |
| UTIL-027 | handleNetworkError - 在线但异常 | navigator.onLine = true | 调用 `handleNetworkError()` | 提示"网络异常，请稍后重试" |
| UTIL-028 | handleTimeoutError | 无 | 调用 `handleTimeoutError()` | 提示"请求超时，请稍后重试" |
| UTIL-029 | handleError - Axios 超时错误 | 无 | 传入 `{ isAxiosError: true, code: 'ECONNABORTED' }` | 调用 handleTimeoutError |
| UTIL-030 | handleError - Axios 网络错误 | 无 | 传入 `{ isAxiosError: true, response: undefined }` | 调用 handleNetworkError |
| UTIL-031 | handleError - 401 自动跳转 | 无 | 传入 HTTP 401 错误 | 调用 redirectToLogin |
| UTIL-032 | handleError - 403 跳转 | 无 | 传入 HTTP 403 错误 | 跳转 `/403` |
| UTIL-033 | handleError - 500 跳转 | 无 | 传入 HTTP 500 错误 | 跳转 `/500` |
| UTIL-034 | handleError - showMessage=false | 无 | 传入 `{ showMessage: false }` | 不显示任何错误提示 |
| UTIL-035 | handleError - 业务错误 | 无 | 传入 `{ code: 2001 }` | 调用 handleBusinessError，提示"数据不存在" |

### 7.4 export.ts

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| UTIL-036 | Excel 导出 - 基本功能 | 有数据 | 调用导出函数 | 浏览器下载 .xlsx 文件 |
| UTIL-037 | Excel 导出 - 空数据 | 无数据 | 调用导出函数 | 下载空 Excel 或提示无数据 |

### 7.5 tagColor.ts

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| UTIL-038 | 颜色哈希一致性 | 无 | 对同一字符串多次调用 | 每次返回相同颜色值 |
| UTIL-039 | 不同字符串不同颜色 | 无 | 对不同字符串调用 | 大概率返回不同颜色值 |

### 7.6 menuMap.ts

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| UTIL-040 | 后端菜单转 ProLayout 格式 | 有后端菜单数据 | 调用 `formatMenusForProLayout()` | 返回符合 ProLayout 格式的菜单数组（name/path/icon/children） |
| UTIL-041 | 嵌套菜单转换 | 有多层嵌套菜单 | 调用转换方法 | 子菜单递归正确转换 |

### 7.7 permissionDeps.ts

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| UTIL-042 | fillPermissionDeps - 有依赖 | 无 | 传入 `['admin:user:update']` | 返回 `['admin:user:update', 'admin:user:list']` |
| UTIL-043 | fillPermissionDeps - 无依赖 | 无 | 传入 `['admin:user:list']` | 返回 `['admin:user:list']`（不变） |
| UTIL-044 | fillPermissionDeps - 空数组 | 无 | 传入 `[]` | 返回 `[]` |
| UTIL-045 | fillPermissionDeps - 去重 | 无 | 传入 `['admin:user:update', 'admin:user:delete']` | `admin:user:list` 仅出现一次 |
| UTIL-046 | fillPermissionDepsByIds | 有 permissionList | 传入权限 ID 列表 | 正确映射 ID <-> key，补充依赖后返回完整 ID 列表 |

---

## 八、风险排查测试

### 8.1 安全风险

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| RISK-001 | XSS 注入 - 表单输入 | 无 | 在输入框中输入 `<script>alert(1)</script>` | 内容被转义，不执行脚本 |
| RISK-002 | XSS 注入 - URL 参数 | 无 | 访问 `/user/detail/<script>alert(1)</script>` | 页面不执行脚本，正常显示或 404 |
| RISK-003 | Token 明文存储风险 | 已登录 | 检查 localStorage | Token 以明文存储（当前实现），评估是否需要加密 |
| RISK-004 | 敏感信息日志泄露 | 开发环境 | 检查 console.log 输出 | 确认生产环境不输出敏感信息（Token、密码等） |
| RISK-005 | CSRF 防护 | 无 | 检查 API 请求 | 确认有 Token 认证机制防止 CSRF |
| RISK-006 | 密码传输安全 | 无 | 检查登录请求 | 确认密码不在 URL 中传输，使用 POST body |

### 8.2 并发与竞态风险

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| RISK-007 | 快速重复点击提交按钮 | 无 | 快速连续点击登录/保存按钮 | loading 状态防止重复提交，仅发起一次请求 |
| RISK-008 | Token 刷新并发 | accessToken 过期 | 同时触发多个 401 请求 | 仅触发一次刷新，其他请求排队等待 |
| RISK-009 | 多标签页 Token 状态 | 多个浏览器标签页 | 在一个标签页退出登录 | 其他标签页是否能感知到（当前实现基于 localStorage，需手动刷新） |

### 8.3 边界条件

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| RISK-010 | localStorage 容量满 | localStorage 接近上限 | 执行写入操作 | 不崩溃，有错误处理 |
| RISK-011 | localStorage 被禁用 | 浏览器隐私模式或禁用 localStorage | 访问系统 | 不崩溃，降级处理 |
| RISK-012 | 网络慢速环境 | 模拟 3G 网络 | 操作各页面 | loading 状态正确显示，超时后有提示 |
| RISK-013 | 服务端完全不可达 | 后端服务关闭 | 操作各页面 | 显示网络错误提示，不白屏 |
| RISK-014 | 大数据量列表 | 用户/游戏等数据 > 10000 条 | 加载列表页 | 分页正常，不卡顿 |
| RISK-015 | 特殊字符输入 | 无 | 输入 emoji、超长文本、HTML 标签等 | 表单校验正确，不导致页面异常 |

### 8.4 兼容性风险

| 编号 | 用例名称 | 前置条件 | 操作步骤 | 预期结果 |
| --- | --- | --- | --- | --- |
| RISK-016 | 主流浏览器兼容 | 无 | Chrome/Firefox/Edge/Safari 分别测试 | 功能正常，样式一致 |
| RISK-017 | 移动端响应式 | 无 | 使用手机浏览器访问 | 布局自适应，核心功能可用 |
| RISK-018 | 浏览器后退按钮 | 已登录 | 操作后点击浏览器后退 | 路由正常，不跳转到登录页 |

---

## 九、测试环境要求

| 项目     | 要求                                                            |
| -------- | --------------------------------------------------------------- |
| 浏览器   | Chrome >= 100, Firefox >= 100, Edge >= 100, Safari >= 16        |
| 后端服务 | 确保 API 服务正常运行，baseURL 可访问                           |
| 测试账号 | 需要至少 2 个账号：超级管理员（全部权限）+ 受限角色（部分权限） |
| 测试数据 | 需要预置用户、标签、游戏、音乐等基础数据                        |
| 网络环境 | 正常网络 + 模拟慢速网络 + 模拟断网                              |

---

## 十、测试优先级

| 优先级 | 模块 | 说明 |
| --- | --- | --- |
| P0 (核心) | 认证系统 (AUTH-001 ~ AUTH-024) | 登录/登出/Token 刷新是系统基础 |
| P0 (核心) | 权限系统 (PERM-001 ~ PERM-022) | 权限控制直接影响数据安全 |
| P0 (核心) | API 请求层 (API-001 ~ API-016) | 所有业务依赖请求层 |
| P1 (重要) | 业务页面 CRUD (PAGE-001 ~ PAGE-082) | 核心业务功能 |
| P2 (一般) | 公共组件 (COMP-001 ~ COMP-012) | 影响用户体验 |
| P2 (一般) | 全局状态 (MODEL-001 ~ MODEL-013) | 影响数据一致性 |
| P3 (补充) | 工具函数 (UTIL-001 ~ UTIL-046) | 底层工具，通常被上层覆盖 |
| P3 (补充) | 风险排查 (RISK-001 ~ RISK-018) | 安全与稳定性保障 |
