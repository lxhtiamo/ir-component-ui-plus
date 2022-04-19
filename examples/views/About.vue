
<template>
    <div class="about">
        <h1>测试组件</h1>
    </div>

</template>

<script>
export default {
    name: 'about',
    components: {},
    props: [],
    data () {
        return {
            data: {
                unid: '1',
                name: '11',
                price: '123',
                date: '2019-01-01 12:21:21',
                address: '地址'
            },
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