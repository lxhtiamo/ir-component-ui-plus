
<template>
    <div class="about">
        <h1>测试组件</h1>
    </div>
    <div>
        <h1>IrTable组件</h1>
        <IrTable :data="data" :option="option">
        </IrTable>
        <IrTable :data="data" :option="option">
            <template #price>
                <div style="height: 180px;width: 100px;margin: 10px 0;">
                    <img
                        style="height: 100%;display:inline-block;"
                        src="https://cube.elemecdn.com/6/94/4d3ea53c084bad6931a56d5158a48jpeg.jpeg">
                    <img>
                    <img
                        style="height: 100%;display:inline-block;"
                        src="https://cube.elemecdn.com/6/94/4d3ea53c084bad6931a56d5158a48jpeg.jpeg">
                    <img>
                </div>
            </template>
        </IrTable>
    </div>

    <div>
        <h1>ir-theme组件</h1>
        <div style="transform: translateZ(0);height: 600px;overflow:hidden;">
            <ir-theme :ir-main-padding="'24px'" :nowTagValue="'/data-manage/key-data'"
                      :onlyShowMainArea="false" :website="website" :logoSrc="'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg'"
                      :breadCrumb="breadCrumb" :menu="menu" :theme="'irThemeLinearGradient'" :themeObj="themeObj" :uniqueOpened="true">
                <template v-slot:topBarRight>
                    <el-dropdown>
					<span class="el-dropdown-link">
						{{ userName }}
						<i class="el-icon-arrow-down el-icon--right"></i>
					</span>
                        <template v-slot:dropdown>
                            <el-dropdown-menu >
                                <el-dropdown-item  divided
                                >退出系统</el-dropdown-item
                                >
                            </el-dropdown-menu>
                        </template>

                    </el-dropdown>
                </template>
                <template v-slot:main>
                    <div style="background:#d9fdfd;width:100%;height:100%;color:#666;font-size: 44px;font-weight: bold;">
                        主要内容区域
                    </div>
                </template>

            </ir-theme>
        </div>
    </div>
    <div>
        <h1>ir-theme组件</h1>
        <div>
            <div style="transform: translateZ(0);height: 600px;overflow:hidden;">
                <ir-theme-box :ir-main-padding="'24px'" :nowTagValue="'/data-manage/key-data'"
                              :onlyShowMainArea="false" :website="website" :logoSrc="'http://218.104.238.200:11898/listing/img/icon/logo.png'"
                              :breadCrumb="breadCrumb" :menu="menu" :theme="'irThemeLinearGradient'" :themeObj="themeObj" :uniqueOpened="true"
                              v-model:commonlyUsed="commonlyUsed"
                              :list-load="listLoad"
                              :head-info="headInfo"
                              :badges="badges"
                              mode="work">
                    <template v-slot:topBarRight>
                        <el-dropdown>
					<span class="el-dropdown-link">
						{{ userName }}
						<i class="el-icon-arrow-down el-icon--right"></i>
					</span>
                            <template v-slot:dropdown>
                                <el-dropdown-menu >
                                    <el-dropdown-item  divided
                                    >退出系统</el-dropdown-item
                                    >
                                </el-dropdown-menu>  
                            </template>
                           
                        </el-dropdown>
                    </template>
                    <template v-slot:main>
                        <div style="background:#d9fdfd;width:100%;height:100%;color:#666;font-size: 44px;font-weight: bold;">
                            主要内容区域
                        </div>
                    </template>
                    <template v-slot:task>
                        <div ><el-button>dddddddd</el-button></div>
                    </template>
                    <template v-slot:noticeAnno>
                        <div >这里是noticeAnno插槽，是每个业务系统自己的业务</div>
                    </template>
                    <template v-slot:systemMessage>
                        <div >系统消息插槽</div>
                    </template>
                 
                   

                </ir-theme-box>
            </div>
        </div>
    </div>
</template>

<script>
import IrTable from '../../packages/table/src/main.vue'
export default {
    name: 'about',
    components: {IrTable},
    props: [],
    data () {
        return {
            data: {
                unid: '1',
                name: '11',
                price: '123',
                date: '2019-01-01 12:21:21',
                address: '地址'
            },
            badges:[2,55],
            option: {
                config: [
                    { label: "单号", prop: "unid",  width: "260px" },
                    { label: "商品名称", prop: "name",  width: "calc(100% - 260px)" },
                    { label: "价格", prop: "price",  width: "100%", slot: true, height: "400px" },
                    { label: "订单日期", prop: "date",  width: "50%" },
                    {
                        label: "收货地址",
                        prop: "address"
                        ,  width: "50%"
                    }
                ],
            },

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
                { path: '/wel/index', component: 'page/wel', children: [], menuNumber: '', dynamicIcon: 'http://218.104.238.200:11898/listing/img/icon/guangxi/首页_1.png', moduleName: '首页', icon: 'http://218.104.238.200:11898/listing/img/icon/guangxi/首页.png', id: '3ffc771b21cc4d448d27eb2721427066', label: '首页', isMenu: true },
                {
                    path: '/sphere-manage',
                    component: '',
                    children: [
                        { path: '/sphere-manage/risk-feature', component: 'views/sphere-manage/risk-feature/index', children: [], menuNumber: '', dynamicIcon: '', moduleName: '风险特征维护', icon: '', id: '338368f94998468ea12aae5efe8d0425', label: '风险特征维护', isMenu: true },
                    ],
                    menuNumber: '',
                    dynamicIcon: 'http://218.104.238.200:11898/listing/img/icon/guangxi/要素管理_1.png',
                    moduleName: '风险特征库',
                    icon: 'http://218.104.238.200:11898/listing/img/icon/guangxi/要素管理.png',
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
                    dynamicIcon: 'http://218.104.238.200:11898/listing/img/icon/guangxi/清单管理_1.png',
                    moduleName: '数据管理',
                    icon: 'http://218.104.238.200:11898/listing/img/icon/guangxi/清单管理.png',
                    id: '429bc4d1c70b42358cd121c40b68ba05',
                    label: '数据管理',
                    isMenu: true,
                }
            ],
            themeObj:[
                { name: '深海蓝（默认）', className: 'irThemeDefault' },
                { name: '天青蓝', className: 'irThemePlain' },
                { name: '极光蓝', className: 'irThemeLighterBlue' },
                { name: '紫罗兰', className: 'irThemeLinearGradient'},
                { name: '藏青色', className: 'irThemeNavyBlue'},
                { name: '暗黑模式', className: 'irThemeDarkMode'},
            ],
            uniqueOpened:true,
            commonlyUsed: [
                { path: '/sphere-manage/risk-feature', component: 'views/sphere-manage/risk-feature/index', children: [], menuNumber: '', dynamicIcon: '', moduleName: '风险特征维护', icon: '', id: '338368f94998468ea12aae5efe8d0425', label: '风险特征维护', isMenu: true },
                { path: '/sphere-manage/risk-bug', component: 'views/sphere-manage/risk-feature/index', children: [], menuNumber: '', dynamicIcon: '', moduleName: '风险特征维护', icon: '', id: '338368f94998468ea12aae5efe8d0425', label: '风险特征', isMenu: true },
            ],
            headInfo: {
                name: '哈哈哈',
                deptName: '南宁市公安局jujujuju',
                role: '执法人员efaef'
            }
        }
    },

    computed: {
    },
    watch: {
        commonlyUsed(n, o){
            console.log('commonlyUsed数据更新----', n)
        }
    },
    created () {
    },
    mounted () {
    },
    unmounted () {
    },
    methods: {
        listLoad(resolve, page){
            let num = 6,
                list = []
            while(num--){
                list.push({
                    title: `标题${num}-${(Math.random() + '').slice(-6)}`,
                    content: (Math.random() + '').repeat(Math.floor(Math.random() * 10)),
                    files: [{
                        fileName: '瞎来吧' + num + '.jpg'
                    }],
                    releaser: 'loooo',
                    releaseTime: '2020-04-17',
                    type: '3333'
                })
            }
            resolve(list)
        }
    },
}
</script>
<style lang="scss">
</style>
<style lang="scss" scoped>
</style>