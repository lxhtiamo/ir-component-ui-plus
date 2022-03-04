## ThemeBox

### 新主题框架

使用`ir-theme`组件即可一键生成应用主体布局，并提供多套配色主题，满足各种人群的审美需求

demo 当`ir-theme`元素中注入`website`网站基础信息配置对象，`menu`菜单数组对象，`nowTagValue`以及当前路径src。





### Theme Attributes
| 参数   | 说明     | 类型   | 可选值 | 默认值 |
| ------ | -------- | ------ | ------ | ------ |
| website | 网站基础信息配置对象 | object | —      | —      |
| menu | 菜单数组对象 | array | —      | —      |
| nowTagValue | 当前路径src | string | —      | —      |
| irMainPadding |主要內容区域的内间距 | String | —      | 24px      |
| theme |主题名称 | string | —      | irThemeDefault      |
| breadCrumb |面包屑 | array | —      | —      |
| logoSrc |logo图片路径 | string | —      | —      |
| onlyShowMainArea |是否只显示主要内容区 | boolean | —      | false      |
| themeObj |可选主题列表 | array | —      | [{ name: '深海蓝（默认）', className: 'irThemeDefault' }]      |
| themeOption |可选主题列表配置 | object | —      | {name:'name',className:'className'}      |
| uniqueOpened |是否只保持一个子菜单的展开 | boolean | —      | false      |
| commonly-used |常用菜单数组对象，同menu。支持.sync修饰符 | array | —      |       |
| head-info | 系统信息、账户信息，属性：sysName（系统名）、name（用户名）、role（角色）、deptName（部门）、headSrc（系统图标）。用户名和部门如果超过8个字符显示7加... | object | —      |   {}    |
| badges | 标记，待办和系统消息数量，-1表示不显示对应标记，-2表示不显示对应的模块 | array | —      | [0, 0] |
| mode | 模式；首次加载默认激活的选项，tradition是激活菜单，不影响后续切换 | string | work：工作台  tradition：传统模式 | tradition |
| list-load | 通知公告的数据加载函数；处理完之后需要resolve(list)，resolve会返回刷新方法，可用于后续公告数据刷新（用法和resolve一致）；如果使用noticeAnno插槽，则此方法无效 | function(resolve) | - | - |
| common-limit | 常用功能可添加的数量 | number | - | 6 |
| preview-count | 系统消息预览条数；默认从listLoad获取的数据头部开始取值 | number | - | 2 |
| preview-list | 系统消息预览列表；如果此选项有值则preview-count选项无效 | array | - | - |
| notice-anno-props | 通知公告配置项，具体见下表 | object | - | - |

### notice-anno-props
| 参数   | 说明     | 类型   | 可选值 | 默认值 |
| ------ | -------- | ------ | ------ | ------ |
| title | 标题 | string | - | title |
| content | 内容 | string | - | content |
| type | 公告类型 | string | - | type |
| releaser | 发布者 | string | - | releaser |
| releaseT | 发布时间 | string | - | releaseTime |
| files | 附件列表 | string | - | files |
| fileName | 附件名称 | string | - | fileName |
| filePath | 附件下载链接（完整地址） | string | - | filePath |
| fileThumb | 附件图标，有则显示 | string | - | fileThumb |

### Theme Events
| 事件名称   | 说明     | 回调参数 |
| ------ | -------- | ------ |
| changeTheme | 改变主题触发的事件 | object |
| open | 点击右侧菜单事件 | object |
| collapse-change | 改变菜单收起（展开）触发状态 | isCollapse: true（收起） false（展开） |
| noticea-more | 通知公告tab点击更多事件  | - |
| task-board | 我的待办弹出框的显示桩体改变事件  | function(state) state:true弹出  false 收起 |
| notice-board | 系统公告弹出框的显示桩体改变事件  | function(state) state:true弹出  false 收起 |  

### Theme slot
| 插槽名称   | 说明     | 
| ------ | -------- | 
| main | 主要内容区域 | 
| topBarRight | 导航条右侧区域 | 
| task | 点击我的待办，右侧弹出的窗口内容填充 | 
| systemMessage | 系统消息 | 
| noticeAnno | 通知公告 | 

### 方法
| 事件名称   | 说明     | 回调参数
| ------ | --------------- | --------
| closeTaskBoard | 	关闭我的待办抽屉  | -
| closeReadBoard | 关闭消息通知公告抽屉 | -
