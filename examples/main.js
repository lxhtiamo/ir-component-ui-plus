import { createApp } from 'vue';
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
import App from './App.vue';
import router from './router';
import store from './store';
import IrComponent from '../src/index';
import '../styles/index.scss';
import 'github-markdown-css';//Markdown样式
import mitt from "mitt"  //Vue3.0版本中把$on、$off、$once等事件函数都去除掉了，只留下了$emit() 官方推荐使用第三方库mitt替换
const app =createApp(App).use(store).use(router)

app.config.globalProperties.$bus = new mitt()   //使用this.$bus.on替换this.$on
app.use(ElementPlus);
app.use(IrComponent);
//app.config.globalProperties.IrComponent=IrComponent
app.mount('#app');

export default app
