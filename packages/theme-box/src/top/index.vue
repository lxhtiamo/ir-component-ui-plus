<template>
	<div class="itb-top">
		<!-- <div class="top-bar__left">
			<div class="ir-breadcrumb">
				<i
					class="icon-navicon ir-breadcrumb_collapse"
					:class="[{ 'ir-breadcrumb_collapse--right': isCollapse }]"
					@click="setCollapse"
				></i>
			</div>
		</div> -->
		<div class="top-bar__right">
			<div class="top-bar__slot">
				<slot name="topBar"></slot>
			</div>
			<!-- <top-setting :website="website" :themeObj="themeObj" :themeOption="themeOption" :chooseTheme="chooseTheme" @changeTheme="changeTheme"></top-setting> -->
		</div>
	</div>
</template>
<script>
import topSetting from "./top-setting";
export default {
	name: "top",
	data() {
		return {};
	},
	filters: {},
	components: {
        // eslint-disable-next-line vue/no-unused-components
		topSetting
	},
	props: {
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
		themeObj: {
			type: Array,
			default(){
				return []
			}
		},
		chooseTheme: {
			type: Object,
		},
		themeOption:{
			type:Object
		}
	},
	created() {
	},
	mounted() {},
	methods: {
		setCollapse() {
			this.$parent.showCollapse();
		},
		//通知父级主题改变
		changeTheme(obj){
			this.$emit('changeTheme',obj);
		}
	}
};
</script>
