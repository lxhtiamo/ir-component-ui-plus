<template>
    <div class="ir-sidebar__aboard" v-show="isShow">
        <div class="ir-sidebar__aboard-header">
            <h3>{{ anno[props.title] }}</h3>
            <div class="ir-sidebar__aboard-sub">
                <span>类型：{{ anno[props.type] }}</span>
                <span>发布人：{{ anno[props.releaser] }}</span>
                <span>发布时间：{{ anno[props.releaseT] }}</span>
            </div>
            <span class="back" @click="closeBoard">
                <i class="el-icon-arrow-left"></i>
            </span>
        </div>
        <article>
            {{ anno[props.content] }}
        </article>
        <div class="ir-sidebar__aboard-files">
            <span>附件下载：</span>
            <ul v-if="anno[props.files]">
                <li v-for="file in anno[props.files]" :key="file.unid || file.id">
                    <el-image v-if="file[props.fileThumb]" :src="file[props.fileThumb]"></el-image>
                    <a
                        :href="file[props.filePath] || void(0)"
                        :download="file[props.fileName]"
                        target="_blank"
                    >
                        {{ file[props.fileName] }}
                    </a>
                </li>
            </ul>
        </div>
    </div>
</template>
<script>
export default {
    props: {
        visible: Boolean,
        anno: Object,//通知公告
        props: Object,//自定义的配置选项
    },
    computed: {
        isShow: {
            get(){
                return this.visible
            },
            set(val){
                this.$emit('update:visible', val)
            }
        }
    },
    methods: {
        download(file){
            // eslint-disable-next-line no-unused-vars
            let ael = document.createElement('a')
            // eslint-disable-next-line no-undef
            a.download = file[this.props.fileName]
            // eslint-disable-next-line no-undef
            a.target = '_blank'
            // eslint-disable-next-line no-undef
            a.href = file[this.props.filePath]
            // eslint-disable-next-line no-undef
            a.click()
        },
        closeBoard(){
            this.isShow = false
        }
    }
}
</script>