<template>
    <div class="markdown-body md-box">
        <component :is="currentView"></component>
    </div>
</template>
<script>
// eslint-disable-next-line no-unused-vars
import mds from '../../../examples/docs/markdowns';
//import changeLog from '../../../examples/docs/CHANGELOG.zh-CN.md';
export default {
    // eslint-disable-next-line vue/no-unused-components
    components: {},
    data() {
        return {
            currentView:null,//当前的文档组件
            navsData: mds,
        };
    },
    watch: {
        $route: {
            handler: function (val) {
                console.log("$route==" + val);//path: "/component/changelog"
                this.findComponent(val)
            },
            // 深度观察监听
            deep: true,
            immediate: true,//第一次也监听

        }
    },
    created() {
    },
    mounted() {


    },
    methods: {
        // eslint-disable-next-line no-unused-vars
        /*根据路由的路径匹配所需的md文件组件,并加载到component组件上*/
        findComponent(val) {
            if (Array.isArray(this.navsData) && this.navsData.length > 0) {
                for (const mdsElement of this.navsData) {
                    if (val.path.includes(mdsElement.name)) {
                        this.currentView = mdsElement.component;
                        return
                    }
                }
            }
        },
    },
};
</script>
<style lang="scss">

</style>