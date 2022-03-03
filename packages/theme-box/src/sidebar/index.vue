<template>
    <div class="ir-sidebar">
        <logo :website="website" :logoSrc="logoSrc" :keyCollapse="isCollapse"></logo>
        <el-scrollbar class="ir-menu-sidebar-container">
            <el-menu
                v-show="menuOrForm === 'menu'"
                style="width: 100%;"
                :unique-opened="uniqueOpened"
                :default-active="nowTagValue"
                mode="vertical"
                :show-timeout="200"
                :collapse="isCollapse"
            >
                <sidebar-item
                    @setCollapse="setCollapse"
                    :menu="menu"
                    first
                    @open="open"
                    :screen="screen"
                    :props="website.menu.props"
                    :collapse="isCollapse"
                ></sidebar-item>
            </el-menu>
            <div class="theme-box" v-show="menuOrForm === 'form'">
                <div class="theme-box-module system-info">
                    <el-image :src="headInfo.headSrc" :class="isCollapse ? 'small-size' : ''">
                        <template v-slot:error>
                            <div class="head-load-error"></div>
                        </template>
                    </el-image>
                    <div class="info" v-show="!isCollapse">
                        <div class="info-item info-name">你好，{{ headInfo.name }}</div>
                        <div class="info-item" v-if="headInfo.deptName">
                            <el-tooltip :disabled="dnDisabled" :content="headInfo.deptName" placement="right" effect="light">
                                <span class="info-dept" ref="deptName">{{ headInfo.deptName }}</span>
                            </el-tooltip>
                        </div>
                        <div class="info-item" v-if="headInfo.role">
                            <el-tooltip :disabled="rDisabled" :content="headInfo.role" placement="right" effect="light">
                                <span class="info-role" ref="role">{{ headInfo.role }}</span>
                            </el-tooltip>
                        </div>
                    </div>
                </div>
                <div class="theme-box-module" v-if="badges[0] !== -2 || badges !== -2">
                    <ul class="theme-box-list task-message">
                        <li @click="handleWork" ref="workingTrigger" v-if="badges[0] !== -2">
                            <div>
                                <div class="fake-img"></div>
                                <span>我的待办</span>
                                <span class="badge" v-if="badges[0] !== -1">{{ badges[0] }}</span>
                            </div>
                            <i class="el-icon-arrow-right f-right"></i>
                        </li>
                        <li @click="handleRead" ref="readingTrigger" v-if="badges[1] !== -2">
                            <div>
                                <div class="fake-img"></div>
                                <span>通知公告</span>
                                <span class="badge" v-if="badges[1] !== -1">{{ badges[1] }}</span>
                            </div>
                            <i class="el-icon-arrow-right f-right"></i>
                        </li>
                    </ul>
                    <div class="first-message" v-for="pre in realPreviewList" :key="pre.unid" v-show="!isCollapse">
                        <div class="board">{{ pre[noticeAnnoProps.content] }}</div>
                    </div>
                </div>
                <div class="theme-box-module">
                    <div class="modify">
                        <span>常用功能</span>
                        <!-- <i class="el-icon-s-grid f-right modify-icon" @click="editCommonly"></i> -->
                    </div>
                    <ul class="theme-box-list ability">
                        <el-tooltip
                            v-for="(menu, index) in (commonlyUsed || commonlyUsedCopy)"
                            :key="menu.path"
                            effect="light"
                            :content="`${menu.label}${menu.parentLabel ? ('-' + menu.parentLabel) : ''}`"
                            placement="right"
                            :disabled="tooltipState[index]"
                        >
                            <li @click="open(menu)" :class="['is-pointer', 'ability-' + index % 5]">
                                {{ menu.label }}{{ menu.parentLabel ? ('-' + menu.parentLabel) : '' }}
                            </li>
                        </el-tooltip>
                    </ul>
                    <a href="javascript:void(0);" class="m-btn" @click="editCommonly">
                        <span class="m-text">添加常用</span><span class="m-icon"><i class="el-icon-plus"></i></span>
                    </a>
                </div>
            </div>
        </el-scrollbar>
        <el-row class="mode-bar">
            <el-col
                :span="12"
                @click="handleSwitch('form')"
                :class="['is-center work-icon', menuOrForm === 'form' ? 'is-active' : '']"
            >
                <div class="fake-img"></div>
            </el-col>
            <el-col
                :span="12"
                @click="handleSwitch('menu')"
                :class="['is-center menu-icon', menuOrForm === 'menu' ? 'is-active': '']"
            >
                <div class="fake-img"></div>
            </el-col>
        </el-row>

        <transition
            name="slide"
            v-if="$slots.task && badges[0] !== -2"
            @after-enter="afterEnter"
            @before-enter="resetTaskSlotStyle"
            @before-leave="resetTaskSlotStyle"
        >
            <div v-show="working" class="theme-box-slot" :style="taskSlotStyle" ref="workingDraw">
                <slot name="task"/>
            </div>
        </transition>
        <transition
            name="slide"
            v-if="badges[1] !== -2"
            @after-enter="infoSlotStyle = { right: '-310px' }"
            @before-enter="infoSlotStyle = ''"
            @before-leave="infoSlotStyle = ''"
        >
            <div v-show="reading" class="theme-box-slot" :style="infoSlotStyle" ref="readingDraw">
                <el-tabs v-model="activePane">
                    <el-tab-pane label="系统消息" name="sinfo">
                        <slot name="systemMessage">
                            <p class="is-center">—— 暂无数据 ——</p>
                        </slot>
                    </el-tab-pane>
                    <el-tab-pane label="系统公告" name="noticea">
                        <slot name="noticeAnno">
                            <div class="notice-container">
                                <ul class="notice-list" v-loading="noticeLoading" ref="noticea">
                                    <li
                                        v-for="msg in sysMessage"
                                        :key="msg.unid || msg.id"
                                        @click="seeDetail(msg)"
                                    >
                                        <div class="notice-title">
                                            {{ msg[noticeAnnoProps.title] }}
                                        </div>
                                        <div class="notice-label">
                                            <span>{{ msg[noticeAnnoProps.type] }}</span>
                                            <span>{{ msg[noticeAnnoProps.releaseT] }}</span>
                                        </div>
                                    </li>
                                </ul>
                                <el-button class="notice-more" type="text" @click="$emit('noticea-more')">更多</el-button>
                            </div>
                        </slot>
                    </el-tab-pane>
                </el-tabs>
            </div>
        </transition>
        <a-board :anno="anno" v-model:visible="realShowBoard" :props="noticeAnnoProps" ref="aBoard"></a-board>
        <el-dialog
            append-to-body
            :close-on-click-modal="false"
            title="常用功能"
            v-model="showMidify">
            <el-row class="commonly-used-transfer">
                <el-col :span="12">
                    <header>当前使用</header>
                    <ul class="common-list">
                        <li
                            v-for="(menu, index) in commonlyUsedCopy"
                            :key="menu.path"
                        >
                            <span>{{ menu.label }}{{ menu.parentLabel ? ('-' + menu.parentLabel) : '' }}</span>
                            <span class="f-right">
								<!-- <i v-show="index !== 0" class="el-icon-top is-pointer" @click="sort('front', index)"></i>
								<i v-show="index !== commonlyUsedCopy.length - 1" class="el-icon-bottom is-pointer" @click="sort('after', index)"></i> -->
								<i class="el-icon-error is-pointer" @click="remove(index)"></i>
							</span>
                        </li>
                    </ul>
                </el-col>
                <el-col :span="12">
                    <header>最多可勾选{{ commonLimit }}个常用功能</header>
                    <el-tree
                        :data="menu"
                        :props="website.menu.props"
                        node-key="path"
                        :default-expanded-keys="openedSubMenu">
                        <template v-slot="{data}">
                            <div style="flex: 1;">
                                <el-checkbox
                                    v-if="!data.children || !data.children.length"
                                    :label="data.path"
                                    v-model="commonlyUsedCopyPath"
                                    @change="addIn(data)">
                                    {{ data.label }}
                                </el-checkbox>
                                <template v-else>{{ data.label }}</template>
                            </div>
                        </template>

                    </el-tree>
                </el-col>
            </el-row>
            <template v-slot:footer>
                <el-row>
                    <el-button @click="showMidify = false">取 消</el-button>
                    <el-button type="primary" @click="handleSure">确 定</el-button>
                </el-row>
            </template>
        </el-dialog>
    </div>
</template>

<script>
import logo from "../logo";
import sidebarItem from "./sidebarItem";
import aBoard from "./board"
import {throttle} from "throttle-debounce"

export default {
    name: "sidebar",
    components: {sidebarItem, logo, aBoard},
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
        logoSrc: {
            type: String,
            default() {
                return '';
            }
        },
        commonlyUsed: {
            type: Array,
            default() {
                return [];
            }
        },//已保存的常用功能
        headInfo: Object,
        badges: Array,//待办和公告条数
        mode: String,//work:工作台模式  tradition:传统模式
        listLoad: Function,
        commonLimit: Number,//常用功能最多添加几条
        previewCount: Number,//预览-系统公告的前几条，默认使用listLoad获取的通知公告，previewList有值时无效
        previewList: Array,//预览-系统公告列表
        noticeAnnoProps: Object,
    },
    directives: {
        infinite: {
            inserted(el, binding) {
                let cb = binding.value, onScroll, observer
                const _toString = Object.prototype.toString
                const handleScroll = (mt) => {
                    let scrollBottom = el.scrollHeight - el.scrollTop - el.clientHeight
                    if (el.scrollHeight <= el.clientHeight || scrollBottom <= 10) {
                        if (_toString.call(mt) === '[object Event]') {
                            cb()
                        } else if (el.getAttribute(mt[0].attributeName) === 'noticea') {
                            cb()
                            observer.disconnect()
                            observer = null
                        }
                    } else if (observer) {
                        observer.disconnect()
                        observer = null
                    }
                }
                onScroll = throttle(200, handleScroll)
                el.LwInfinite = {onScroll}
                el.addEventListener('scroll', onScroll)

                if (el.scrollHeight <= 0) {
                    observer = new MutationObserver(onScroll);
                    observer.observe(el, {attributeFilter: ['infinite-show']});
                    cb()
                }
            },
            unbind(el) {
                let {onScroll} = el.LwInfinite
                el.removeEventListener('scroll', onscroll)
            }
        }
    },
    filters: {
        ellipsis(value) {
            if (typeof value === 'string') {
                if (value.length > 8) {
                    return value.substring(0, 7) + '...'
                }
                return value
            }
        }
    },
    data() {
        const modeMap = {
            tradition: 'menu',
            work: 'form'
        }
        return {
            // temp:this.isCollapse,
            keyCollapse: false,
            working: false,
            reading: false,
            menuOrForm: modeMap[this.mode],
            showMidify: false,
            commonlyUsedCopy: [],
            resize: 0,
            taskSlotStyle: '',
            infoSlotStyle: '',
            activePane: 'sinfo',
            sysMessage: [],
            anno: {},
            showBoard: false,
            page: {
                current: 1,
                size: 10
            },
            first: true,
            noticeLoading: false,
            tooltipState: Array(this.commonLimit).fill(true),
            dnDisabled: true,//部门信息是否需要tooltip
            rDisabled: true,//角色信息是否需要tooltip
        };
    },
    computed: {
        slotStyle() {
            let boxWidth = this.isCollapse ? 52 : 260
            return {
                width: `calc(100vw - ${boxWidth}px)`,
                height: `calc(100vh - 52px)`,
                left: `${boxWidth}px`,
                top: 0
            }
        },
        openedSubMenu() {
            let menuTree = this.commonlyUsed || [],
                len = menuTree.length,
                result = [],
                hasIn = [],
                target,
                neednt
            while (len--) {
                target = menuTree[len]
                //如果路径只是最后一个单词不一样，不需要再次遍历
                neednt = hasIn.some(v => {
                    let lastChild = /\/[\w-]+$/
                    return v.replace(lastChild, '') === target.path.replace(lastChild, '')
                })
                if (!neednt) {
                    result.push(...this.getAllParentMenu(target))
                    hasIn.push(target.path)
                }
            }
            return Array.from(new Set(result)).map(v => v.path)
        },
        commonlyUsedCopyPath() {
            return this.commonlyUsedCopy.map(v => v.path)
        },
        realPreviewList() {
            if (this.previewList && this.previewList.length > 0) {
                return this.previewList
            }
            return this.sysMessage.slice(0, this.previewCount)
        },
        realShowBoard: {
            get() {
                if (this.reading && this.showBoard) {
                    return true
                } else {
                    return false
                }
            },
            set(val) {
                this.showBoard = val
            }
        }
    },
    watch: {
        isCollapse(n) {
            let screen = this.getScreen();
            // this.temp=screen > 1 ? n : false;
            // this.keyCollapse=this.temp;
            this.keyCollapse = screen > 1 ? n : false;
        },
        reading(nv) {
            this.$emit('notice-board', nv)
        },
        working(nv) {
            this.$emit('task-board', nv)
        }
    },
    created() {
        if (this.listLoad && !this.$slots.noticeAnno) {
            let unWatch = this.$watch('activePane', val => {
                if (val === 'noticea' && this.first) {
                    this.limitedLoad().then(res => {
                        this.first = false
                        unWatch()
                    })
                }
            })
        }
    },
    mounted() {
        //我的待办和系统消息划出框的clickoutside
        const wd = this.$refs.workingDraw,
            rd = this.$refs.readingDraw,
            wt = this.$refs.workingTrigger,
            rt = this.$refs.readingTrigger,
            vm = this
        let startClick, endClick, downFn, upFn

        function mouseEventTargetNotIn(...arg) {
            for (let i = 0, l = arg.length; i < l; i++) {
                if (arg[i].contains(endClick.target) ||
                    arg[i].contains(startClick.target) ||
                    arg[i] === endClick.target ||
                    arg[i] === startClick.target) return false
            }
            return true
        }

        document.addEventListener('mousedown', downFn = e => startClick = e)
        document.addEventListener('mouseup', upFn = e => {
            if (!this.working && !this.reading) return;
            endClick = e
            if (e.target && startClick.target) {
                if (this.working && mouseEventTargetNotIn(wd, wt)) {
                    this.working = false
                }
                if (this.reading && mouseEventTargetNotIn(rd, rt, vm.$refs.aBoard.$el)) {
                    this.reading = false
                }
            }
        })
        this.$bus.on('hook:beforeDestroy', () => {
            document.removeEventListener('mousedown', downFn)
            document.removeEventListener('mouseup', upFn)
        })

        // eslint-disable-next-line no-unused-vars
        const commonlyListWatchHandle = nv => {
            this.$nextTick(this.calcCommonlyList)
        }
        if (this.commonlyUsed) {
            this.$watch('commonlyUsed', commonlyListWatchHandle)
            if (this.menuOrForm === 'form') {
                const lis = this.$el.querySelectorAll('.ability li')
                for (let i = 0, l = lis.length; i < l; i++) {
                    if (lis[i]) {
                        this.tooltipState[String(i)] = lis[i].scrollWidth <= lis[i].clientWidth
                        // this.$set(this.tooltipState, String(i), lis[i].scrollWidth <= lis[i].clientWidth)
                    }
                }
            } else {
                const mfUnWatch = this.$watch('menuOrForm', nv => {
                    if (nv === 'form') {
                        commonlyListWatchHandle()
                        mfUnWatch()
                    }
                })
            }
        } else {
            this.$watch('commonlyUsedCopy', commonlyListWatchHandle)
        }

        this.calcInfoDisable()

        let resizeCB
        window.addEventListener('resize', resizeCB = () => {
            this.calcCommonlyList()
            this.calcInfoDisable()
        })
        this.$bus.on('hook:beforeDestroy', () => {
            window.removeEventListener('resize', resizeCB)
        })
    },
    methods: {
        //常用列表tooltip是否生效计算
        calcCommonlyList() {
            const lis = this.$el.querySelectorAll('.ability li')
            for (let i = 0, l = lis.length; i < l; i++) {
                if (lis[i]) {
                    this.tooltipState[String(i)] = lis[i].scrollWidth <= lis[i].clientWidth
                    // this.$set(this.tooltipState, String(i), lis[i].scrollWidth <= lis[i].clientWidth)
                }
            }
        },
        //计算部门信息、角色信息是否需要用到tooltip
        calcInfoDisable() {
            let dn = this.$refs.deptName,
                r = this.$refs.role
            if (this.headInfo) {
                if (this.headInfo.deptName && dn) {
                    this.dnDisabled = dn.scrollWidth <= dn.offsetWidth
                }
                if (this.headInfo.role && r) {
                    this.rDisabled = r.scrollWidth <= r.offsetWidth
                }
            }
        },
        setCollapse() {
            // this.$parent.isCollapse=!this.$parent.isCollapse;
            // this.$emit('setCollapse')
        },
        open(item) {
            this.reading = this.working = false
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

        //新增的用于常用功能
        handleWork() {
            this.working = !this.working
            this.reading = false
        },
        handleRead() {
            this.reading = !this.reading
            this.working = false
        },
        handleSwitch(mark) {
            this.menuOrForm = mark
            if (mark === 'menu') {
                this.working = this.reading = false
            }
        },
        editCommonly() {
            if (this.commonlyUsed) {
                this.commonlyUsedCopy = this.commonlyUsed.slice(0);
            }
            this.showMidify = true
        },
        addIn(menu) {
            let {c = 'children', p = 'path', l = 'label'} = this.website.menu.props
            if (menu[c] && menu[c].length !== 0) {
                return
            }
            let index = this.commonlyUsedCopyPath.indexOf(menu[p])
            if (index > -1) {
                this.commonlyUsedCopy.splice(index, 1)
            } else {
                if (this.commonlyUsedCopy.length >= this.commonLimit) {
                    this.$message.warning('常用功能已到添加上限')
                    return
                }
                let parents = this.getAllParentMenu(menu)
                menu.parentLabel = parents.length > 0 ? parents.pop()[l] : ''
                this.commonlyUsedCopy.push(menu)
            }
        },
        handleSure() {
            console.log(this.commonlyUsedCopy)
            this.$emit('update:commonlyUsed', this.commonlyUsedCopy.slice(0))
            this.showMidify = false
        },
        sort(mark, index) {
            let _menu = this.commonlyUsedCopy.slice(0),
                targetIndex = mark === 'front' ? index - 1 : index + 1,
                menu = _menu[index]
            _menu[index] = _menu[targetIndex]
            _menu[targetIndex] = menu
            this.commonlyUsedCopy = _menu
        },
        remove(index) {
            this.commonlyUsedCopy.splice(index, 1)
        },
        getAllParentMenu(nodeMenu) {
            let allMenu = this.menu,
                result = []

            function getSubMenu(menuList) {
                for (let i = 0, l = menuList.length; i < l; i++) {
                    let currentMenu = menuList[i]
                    if (nodeMenu.path.startsWith(currentMenu.path)) {
                        result.push(currentMenu)
                        return currentMenu.children && currentMenu.children.length > 0 ? currentMenu.children : null
                    }
                }
            }

            // eslint-disable-next-line no-cond-assign,no-empty
            while (allMenu = getSubMenu(allMenu)) {
            }
            return result.slice(0, result.length - 1)
        },
        afterEnter() {
            this.taskSlotStyle = {right: '-310px'}
        },
        resetTaskSlotStyle() {
            this.taskSlotStyle = ''
        },
        closeTaskBoard() {
            this.working = false
        },
        closeReadBoard() {
            this.reading = false
        },
        infiniteLoad() {//无限滚动加载
            if (!this.listLoad) return;
            if (this.loading) return;
            this.loading = true
            let remainder = this.sysMessage.length % this.page.size,
                current,
                resolve
            if (remainder === 0) {
                this.page.current++
                resolve = (list, refresh) => {
                    this.sysMessage.push(...list)
                    this.loading = false
                }
            } else {
                resolve = (list, refresh) => {
                    this.sysMessage.splice(-remainder, remainder, ...list)
                    this.loading = false
                }
            }
            this.listLoad(resolve, this.page)
        },
        limitedLoad() {
            const vm = this
            this.noticeLoading = true
            return new Promise((resolve, reject) => {
                this.listLoad(list => {
                    this.sysMessage = Array.isArray(list) ? list : []
                    this.noticeLoading = false
                    resolve()
                    return list => vm.sysMessage = Array.isArray(list) ? list : []//返回刷新方法
                })
            })
        },
        noop() {
        },
        seeDetail(anno) {
            this.anno = anno
            this.showBoard = true
        }
    }
}
</script>