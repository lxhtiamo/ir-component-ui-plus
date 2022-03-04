/* eslint-disable */

import { provide, readonly } from 'vue';
import { LocaleContext } from './locale';
import locale from './locales/en';

export default {
  setup(props) {
    if (props.words)
      provide(LocaleContext, readonly(locale().extend(props.words)));
    else provide(LocaleContext, readonly(locale()));
  },
  props: ['words'],
  render() {

    console.log(this.$slots.default[0])
    debugger
    return this.$slots.default[0];
  },
};
