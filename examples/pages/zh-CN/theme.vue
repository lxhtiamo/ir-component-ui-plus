<style lang="scss">
.page-theme {
    &:last-child {
        margin-bottom: 55px;
    }

    h2 {
        font-size: 28px;
        line-height: 28px;
        margin: 0;
    }

    ul {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
    }

    .theme-card {
        display: inline-block;
        height: 150px;
        max-height: 230px;
        flex: 0 0 24%;
        cursor: default;
        vertical-align: bottom;
    }

    .theme-section {
        margin-bottom: 20px;
    }

    .second-section {
        margin-top: 60px;
    }
}
</style>
<template>
    <div style="height: 100%;width: 100%;display: flex;justify-content: center">
        <div class="content-box-width page-container">
            <section class="theme-section">
                <h2>默认主题</h2>
                <div style="display: flex">
                    <el-card shadow="hover" style="width: 270px;height: 210px"></el-card>
                    <el-card shadow="hover" style="width: 270px;height: 210px;margin-left: 20px"></el-card>
                </div>

            </section>
        </div>
    </div>
</template>
<script>

const maxUserTheme = 8;

export default {
    components: {},
    mounted() {

    },
    data() {
        return {
            userTheme: [],
            maxUserTheme,
            copyDialogVisible: false,
            copyForm: {},
        };
    },
    computed: {},
    methods: {}
};
</script>
