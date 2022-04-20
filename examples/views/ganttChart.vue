<template>
    <!-- Created by lin on 2022/3/3/003,name gtt-->
    <div class="gtt">
        dddddd
<!--        <div style="width: 100%; height: 500px;">
            <Gantt :taskData="data" @editGantt="editGantt"></Gantt>
        </div>-->
    </div>
</template>

<script>
/**
 * Created by lin on 2022/3/3/003.
 */

//import Gantt from '../../packages/gantt/index.js';
export default {
    name: 'gtt',
    //组件
    components: {},
    //传参数
    props: [],
    //实体变量
    data() {
        return {
            data: [
                {
                    comments: '',
                    commentsType: 'delay',
                    createAreaCode: '520100000000',
                    createAreaName: '工信局',
                    createDeptCode: '520100001001',
                    createDeptName: '办公室',
                    createTime: '2021-12-15 17:49:19',
                    createUserName: 'gyadmin',
                    createUserUnid: '1466249868919676929',
                    deleteFlag: false,
                    durationDate: '106',
                    endTime: '2021-05-31 17:00:00',
                    level: 1,
                    num: 1,
                    proId: '8d83b3636a61b4d70678ae0f78d285fe',
                    punid: '0',
                    resourceText: null,
                    startTime: '2021-01-04 08:00:00',
                    taskName: '政务监管平台',
                    unid: 'a808c57ee98f454d944f7720853d6a72',
                    updateTime: '2022-01-14 11:32:07',
                    updateUserName: 'gyadmin',
                    updateUserUnid: '1466249868919676929',
                    workHours: '11785.95h',
                },
                {
                    comments: '',
                    commentsType: null,
                    createAreaCode: '520100000000',
                    createAreaName: '工信局',
                    createDeptCode: '520100001001',
                    createDeptName: '办公室',
                    createTime: '2021-12-15 17:49:19',
                    createUserName: 'gyadmin',
                    createUserUnid: '1466249868919676929',
                    deleteFlag: false,
                    durationDate: '84.0d',
                    endTime: '2021-04-29 17:00:00',
                    level: 2,
                    num: 2,
                    proId: '8d83b3636a61b4d70678ae0f78d285fe',
                    punid: 'a808c57ee98f454d944f7720853d6a72',
                    resourceText: null,
                    startTime: '2021-01-04 08:00:00',
                    taskName: '食品溯源系统',
                    unid: '761d4ebe3d214806a690a6ff55d0ea26',
                    updateTime: '2021-12-15 17:49:19',
                    updateUserName: 'gyadmin',
                    updateUserUnid: '1466249868919676929',
                    workHours: '6841.35h',
                },
            ],
        }
    },
    //计算
    computed: {},
    //监听
    watch: {},
    //初始化
    created() {
    },
    //加载完成
    mounted() {
    },
    //销毁
    unmounted() {
    },
    //方法
    methods: {
        editGantt(req) {
            console.log('编辑参数', req);
        },
    },
}
</script>
<!--样式-->
<style lang="scss">
</style>
<!--样式-->
<style lang="scss" scoped>
.gtt {
    width: 100%;
    height: 100%;
}
</style>