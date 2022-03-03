/*这里用来加载md说明文档的,*/


import {markRaw} from 'vue' //动态组件使用markRaw or shallowRef包起来要不然会报影响性能，
import changeLog from './CHANGELOG.zh-CN.md';
import installation from './installation.md';
import quickstart from './quickstart.md';
import customTheme from './custom-theme.md';
//import table from '../../packages/table/main.vue';
import table from './table.md';


const mds = [{
    name: 'changelog',//这个跟router里面配置的路径一样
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
}
]

export default mds;