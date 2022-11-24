/*这里用来加载md说明文档的,*/


import {markRaw} from 'vue' //动态组件使用markRaw or shallowRef包起来要不然会报影响性能，

import changeLog from './CHANGELOG.zh-CN.md';
import installation from './installation.md';
import quickstart from './quickstart.md';
import customTheme from './custom-theme.md';

/*---------------------组件部分-----------------------*/
import table from './table.md';
import theme from './theme.md';
import themeBox from './theme-box.md';
import themeHorizontal from './theme-horizontal.md';
import gantt from './gantt.md';
import multiTree from './multiTree.md';


/*这个跟name属性要跟路由router里面配置的路径后面的名字一样 比如路由的路径是path: "/component/custom-theme", name要跟后面的一样要不然component.vue识别不到动态的组件*/
const mds = [{
    name: 'changelog',
    component: markRaw(changeLog)
}, {
    name: 'installation',
    component: markRaw(installation)
}, {
    name: 'quickstart',
    component: markRaw(quickstart)
}, {
    name: 'custom-theme',
    component: markRaw(customTheme)
}, {
    name: 'table',
    component: markRaw(table)
}, {
    name: 'theme',
    component: markRaw(theme)
}, {
    name: 'themeBox',
    component: markRaw(themeBox)
}, {
    name: 'themeHorizontal',
    component: markRaw(themeHorizontal)
}, {
    name: 'gantt',
    component: markRaw(gantt)
}, {
    name: 'multiTree',
    component: markRaw(multiTree)
}
]

export default mds;