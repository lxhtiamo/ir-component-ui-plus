<template>
    <!-- Created by lin on 2022/2/25/025,name index-->
    <div class="index">
        <el-input></el-input>
            <el-button class="box">
                <slot/>
            </el-button>
        <el-button>Default</el-button>
        <el-button type="primary">Primary</el-button>
        <el-button type="success">Success</el-button>
        <el-button type="info">Info</el-button>
        <el-button type="warning">Warning</el-button>
        <el-button type="danger">Danger</el-button>
        <el-button>中文</el-button>
    </div>
</template>

<script>
/**
 * Created by lin on 2022/2/25/025.
 */
export default {
    name: 'LiButton',
    //组件
    components: {},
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
<!--样式-->
<style lang="scss">
</style>
<!--样式-->
<style lang="scss" scoped>
.index {
    width: 100%;
    height: 100%;
}
.box {
    width: 150px;
    height: 40px;
    line-height: 40px;
    border: 2px solid #999;
    text-align: center;
    color: #fff;
    font-weight: bold;
    background: blue;
}
</style>