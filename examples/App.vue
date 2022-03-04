<template>
    <div id="app" class="app-box">
<!--    组件库主题界面    -->
        <MainHeader></MainHeader>
        <div class="div-content-box">
            <router-view></router-view>
        </div>
<!--    下面是用来开发测试组件的页面,随便自己建,,用完记得注释掉    -->
<!--        <router-link to="/">Home</router-link>====
        <router-link to="/about">About</router-link>=====
        <router-link to="/other">other</router-link>====
        <router-link to="/gtt">甘特图</router-link>====
        <router-view></router-view>-->
    </div>
</template>


<script>
import MainHeader from './components/header';
export default {
    //组件
    // eslint-disable-next-line vue/no-unused-components
    components: {MainHeader},
    //传参数
    props: [],
    //实体变量
    data() {
        return {}
    },
    //计算
    computed: {},
    //监听
    watch: {},
    //初始化
    created() {
    },
    //加载完成
    mounted() {
    },
    //方法
    methods: {},
}

</script>
<style lang="scss">

.app-box{
    height:100%;
    width:100%;
}
.div-content-box{
    height: calc(100% - 60px);
    width: 100%;
}

</style>
