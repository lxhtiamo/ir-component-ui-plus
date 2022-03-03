<template>
	<div class="setting">
		<div
            class="setting__shade"
            :class="{ 'setting__shade--show': isShade }"
            @click="close">

        </div>
		<span style="color: white;font-size: 14px;position: relative;top:5px" @click="open">系统切换</span>
		<div class="setting__content"
            :class="{ 'setting__content--show': box }">
			<!--<div class="setting__header" v-if="false">系统切换</div>-->
            <!--<div class="setting__body setting__about" v-if="false">-->
            <!--<p>当前系统：{{systemName }}</p>-->
            <!--</div>-->
            <!--<div class="setting__header" v-if="false">-->
            <!--设置-->
            <!--</div>-->
			<div class="systemStyle">
                <div v-for="(item,index) in allSystemList" :key="index">
                    <p class="classifyStyle">{{ item.appGroupName }}</p>
                    <el-row>
                        <el-col :span="24" v-for="(obj,i) in item.appInfoList" :key="i">
                            <div class="childDivStyle" @click="changeSystem(obj)">
                                <p class="systemNameStyle">
                                    <img :src="obj.appLogo" height="40px" width="40px" align="middle">
                                    <span style="position: relative;top: 5px;left: 5px"> {{ obj.name }}</span>
                                </p>
								</div>
							</el-col>
						</el-row>
					</div>
            </div>
		</div>
	</div>
</template>

<script>
export default {
    data() {
        return {
            box: false,
            isShade: false,
        };
    },
    props: {
        allSystemList: {
            type: Array,
            default: function () {
                return []
            }
        },
        systemName: {
            type: String,
            default: ''
        }
    },
    computed: {},
    created() {
    },
    watch: {},
    mounted() {
    },
    methods: {
        close() {
            this.box = false;
            this.isShade = false;
        },
        open() {
            if (this.isIe() == -1 || this.isIe() == 'edge') {
                this.box = true;
                this.isShade = true;
            } else {
                this.$message.info('当前功能不支持ie浏览器')
            }
        },
        isIe() {
            var userAgent = navigator.userAgent; //取得浏览器的userAgent字符串  
            var isIE = userAgent.indexOf("compatible") > -1 && userAgent.indexOf("MSIE") > -1; //判断是否IE<11浏览器  
            var isEdge = userAgent.indexOf("Edge") > -1 && !isIE; //判断是否IE的Edge浏览器  
            var isIE11 = userAgent.indexOf('Trident') > -1 && userAgent.indexOf("rv:11.0") > -1;
            if (isIE) {
                var reIE = new RegExp("MSIE (\\d+\\.\\d+);");
                reIE.test(userAgent);
                var fIEVersion = parseFloat(RegExp["$1"]);
                if (fIEVersion == 7) {
                    return 7;
                } else if (fIEVersion == 8) {
                    return 8;
                } else if (fIEVersion == 9) {
                    return 9;
                } else if (fIEVersion == 10) {
                    return 10;
                } else {
                    return 6;//IE版本<=7
                }

            } else if (isEdge) {
                return 'edge';//edge
            } else if (isIE11) {
                return 11; //IE11  
            } else {
                return -1;//不是ie浏览器
            }

        },
        changeSystem(item) {
            let url = this.adjustUrl(item)
            // console.log('url=================>>>',url)
            if (url) {
                window.location.href = url;
            }

        },
        adjustUrl(app) {
            // console.log('host================>>>>>>',host)
            let host = window.location.hostname;
            let rules, rule;
            let env;
            if (app.multiEnvironmentList.length === 0) return
            for (let i = 0; i < app.multiEnvironmentList.length; i++) {
                env = app.multiEnvironmentList[i];
                rules = env.rule.split(",").filter(v => v !== "");
                for (let j = 0; j < rules.length; j++) {
                    rule = rules[j];
                    if (/^\*$/.test(rule)) { // 全匹配 e.g *
                        return env.login;
                    } else if (/^\*.+\*$/.test(rule)) { // 两边匹配 e.g *.12.*
                        if (host.indexOf(rule.slice(1, rule.length - 1) !== -1)) {
                            return env.login;
                        }
                    } else if (/^\*/.test(rule)) { // 向前匹配 e.g *.12
                        if (host.endsWith(rule.slice(1))) {
                            return env.login;
                        }
                    } else if (/\*$/.test(rule)) { // 向后匹配 e.g 12.*
                        if (host.startsWith(rule.slice(0, rule.length - 1))) {
                            return env.login;
                        }
                    }
                }
            }
        }

    }
};
</script>

