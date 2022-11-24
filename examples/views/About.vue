
<template>
    <div class="about">
        <h1>测试组件11</h1>
        <div style="width: 100%; height: 500px;">
          <div style="width: 100%; height: 100%;">
            <multiTree :treeData="treeData" :formOption="formOption"></multiTree>
          </div>
        </div>
    </div>

</template>

<script>
import multiTree from '../../packages/multiTree/index.js';
export default {
    name: 'about',
    components: {multiTree},
    props: [],
    data () {
        return {
          formOption: {
            nodeKey:'labelValue',
            label:'label',
            labelValue:'labelValue',
            sort:'sort',
            state:'state',
            pId:'pId',
            leftTitle:'多级树结构列表',
            labelWidth: 150,
          },
          treeData: [
            {
              labelValue:'1',
              pId:'',
              label:'一级1',
              children:[
                {
                  pId:'1',
                  label:'二级 1-1',
                  labelValue:'1-1',
                  children:[
                    {
                      pId:'1-1',
                      labelValue:'1-1-1',
                      label:'三级 1-1-1'
                    }
                  ]
                }
              ]
            },
            {
              label:'一级 2',
              labelValue:'2',
              pId:'',
              children:[
                {
                  pId:'2',
                  labelValue:'2-1',
                  label:'二级 2-1',
                  children:[
                    {
                      pId:'2-1',
                      labelValue:'2-1-1',
                      label:'三级 2-1-1'
                    }
                  ]
                },
                {
                  pId:'2',
                  labelValue:'2-2',
                  label:'二级 2-2',
                  children:[
                    {
                      pId:'2-2',
                      labelValue:'2-2-1',
                      label:'三级 2-2-1'
                    }
                  ]
                }
              ]
            },
            {
              label:'一级 3',
              labelValue:'3',
              pId:'',
              children:[
                {
                  pId:'3',
                  label:'二级 3-1',
                  labelValue:'3-1',
                  children:[
                    {
                      pId:'3-1',
                      labelValue:'3-1-1',
                      label:'三级 3-1-1'
                    }
                  ]
                },
                {
                  label:'二级 3-2',
                  labelValue:'3-2',
                  pId:'3',
                  children:[
                    {
                      pId:'3-2',
                      label:'三级 3-2-1',
                      labelValue:'3-2-1'
                    }
                  ]
                }
              ]
            }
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