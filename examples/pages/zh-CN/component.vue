<!--组件页面说明文档-->

<template>
    <div class="guide">
        <sideNav :menus="navsData" base="/component"></sideNav>
    </div>
</template>
<script>
import sideNav from '../../components/sideNav'
import {menus} from "../../const/component-nav";

export default {
    components: {sideNav},
    data() {
        return {
            navsData: [],//组件模块导航菜单
        };
    },
    watch: {},
    computed: {},
    methods: {},

    created() {
        this.navsData = JSON.parse(JSON.stringify(menus));
    },
    mounted() {

    },

};
</script>
<style lang="scss">
</style>
<!--样式-->
<style lang="scss" scoped>
.guide {
    width: 100%;
    height: 100%;
}

</style>