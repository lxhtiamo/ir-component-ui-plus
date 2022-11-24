<template>
  <div class="ir-multiTree" style="display: flex;width: 100%;height: 100%">
    <div style="width: 20%;overflow: hidden;padding-left: 10px!important;padding-right: 10px;" :style=" { width :showForm?'20%': '100%' } ">
      <div style="display: flex;justify-content: space-between;">
        <div class="m-div-left-title">{{ formOption.leftTitle ? formOption.leftTitle : '树结构列表' }}
          <slot name="titleRight"></slot>
        </div>

        <div style="line-height: 60px;cursor: pointer;" @click="addNewData(null,null,-1)" v-if="showAdd">
          <template v-if="!$slots.addIcon">
            <span><i class="el-icon-circle-plus" style="padding: 8px 8px;color:#3a8ee6" title="新增"></i>
           </span>
          </template>
          <template v-else>
            <slot name="addIcon"></slot>
          </template>
        </div>
      </div>
      <div style="height: 100%;">
        <div style="height: 50px;" v-if="searchShow">
          <el-input
              @clear="clearInput"
              :clearable="closeBtn"
              @keyup.enter.native="onSearch"
              style="margin-top: 8px"
              :placeholder="searchText"
              v-model="filterText">
            <i slot="prefix" class="el-input__icon el-icon-search" style="cursor: pointer" @click="onSearch"></i>
          </el-input>
        </div>

        <el-tree
            :class="searchShow?'tree-height-search':'tree-height-default'"
            :data="data"
            :props="option"
            ref="tree"
            :lazy="lazy"
            :empty-text="emptyText"
            :load="loadNode"
            :highlight-current="true"
            check-on-click-node
            :expand-on-click-node="false"
            :default-checked-keys="[checkedKey]"
            :filter-node-method="filterNode"
            @node-click="handleNodeClick"
            @node-expand="handleNodeExpand"
            :node-key="option.nodeKey">
          <div class="tree-node" slot-scope="{ node, data }">
            <span class="tree-label" :title="node.label">{{ node.label }}{{ data.countContentArticle&&(orgObj&&orgObj.id!='ROOT') ? ('(' + data.countContentArticle + ')') : '' }}</span>
            <span style="height: 100%;display: flex;align-items: center;">
            <el-dropdown style="height: 100%;" v-if="(orgObj&&orgObj.id!='ROOT')">
            <span class="el-dropdown-link">
              <i class="el-icon-more icon-rotate" style="height: 100%;padding: 0 8px;  display: flex;align-items: center;"></i>
            </span>
<!--   rootFlag：是否为根目录节点，1为根目录，0为非根目录           -->
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item command="4" @click.native.stop="editCurrent(node, data)" v-if="node.level!=1||(node.data&&node.data.rootFlag!='1')">编辑</el-dropdown-item>
              <el-dropdown-item command="3" @click.native.stop="removeCurrent(node, data)" v-if="node.level!=1||(node.data&&node.data.rootFlag!='1')">删除</el-dropdown-item>
              <el-dropdown-item command="1" @click.native.stop="addCurrent(node, data,0)" v-if="node.level!=1||(node.data&&node.data.rootFlag!='1')">新增本级</el-dropdown-item>
              <el-dropdown-item command="2" @click.native.stop="addCurrent(node, data,1)" v-if="node.level<=level">新增下级</el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown>
          </span>
          </div>
        </el-tree>
      </div>

    </div>
    <div style="width: 2px;height: 100%;border-right: 1px solid #E2E2E2;min-height: 400px;display:inline-block;"></div>
    <div style=" background: #fff;border-radius: 4px;width: calc(80% - 5px)" v-if="showForm">
      <template v-if="currentClickNode">
        <div style="padding-left: 50px;height: 60px;line-height: 60px;font-size: 16px;overflow: hidden;text-overflow: ellipsis;white-space: nowrap">
          {{ rightTitleLabel }}
        </div>
        <div>
          <el-form ref="editForm"
                   :label-position="tableOption.labelPosition"
                   :label-width="setPx(tableOption.labelWidth,120)"
                   :model="editForm"
                   style="margin-right: 30px;"
                   size="medium"
                   :rules="rules"
          >
            <el-form-item label="上级名称" v-if="showpLevel&&currentLevel>1" prop="pId">
              <el-cascader ref="cascader" v-model="editForm.pLevel" :options="cascadeData" :props="cascaderProps" :show-all-levels="showAllLevels"
                           :class="(editForm.pLevel.length>0||!placeholderCascader.includes('请'))?'elInputDemo':'elInputDemo_def'"
                           @change="changeCascader" :placeholder="placeholderCascader"></el-cascader>
            </el-form-item>
            <el-form-item label="本级名称" prop="label">

              <el-input maxlength="50" placeholder="请填写本级名称"
                        v-model="editForm.label" @input="changeLabel"></el-input>
            </el-form-item>
            <el-form-item label="本级值" prop="labelValue">
              <el-input maxlength="32" placeholder=""
                        v-model="editForm.labelValue" @input="changeLabelValue"></el-input>
            </el-form-item>
            <template>
              <slot name="item" :form="editForm"></slot>
            </template>
            <el-form-item label="排序" prop="sort">
              <el-input-number v-model="editForm.sort" :min="0" :max="10000"
                               placeholder="请输入排序" @change="changeSort"></el-input-number>
            </el-form-item>
            <el-form-item label="状态 " prop="state" v-if="showState">
              <el-radio-group v-model="editForm.state" @change="changeState">
                <el-radio label="1">启用</el-radio>
                <el-radio label="0">禁用</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-form>
          <div :style="btnStyle">
            <template>
              <el-button type="primary" @click="editSave" size="medium" icon="el-icon-check">
                保存修改
              </el-button>
              <!--              <el-button size="medium" icon="el-icon-delete" @click="showEditNo">取消</el-button>-->
            </template>
            <!--            <template v-else>
                          <el-button type="primary" @click="showEdit" size="medium" icon="el-icon-edit">修改
                          </el-button>
                        </template>-->
          </div>
        </div>
      </template>
      <template v-else>
        <div style="display: flex;justify-content: center;align-items: center;width: 100%;height: 100%">
          <div>从左侧选择一条数据或新建一条数据
          </div>
        </div>
      </template>
    </div>
    <el-dialog :close-on-click-modal="false" :visible.sync="showAddDialog" v-if='showAddDialog'
               :title="dialogTitle"
               :before-close="handleClose" width="40%" customClass="treeAddDialogHeight">
      <add :formDetail="formDetail" v-on:onCloseAdd="closeDialog" ref="add" :lazy=lazy @addSave="addSave" :option="option" :showLabelValue="showLabelValue">
        <template slot="subItem" slot-scope="scope">
          <slot name="item" :form="scope.form"></slot>
        </template>
      </add>
    </el-dialog>
    <el-dialog :close-on-click-modal="false" :visible.sync="showEditDialog" v-if='showEditDialog'
               :title="editText"
               :before-close="handleClose" width="40%" customClass="treeAddDialogHeight">
      <div ref="edit">
        <el-form ref="editForm"
                 :label-position="tableOption.labelPosition"
                 :label-width="setPx(tableOption.labelWidth,120)"
                 :model="editForm"
                 style="margin-right: 30px;"
                 size="medium"
                 :rules="rules"
        >
          <el-form-item label="上级名称" v-if="showpLevel&&currentLevel>1" prop="pId">
            <el-cascader ref="cascader" v-model="editForm.pLevel" :options="cascadeData" :props="cascaderProps" :show-all-levels="showAllLevels"
                         :class="(editForm.pLevel.length>0||!placeholderCascader.includes('请'))?'elInputDemo':'elInputDemo_def'"
                         @change="changeCascader" :placeholder="placeholderCascader"></el-cascader>
          </el-form-item>
          <el-form-item label="本级名称" prop="label">

            <el-input maxlength="50" placeholder="请填写本级名称"
                      v-model="editForm.label" @input="changeLabel"></el-input>
          </el-form-item>
          <el-form-item label="本级值" prop="labelValue" v-if="showLabelValue">
            <el-input maxlength="32" placeholder=""
                      v-model="editForm.labelValue" @input="changeLabelValue"></el-input>
          </el-form-item>
          <template>
            <slot name="item" :form="editForm"></slot>
          </template>
          <el-form-item label="排序" prop="sort">
            <el-input-number v-model="editForm.sort" :min="0" :max="10000"
                             placeholder="请输入排序" @change="changeSort"></el-input-number>
          </el-form-item>
          <el-form-item label="状态 " prop="state" v-if="showState">
            <el-radio-group v-model="editForm.state" @change="changeState">
              <el-radio label="1">启用</el-radio>
              <el-radio label="0">禁用</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-form>
        <div :style="btnStyle">
          <el-button type="primary" @click="editSave" size="medium" icon="el-icon-check">
            保存修改
          </el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import add from "./add"
import {searchRule, searchSpecial} from "../../../rules/rules";

export default {
  name: 'IrMultiTree',
  components: {add},
  props: {
    addText: {
      type: String,
      default: '新增'
    },
    showLabelValue: {
      type: Boolean,
      default: true
    },
    editText: {
      type: String,
      default: '编辑'
    },
    treeData: {
      type: Array
    },
    orgObj: {
      type: Object
    },
    loadCascade: Function,
    customAdd: Boolean,
    formOption: {
      type: Object,
      //required: true,
      default: () => {
        return {
          nodeKey: 'labelValue',
          isLeaf: 'isLeaf',
          label: 'label',
          disabled: 'disabled',
          children: 'children',
          labelValue: 'labelValue',
          sort: 'sort',
          state: 'state',
          pId: 'pId',
        };
      }
    },
    showForm: {
      type: Boolean,
      default: true
    },
    showState: {
      type: Boolean,
      default: true
    },
    emptyText: {
      type: String,
      default() {
        return '暂无数据';
      }
    },
    searchText: {
      type: String,
      default() {
        return '输入关键字进行搜索';
      }
    },
    renderAfterExpand: {
      type: Boolean,
      default: true
    },
    nodeKey: String,
    checkStrictly: Boolean,
    defaultExpandAll: Boolean,

    checkOnClickNode: Boolean,
    checkDescendants: {
      type: Boolean,
      default: false
    },
    closeBtn: {
      type: Boolean,
      default: false
    },
    searchShow: {
      type: Boolean,
      default: false
    },
    showAdd: {
      type: Boolean,
      default: true
    },
    searchMode: {//是否本地搜索,
      type: Boolean,
      default: false
    },
    autoExpandParent: {
      type: Boolean,
      default: true
    },
    defaultCheckedKeys: Array,
    defaultExpandedKeys: Array,
    currentNodeKey: [String, Number],
    renderContent: Function,
    showCheckbox: {
      type: Boolean,
      default: false
    },
    draggable: {
      type: Boolean,
      default: false
    },
    allowDrag: Function,
    allowDrop: Function,
    lazy: {
      type: Boolean,
      default: false
    },
    load: Function, //默认的懒加载
    loadNodeFirst: Function, //懒加载第一节点
    loadNodeOther: Function,//懒加载除了第一节点外的数据
    loadSearch: Function,//懒加载搜索的时候
    filterNodeMethod: Function,
    accordion: Boolean,
    indent: {
      type: Number,
      default: 18
    },
    showAllLevels: {
      type: Boolean,
      default: false
    },
    level: { //默认最多添加的层级深度
      type: Number,
      default: 5
    }
  },
  data() {
    let self = this;
    return {
      btnStyle: {
        paddingLeft: '120px',
      },
      typesList: [],
      rightTitleLabel: '',
      leftTitleLabel: '',
      showSaveBtn: false,
      showAddGoods: false,
      formDetail: {},
      dialogTitle: this.addText,
      showAddDialog: false, //添加的dialog
      showEditDialog: false, //编辑的dialog
      showpLevel: false,
      currentLevel: 0,//当前的节点级别
      modeOption: {
        edit: 0,
        choose: 1,
      },
      modeType: -1,
      checkedKey: "",
      expandedKey: "",
      node: {},
      editForm: {pLevel: [], pData: '', pName: '', pId: '', label: '', labelValue: '', state: '1', sort: 0, remark: '', labelType: ''},
      placeholderCascader: '请选择',
      rules: {
        pLevel: [
          {required: true, message: "请选上级", trigger: "change"},

        ],
        label: [
          {required: true, message: "请输入本级名称", trigger: "blur"},
          {min: 1, max: 80, message: "长度在 1 到 50 个字", trigger: "blur"},
        ],
        labelValue: [
          {required: true, message: "请输入本级值", trigger: "blur"},
          {min: 1, max: 32, message: "长度在 1 到 32 个字", trigger: "blur"},
        ],
        sort: [
          {required: true, message: "请输入排序", trigger: "blur"},
        ],
        state: [
          {required: true, message: "请选择状态", trigger: "change"},
        ],
      },
      option: {
        addBtn: true,
        editBtn: false,
        defaultExpandAll: false,
        draggable: true,
        menu: true,
        nodeKey: 'labelValue',//key
        isLeaf: 'isLeaf',
        label: 'label',
        children: 'children',
        labelValue: 'labelValue',
        disabled: 'disabled'
      },
      filterText: "",
      currentClickNode: null,//当前选中的节点
      currentClickNodeData: null,//当前选中的节点数据
      currentNodeOfAdd: null,
      currentNodeDataOfAdd: null,
      currentNodeOfEdit: null,
      currentNodeDataOfEdit: null,
      currentNodeOfType: -1, //新增节点的类型.0本级,1下一级
      cascaderProps: {
        value: 'labelValue',//key
        label: 'label',
        labelValue: 'labelValue',
        checkStrictly: true,
        children: 'children',
        disabled: 'disabled',
        leaf: 'isLeaf',
        lazy: this.lazy,
        lazyLoad(node, resolve) {
          if (self.lazy) {
            self.loadCascade(node, resolve, self.currentClickNode);
          }
        }
      },
      tableOption: {},
      node_0: '', // 将node.level == 0的node存起来
      resolve_0: '', // 将node.level == 0的resolve存起来
    }
  },
  watch: {
    'currentLevel': {
      handler(newName, oldName) {
        if (newName && newName > 1) {
          this.showpLevel = true
        } else {
          this.showpLevel = false;
        }
      },
      deep: true,
      immediate: true
    },
    filterText(val) {
      this.$refs.tree.filter(val);
    },
    formOption: {
      handler() {
        this.initFormData();
      },
      deep: true,
      immediate: true
    },
    editForm: {
      handler(newVal, oldVal) {

      },
      deep: true,
      immediate: true
    },
    treeData: {
      handler(newName, oldName) {
        if (newName) {
          this.showpLevel = true;
          this.cascadeData = JSON.parse(JSON.stringify(this.treeData));
        } else {
          this.showpLevel = false;
        }
      },
      deep: true,
      immediate: true
    },
  },
  computed: {
    data: function () {
      if (Array.isArray(this.treeData) && this.treeData.length > 0) {
        return JSON.parse(JSON.stringify(this.treeData));
      } else {
        return []
      }
    },
    cascadeData: {
      get() {
        if (Array.isArray(this.treeData) && this.treeData.length > 0) {
          return JSON.parse(JSON.stringify(this.treeData));
        } else {
          return []
        }
      },
      set(val) {
        return val
      }
    }
  },
  created() {
    if (!this.lazy) {
      if (Array.isArray(this.treeData) && this.treeData.length > 0) {
        this.data = JSON.parse(JSON.stringify(this.treeData));
        this.setFirstNode()
      }
    }
    //this.getCommTypeByPunid("", '');
  },
  mounted() {
  },
  methods: {
    loadNode(node, resolve, searchText, clear) {
      if (node.level == 0) {
        this.node_0 = node
        this.resolve_0 = resolve;
        if (this.loadNodeFirst) {
          this.loadNodeFirst(node, resolve, searchText, clear)
        }
      }
      if (node.level >= 1) {
        if (this.loadNodeOther) {
          this.loadNodeOther(node, resolve, searchText, clear)
        }
      }
      if (this.load) {
        this.load(node, resolve, searchText, clear);
      }
      if (this.loadSearch && searchText) {
        this.loadSearch(node, resolve, searchText, clear);
      }
    },
    /**
     *
     * @name: 清空搜索
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-07-07 16:32:38
     *
     */
    clearInput() {
      if (this.searchShow && this.lazy && this.node_0 && this.resolve_0) { //显示搜索,并且是懒加载,并且已经执行过懒加载了
        this.cleanCurrentData();
        this.loadNode(this.node_0, this.resolve_0, this.filterText, true);//从新加载搜索
      }
    },
    /**
     *
     * @name: 搜索
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-07-07 14:38:21
     *
     */
    onSearch() {
      if (this.searchMode) { //本地搜索就返回
        return
      }
      debugger
      if (searchSpecial(this.filterText)){
        if (this.lazy) { //懒加载清空数据回调请求
          if (!this.filterText){//如果是空数据
            this.clearInput()
          }else {
            this.cleanCurrentData();
            if (this.node_0 && this.resolve_0) {
              this.loadNode(this.node_0, this.resolve_0, this.filterText);//从新加载搜索
            } 
          }
         
        }
      }
    },

    /**
     *
     * @name: 清空当前数据
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-07-07 16:57:25
     *
     */
    cleanCurrentData() {
      this.$refs.tree.root.childNodes = [];
      if (this.$refs.editForm) {
        this.$refs.editForm.resetFields()
      }
      this.currentClickNode = null;
      this.currentClickNodeData = null;
      this.currentLevel = 0;
    },

    /**
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:52:34
     *
     */
    changeLabel(val) {
      this.editForm[this.option.label] = val

    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:54:53
     *
     */
    changeLabelValue(val) {
      this.editForm[this.option.labelValue] = val

    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:55:01
     *
     */
    changeSort(val) {
      this.editForm[this.option.sort] = val
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:55:04
     *
     */
    changeState(val) {
      this.editForm[this.option.state] = val
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:55:08
     *
     */
    changeCascader(val) {
      if (Array.isArray(val) && val.length > 0) {
        let nodes = this.$refs.cascader.getCheckedNodes();
        if (Array.isArray(nodes) && nodes.length > 0) {
          let id = nodes[0].data[this.cascaderProps.value]
          if (id == this.editForm[this.option.nodeKey]) {
            this.$message.warning('不能选择本级节点为上级!')
            this.editForm.pLevel = [];
          } else {
            this.editForm.pId = nodes[0].data[this.cascaderProps.value];
            this.editForm.pName = nodes[0].data[this.cascaderProps.label];
            this.editForm.pData = nodes[0].data;
            this.editForm[this.option.pId] = nodes[0].data[this.cascaderProps.value];
          }
        }
      } else {
        this.editForm.pId = null;
        this.editForm.pName = null;
        this.editForm.pData = null;
        this.editForm[this.option.pId] = null;
      }
      this.$refs.cascader.dropDownVisible = false; //监听值发生变化就关闭它 //记住他这个属性我找了好久
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:55:11
     *
     */
    setFirstNode(objData) {
      this.$nextTick(() => {
        let dataNode;
        if (objData) {
          this.$refs.tree.setCurrentKey(objData[this.option.nodeKey]);
          dataNode = this.$refs.tree.getNode(objData[this.option.nodeKey]);//拿到设置选中节点
        } else {
          this.$refs.tree.setCurrentKey(this.data[0][this.option.nodeKey]);
          dataNode = this.$refs.tree.getNode(this.data[0][this.option.nodeKey]);//拿到设置选中节点
        }
        if (dataNode) {
          this.handleNodeClick(dataNode.data, dataNode);//设置选中的节点事件
        }
      });
    },
    /*获取新增表单的数据*/
    getAddFormData() {
      if (this.$refs.add) {
        this.$refs.add.getAddFormData()
      }
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:55:15
     *
     */
    addSave(data) {
      this.$emit('addSave', {formData: data, node: this.currentNodeOfAdd, addType: this.currentNodeOfType})
    },
    /*新增的方法*/
    addData() {
      if (this.$refs.add) {
        this.$refs.add.addData()
      } else {
        console.log('新增窗不存在')
      }
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:55:18
     *
     */
    confirm() {
      if (this.$refs.add) {
        this.$refs.add.confirm()
      } else {
        console.log('新增窗不存在')
      }
    },

    /*
    * 关闭
    * formData表单新数据
    * */
    onCloseAdd(formData) {
      if (this.$refs.add) {
        this.$refs.add.onCloseAdd(formData)
      } else {
        console.log('新增窗不存在')
      }
    },
    onCloseEdit(formData) {
      this.showEditDialog = false;
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:55:22
     *
     */
    initFormData() {
      this.tableOption = JSON.parse(JSON.stringify(this.formOption));
      this.btnStyle.paddingLeft = this.setPx(this.tableOption.labelWidth, 120);
      this.initOption()
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:55:24
     *
     */
    initOption() {
      this.option.nodeKey = this.tableOption.nodeKey || 'labelValue';
      this.option.label = this.tableOption.label || 'label';
      this.option.labelValue = this.tableOption.labelValue || 'labelValue';
      this.option.children = this.tableOption.children || 'children';
      this.option.disabled = this.tableOption.disabled || 'disabled';
      this.option.isLeaf = this.tableOption.isLeaf || 'isLeaf';
      this.option.sort = this.tableOption.sort || 'sort';
      this.option.state = this.tableOption.state || 'state';
      this.option.pId = this.tableOption.pId || 'pId';

      this.cascaderProps.lazy = this.lazy;
      this.cascaderProps.label = this.tableOption.label || 'label';
      this.cascaderProps.value = this.tableOption.nodeKey || 'labelValue';
      this.cascaderProps.labelValue = this.tableOption.labelValue || 'labelValue';
      this.cascaderProps.children = this.tableOption.children || 'children';
      this.cascaderProps.disabled = this.tableOption.disabled || 'disabled';
      this.cascaderProps.leaf = this.tableOption.leaf || 'isLeaf';
      this.cascaderProps.sort = this.tableOption.sort || 'sort';
      this.cascaderProps.state = this.tableOption.state || 'state';
      this.cascaderProps.pId = this.tableOption.pId || 'pId';
    },
    /**
     * 设置px
     */
    setPx(val, defval = '') {
      if (!val) val = defval;
      val = val + '';
      if (val.indexOf('%') === -1 && !val.endsWith('px')) {
        val = val + 'px';
      }
      return val;
    },

    /*设置form新字段*/
    setEditForm(key, value) {
      if (key) {
        this.$set(this.editForm, key, value);
      }
    },
    /**
     *
     * @name: 名称过滤
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:55:28
     *
     */
    filterNode(value, data) {
      if (!this.lazy) {
        if (!value) return true;
        return data[this.option.label].indexOf(value) !== -1;
      } else {
        if (this.lazy && this.searchMode) {
          if (!value) return true;
          return data[this.option.label].indexOf(value) !== -1;
        } else {
          return true;
        }
      }
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:55:31
     *
     */
    handleClose() {
      this.showAddDialog = false;
      this.showEditDialog = false;
    },
    //提交成功关闭添加的dialog
    closeDialog(data) {
      this.showAddDialog = false;
      if (data) {
        this.addNewNodeData(data, this.currentNodeOfAdd)
        console.log(this.data)
      }
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:55:34
     *
     */
    addNewNodeData(formData, node) {
      if (this.currentNodeOfType == 0) {
        this.insertAfter(formData, node)
      } else if (this.currentNodeOfType == 1) {
        this.append(formData, node);
      } else {
        if (!this.lazy) {
          this.data.push(formData);
        }
      }
    },
    /*为 Tree 的一个节点的后面增加一个节点*/
    insertAfter(data, refNode) {
      this.$refs.tree.insertAfter(data, refNode);
    },
    insertBefore(data, refNode) {
      this.$refs.tree.insertBefore(data, refNode);
    },
    /*为 Tree 中的一个节点追加一个子节点*/
    append(data, parentNode) {
      this.$refs.tree.append(data, parentNode);
    },
    /*要删除的节点的 data 或者 node*/
    remove(data) {
      this.$refs.tree.remove(data);
      this.cleanFormData();
    },
    /**
     *
     * @name:
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-08-01 11:10:49
     *
     */
    cleanFormData() {
      if (this.$refs.editForm) {
        this.currentClickNode = null;
        this.currentClickNodeData = null;
        this.currentLevel = 0;
        this.$refs.editForm.resetFields()
      }
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:55:38
     * type 是编辑时候调用这个方法
     */
    handleNodeClick(data, node, type) {
      let dataCopy = JSON.parse(JSON.stringify(data));
      let nodeCopy = {...node}
      if (type != '1') {
        this.currentClickNode = node;
        this.currentClickNodeData = data;
      }
      this.currentLevel = node.level;
      this.initEditFormData(dataCopy, nodeCopy);
      if (this.$refs.editForm) {
        this.$refs.editForm.clearValidate();
      }
      this.$emit('nodeClick', this.currentClickNodeData, this.currentClickNode)
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:55:41
     *
     */
    initEditFormData(dataCopy, nodeCopy) {
      let keysData = Object.keys(dataCopy);
      keysData.forEach(item => {
        if (!Object.hasOwnProperty.call(this.editForm, item)) {
          this.$set(this.editForm, item, '')
        }
      });
      let keys = Object.keys(this.editForm);
      keys.forEach(item => {
        if (Object.hasOwnProperty.call(dataCopy, item)) {
          this.editForm[item] = dataCopy[item];
        } else {
          this.editForm[item] = '';
        }
      });
      this.rightTitleLabel = dataCopy[this.option.label] ? dataCopy[this.option.label] : ""; //右侧的标题

      if (nodeCopy && nodeCopy.parent && nodeCopy.parent.data) {
        this.editForm.pName = nodeCopy.parent.data[this.option.label] ? nodeCopy.parent.data[this.option.label] : "";
        this.placeholderCascader = nodeCopy.parent.data[this.option.label] ? nodeCopy.parent.data[this.option.label] : "";
      }
      this.editForm.pId = dataCopy[this.option.pId] ? dataCopy[this.option.pId] : "";
      this.editForm.label = dataCopy[this.option.label] ? dataCopy[this.option.label] : "";
      this.editForm.labelValue = dataCopy[this.option.labelValue] ? dataCopy[this.option.labelValue] : "";
      this.editForm.state = dataCopy[this.option.state] ? dataCopy[this.option.state] : '';


      this.editForm[this.option.pId] = dataCopy[this.option.pId] ? dataCopy[this.option.pId] : "";
      this.editForm[this.option.label] = dataCopy[this.option.label] ? dataCopy[this.option.label] : "";
      this.editForm[this.option.labelValue] = dataCopy[this.option.labelValue] ? dataCopy[this.option.labelValue] : "";
      this.editForm[this.option.state] = dataCopy[this.option.state] ? dataCopy[this.option.state] : '';


      this.editForm.pLevel = [];
      if (dataCopy[this.option.sort] >= 0) {
        this.editForm.sort = dataCopy[this.option.sort];
        this.editForm[this.option.sort] = dataCopy[this.option.sort];
      } else {
        this.editForm.sort = undefined;
        this.editForm[this.option.sort] = undefined;
      }
      if (this.lazy) {
        this.cascadeData = []
      } else {
        this.cascadeData = JSON.parse(JSON.stringify(this.data))
        this.setCascadeDataDisable(this.cascadeData, this.editForm[this.option.nodeKey])
      }
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:55:45
     *
     */
    setCascadeDataDisable(cascadeData, val) {
      if (Array.isArray(cascadeData) && cascadeData.length > 0) {
        for (let argument of cascadeData) {
          if (argument[this.option.nodeKey] == val) {
            argument[this.option.disabled] = true
          }
          if (argument[this.option.children] && Array.isArray(argument[this.option.children]) && argument[this.option.children].length > 0) {
            this.setCascadeDataDisable(argument[this.option.children], val)
          }
        }
      }
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:55:50
     *
     */
    handleNodeExpand(data, node) {
      this.$emit('node-expand', data, node)
    },
    /**
     *
     * @name: 编辑
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-08-09 10:58:21
     *
     */
    editCurrent(node, data,) {
      this.showEditDialog = true;
      this.currentNodeOfEdit = node;
      this.currentNodeDataOfEdit = data;
      this.handleNodeClick(data, node, '1');
    },
    /**
     *
     * @name: 获取当前的编辑的节点
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-08-09 14:14:35
     *
     */
    getCurrentEditNode() {
      return this.currentNodeOfEdit
    },
    /**
     *
     * @param node 当前的节点
     * @param data 节点数据
     * @param type  新增的类型 0 本级, 1下级
     */
    addCurrent(node, data, type) {
      this.currentNodeOfType = type;
      this.currentNodeOfAdd = node;
      this.currentNodeDataOfAdd = data;
      this.newAdd(node, data, type)
      //this.$refs.tree.insertAfter({label: '新增的'}, node);
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:55:53
     *
     */
    refresh(node, data, key, current) {
      let theChildren = node.childNodes;
      // 先删除所有子类
      theChildren.splice(0, theChildren.length);
      this.getSubTree(node, data, key);
      node.expanded = true;
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:55:57
     *
     */
    addNewData(node, data, type) {
      if (this.$refs.tree) {
        node = this.$refs.tree.root
      }
      this.currentNodeOfType = type;
      this.currentNodeOfAdd = node;
      this.currentNodeDataOfAdd = data;
      this.newAdd(node, data);
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:55:59
     *
     */
    newAdd(node, data, type) {
      this.setDialogTitle(type)
      this.formDetail = {};
      let currentNode = null;
      if (data) {
        currentNode = this.$refs.tree.getNode(data[this.option.nodeKey]);
        if (node) {
          this.formDetail.classLevel = node.level + 1;
        }
      } else {
        this.formDetail.classLevel = 1;
        this.checkedKey = "";
      }
      this.setFormDataForNewPar();
      if (currentNode) {
        if (type == 0) {//0 本级, 1下级
          if (currentNode && currentNode.parent && currentNode.parent.data) {
            this.setFormDataForP(currentNode.parent.data)
          }
        } else if (type == 1) {
          this.setFormDataForP(currentNode.data)
        }
      }
      this.showAddDialog = true;
    },

    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:56:03
     *
     */
    setFormDataForNewPar() {
      this.formDetail.label = "";
      this.formDetail.labelValue = "";
      this.formDetail.state = "1";
      this.formDetail.sort = 0;

      this.formDetail[this.option.label] = "";
      this.formDetail[this.option.labelValue] = "";
      this.formDetail[this.option.state] = '1';
      this.formDetail[this.option.sort] = 0;
    },
    /*设置所属的上级数据*/
    setFormDataForP(data) {
      this.formDetail.pLevel = data.pLevel;
      this.formDetail.pData = data;
      this.formDetail.pName = data[this.option.label];
      this.formDetail.pId = data[this.option.nodeKey];
      this.formDetail[this.option.pId] = data[this.option.nodeKey];
    },
    setDialogTitle(type) {
      if (type == 0) {
        this.title = '新增本级';
      } else if (type == 1) {
        this.title = '新增下级';
      } else {
        this.title = '新增';
      }
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:56:06
     *
     */
    removeNode(node, data) {
      let currentNode = this.$refs.tree.getNode(data[this.option.nodeKey]); //获取要删除的节点
      let parent = currentNode.parent;//删除节点的父节点
      if (parent.childNodes && parent.childNodes.length == 1) {
        this.$nextTick(() => {
          parent.isLeaf = true;
        })
      }
      this.$refs.tree.remove(node); //删除节点
      this.$message.success("删除成功");
      if (this.editForm && this.editForm[this.option.nodeKey] && this.editForm[this.option.nodeKey] == data[this.option.nodeKey]) { //如果删除的节点和已经选中的节点是同一个
        if (parent.level > 0) {
          let parentNode = this.$refs.tree.getNode(parent.data[this.option.nodeKey]);  //同一个就定位父节点去
          this.$nextTick(() => {
            this.$refs.tree.setCurrentKey(parent.data[this.option.nodeKey]);
            this.handleNodeClick(parentNode.data, parentNode);
          });
        } else if (parent.level == 0) {//顶级节点了
          if (parent.data && Array.isArray(parent.data) && parent.data.length > 0) {
            this.$refs.tree.setCurrentKey(parent.data[0][this.option.nodeKey]);//选择删除节点的父节点
            let parentNode = this.$refs.tree.getNode(parent.data[0][this.option.nodeKey]);//拿到删除节点的父节点
            console.log(parentNode)
            this.handleNodeClick(parentNode.data, parentNode);//设置选中的节点
          } else {
            if (parent.childNodes && parent.childNodes.length > 0) {
              this.$refs.tree.setCurrentKey(parent.childNodes[0].data[this.option.nodeKey]);//设置选中节点
              this.handleNodeClick(parent.childNodes[0].data, parent.childNodes[0]);
            } else {
              this.editForm = this.$options.data().editForm;//初始化
            }
          }
        }
      } else {
        //删除的节点和选中的不是同一个节点就判断父节点被删除了没.如果父节点没有被删除,删除的是其他树枝节点,保持不动
        let selectedNode = this.$refs.tree.getNode(this.editForm[this.option.nodeKey]);
        if (!selectedNode) {//如果选中的节点不存在 就说明删除的节点是选中的节点的整个树枝节点都被删除了
          this.$nextTick(() => {
            let parentNode = this.$refs.tree.getNode(parent.data[this.option.nodeKey]);//拿到删除节点的父节点
            if (parentNode) {
              this.$refs.tree.setCurrentKey(parent.data[this.option.nodeKey]);//设置选中节点
              this.handleNodeClick(parentNode.data, parentNode);//设置选中的节点
            } else {
              if (parent.childNodes && parent.childNodes.length > 0) {
                this.$refs.tree.setCurrentKey(parent.childNodes[0].data[this.option.nodeKey]);//设置选中节点
                this.handleNodeClick(parent.childNodes[0].data, parent.childNodes[0]);
              }
            }
          });
        }
      }
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:56:10
     *
     */
    removeCurrent(node, data) {
      this.$confirm('是否删除[' + data[this.option.label] + ']', '温馨提示', {
        type: 'warning',
      }).then(() => {
            if (this.lazy) {
              this.$emit('removeData', {formData: data, node: node});
              console.log('加载的数据,使用@removeData接收node formData,使用remove方法删除操作tree数据')
            } else {
              this.removeNode(node, data)
            }

          }
      );
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:56:13
     *
     */
    showEdit() {
      this.showSaveBtn = true
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:56:16
     *
     */
    showEditNo() {
      this.showSaveBtn = false
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:56:18
     *
     */
    editSave() {
      this.$refs.editForm.validate((valid) => {
        if (valid) {
          let editFormCopy = JSON.parse(JSON.stringify(this.editForm));
          let current = this.$refs.tree.getNode(this.editForm[this.option.nodeKey]);
          if (this.lazy) {
            this.$emit('editSave', {formData: editFormCopy, node: current})
          } else {
            this.$confirm('是否保存修改内容', '温馨提示', {
              type: 'warning',
            }).then(() => {
                  if (current) {
                    //判断是否有下一级
                    if (current.childNodes && Array.isArray(current.childNodes) && current.childNodes.length > 0) {
                      this.$set(editFormCopy, this.option.children, current.data[this.option.children]);
                    }
                    let parent = current.parent
                    if (parent && parent.level > 0) {//节点层级
                      if (parent.data[this.option.nodeKey] == this.editForm.pId) { //父节点的id==选择的上级机构pId就刷新父节点
                        current.data = editFormCopy;//设置当前节点数据值
                        //this.refresh(current.parent, current.parent.data, '',current);
                      } else {
                        let node = this.$refs.tree.getNode(this.editForm.pId);//获取修改选择的上级机构的节点
                        if (node) {
                          this.append(editFormCopy, node); //刷新已经存在的修改选择的上级机构的节点
                        } else {
                          this.append(editFormCopy, current.parent); //如果节点不存在就自己的父节点
                        }
                        this.$refs.tree.remove(current); //因为已经更换上级机构了本节点就要删除掉
                      }
                    } else if (parent && parent.level == 0) {//顶级修改
                      current.data = editFormCopy;//设置当前数据
                    }
                    this.$message.success('修改成功');
                    let key = editFormCopy[this.option.nodeKey];
                    this.$nextTick(() => {
                      this.$refs.tree.setCurrentKey(key);
                      setTimeout(() => {
                        this.$refs.tree.setCurrentKey(key);
                        let node = this.getCurrentNode();
                        if (node) {
                          this.handleNodeClick(node.data, node);//设置选中的节点事件 
                        }
                      }, 200)
                    });
                  } else {
                    console.log("没有找到节点,检查key是否设置有误")
                  }
                }
            );
          }
        }
      });
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:56:21
     *
     */
    validatenull(val) {
      if (typeof val === 'boolean') {
        return false;
      }
      if (typeof val === 'number') {
        return false;
      }
      if (val instanceof Array) {
        if (val.length === 0) return true;
      } else if (val instanceof Object) {
        if (JSON.stringify(val) === '{}') return true;
      } else {
        if (
            val === 'null' ||
            val == null ||
            val === 'undefined' ||
            val === undefined ||
            val === ''
        ) {
          return true;
        }
        return false;
      }
      return false;
    },
    /*------------------------------------el-tree原生方法-------------------------------*/
    /**
     * 通过 keys 设置节点子元素，使用此方法必须设置 node-key 属性
     * @param key 1. 节点 key
     * @param data 2. 节点数据的数组
     */
    updateKeyChildren(key, data) {
      if (this.$refs.tree) {
        this.$refs.tree.updateKeyChildren(key, data);
      } else {
        console.log('tree 未加载')
      }
    },
    /*接收两个 boolean 类型的参数，1. 是否只是叶子节点，默认值为 false 2. 是否包含半选节点，默认值为 false*/
    getCheckedNodes(leafOnly, includeHalfChecked) {
      if (this.$refs.tree) {
        return this.$refs.tree.getCheckedNodes(leafOnly, includeHalfChecked);
      } else {
        console.log('tree 未加载')
      }
    },
    /*设置目前勾选的节点，使用此方法必须设置 node-key 属性  (nodes) 接收勾选节点数据的数组*/
    setCheckedNodes(nodes) {
      if (this.$refs.tree) {
        this.$refs.tree.setCheckedNodes(nodes);
      } else {
        console.log('tree 未加载')
      }
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:56:29
     *
     */
    getCheckedKeys(leafOnly) {
      if (this.$refs.tree) {
        return this.$refs.tree.getCheckedKeys(leafOnly);
      } else {
        console.log('tree 未加载')
      }
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:56:31
     *
     */
    setCheckedKeys(keys, leafOnly) {
      if (this.$refs.tree) {
        this.$refs.tree.setCheckedKeys(keys, leafOnly);
      } else {
        console.log('tree 未加载')
      }
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:56:34
     *
     */
    setChecked(data, checked, deep) {
      if (this.$refs.tree) {
        this.$refs.tree.setChecked(data, checked, deep);
      } else {
        console.log('tree 未加载')
      }
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:56:36
     *
     */
    getHalfCheckedNodes() {
      if (this.$refs.tree) {
        return this.$refs.tree.getHalfCheckedNodes();
      } else {
        console.log('tree 未加载')
      }
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:56:40
     *
     */
    getHalfCheckedKeys() {
      if (this.$refs.tree) {
        return this.$refs.tree.getHalfCheckedKeys();
      } else {
        console.log('tree 未加载')
      }
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:56:43
     *
     */
    getNode(data) {
      if (this.$refs.tree) {
        return this.$refs.tree.getNode(data);
      } else {
        console.log('tree 未加载')
      }
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:56:45
     *
     */
    setCurrentNode(node) {
      if (this.$refs.tree) {
        this.$refs.tree.setCurrentNode(node);
      } else {
        console.log('tree 未加载')
      }
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:56:48
     *
     */
    setCurrentKey(key) {
      if (this.$refs.tree) {
        this.$refs.tree.setCurrentKey(key);
      } else {
        console.log('tree 未加载')
      }
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:56:51
     *
     */
    getCurrentNode() {
      if (this.$refs.tree) {
        return this.$refs.tree.getCurrentNode();
      } else {
        console.log('tree 未加载')
      }
    },
    /**
     *
     * @name: 名称
     * @Description:
     * @param:
     * @Author:lin
     * @Date: 2022-06-16 09:56:54
     *
     */
    getCurrentKey() {
      if (this.$refs.tree) {
        return this.$refs.tree.getCurrentKey();
      } else {
        console.log('tree 未加载')
      }
    },

  }
}
</script>
<style lang="scss">
</style>