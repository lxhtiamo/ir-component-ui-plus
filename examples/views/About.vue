
<template>
    <div class="about">
        <h1>测试组件11</h1>
        <div style="width: 100%; height: 500px;">
            <Gantt :taskData="data" @editGantt="editGantt"></Gantt>
        </div>
    </div>

</template>

<script>
import Gantt from '../../packages/gantt/index.js';
export default {
    name: 'about',
    components: {Gantt},
    props: [],
    data () {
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

    computed: {
    },
    watch: {

    },
    created () {
    },
    mounted () {
    },
    unmounted () {
    },
    methods: {
        editGantt(req) {
            console.log('编辑参数', req);
        },
        listLoad(resolve, page){
            let num = 6,
                list = []
            while(num--){
                list.push({
                    title: `标题${num}-${(Math.random() + '').slice(-6)}`,
                    content: (Math.random() + '').repeat(Math.floor(Math.random() * 10)),
                    files: [{
                        fileName: '瞎来吧' + num + '.jpg'
                    }],
                    releaser: 'loooo',
                    releaseTime: '2020-04-17',
                    type: '3333'
                })
            }
            resolve(list)
        }
    },
}
</script>
<style lang="scss">
</style>
<style lang="scss" scoped>
</style>