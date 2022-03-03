<template>
    <div class="div-box">
<!--        <div style="width: 100%">
            <mainHeader></mainHeader>
        </div>-->
        <div class="banner">
            <div class="banner-desc">
                <h1>政务监管系统组件库</h1>
                <p>监管系统快速开发，通用组件库</p>
            </div>
        </div>
        <div class="jumbotron" ref="indexMainImg">
            <img src="../../assets/images/home_show_active.png" class="img-box" alt="">
            <div class="jumbotron-red" :style="{   height: mainImgOffset + 'px'}">
                <img src="../../assets/images/home_show.png" alt="" class="img-box">
            </div>
        </div>
        <div class="cards">
            <el-row :gutter="20">
                <el-col :span="6">
                    <div class="card">
                        <img src="../../assets/images/guide.png" alt="" class="i-img">
                        <h3 class="h3-box">指南</h3>
                        <p class="p-box">了解设计指南，帮助产品设计人员搭建逻辑清晰、结构合理且高效易用的产品。</p>
                        <router-link
                            class="link-box"
                            to="/guide"
                            exact>查看详情
                        </router-link>
                    </div>
                </el-col>
                <el-col :span="6">
                    <div class="card">
                        <img src="../../assets/images/guide.png" alt="" class="i-img">
                        <h3 class="h3-box">组件</h3>
                        <p class="p-box">使用组件 Demo 快速体验交互细节；使用前端框架封装的代码帮助工程师快速开发。</p>
                        <router-link
                            class="link-box"
                            to="/about"
                            exact>查看详情
                        </router-link>
                    </div>
                </el-col>
                <el-col :span="6">
                    <div class="card">
                        <img src="../../assets/images/guide.png" alt="" class="i-img">
                        <h3 class="h3-box">主题</h3>
                        <p class="p-box">在线主题编辑器，可视化定制和管理站点主题、组件样式。</p>
                        <router-link
                            class="link-box"
                            to="/theme"
                            exact>查看详情
                        </router-link>
                    </div>
                </el-col>
                <el-col :span="6">
                    <div class="card">
                        <img src="../../assets/images/guide.png" alt="" class="i-img">
                        <h3 class="h3-box">资源</h3>
                        <p class="p-box">下载相关资源，用其快速搭建页面原型或高保真视觉稿，提升产品设计效率。</p>
                        <router-link
                            class="link-box"
                            to="/resource"
                            exact>查看详情
                        </router-link>
                    </div>
                </el-col>
            </el-row>
        </div>
        <div style="width: 100%">
            <mainFooter></mainFooter>
        </div>
    </div>
</template>
<script>
import {throttle} from 'throttle-debounce';
import mainFooter from '../../components/footer.vue';
import mainHeader from '../../components/header.vue';

export default {
    // eslint-disable-next-line vue/no-unused-components
    components: {mainFooter, mainHeader},
    created() {
        this.throttledHandleScroll = throttle(10, true, index => {

            this.handleScroll(index);
        });
    },
    methods: {
        handleScroll() {
            if (this.$refs.indexMainImg) {
                const ele = this.$refs.indexMainImg;
                const rect = ele.getBoundingClientRect();
                const eleHeight = ele.clientHeight + 55;
                let calHeight = (180 - rect.top) * 2;
                if (calHeight < 0) calHeight = 0;
                if (calHeight > eleHeight) calHeight = eleHeight;
                this.mainImgOffset = calHeight;
            }
        },
    },
    data() {
        return {
            mainImgOffset: 0,
        };
    },
    mounted() {
        window.addEventListener('scroll', this.throttledHandleScroll);
    }
};
</script>

<style scoped>
.div-box {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    flex-direction: column;
}

.banner {
    text-align: center;
}

.jumbotron {
    width: 890px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 30px auto;
    position: relative;
}

.jumbotron-red {
    transition: height .1s;
    background: #FFF;
    position: absolute;
    left: 0;
    top: 0;
    overflow: hidden;
}

.cards {
    width: 1140px;
}

.card {
    height: 430px;
    width: 100%;
    background: #ffffff;
    border: 1px solid #eaeefb;
    border-radius: 5px;
    box-sizing: border-box;
    text-align: center;
    position: relative;
    transition: all .3s ease-in-out;
    bottom: 0;

}

.link-box {
    height: 53px;
    line-height: 52px;
    font-size: 14px;
    color: #409EFF;
    text-align: center;
    border: 0;
    border-top: 1px solid #eaeefb;
    padding: 0;
    cursor: pointer;
    width: 100%;
    position: absolute;
    bottom: 0;
    left: 0;
    background-color: #fff;
    border-radius: 0 0 5px 5px;
    transition: all .3s;
    text-decoration: none;
    display: block;
}

.link-box:hover {
    color: #fff;
    background: #409EFF;
}

.card:hover {
    bottom: 6px;
    box-shadow: 0 6px 18px 0 rgba(232, 237, 250, 0.50);
}

.i-img {
    margin: 66px auto 60px;
    width: 160px;
    height: 120px;
}

.h3-box {
    margin: 0;
    font-size: 18px;
    color: #1f2f3d;
    font-weight: normal;
}

.p-box {
    font-size: 14px;
    color: #99a9bf;
    padding: 0 25px;
    line-height: 20px;
}

.img-box {
    width: 100%;
}
</style>
