## MultiTree 多级树形组件

### 基础用法


### MultiTree Attributes

| 参数      | 说明                                                | 类型     | 可选值 | 默认值 |
| --------- | --------------------------------------------------- | -------- | ------ | ------ |
| treeData      | 树形结构数据                                            | Array   | —      | —      |
| formOption | 配置选项，具体看下表 | object | —      | —      |
| lazy | 是否懒加载子节点，需与 load 方法loadCascade结合使用, | object | —      | false     |
| load | 懒加载树数据的方法，仅当 lazy 属性为true 时生效,第三参数为搜索框内容 | function(node, resolve,searchText) | —      | —      |
| loadCascade | 加载上级树数据级联的懒加载方法，仅当 lazy 属性为true 时生效 | function(node, resolve,currentTreeNode) | —      | —      |
| level | 添加树形结构的层级,默认值3 | number | —      | 3      |
| searchShow | 是否显示搜索框 | Boolean | —      | false      |
| searchMode | 当为lazy模式下生效,是否启用本地搜索,默认走服务端搜索 | Boolean | —      | false      |
| searchText | 搜索框提示语 | String | —      | 输入关键字进行搜索      |
| emptyText | 无数据提示 | String | —      | 暂无数据      |
| loadNodeFirst | 加载树数据的方法，仅当 lazy 属性为true 时生效,当节点第一次执行懒加载第一个root节点时候回调,第三参数为搜索框内容 |function(node, resolve,searchText)  | —      | —      |
| loadNodeOther | 加载树数据的方法，仅当 lazy 属性为true 时生效,当节点执行懒加载非root节点时候回调,第三参数为搜索框内容 |function(node, resolve,searchText)  | —      | —      |
| loadSearch | 加载树数据的方法，仅当 lazy 属性为true 时生效,当有搜索内容的时候执行的懒加载回调方法 ,第三参数为搜索框内容|function(node, resolve,searchText)  | —      | —      |
| closeBtn | 搜索框清空输入的按钮,默认关闭,如开启后,并且是lazy模式,点击清空后会重新执行一次清空数据并懒加载数据 | Boolean | —      | false      |

### MultiTree Events

| 事件名称      | 说明                                                | 回调参数     | 
| --------- | --------------------------------------------------- | -------- | 
| editSave      | 仅当 lazy 属性为true时生效, 点击编辑按钮回调 | object:{formData: data, node: node} formData当前节点数据,node当前节点   | 
| addSave | 仅当 lazy 属性为true 时生效, 点击新增保存按钮回调 | object:{formData: data, node: node} formData当前节点数据,node当前节点 | 
| removeData | 仅当 lazy 属性为true 时生效, 点击删除按钮回调 | object:{formData: data, node: node} formData当前节点数据,node当前节点 |

### formOption Attributes

| 参数         | 说明                                   | 类型 | 可选值 | 默认值 |
| ------------ | -------------------------------------- | ---- | ------ | ------ |
| nodeKey      | 树结构主键                               | string    | —      | labelValue      |
| label        | 节点显示属性值(本级名称)                             | string    | —      | label      |
| labelValue   | 节点值(本级值)                               | string    | —      | labelValue      |
| sort         | 排序                           | string    | —      | sort      |
| state        | 状态                           | string    | —      | state      |
| pId          | 父级主键 | string    |  —     | pId      |
| leftTitle    | 左侧标题 | string    | —      | 树结构列表      |
| labelWidth   | 表单标签的宽度 | string    | —      | 150      |

### formOption  Methods

| 方法名         | 说明                                   | 参数 | 可选值 | 默认值 |
| ------------ | -------------------------------------- | ---- | ------ | ------ |
| remove      | 删除 Tree 中的一个节点，使用此方法必须设置 node-key 属性                               | (data) 要删除的节点的 data 或者 node    | —      | —      |
| append        | 为 Tree 中的一个节点追加一个子节点                             | (data, parentNode) 接收两个参数，1. 要追加的子节点的 data 2. 子节点的 parent 的 data、key 或者 node    | —      | —      |
| insertBefore   | 为 Tree 的一个节点的前面增加一个节点                              | (data, refNode) 接收两个参数，1. 要增加的节点的 data 2. 要增加的节点的后一个节点的 data、key 或者 node    | —      | —      |
| insertAfter    | 为 Tree 的一个节点的后面增加一个节点                           | (data, refNode) 接收两个参数，1. 要增加的节点的 data 2. 要增加的节点的前一个节点的 data、key 或者 node    | —      | —      |
| onCloseAdd    | 为服务端添加新数据后,手动关闭新增弹窗的窗口| —| —      | —      |
