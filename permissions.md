# API 权限完整清单

> 后端可按此文档直接操作数据库。共 **86 条**权限。

---

## 权限分类对照表

| category | 分类名称       |
| -------- | -------------- |
| 1        | 数据看板       |
| 2        | 用户管理       |
| 3        | 会员等级管理   |
| 4        | 小程序技能管理 |
| 5        | 动作库管理     |
| 6        | 管理员收藏     |
| 7        | 教案管理       |
| 8        | 音乐管理       |
| 9        | 操作日志       |
| 13       | 游戏列表       |
| 14       | 游戏类型       |
| 15       | 管理员管理     |
| 16       | 角色管理       |
| 17       | 菜单管理       |
| 18       | API 权限管理   |

---

## 一、数据看板 (category: 1)

| permission_name | permission_key | http_function | http_path |
| --- | --- | --- | --- |
| 查看统计数据 | admin:dashboard:stats | GET | /api/v1/admin/dashboard/status |
| 查看时间线 | admin:dashboard:timeline | GET | /api/v1/admin/dashboard/timeline |

---

## 二、用户管理 (category: 2)

| permission_name | permission_key | http_function | http_path |
| --- | --- | --- | --- |
| 查询用户列表 | admin:user:list | GET | /api/v1/admin/users |
| 查看用户详情 | admin:user:detail | GET | /api/v1/admin/users/:id |
| 编辑用户信息 | admin:user:update | PUT | /api/v1/admin/users/:id |
| 删除用户 | admin:user:delete | DELETE | /api/v1/admin/users/:id |
| 批量修改用户状态 | admin:user:status | POST | /api/v1/admin/users/status |

---

## 三、会员等级管理 (category: 3)

### 标签管理

| permission_name | permission_key | http_function | http_path |
| --- | --- | --- | --- |
| 查询标签列表 | admin:tag:list | GET | /api/v1/admin/tags/list |
| 新建标签 | admin:tag:create | POST | /api/v1/admin/tags/tag |
| 编辑标签 | admin:tag:update | PUT | /api/v1/admin/tags/:code |
| 修改标签状态 | admin:tag:status | PATCH | /api/v1/admin/tags/:code/status |
| 删除标签 | admin:tag:delete | DELETE | /api/v1/admin/tags/:code |
| 转移标签用户 | admin:tag:transfer | PUT | /api/v1/admin/tags/transfer |

---

## 四、小程序技能管理 (category: 4)

| permission_name | permission_key | http_function | http_path |
| --- | --- | --- | --- |
| 查询技能列表 | admin:flow:list | GET | /api/v1/flowIDManage/flows |
| 查看技能详情 | admin:flow:detail | GET | /api/v1/flowIDManage/flows/:id |
| 新建技能 | admin:flow:create | POST | /api/v1/flowIDManage/flows |
| 编辑技能 | admin:flow:update | PUT | /api/v1/flowIDManage/flows/:id |
| 修改技能状态 | admin:flow:status | PUT | /api/v1/flowIDManage/flows/:id/status |
| 删除技能 | admin:flow:delete | DELETE | /api/v1/flowIDManage/flows/:id |

---

## 五、动作库管理 (category: 5)

| permission_name | permission_key | http_function | http_path |
| --- | --- | --- | --- |
| 查询动作列表 | admin:action:list | GET | /api/v1/admin/action/list |
| 新建动作 | admin:action:create | POST | /api/v1/admin/action |
| 编辑动作 | admin:action:update | PUT | /api/v1/admin/action/:id |
| 删除动作 | admin:action:delete | DELETE | /api/v1/admin/action/:id |
| 上传文件 | admin:action:upload | POST | /api/v1/upload |

---

## 六、管理员收藏 (category: 6)

| permission_name | permission_key | http_function | http_path |
| --- | --- | --- | --- |
| 查询收藏列表 | admin:game-favorite:list | GET | /api/v1/admin/game/favorites |
| 查看收藏详情 | admin:game-favorite:detail | GET | /api/v1/admin/game/favorites/:id |
| 删除收藏 | admin:game-favorite:delete | DELETE | /api/v1/admin/game/favorites/:id |
| 批量删除收藏 | admin:game-favorite:batch-delete | POST | /api/v1/admin/game/favorites/batch-delete |
| 导出收藏列表 | admin:game-favorite:export | GET | /api/v1/admin/game/favorites/export |

---

## 七、教案管理 (category: 7)

| permission_name | permission_key | http_function | http_path |
| --- | --- | --- | --- |
| 查询游戏方案列表 | admin:game-plan:list | GET | /api/v1/admin/game/plans |
| 查看游戏方案详情 | admin:game-plan:detail | GET | /api/v1/admin/game/plans/:id |
| 删除游戏方案 | admin:game-plan:delete | DELETE | /api/v1/admin/game/plans/:id |
| 批量删除游戏方案 | admin:game-plan:batch-delete | POST | /api/v1/admin/game/plans/batch-delete |
| 导出游戏方案 | admin:game-plan:export | GET | /api/v1/admin/game/plans/export |
| 收藏游戏方案 | admin:game-plan:favorite | POST | /api/v1/admin/game/plans/:id/favorite |
| 批量收藏游戏方案 | admin:game-plan:batch-favorite | POST | /api/v1/admin/game/plans/batch-favorite |

---

## 八、音乐管理 (category: 8)

| permission_name | permission_key | http_function | http_path |
| --- | --- | --- | --- |
| 查询音乐列表 | admin:music:list | GET | /api/v1/admin/musics/list |
| 上传音乐 | admin:music:upload | POST | /api/v1/admin/musics/upload |
| 编辑音乐 | admin:music:update | PUT | /api/v1/admin/music/:id |
| 删除音乐 | admin:music:delete | DELETE | /api/v1/admin/musics/:id |
| 修改音乐状态 | admin:music:status | POST | /api/v1/admin/music/:id/status |
| 新建音乐 | admin:music:create | POST | /api/v1/admin/musics/music |

---

## 九、操作日志 (category: 9)

| permission_name | permission_key | http_function | http_path |
| --- | --- | --- | --- |
| 查询日志列表 | admin:log:list | GET | /api/v1/admin/log/list |
| 导出日志 | admin:log:export | GET | /api/v1/admin/log/operations/export |

---

## 十、游戏列表 (category: 13)

| permission_name | permission_key | http_function | http_path |
| --- | --- | --- | --- |
| 查询游戏列表 | admin:game:list | GET | /api/v1/games/list |
| 新建游戏 | admin:game:create | POST | /api/v1/games/create |
| 编辑游戏 | admin:game:update | PUT | /api/v1/games/update |
| 查看游戏详情 | admin:game:detail | GET | /api/v1/games/:id |
| 删除游戏 | admin:game:delete | DELETE | /api/v1/games/:id |
| 修改游戏状态 | admin:game:status | POST | /api/v1/games/updateStatus |
| 批量删除游戏 | admin:game:batch-delete | POST | /api/v1/games/batchDelete |
| 导出游戏列表 | admin:game:export | GET | /api/v1/games/export |

---

## 十一、游戏类型 (category: 14)

| permission_name | permission_key | http_function | http_path |
| --- | --- | --- | --- |
| 查询属性列表 | admin:game-property:list | GET | /api/v1/admin/game/types |
| 新建属性 | admin:game-property:create | POST | /api/v1/admin/game/types |
| 编辑属性 | admin:game-property:update | PUT | /api/v1/admin/game/types/:id |
| 查看属性详情 | admin:game-property:detail | GET | /api/v1/admin/game/types/:id |
| 删除属性 | admin:game-property:delete | DELETE | /api/v1/admin/game/types/:id |
| 修改属性状态 | admin:game-property:status | PUT | /api/v1/admin/game/types/:id/status |

---

## 十二、管理员管理 (category: 15)

| permission_name | permission_key | http_function | http_path |
| --- | --- | --- | --- |
| 查询管理员列表 | admin:admin:list | GET | /api/v1/admin/admins/list |
| 新建管理员 | admin:admin:create | POST | /api/v1/admin/admins/0 |
| 编辑管理员 | admin:admin:update | PUT | /api/v1/admin/admins/:id |
| 删除管理员 | admin:admin:delete | DELETE | /api/v1/admin/admins/:id |

---

## 十三、角色管理 (category: 16)

| permission_name | permission_key | http_function | http_path |
| --- | --- | --- | --- |
| 查询角色列表 | admin:role:list | GET | /api/v1/roles/list |
| 新建角色 | admin:role:create | POST | /api/v1/roles |
| 编辑角色 | admin:role:update | PUT | /api/v1/roles/:id |
| 删除角色 | admin:role:delete | DELETE | /api/v1/roles/:id |
| 查询角色权限 | admin:role:permissions:get | GET | /api/v1/roles/:id/permissions |
| 保存角色权限 | admin:role:permissions:save | PUT | /api/v1/roles/:id/permissions |
| 修改角色状态 | admin:role:status | PATCH | /api/v1/roles/:id/status |
| 分配角色权限 | admin:role:assign | POST | /api/v1/roles/:id/auth |

---

## 十四、菜单管理 (category: 17)

| permission_name | permission_key | http_function | http_path |
| --- | --- | --- | --- |
| 查询菜单树 | admin:menu:tree | GET | /api/v1/menus/tree |
| 新建菜单 | admin:menu:create | POST | /api/v1/menus |
| 编辑菜单 | admin:menu:update | PUT | /api/v1/menus/:id |
| 删除菜单 | admin:menu:delete | DELETE | /api/v1/menus/:id |
| 修改菜单排序 | admin:menu:sort | PUT | /api/v1/menus/:id/sort |
| 查询菜单权限 | admin:menu:permissions | GET | /api/v1/menus/:id/permissions |

---

## 十五、API 权限管理 (category: 18)

| permission_name | permission_key | http_function | http_path |
| --- | --- | --- | --- |
| 查询权限列表 | admin:permission:list | GET | /api/v1/permissions |
| 新建权限 | admin:permission:create | POST | /api/v1/permissions |
| 编辑权限 | admin:permission:update | PUT | /api/v1/permissions/:id |
| 删除权限 | admin:permission:delete | DELETE | /api/v1/permissions/:id |
| 权限授权列表 | admin:permission:auth-list | GET | /api/v1/permissions/auth/list |
