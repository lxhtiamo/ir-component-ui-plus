<template>
    <div class="ir-horizontal-top">
        <div class="top-bar__left">
            <logoH :website="website" :logoSrc="logoSrc" :keyCollapse="keyCollapse"></logoH>
        </div>
        <div class="top-bar__right">
            <div class="top-bar__slot">
                <slot name="topBar"></slot>
            </div>
            <top-setting v-if="isRightSetting" :website="website" :themeObj="themeObj" :themeOption="themeOption"
                         :chooseTheme="chooseTheme" @changeTheme="changeTheme"></top-setting>
        </div>
    </div>
</template>
<script>
    import topSetting from "./top-setting";
    import logoH from "./logoHorizontal";

    export default {
        name: "topHorizontal",
        data() {
            return {
                keyCollapse: this.isCollapse
            };
        },
        filters: {},
        components: {
            topSetting, logoH
        },
        props: {
            isRightSetting: {
                type: Boolean,
                default: false
            },
            isCollapse: {
                type: Boolean,
                default: false
            },
            screen: {
                type: Number,
                default: 2
            },
            logoSrc: {
                type: String,
                default() {
                    return '';
                }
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
            themeObj: {
                type: Array,
                default() {
                    return []
                }
            },
            chooseTheme: {
                type: Object,
            },
            themeOption: {
                type: Object
            }
        },
        created() {
        },
        mounted() {
        },
        methods: {
            setCollapse() {
                this.$parent.showCollapse();
            },
            //通知父级主题改变
            changeTheme(obj) {
                this.$emit('changeTheme', obj);
            }
        }
    };
</script>
