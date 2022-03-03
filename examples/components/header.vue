<template>
    <div class="div-header-box">
        <div class="box-container">
            <div>
                <router-link to="/zh-CN">
                    <slot>
                        <img
                            src="../assets/images/icon.png"
                            alt="element-logo"
                            class="nav-logo">
                    </slot>
                </router-link>
            </div>
            <div class="router-box">
                <router-link class="link"
                             active-class="active"
                             to="/guide">指南
                </router-link>
                <router-link class="link"
                             active-class="active"
                             to="/component">组件
                </router-link>
                <router-link class="link"
                             active-class="active"
                             :to="`/theme`">主题
                </router-link>
                <router-link class="link"
                             active-class="active"
                             :to="`/resource`"
                             exact>资源
                </router-link>
            </div>
        </div>
    </div>
</template>
<script>

export default {
    data() {
        return {};
    },

    components: {},

    computed: {},
    mounted() {

    },
    methods: {},

    created() {

    }
};
</script>
<style lang="scss" scoped>
.div-header-box {
    box-sizing: border-box;
    display: flex;
    justify-content: center;
    height: 60px;
    width: 100%;
    background-color: #409eff;
}

.header {
    height: 60px;
    color: #fff;
    width: 100%;
    line-height: 60px;
    z-index: 100;

}

.box-container {
    align-items: center;
    display: flex;
    width: 1140px;
    justify-content: space-between;
    height: 100%;
    box-sizing: border-box;
}

.link {
    text-decoration: none;
    color: white;
    opacity: 0.5;
    display: block;
    padding: 0 22px;

    &.active,
    &:hover {
        opacity: 1;
    }
}

.router-box{
    display: flex;
    align-items: center;
}
.box-header-left {

}

.box-header-right {

}
</style>