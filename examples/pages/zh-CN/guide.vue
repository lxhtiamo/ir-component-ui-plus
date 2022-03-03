<template>
    <!-- Created by lin on 2022/2/28/028,name sss-->
    <div class="guide">
        <sideNav :menus="navsData" base="/guide"></sideNav>
    </div>
</template>

<script>


import sideNav from '../../components/sideNav'

/**
 * Created by lin on 2022/2/28/028.
 */
export default {
    //组件
    components: {sideNav},
    //传参数
    props: [],
    //实体变量
    data() {
        return {
            navsData: [
                {
                    path: '/design',
                    name: '设计原则'
                },
                {
                    path: '/nav',
                    name: '导航'
                }
            ]
        }
    },
    //计算
    computed: {},
    //监听
    watch: {},
    //初始化
    created() {
        console.log('footer')
    },
    //加载完成
    mounted() {
    },

    //方法
    methods: {},
}
</script>
<!--样式-->
<style lang="scss">
</style>
<!--样式-->
<style lang="scss" scoped>
.guide {
    width: 100%;
    height: 100%;
}

</style>