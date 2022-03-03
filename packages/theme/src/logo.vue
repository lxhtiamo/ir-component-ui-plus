<template>
	<div class="ir-logo">
		<div class="ir-logo_img">
			<img class="ir-logo-img-img" v-if="logoSrc" :src="logoSrc" alt="" width="25" height="25">
		</div>
		<transition name="fade">
			<span v-if="keyCollapse" class="ir-logo_subtitle" key="0">
				{{ website.logo }}
			</span>
		</transition>
		<transition-group name="fade">
			<template v-if="!keyCollapse">
				<span class="ir-logo_title" key="1"
					>{{ website.indexTitle }}
				</span>
			</template>
		</transition-group>
	</div>
</template>

<script>
export default {
	name: "logo",
	props: {
		keyCollapse: {
			type: Boolean,
			default: false
		},
		logoSrc: {
			type:String,
			default(){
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
		}
	},
	data() {
		return {};
	},
	created() {},
	methods: {}
};
</script>