<!--模块组件注释-->
<template>
  <div style="height: 100%;width: 100%">
    <el-form ref="form" :model="form" label-width="150px" style="margin-right: 30px"  :rules="rules" size="medium">
      <el-form-item label="上级名称" v-if="showpLevel">
        <el-input maxlength="50" placeholder="请填写上级名称" disabled
                  v-model="form.pName"></el-input>
      </el-form-item>
      <el-form-item label="本级名称" prop="label">

        <el-input maxlength="50" placeholder="请填写本级名称"
                  v-model="form.label" @input="changeLabel"></el-input>
      </el-form-item>
      <el-form-item label="本级值" prop="labelValue" v-if="showLabelValue">
        <el-input maxlength="32" placeholder="请填写本级值"
                  v-model="form.labelValue" @input="changeLabelValue"></el-input>
      </el-form-item>
      <template>
        <slot name="subItem" :form="form"></slot>
      </template>
      <el-form-item label="排序" prop="sort">
        <el-input-number v-model="form.sort" :min="0" :max="10000" label="请输入排序" @change="changeSort"></el-input-number>
      </el-form-item>
      <el-form-item label="状态 " prop="state" v-if="showState">
        <el-radio-group v-model="form.state"  @change="changeState">
          <el-radio label="1">启用</el-radio>
          <el-radio label="0">禁用</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="confirm" size="small" icon="el-icon-check">保存</el-button>
        <el-button size="small" icon="el-icon-delete" @click="cancel">取消</el-button>
      </el-form-item>
      <!--   <el-form-item v-if="false">
             <el-button type="primary" @click="delDate" size="small" icon="el-icon-check">保&ensp;存</el-button>
             <el-button size="small" icon="el-icon-delete">删&ensp;除</el-button>
         </el-form-item>-->
    </el-form>
  </div>
</template>

<script>
export default {
  name: "add",
  components: {},
  props: {
    showLabelValue: {
      type: Boolean,
      default: true
    },
    formDetail: {
      type: Object,
    },
    lazy: Boolean,
    showState: Boolean,
    option: {
      type: Object,
    },
  },
  data() {
    let self = this;
    return {
      typesList: [],
      showpLevel: false,
      form: {pName: '', label: '', labelValue: '', state: '1', sort: 0, remark: '', labelType: ''},
      rules: {
        label: [
          {required: true, message: "请输入本级名称", trigger: "blur"},
          {min: 1, max: 50, message: "长度在 1 到 50 个字", trigger: "blur"},
        ],
        labelValue: [
          {required: true, message: "请输入本级值", trigger: "blur"},
          {min: 1, max: 32, message: "长度在 1 到 32 个字", trigger: "blur"},
        ],
        sort: [
          {required: true, message: "请选择状态", trigger: "change"},
        ],
        state: [
          {required: true, message: "请选择状态", trigger: "change"},
        ],
      },
    }
  },
  computed: {},
  watch: {
    'form.pName': {
      handler(newName, oldName) {
        if (newName && newName.length > 0) {
          this.showpLevel = true
        } else {
          this.showpLevel = false;
        }
      },
      deep: true,
      immediate: true
    },
    form: {
      handler(newVal, oldVal) {
      },
      deep: true,
      immediate: true
    }
  },
  created() {
    if (this.formDetail) {
      this.form = JSON.parse(JSON.stringify(this.formDetail));
    }
  },
  mounted() {
  },
  beforeDestroy() {
  },
  
  destroyed() {
  },
  methods: {
    /**
     *
     * @Description:回调
     * @param:
     * @Author:
     * @Date: 2022-06-16 09:45:04
     *
     */
    changeLabel(val){
      this.form[this.option.label]=val

    },
    /**
     *
     * @Description:回调
     * @param:
     * @Author:
     * @Date: 2022-06-16 09:45:04
     *
     */
    changeLabelValue(val){
      this.form[this.option.labelValue]=val

    },
    /**
     *
     * @Description:回调
     * @param:
     * @Author:
     * @Date: 2022-06-16 09:45:04
     *
     */
    changeSort(val){
      this.form[this.option.sort]=val
    },
    /**
     *
     * @Description:回调
     * @param:
     * @Author:
     * @Date: 2022-06-16 09:45:39
     *
     */
    changeState(val){
      this.form[this.option.state]=val
    },
    /**
     *
     * @Description:回调
     * @param:
     * @Author:
     * @Date: 2022-06-16 09:45:43
     *
     */
    getAddFormData() {
      new Promise((resolve, reject) => {
        this.$refs.form.validate((valid) => {
          if (valid) {
            resolve(this.form)
          } else {
            reject(null)
          }
        });
      })
    },
    /**
     *
     * @Description: 新增
     * @param:
     * @Author:
     * @Date: 2022-06-16 09:46:06
     *
     */
    addData() {
      this.update();
    },
    /**
     *
     * @Description:确定
     * @param:
     * @Author:
     * @Date: 2022-06-16 09:46:12
     *
     */
    confirm() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          if (this.lazy) {
            this.$emit('addSave', JSON.parse(JSON.stringify(this.form)))
            console.log('lazy=' + this.lazy, '懒加载新增返回form表单数据,请使用@addSave接收数据 新增成功后使用onCloseAdd手动关闭')
          } else {
            this.update();
          }
        }
      });
    },
    /**
     *
     * @Description:更新
     * @param:
     * @Author:
     * @Date: 2022-06-16 09:46:28
     *
     */
    update() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          if (!this.lazy) {
            this.onCloseAdd(this.form);
          } else {
            this.onCloseAdd(this.form);
          }
        }
      });
    },
    /**
     *
     * @Description:取消
     * @param:
     * @Author:
     * @Date: 2022-06-16 09:46:35
     *
     */
    cancel() {
      this.onCloseAdd();
    },
    /*关闭*/
    onCloseAdd(obj) {
      this.$emit('onCloseAdd', obj)
    },
  },
}
</script>

<style lang="scss" scoped>

</style>
<style lang="scss">

</style>