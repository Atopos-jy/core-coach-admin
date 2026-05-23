---
title: 核心力量 API
language_tabs:
  - shell: Shell
  - http: HTTP
  - javascript: JavaScript
  - ruby: Ruby
  - python: Python
  - php: PHP
  - java: Java
  - go: Go
toc_footers: []
includes: []
search: true
code_clipboard: true
highlight_theme: darkula
headingLevel: 2
generator: '@tarslib/widdershins v4.0.30'
---

# 核心力量 API

教练辅助工具

Base URLs:

# Authentication

- HTTP Authentication, scheme: bearer<br/>后台管理员 JWT Token

# 后台/权限管理/菜单管理

<a id="opIdgetMenuTree"></a>

## GET 获取菜单树（全部）

GET /menus/tree

获取系统中所有的菜单，以树形结构返回，用于前端展示或管理员配置

### 请求参数

| 名称      | 位置  | 类型    | 必选 | 说明 |
| --------- | ----- | ------- | ---- | ---- |
| page      | query | integer | 否   | none |
| page_size | query | integer | 否   | none |
| keyword   | query | string  | 否   | none |
| status    | query | string  | 否   | none |

> 返回示例

> 200 Response

```json
{
  "code": 0,
  "message": "成功",
  "data": [
    {
      "id": 1,
      "parent_id": 0,
      "name": "总控",
      "menu_type": 2,
      "route_path": "/system/user",
      "component": "views/system/user/index.vue",
      "icon": "sss",
      "sort": 1,
      "status": 1,
      "created_at": "2026-05-22T20:15:32.296+08:00"
    },
    {
      "id": 3,
      "parent_id": 0,
      "name": "用户管理",
      "menu_type": 1,
      "route_path": "/user",
      "component": "views/system/user/index.vue",
      "icon": "rrr",
      "sort": 1,
      "status": 1,
      "created_at": "2026-05-22T20:25:50+08:00",
      "children": [
        {
          "id": 10,
          "parent_id": 3,
          "name": "用户目录",
          "menu_type": 2,
          "route_path": "/user/list",
          "component": "views/system/user/index.vue",
          "icon": "eee",
          "sort": 2,
          "status": 1,
          "created_at": "2026-05-22T20:25:52+08:00"
        },
        {
          "id": 11,
          "parent_id": 3,
          "name": "用户信息",
          "menu_type": 2,
          "route_path": "/user/info",
          "component": "views/system/user/index.vue",
          "icon": "ggg",
          "sort": 3,
          "status": 1,
          "created_at": "2026-05-22T20:25:55+08:00"
        },
        {
          "id": 12,
          "parent_id": 3,
          "name": "用户权限",
          "menu_type": 2,
          "route_path": "/user/permission",
          "component": "views/system/user/index.vue",
          "icon": "bbb",
          "sort": 4,
          "status": 1,
          "created_at": "2026-05-22T20:25:59+08:00"
        }
      ]
    },
    {
      "id": 13,
      "parent_id": 0,
      "name": "总控",
      "menu_type": 2,
      "route_path": "/system/user",
      "component": "views/system/user/index.vue",
      "icon": "sss",
      "sort": 1,
      "status": 1,
      "created_at": "2026-05-22T20:34:12.17+08:00"
    },
    {
      "id": 2,
      "parent_id": 0,
      "name": "控制台",
      "menu_type": 1,
      "route_path": "/dashboard",
      "component": "views/system/user/index.vue",
      "icon": "fff",
      "sort": 2,
      "status": 1,
      "created_at": "2026-05-22T20:19:51+08:00"
    }
  ]
}
```

### 返回结果

| 状态码 | 状态码含义 | 说明 | 数据模型 |
| --- | --- | --- | --- |
| 200 | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | 成功 | Inline |

### 返回数据结构

<a id="opIdgetMenuAuthList"></a>

## GET 获取菜单授权列表（扁平化）

GET /menus/auth/list

获取所有启用的菜单列表（平铺结构），前端根据 parent_id 构建树形用于授权勾选

> 返回示例

> 200 Response

```json
{
  "data": [{}]
}
```

### 返回结果

| 状态码 | 状态码含义 | 说明 | 数据模型 |
| --- | --- | --- | --- |
| 200 | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | 成功 | Inline |

### 返回数据结构

<a id="opIdcreateMenu"></a>

## POST 新增菜单

POST /menus

创建一个新的菜单项

> Body 请求参数

```json
{
  "parent_id": 0,
  "name": "总控",
  "menu_type": 2,
  "route_path": "/system/user",
  "component": "views/system/user/index.vue",
  "icon": "sss",
  "sort": 1,
  "status": 1
}
```

### 请求参数

| 名称 | 位置 | 类型   | 必选 | 说明 |
| ---- | ---- | ------ | ---- | ---- |
| body | body | object | 是   | none |

> 返回示例

> 200 Response

```json
{
  "code": 409,
  "message": "该路由路径已被其他菜单使用"
}
```

### 返回结果

| 状态码 | 状态码含义 | 说明 | 数据模型 |
| --- | --- | --- | --- |
| 200 | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | 成功 | Inline |

### 返回数据结构

<a id="opIdgetMenuById"></a>

## GET 根据 ID 查询菜单详情

GET /menus/{id}

获取单个菜单的详细信息，用于回显编辑

### 请求参数

| 名称 | 位置 | 类型           | 必选 | 说明    |
| ---- | ---- | -------------- | ---- | ------- |
| id   | path | integer(int64) | 是   | 菜单 ID |

> 返回示例

> 200 Response

```json
{
  "data": {}
}
```

### 返回结果

| 状态码 | 状态码含义 | 说明 | 数据模型 |
| --- | --- | --- | --- |
| 200 | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | 成功 | Inline |

### 返回数据结构

<a id="opIdupdateMenu"></a>

## PUT 修改菜单

PUT /menus/{id}

更新指定 ID 的菜单信息

> Body 请求参数

```json
{
  "parent_id": 0,
  "name": "总控管理",
  "menu_type": 2,
  "route_path": "/lib",
  "component": "views/system/user/index.vue",
  "icon": "https://avatars",
  "sort": 3,
  "status": 1
}
```

### 请求参数

| 名称 | 位置 | 类型 | 必选 | 中文名 | 说明 |
| --- | --- | --- | --- | --- | --- |
| id | path | integer(int64) | 是 |  | 菜单 ID |
| body | body | object | 是 |  | none |
| » parent_id | body | integer | 是 | 父 id | none |
| » name | body | string | 是 | 菜单/目录名称 | none |
| » menu_type | body | integer | 是 | 类型（目录/菜单） | none |
| » route_path | body | string | 是 | 前端路由路径 | none |
| » component | body | string | 是 | 前端组件路径 | none |
| » icon | body | string | 是 | 菜单图标 | none |
| » sort | body | integer | 是 | 排序 | none |
| » status | body | integer | 是 | 状态（1.启用 0 禁用） | 状态 |

> 返回示例

> 200 Response

```json
{}
```

### 返回结果

| 状态码 | 状态码含义 | 说明 | 数据模型 |
| --- | --- | --- | --- |
| 200 | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | 成功 | Inline |

### 返回数据结构

<a id="opIddeleteMenu"></a>

## DELETE 删除菜单

DELETE /menus/{id}

软删除指定的菜单。如果该菜单下存在子菜单，将返回错误

### 请求参数

| 名称 | 位置 | 类型           | 必选 | 中文名 | 说明    |
| ---- | ---- | -------------- | ---- | ------ | ------- |
| id   | path | integer(int64) | 是   |        | 菜单 ID |

> 返回示例

> 200 Response

```json
{}
```

### 返回结果

| 状态码 | 状态码含义 | 说明 | 数据模型 |
| --- | --- | --- | --- |
| 200 | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | 成功 | Inline |

### 返回数据结构

# 后台/权限管理/API 权限管理

<a id="opIdgetPermissionList"></a>

## GET 获取 API 权限列表

GET /permissions

分页获取后端定义的 API 权限点，支持关键词搜索

### 请求参数

| 名称 | 位置 | 类型 | 必选 | 中文名 | 说明 |
| --- | --- | --- | --- | --- | --- |
| page | query | integer | 否 |  | 页码 |
| page_size | query | integer | 否 |  | 每页数量 |
| keyword | query | string | 否 |  | 搜索关键词（匹配权限名、标识或路径） |

> 返回示例

> 200 Response

```json
{
  "code": 0,
  "message": "success",
  "data": {
    "list": [
      {
        "id": 101,
        "permission_name": "查看用户列表",
        "permission_key": "admin:user:list",
        "http_function": "GET",
        "http_path": "/api/v1/users",
        "status": 1,
        "created_at": "2026-01-01T00:00:00Z"
      }
    ],
    "total": 50,
    "page": 1,
    "page_size": 10
  }
}
```

### 返回结果

| 状态码 | 状态码含义 | 说明 | 数据模型 |
| --- | --- | --- | --- |
| 200 | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | 成功 | Inline |

### 返回数据结构

<a id="opIdcreatePermission"></a>

## POST 新增 API 权限

POST /permissions

注册一个新的后端接口权限

> Body 请求参数

```json
{
  "permission_name": "删除用户",
  "permission_key": "admin:user:delete",
  "http_function": "DELETE",
  "http_path": "/api/v1/users/:id",
  "status": 1
}
```

### 请求参数

| 名称 | 位置 | 类型   | 必选 | 中文名 | 说明 |
| ---- | ---- | ------ | ---- | ------ | ---- |
| body | body | object | 是   |        | none |

> 返回示例

> 200 Response

```json
{}
```

### 返回结果

| 状态码 | 状态码含义 | 说明 | 数据模型 |
| --- | --- | --- | --- |
| 200 | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | 成功 | Inline |

### 返回数据结构

<a id="opIdgetPermissionAuthList"></a>

## GET 获取 API 权限授权列表（扁平化）

GET /permissions/auth/list

获取所有启用的 API 权限列表（平铺结构），用于角色授权勾选

> 返回示例

> 200 Response

```json
{
  "data": [{}]
}
```

### 返回结果

| 状态码 | 状态码含义 | 说明 | 数据模型 |
| --- | --- | --- | --- |
| 200 | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | 成功 | Inline |

### 返回数据结构

<a id="opIdgetPermissionById"></a>

## GET 根据 ID 查询 API 权限详情

GET /permissions/{id}

获取单个 API 权限的详细信息，用于回显编辑

### 请求参数

| 名称 | 位置 | 类型           | 必选 | 中文名 | 说明    |
| ---- | ---- | -------------- | ---- | ------ | ------- |
| id   | path | integer(int64) | 是   |        | 权限 ID |

> 返回示例

> 200 Response

```json
{
  "data": {}
}
```

### 返回结果

| 状态码 | 状态码含义 | 说明 | 数据模型 |
| --- | --- | --- | --- |
| 200 | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | 成功 | Inline |

### 返回数据结构

<a id="opIdupdatePermission"></a>

## PUT 修改 API 权限

PUT /permissions/{id}

更新指定 ID 的 API 权限信息

> Body 请求参数

```json
{
  "permission_name": "查看用户列表（已修改）",
  "status": 0
}
```

### 请求参数

| 名称 | 位置 | 类型           | 必选 | 中文名 | 说明    |
| ---- | ---- | -------------- | ---- | ------ | ------- |
| id   | path | integer(int64) | 是   |        | 权限 ID |
| body | body | object         | 是   |        | none    |

> 返回示例

> 200 Response

```json
{}
```

### 返回结果

| 状态码 | 状态码含义 | 说明 | 数据模型 |
| --- | --- | --- | --- |
| 200 | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | 成功 | Inline |

### 返回数据结构

<a id="opIddeletePermission"></a>

## DELETE 删除 API 权限

DELETE /permissions/{id}

软删除指定的 API 权限

### 请求参数

| 名称 | 位置 | 类型           | 必选 | 中文名 | 说明    |
| ---- | ---- | -------------- | ---- | ------ | ------- |
| id   | path | integer(int64) | 是   |        | 权限 ID |

> 返回示例

> 200 Response

```json
{}
```

### 返回结果

| 状态码 | 状态码含义 | 说明 | 数据模型 |
| --- | --- | --- | --- |
| 200 | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | 成功 | Inline |

### 返回数据结构

# 后台/权限管理/角色管理

<a id="opIdgetRoleList"></a>

## GET 获取角色列表

GET /roles

分页获取角色信息，支持关键词搜索

### 请求参数

| 名称      | 位置  | 类型    | 必选 | 中文名 | 说明                     |
| --------- | ----- | ------- | ---- | ------ | ------------------------ |
| page      | query | integer | 否   |        | 页码                     |
| page_size | query | integer | 否   |        | 每页数量                 |
| keyword   | query | string  | 否   |        | 搜索关键词（匹配角色名） |

> 返回示例

> 200 Response

```json
{
  "data": {}
}
```

### 返回结果

| 状态码 | 状态码含义 | 说明 | 数据模型 |
| --- | --- | --- | --- |
| 200 | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | 成功 | Inline |

### 返回数据结构

<a id="opIdcreateRole"></a>

## POST 新增角色

POST /roles

创建一个新的角色

> Body 请求参数

```json
{
  "name": "运营专员",
  "status": 1
}
```

### 请求参数

| 名称 | 位置 | 类型   | 必选 | 中文名 | 说明 |
| ---- | ---- | ------ | ---- | ------ | ---- |
| body | body | object | 是   |        | none |

> 返回示例

> 200 Response

```json
{}
```

### 返回结果

| 状态码 | 状态码含义 | 说明 | 数据模型 |
| --- | --- | --- | --- |
| 200 | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | 成功 | Inline |

### 返回数据结构

<a id="opIdgetRoleById"></a>

## GET 根据 ID 查询角色详情

GET /roles/{id}

获取单个角色的详细信息

### 请求参数

| 名称 | 位置 | 类型           | 必选 | 中文名 | 说明    |
| ---- | ---- | -------------- | ---- | ------ | ------- |
| id   | path | integer(int64) | 是   |        | 角色 ID |

> 返回示例

> 200 Response

```json
{
  "data": {}
}
```

### 返回结果

| 状态码 | 状态码含义 | 说明 | 数据模型 |
| --- | --- | --- | --- |
| 200 | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | 成功 | Inline |

### 返回数据结构

<a id="opIdupdateRole"></a>

## PUT 修改角色

PUT /roles/{id}

更新指定 ID 的角色信息

> Body 请求参数

```json
{
  "name": "高级运营",
  "status": 1
}
```

### 请求参数

| 名称 | 位置 | 类型           | 必选 | 中文名 | 说明    |
| ---- | ---- | -------------- | ---- | ------ | ------- |
| id   | path | integer(int64) | 是   |        | 角色 ID |
| body | body | object         | 是   |        | none    |

> 返回示例

> 200 Response

```json
{}
```

### 返回结果

| 状态码 | 状态码含义 | 说明 | 数据模型 |
| --- | --- | --- | --- |
| 200 | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | 成功 | Inline |

### 返回数据结构

<a id="opIddeleteRole"></a>

## DELETE 删除角色

DELETE /roles/{id}

删除指定的角色。删除前检查该角色下是否有管理员，如有则拒绝删除

### 请求参数

| 名称 | 位置 | 类型           | 必选 | 中文名 | 说明    |
| ---- | ---- | -------------- | ---- | ------ | ------- |
| id   | path | integer(int64) | 是   |        | 角色 ID |

> 返回示例

> 200 Response

```json
{}
```

### 返回结果

| 状态码 | 状态码含义 | 说明 | 数据模型 |
| --- | --- | --- | --- |
| 200 | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | 成功 | Inline |

### 返回数据结构

<a id="opIdupdateRoleStatus"></a>

## PATCH 修改角色状态

PATCH /roles/{id}/status

启用或禁用指定角色

> Body 请求参数

```json
{
  "status": 0
}
```

### 请求参数

| 名称 | 位置 | 类型           | 必选 | 中文名 | 说明    |
| ---- | ---- | -------------- | ---- | ------ | ------- |
| id   | path | integer(int64) | 是   |        | 角色 ID |
| body | body | object         | 是   |        | none    |

> 返回示例

> 200 Response

```json
{}
```

### 返回结果

| 状态码 | 状态码含义 | 说明 | 数据模型 |
| --- | --- | --- | --- |
| 200 | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | 成功 | Inline |

### 返回数据结构

<a id="opIdassignRoleAuth"></a>

## POST 给角色分配权限（菜单+API）

POST /roles/{id}/auth

在同一个请求中完成角色的菜单访问权和 API 调用权的批量分配。后端通过事务同时更新 admin_role_menus 和 admin_role_permissions 两张关联表（先清空旧关联再批量插入新关联）

> Body 请求参数

```json
{
  "menu_ids": [1, 2, 5, 8],
  "permission_ids": [101, 102, 205]
}
```

### 请求参数

| 名称 | 位置 | 类型           | 必选 | 中文名 | 说明    |
| ---- | ---- | -------------- | ---- | ------ | ------- |
| id   | path | integer(int64) | 是   |        | 角色 ID |
| body | body | object         | 是   |        | none    |

> 返回示例

> 200 Response

```json
{}
```

### 返回结果

| 状态码 | 状态码含义 | 说明 | 数据模型 |
| --- | --- | --- | --- |
| 200 | [OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) | 成功 | Inline |

### 返回数据结构

# 数据模型
