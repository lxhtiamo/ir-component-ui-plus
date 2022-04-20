import LiButton from './src/index';

/* istanbul ignore next */
LiButton.install = function(Vue) {
  Vue.component(LiButton.name, LiButton);
};

export default LiButton;
