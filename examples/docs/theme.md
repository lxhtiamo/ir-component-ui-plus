## Theme 主题

### 基础主题框架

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
| breadCrumb | 面包屑 | array | —      | —      |
| title | 仅在暗黑模式主题生效，可自定义当前页面标题（面包屑底下那个），默认取bredCrumb最后一个，如果title比较复杂也可以通过同名slot自定义 | array | —      | —      |
| logoSrc |logo图片路径 | string | —      | —      |
| onlyShowMainArea |是否只显示主要内容区 | boolean | —      | false      |
| themeObj |可选主题列表 | array | —      | [{ name: '深海蓝（默认）', className: 'irThemeDefault' }]      |
| themeOption |可选主题列表配置 | object | —      | {name:'name',className:'className'}      |
| uniqueOpened |是否只保持一个子菜单的展开 | boolean | —      | false      |
### Theme Events
| 事件名称   | 说明     | 回调参数 |
| ------ | -------- | ------ |
| changeTheme | 改变主题触发的事件 | object |
| open | 点击右侧菜单事件 | object |
| collapse-change | 改变菜单收起（展开）触发状态 | isCollapse: true（收起） false（展开） |

### Theme slot
| 插槽名称   | 说明     | 
| ------ | -------- | 
| main | 主要内容区域 | 
| topBarRight | 导航条右侧区域 | 
| title | 仅在暗黑模式主题生效，当前页面标题插槽（面包屑底下那个） | 
