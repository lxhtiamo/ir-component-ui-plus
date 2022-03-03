<template>
	<div :class="['ir-theme-box', isCollapse ? 'ir--collapse' : '']">
		<!-- 顶部导航栏 -->
        <top class="itb-header" :style="{ 'margin-left': layoutMarginLeft}" :isCollapse="isCollapse" :screen="screen" :website="website" >
            <template v-slot:topBar>
                <slot name="topBarRight"></slot>	
            </template>
        </top>
        <!-- 左侧导航栏 -->
        <sidebar
            class="itb-menu"
            @open="open"
            :website="website"
            :isCollapse="isCollapse"
            :screen="screen"
            :menu="menu"
            :nowTagValue="nowTagValue"
            :logoSrc="logoSrc"
            :uniqueOpened="uniqueOpened"
            @setCollapse="setCollapse"
            v-model:commonlyUsed="commonlyUsedCopy"
            :head-info="headInfo"
            :badges="badges"
            :mode="mode"
            :list-load="listLoad"
            :common-limit="commonLimit"
            :preview-count="previewCount"
            :preview-list="previewList"
            :notice-anno-props="noticeAnnoProps"
            @noticea-more="$emit('noticea-more')"
            @task-board="handleTaskBoard"
            @notice-board="handleNoticeBoard"
            ref="sidebar"
        >
            <template v-if="$slots.task" v-slot:task>
                <slot name="task"></slot>
            </template>
            <template v-if="$slots.systemMessage" v-slot:systemMessage>
                <slot name="systemMessage"></slot>
            </template>
            <template v-if="$slots.noticeAnno" v-slot:noticeAnno>
                <slot name="noticeAnno"></slot>
            </template>
        </sidebar>
		<div class="ir-layout" :class="{'ir-theme__hide':onlyShowMainArea}" :style="{ 'margin-left': layoutMarginLeft}">
            <el-breadcrumb class="irb-main-top" separator-class="el-icon-arrow-right">
                <el-breadcrumb-item
                    :key="index"
                    v-for="(bread, index) in breadCrumb"
                >
                    <a v-if="bread.path" style="text-decoration:none" @click="breadMatch(bread)">{{ bread.name }}</a>
                    <a v-if="!bread.path" style="text-decoration:none">{{ bread.name }}</a>
                </el-breadcrumb-item>
            </el-breadcrumb>
            <div class="ir-main-div">
                <!-- 主体视图层 -->
                <slot name="main"></slot>
            </div>
		</div>
	</div>
</template>
<script>
import top from "./top/";
import sidebar from "./sidebar/";
import {themeObj} from './util/setting';
import { addResizeListener, removeResizeListener } from "../../../src/utils/resize-event"
export default {
	components: {
		top,
		sidebar
	},
	name: "IrThemeBox",
	data() {
		return {
			isCollapse: false,
			screen: 2,
			chooseTheme:{
				[this.themeOption.name]:themeObj[0].name,
				[this.themeOption.className]:themeObj[0].className
			},
            location:location,
            layoutMarginLeft: '0',
		};
	},
	props: {
		website: {
			type: Object,
			default() {
				return {
					
				};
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
				return [
					
				];
			}
		},
		theme: {
			type: String,
			default(){
				return themeObj[0].className;
			}
		},
		nowTagValue: {
			type: String
		},
		irMainPadding:{
			type: String,
			default(){
				return '24px';
			}
		},
		logoSrc: {
			type:String,
			default(){
				return '';
			}
		},
		onlyShowMainArea:{
			type:Boolean,
			default(){
				return false;
			}
		},
		themeObj:{
			type:Array,
			default(){
				return [
					themeObj[0]
				]
			}
		},
		themeOption:{
			type:Object,
			default(){
				return {
					name:"name",
					className:"className"
				}
			}
		},
		uniqueOpened:{
			type:Boolean,
			default(){
				return false
			}
		},
		commonlyUsed: Array,//常用表单列表
		headInfo: {
			type: Object,
			default: () => ({})
		},
		badges: { type: Array, default: () => ([0, 0])},
		mode: {
			type: String,
			default: 'tradition'//work:工作台模式  tradition:传统模式
		},
		listLoad: Function,
		commonLimit: {
			type: Number,
			default: 6
		},
		previewCount: {//预览-系统公告的前几条，默认使用listLoad获取的通知公告，previewList有值时无效
			type: Number,
			default: 2
		},
		previewList: Array,//预览-系统公告列表
		noticeAnnoProps: {
			type: Object,
			default: () => {
				return {
					title: 'title',//公告标题
					content: 'content',//公告内容
					files: 'files',//公告附件列表
					fileName: 'fileName',//附件名称
					filePath: 'filePath',//文件下载地址
					fileThumb: 'src',//附件图标
					type: 'type',//公告类型
					releaser: 'releaser',//发布者
					releaseT: 'releaseTime',//发布时间
				}
			}
		}
	},
	computed: {
		commonlyUsedCopy: {

			get(){
				return this.commonlyUsed
			},
			set(val){
				this.$emit('update:commonlyUsed', val)
			}
		}
	},
	watch:{
		//监听主题变化赋值主题
        // eslint-disable-next-line no-unused-vars
		theme(newVal){
			this.themeObj.map((item)=>{
				if(item[this.themeOption.className] == this.theme){
					this.chooseTheme=item;
					return;
				}
			});
		},
		themeObj(newVal){
			newVal.map((item)=>{
				if(item[this.themeOption.className] == this.theme){
					this.chooseTheme=item;
					return;
				}
			});
		},
		isCollapse(nVal){
			this.$emit('collapse-change', nVal)
		}
	},
	created(){
		this.themeObj.map((item)=>{
			if(item[this.themeOption.className] == this.theme){
				this.chooseTheme=item;
				return;
			}
		});
	},
	mounted() {
		this.init();
		this.resize();
	},
	methods: {
		log(val){
			console.log(val)
		},
		//面包屑匹配
		breadMatch(bread){
			this.matchPatch(this.menu,bread)
			// this.$router.push({path:bread.path});
			return ;
		},
		matchPatch(list,bread){
			for(let item of list){
				if(item.path===bread.path){
					if(item.component){
						this.$router.push({path:bread.path});
					}else{
						return;
					}
				}else{
					if(item.children.length>0){
						this.matchPatch(item.children,bread)
					}
				}
			}
		},
		open(item) {
			this.$emit("open", item);
		},
		setCollapse(){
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
            // eslint-disable-next-line no-unused-vars
            const layout = this.$el.querySelector('.ir-layout'),
                    itbMunu = this.$el.querySelector('.itb-menu')
            const resizeHandler = () => {
                this.layoutMarginLeft = itbMunu.clientWidth + 'px'
            }
            addResizeListener(itbMunu, resizeHandler)
            // resizeHandler()
            let wfn
            window.addEventListener('resize', wfn = () => {
                this.isCollapse = this.getScreen() <= 1 ? true : false;
            })
            this.$bus.on('hook:beforeDestroy', () => {
                removeResizeListener(itbMunu, resizeHandler)
                window.removeEventListener('resize', wfn)
            })
		},
		getScreen: function() {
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
		changeTheme(obj){
			this.$emit('changeTheme',obj);
		},
		closeTaskBoard(){
			this.$refs.sidebar.closeTaskBoard()
		},
		closeReadBoard(){
			this.$refs.sidebar.closeReadBoard()
		},
		handleTaskBoard(s){
			this.$emit('task-board', s)
		},
		handleNoticeBoard(s){
			this.$emit('notice-board', s)
		}
	}
};
</script>