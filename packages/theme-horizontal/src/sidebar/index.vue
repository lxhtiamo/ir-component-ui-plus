<template>
    <div class="ir-sidebar-horizontal">
        <el-scrollbar style="height:100%" class="ir-menu-sidebar-container">
            <el-menu
                    :unique-opened="uniqueOpened"
                    :default-active="nowTagValue"
                    mode="horizontal"
                    :show-timeout="200"
                    :collapse="keyCollapse"
            >
                <sidebar-item
                        @setCollapse="setCollapse"
                        :menu="menu"
                        first
                        @open="open"
                        :screen="screen"
                        :props="website.menu.props"
                        :collapse="keyCollapse"
                ></sidebar-item>
            </el-menu>
        </el-scrollbar>
    </div>
</template>

<script>
    import sidebarItem from "./sidebarHorizontalItem";

    export default {
        name: "sidebarHorizontal",
        components: {sidebarItem},
        props: {
            uniqueOpened: {
                type: Boolean,
                default() {
                    return false
                }
            },
            isCollapse: {
                type: Boolean,
                default: false
            },
            screen: {
                type: Number,
                default: 2
            },
            website: {
                type: Object,
                default() {
                    return {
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
                    };
                }
            },
            nowTagValue: {
                type: String
            },
            menu: {
                type: Array,
                default() {
                    return [];
                }
            },
        },
        data() {
            return {
                // temp:this.isCollapse,
                keyCollapse: this.isCollapse
            };
        },
        created() {
        },
        watch: {
            isCollapse(n) {
                let screen = this.getScreen();
                // this.temp=screen > 1 ? n : false;
                // this.keyCollapse=this.temp;
                this.keyCollapse = screen > 1 ? n : false;
            }
        },
        // computed: {
        // 	keyCollapse() {
        // 		let screen=this.getScreen();
        // 		return screen > 1 ? this.temp : false;
        // 	}
        // },
        mounted() {
        },
        methods: {
            setCollapse() {
                // this.$parent.isCollapse=!this.$parent.isCollapse;
                // this.$emit('setCollapse')
            },
            open(item) {
                this.$emit("open", item);
            },
            getScreen: function () {
                let width = document.body.clientWidth;
                if (width >= 1200) {
                    return 3; //大屏幕
                } else if (width >= 992) {
                    return 2; //中屏幕
                } else if (width >= 768) {
                    return 1; //小屏幕
                } else {
                    return 0; //超小屏幕
                }
            },
        }
    };
</script>
<style lang="scss" scoped>
</style>

