/*这个是组件安装入口文件,所有新添加的组件都要这里面引入*/
/*
* 步骤:
* 1.import xxx from ' xxx ' 引入组件
* 2.components添加刚引入的组件
*
* */

/*导入组件*/
import liButton from '../packages/li-button/index.js';//例子
import IrTable from '../packages/table/index.js';
import IrTheme from '../packages/theme/index.js';
import IrThemeBox from '../packages/theme-box/index.js';
import IrThemeHorizontal from '../packages/theme-horizontal/index.js';
import Gantt from '../packages/gantt/index.js';
import multiTree from '../packages/multiTree/index.js';
/*将所有的组件统一放到 components 中*/
const components = {
    liButton,
    IrTable,//表格
    IrTheme,//主题
    IrThemeBox,
    IrThemeHorizontal,
    Gantt,
    multiTree
    //liHelloWorld,
};

/*遍历将组件加入到Vue中*/
function install(Vue,opts = {}) {
    const keys = Object.keys(components);
    keys.forEach((name) => {
        const component = components[name];
        Vue.component(component.name || name, component);
    })


    // 全局配置定义element 在引入 Element Plus 时，可以传入一个包含 size 和 zIndex 属性的全局配置对象。 size 用于设置表单组件的默认尺寸，zIndex 用于设置弹出组件的层级，zIndex 的默认值为 2000。
    Vue.config.globalProperties.$ELEMENT = {
        size: opts.size || '',
        zIndex: opts.zIndex || 2000
    };

}
/* 判断是否是直接引入文件*/
if (typeof window !== 'undefined' && window.Vue) {
    install(window.Vue);
}
export default {
    version: '0.1.0',
    install,
    ...components,
};
