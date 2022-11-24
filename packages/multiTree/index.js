import IrMultiTree from './src/main';

IrMultiTree.install = function(Vue) {
  Vue.component(IrMultiTree.name, IrMultiTree);
};

export default IrMultiTree;
