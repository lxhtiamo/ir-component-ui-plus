<template>
    <!-- Created by lin on 2022/3/3/003,name other-->
    <div class="other">
        <div>
            <h1>ir-theme-horizontal组件</h1>
            <ir-theme-horizontal :ir-main-padding="'24px'" :nowTagValue="'/data-manage/key-data'"
                                 :onlyShowMainArea="false" :website="website" :logoSrc="'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg'"
                                 :breadCrumb="breadCrumb" :menu="menu" :theme="'irThemeHorizontalCyan'" :themeObj="themeObj" :uniqueOpened="true">
                <template v-slot:topBarRight>
                    <el-dropdown trigger="click">
					<span class="el-dropdown-link">
						{{ userName }}
						<i class="el-icon-arrow-down el-icon--right"></i>
					</span>
                        <template #dropdown>
                            <el-dropdown-menu >
                                <el-dropdown-item>退出系统1</el-dropdown-item>
                            </el-dropdown-menu>
                        </template>
                    </el-dropdown>
                </template>
                <template v-slot:main style="height: 100%">
                    <div style="background:#d9fdfd;width:100%;height:100%;color:#666;font-size: 44px;font-weight: bold;">
                        <div>测试数据</div>
                        <div>测试数据</div>
                        <div>测试数据</div>
                        <div>测试数据</div>
                        <div>测试数据</div>
                    </div>
                </template>
            </ir-theme-horizontal>
        </div>
    </div>
</template>

<script>
/**
 * Created by lin on 2022/3/3/003.
 */
export default {
    name: 'other',
    //组件
    components: {},
    //传参数
    props: [],
    //实体变量
    data() {
        return {

            userName:'管理员',
            website:{
                indexTitle: "政务监管管理系统",
                logo: "政",
                //配置菜单的属性
                menu: {
                    props: {
                        label: "label",
                        path: "path",
                        icon: "icon",
                        children: "children"
                    }
                }
            },
            breadCrumb:[
                {
                    name: "首页",
                    path: "/"
                },
                {
                    name: "测试管理"
                },
                {
                    name: "测试面包屑",
                    path: "/theme"
                }
            ],
            menu:[
                { path: '/wel/index', component: 'page/wel', children: [], menuNumber: '', dynamicIcon: 'https://cube.elemecdn.com/6/94/4d3ea53c084bad6931a56d5158a48jpeg.jpeg', moduleName: '首页', icon: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg', id: '3ffc771b21cc4d448d27eb2721427066', label: '首页', isMenu: true },
                {
                    path: '/sphere-manage',
                    component: '',
                    children: [
                        { path: '/sphere-manage/risk-feature', component: 'views/sphere-manage/risk-feature/index', children: [], menuNumber: '', dynamicIcon: '', moduleName: '风险特征维护', icon: '', id: '338368f94998468ea12aae5efe8d0425', label: '风险特征维护', isMenu: true },
                    ],
                    menuNumber: '',
                    dynamicIcon: 'https://cube.elemecdn.com/6/94/4d3ea53c084bad6931a56d5158a48jpeg.jpeg',
                    moduleName: '风险特征库',
                    icon: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
                    id: '9220d08250c4441db0358fdbac878a6e',
                    label: '风险特征库',
                    isMenu: true,
                },
                {
                    path: '/data-manage',
                    component: '',
                    children: [
                        { path: '/data-manage/key-data', component: 'views/data-manage/key-data/index', children: [], menuNumber: null, 	dynamicIcon: null, moduleName: '数据标准', icon: '', id: '584cce67827044d0abf5ad741f1a8ea7', label: '数据标准', isMenu: true }
                    ],
                    menuNumber: '',
                    dynamicIcon: 'https://cube.elemecdn.com/6/94/4d3ea53c084bad6931a56d5158a48jpeg.jpeg',
                    moduleName: '数据管理',
                    icon: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
                    id: '429bc4d1c70b42358cd121c40b68ba05',
                    label: '数据管理',
                    isMenu: true,
                }
            ],
            themeObj:[
                { name: '天青色', className: 'irThemeHorizontalCyan'}
            ],
            uniqueOpened:true
        }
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
    //销毁
    unmounted() {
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
.other {
    width: 100%;
    height: 100%;
}
</style>