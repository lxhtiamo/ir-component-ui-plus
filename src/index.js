/*导入组件*/
import liButton from '../packages/li-button/index.vue';

/*将所有的组件统一放到 components 中*/
const components = {
    liButton,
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