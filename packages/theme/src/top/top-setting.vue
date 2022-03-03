<template>
	<div class="setting">
		<div
			class="setting__shade"
			:class="{ 'setting__shade--show': isShade }"
			@click="close"
		></div>
		<i class="el-icon-more setting__icon" @click="open"></i>
		<div
			class="setting__content"
			:class="{ 'setting__content--show': box }"
		>
			<div class="setting__header">主题设置</div>
			<div class="setting__body setting__about">
				<p>当前系统：{{ website.indexTitle }}</p>
			</div>
			<div class="setting__header">
				设置
			</div>
			<el-scrollbar style="height: calc(100% - 180px);">
				<div class="setting__body setting__form theme-setting-wrap">
					<el-radio-group v-model="irTheme" @change="switchTheme(irTheme)">
						<div v-for="(item,k) in themeObj" :key="k" >
							<el-radio :label="item[themeOption.className]">{{item[themeOption.name]}}</el-radio>
						</div>
					</el-radio-group>
				</div>
			</el-scrollbar>
		</div>
	</div>
</template>

<script>
import { validatenull } from "../util/validate";
import { option, list } from "../util/setting";
export default {
	data() {
		return {
			box: false,
			form: {},
			list: list,
			option: option(this),
			isShade: false,
			irTheme:this.chooseTheme[this.themeOption.className],
			beforTheme:this.chooseTheme[this.themeOption.className],
		};
	},
	props: {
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
		chooseTheme: {
			type: Object,
		},
		themeObj: {
			type: Array,
			default(){
				return []
			}
		},
		themeOption:{
			type:Object
		}
	},
	computed: {},
	created() {
		this.init();
	},
	watch:{
		chooseTheme(newVal){
			this.irTheme=newVal[this.themeOption.className];
			this.beforTheme=newVal[this.themeOption.className];
			this.setTheme();
		}
	},
	mounted(){
		this.setTheme();
	},
	methods: {
		setTheme(){
			let ele = document.querySelector('.ir-theme');
			ele.classList.remove(this.beforTheme);
			ele.classList.add(this.chooseTheme[this.themeOption.className]);
		},
		switchTheme(theme) {
			let obj = {};
			for(let item of this.themeObj){
				if(item[this.themeOption.className] == theme){
					obj=item;
					break;
				}
			}
			let ele = document.querySelector('.ir-theme');
			ele.classList.remove(this.beforTheme);
			ele.classList.add(theme);
			this.beforTheme=theme;
			//通知父级发生主题改变
			this.$emit('changeTheme',obj);
		},
		close() {
			this.box = false;
			this.isShade = false;
		},
		set(key) {
            // eslint-disable-next-line no-unused-vars
			const ele = this.find(key);
			// this.$store.commit(ele.commit, eval(this.form[ele.key]));
		},
		find(key) {
			return this.list.filter(ele => ele.key === key)[0];
		},
		init() {
			this.list.forEach(ele => {
				this.form[ele.key] = validatenull(this[ele.key])
					? "true"
					: this[ele.key] + "";
				this.set(ele.key);
			});
		},
		open() {
			if(this.isIe() ==-1 || this.isIe() =='edge'){
				this.box = true;
				this.isShade = true;
			}else{
				this.$message.info('当前功能不支持ie浏览器')
			}
		},
		isIe(){
            var userAgent = navigator.userAgent; //取得浏览器的userAgent字符串  
            var isIE = userAgent.indexOf("compatible") > -1 && userAgent.indexOf("MSIE") > -1; //判断是否IE<11浏览器  
            var isEdge = userAgent.indexOf("Edge") > -1 && !isIE; //判断是否IE的Edge浏览器  
            var isIE11 = userAgent.indexOf('Trident') > -1 && userAgent.indexOf("rv:11.0") > -1;
            if(isIE) {
                var reIE = new RegExp("MSIE (\\d+\\.\\d+);");
                reIE.test(userAgent);
                var fIEVersion = parseFloat(RegExp["$1"]);
                if(fIEVersion == 7) {
                    return 7;
                } else if(fIEVersion == 8) {
                    return 8;
                } else if(fIEVersion == 9) {
                    return 9;
                } else if(fIEVersion == 10) {
                    return 10;
                } else {
                    return 6;//IE版本<=7
                }   

            } else if(isEdge) {
                return 'edge';//edge
            } else if(isIE11) {
                return 11; //IE11  
            }else{
                return -1;//不是ie浏览器
            }

		}
	}
};
</script>