<template>
    <div class="menu-wrapper">
        <template v-for="item in menu">
            <el-menu-item
                v-if="validatenull(item[childrenKey]) && vaildRoles(item)"
                :index="item[pathKey]"
                @click="open(item)"
                :key="item[labelKey]"
                :class="{ 'is-active': vaildAvtive(item) }">
                <template v-slot:title>
                    <div style="display: flex;align-items: center">
                        <i :class="item[iconKey]"></i>
                        <img v-if="item[iconKey]" :src="item[iconKey]" class="icon" alt="" width="16" height="16" style="margin-right: 8px"/>
                        <img
                            v-if="item[iconKey]"
                            :src="dynamicIcon(item[iconKey])"
                            class="icon_sel" alt="" width="16" height="16" style="margin-right: 8px"/>
                        <span>{{ item[labelKey] }}</span>
                    </div>

                </template>
            </el-menu-item>
            <el-sub-menu
                v-else-if="!validatenull(item[childrenKey]) && vaildRoles(item)"
                :index="item[pathKey]"
                :key="item[labelKey]"
            >
                <template v-slot:title>
                    <div style="display: flex;align-items: center">
                        <i :class="item[iconKey]"></i>
                        <img
                            v-if="item[iconKey]"
                            :src="item[iconKey]"
                            class="icon"
                            alt="" width="16" height="16" style="margin-right: 8px"/>
                        <img
                            v-if="item[iconKey]"
                            :src="dynamicIcon(item[iconKey])"
                            class="icon_sel"
                            alt="" width="16" height="16" style="margin-right: 8px"/>
                        <span
                            :class="{ 'el-menu--display': collapse && first }"
                        >{{ item[labelKey] }}</span>
                    </div>
                </template>
                <template v-for="(child, cindex) in item[childrenKey]">
                    <el-menu-item
                        :index="child[pathKey]"
                        @click="open(child)"
                        :class="{ 'is-active': vaildAvtive(child) }"
                        v-if="validatenull(child[childrenKey])"
                        :key="child[labelKey]">
                        <template v-slot:title>
                            <div style="display: flex;align-items: center">
                                <i :class="child[iconKey]"></i>
                                <img v-if="child[iconKey]" :src="child[iconKey]" alt="" width="16" height="16" style="margin-right: 8px"/>
                                <span>{{ child[labelKey] }}</span>
                            </div>
                        </template>
                    </el-menu-item>
                    <sidebarHorizontalItem
                        v-else
                        :menu="[child]"
                        :key="cindex"
                        :props="props"
                        :screen="screen"
                        :collapse="collapse"
                        @open="open"
                    ></sidebarHorizontalItem>
                </template>
            </el-sub-menu>
        </template>
    </div>
</template>
<script>
import {validatenull} from "../util/validate";
import config from "./config.js";

let toRouter;
let fromRouter;
export default {
    name: "sidebarHorizontalItem",
    data() {
        return {
            config: config
        };
    },
    props: {
        menu: {
            type: Array
        },
        screen: {
            type: Number
        },
        first: {
            type: Boolean,
            default: false
        },
        props: {
            type: Object,
            default: () => {
                return {};
            }
        },
        collapse: {
            type: Boolean
        },
        nowTagValue: {
            type: String
        }
    },
    created() {
    },
    mounted() {
    },
    computed: {
        labelKey() {
            return this.props.label || this.config.propsDefault.label;
        },
        pathKey() {
            return this.props.path || this.config.propsDefault.path;
        },
        iconKey() {
            return this.props.icon || this.config.propsDefault.icon;
        },
        dynamicIcon() {
            return function (path) {
                let index = path.lastIndexOf(".");
                path = path.slice(0, index) + "_1" + path.slice(index);
                return path;
            };
        },
        childrenKey() {
            return this.props.children || this.config.propsDefault.children;
        }
    },
    watch: {
        // 利用watch方法检测路由变化：
        $route: {
            handler: function (val, oldVal) {
                toRouter = val;
                if (this.isInMenu(oldVal)) {
                    fromRouter = oldVal;
                }
            },
            // 深度观察监听
            deep: true
        }
    },
    methods: {
        // 指定路由检验是否在菜单中存在
        isInMenu(router) {
            let result = 0;
            this.menu.forEach(obj => {
                result += this.checkMenu(obj, router) ? 0 : 1;
            });
            return result == 0 ? false : true;
        },
        checkMenu(obj, router) {
            if (!router || obj.path == router.path) {
                return false;
            } else {
                let result = 0;
                obj.children.forEach(obj => {
                    result += this.checkMenu(obj, router) ? 0 : 1;
                });
                return result == 0 ? true : false;
            }
        },
        vaildAvtive(item) {
            let customize = false;
            if (
                fromRouter &&
                !this.isInMenu(toRouter) &&
                fromRouter.path == item[this.pathKey]
            ) {
                customize = true;
            }
            const groupFlag = (item["group"] || []).some(ele =>
                this.$route ? this.$route.path.includes(ele) : false
            );
            return (
                this.nowTagValue === item[this.pathKey] ||
                groupFlag ||
                customize
            );
        },
        vaildRoles(item) {
            return true;
        },
        validatenull(val) {
            return validatenull(val);
        },
        setCollapse() {
            this.$emit('setCollapse');
            // this.$parent.setCollapse();
        },
        open(item) {
            if (this.screen <= 1) this.setCollapse();
            this.$emit("open", item);
        }
    }
};
</script>
