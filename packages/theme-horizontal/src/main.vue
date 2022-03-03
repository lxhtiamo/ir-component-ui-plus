<template>
    <div class="horizontal">
        <div class="ir-theme-horizontal" :class=" [isCollapse?'ir--collapse':'',chooseTheme[themeOption.className]]">
            <div class="ir-header-horizontal">
                <topHorizontal :isRightSetting="isRightSetting" :isCollapse="isCollapse" @changeTheme="changeTheme"
                               :chooseTheme="chooseTheme"
                               :themeOption="themeOption" :themeObj="themeObj" :screen="screen" :logoSrc="logoSrc"
                               :website="website">
                    <template v-slot:topBar>
                        <slot name="topBarRight">
                        </slot>
                    </template>
                </topHorizontal>
            </div>
            <!--<div class="ir-layout" :class="{'ir-theme__hide':onlyShowMainArea}">-->
            <div class="ir-newtop" :class="{'ir-theme__hide':onlyShowMainArea}">
                <!-- 左侧导航栏 -->
                <sidebar
                        @open="open"
                        :website="website"
                        :isCollapse="isCollapse"
                        :screen="screen"
                        :menu="menu"
                        :nowTagValue="nowTagValue"
                        :uniqueOpened="uniqueOpened"
                        @setCollapse="setCollapse"
                />
            </div>
            <div style="height: calc( 100% - 105px);">
                <div class="outer-container">
                    <div class="inner-container">
                        <div class="content-horizontal">
                            <div class="ir-main-div">
                                <!-- 主体视图层 -->
                                <slot name="main"></slot>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
    import topHorizontal from "./top-horizontal/";
    import sidebar from "./sidebar/";
    import {themeObj} from './util/setting';

    export default {
        components: {
            topHorizontal,
            sidebar
        },
        name: "IrThemeHorizontal",
        data() {
            return {
                isRightSetting: false,
                isCollapse: false,
                screen: 2,
                chooseTheme: {
                    [this.themeOption.name]: themeObj[0].name,
                    [this.themeOption.className]: themeObj[0].className
                },
                location: location,
            };
        },
        props: {
            website: {
                type: Object,
                default() {
                    return {};
                }
            },
            menu: {
                type: Array,
                default() {
                    return [];
                }
            },
            breadCrumb: {
                type: Array,
                default() {
                    return [];
                }
            },
            theme: {
                type: String,
                default() {
                    return themeObj[0].className;
                }
            },
            nowTagValue: {
                type: String
            },
            irMainPadding: {
                type: String,
                default() {
                    return '24px';
                }
            },
            logoSrc: {
                type: String,
                default() {
                    return '';
                }
            },
            onlyShowMainArea: {
                type: Boolean,
                default() {
                    return false;
                }
            },
            themeObj: {
                type: Array,
                default() {
                    return [
                        themeObj[0]
                    ]
                }
            },
            themeOption: {
                type: Object,
                default() {
                    return {
                        name: "name",
                        className: "className"
                    }
                }
            },
            uniqueOpened: {
                type: Boolean,
                default() {
                    return false
                }
            }
        },

        watch: {
            //监听主题变化赋值主题
            theme(newVal) {
                this.themeObj.map((item) => {
                    if (item[this.themeOption.className] == this.theme) {
                        this.chooseTheme = item;
                        return;
                    }
                });
            },
            themeObj(newVal) {
                newVal.map((item) => {
                    if (item[this.themeOption.className] == this.theme) {
                        this.chooseTheme = item;
                        return;
                    }
                });
            },
            isCollapse(nVal) {
                this.$emit('collapse-change', nVal)
            }
        },
        created() {
            this.themeObj.map((item) => {
                if (item[this.themeOption.className] == this.theme) {
                    this.chooseTheme = item;
                    return;
                }
            });
        },
        mounted() {
            this.init();
            this.resize();
        },
        methods: {
            //面包屑匹配
            breadMatch(bread) {
                this.matchPatch(this.menu, bread)
                // this.$router.push({path:bread.path});
                return;
            },
            matchPatch(list, bread) {
                for (let item of list) {
                    if (item.path === bread.path) {
                        if (item.component) {
                            this.$router.push({path: bread.path});
                        } else {
                            return;
                        }
                    } else {
                        if (item.children.length > 0) {
                            this.matchPatch(item.children, bread)
                        }
                    }

                }

            },
            open(item) {
                this.$emit("open", item);
            },
            setCollapse() {
                this.isCollapse = !this.isCollapse;
            },
            showCollapse() {
                this.isCollapse = !this.isCollapse;
            },
            // 屏幕检测
            init() {
                this.screen = this.getScreen();
                // this.isCollapse = this.getScreen() <= 1 ? true : false;
            },
            resize() {
                window.onresize = () => {
                    // setTimeout(() => {
                    // this.init();
                    this.isCollapse = this.getScreen() <= 1 ? true : false;
                    // }, 0);
                };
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
            changeTheme(obj) {
                this.$emit('changeTheme', obj);
            }
        }
    };
</script>