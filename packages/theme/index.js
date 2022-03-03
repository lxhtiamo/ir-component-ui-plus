import Theme from './src/main';

/* istanbul ignore next */
Theme.install = function(Vue) {
  Vue.component(Theme.name, Theme);
};

export default Theme;
