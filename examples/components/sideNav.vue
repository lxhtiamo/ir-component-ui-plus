<template>
    <!-- Created by lin on 2022/2/28/028,name sideNav-->
    <div class="sideNav">
        <el-container style="display: flex;justify-content: center">
            <!--            <el-header style="padding: 0">
                            <mainHeader></mainHeader>
                        </el-header>-->
            <div style="width: 100%;display: flex;justify-content: center;padding: 55px 30px 95px;box-sizing: border-box;">
                <div class="content-box">
                    <el-container>
                        <el-aside width="240px">
                            <div v-for="(item, key) in menus" :key="key">
                                <template v-if="item.path">
                                    <router-link class="menu-link"
                                                 v-if="item.path"
                                                 active-class="active"
                                                 :to="base + item.path"
                                                 exact
                                                 v-text="item.title || item.name">
                                    </router-link>
                                </template>
                                <template v-if="item.children&&Array.isArray(item.children)&&item.children.length>0">
                                    <div class="title-box">{{item.name}}</div>
                                    <div v-for="(c_item, i) in item.children" :key="i">
                                        <router-link class="menu-link"
                                                     v-if="c_item.path"
                                                     active-class="active"
                                                     :to="base + c_item.path"
                                                     exact
                                                     v-text="c_item.title || c_item.name">
                                        </router-link>
                                    </div>
                                </template>
                                <template v-if="item.groups&&Array.isArray(item.groups)&&item.groups.length>0">
                                    <div class="title-box">{{item.name}}</div>
                                    <div v-for="(g_item, i) in item.groups" :key="i">
                                        <router-link class="menu-link"
                                                     v-if="g_item.path"
                                                     active-class="active"
                                                     :to="base + g_item.path"
                                                     exact
                                                     v-text="g_item.title || g_item.name">
                                        </router-link>
                                    </div>
                                </template>
                            </div>
                        </el-aside>
                        <el-main>
                            <router-view class="right-content"></router-view>
                        </el-main>
                    </el-container>
                </div>
            </div>
        </el-container>

    </div>
</template>

<script>
//import mainHeader from "./header"

/**
 * Created by lin on 2022/2/28/028.
 */
export default {
    name: 'sideNav',
    //组件
    components: {},
    //传参数
    props: {
        menus: {
            type: Array,
        },
        base: { //上一级的目录
            type: String,
            default: ''
        }
    },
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
.menu-link {
    text-decoration: none;
    display: block;
    padding: .625rem 2rem .625rem 1.5rem;
    line-height: 1.5;
    font-size: .9rem;
    margin: 8px 8px;
    border-radius: 8px;
    color: #333333;

    &:hover {
        color: #2a7fff;
    }
}

.menu-link.active {
    background-color: #ECF5FF;
    color: #2a7fff;
}

.title-box {
    padding: .625rem 2rem .625rem 0.5rem;
    line-height: 1.5;
    font-size: 16px;
    color: #333333;
}


.sideNav {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
}

.content-box {
    width: 1140px;
    display: flex;
    justify-content: center;
}

.right-content {
    padding-left: 25px;
    margin-left: -1px;

    h2 {
        margin-bottom: 10px;
    }

    h3 {
        font-size: 22px;
        font-weight: normal;
        margin: 0 0 30px;
        color: #1f2d3d;
    }

    p {
        line-height: 1.6;
        font-size: 14px;
        color: #5e6d82;
    }

    ul {
        margin-bottom: 50px;
        padding-left: 0;
    }

    li {
        font-size: 14px;
        margin-bottom: 10px;
        color: #99a9bf;
        list-style: none;

        &:before {
            content: '';
            display: inline-block;
            width: 4px;
            height: 4px;
            border-radius: 50%;
            vertical-align: middle;
            background-color: #5e6d82;
            margin-right: 5px;
        }

        strong {
            color: #5e6d82;
            font-weight: 400;
        }
    }
}
</style>