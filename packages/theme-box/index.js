import ThemeBox from './src/main';

/* istanbul ignore next */
ThemeBox.install = function(Vue) {
  Vue.component(ThemeBox.name, ThemeBox);
};

export default ThemeBox;
