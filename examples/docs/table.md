## Table 表格

### 基础表格

基础的表格展示用法。
:::demo 当`ir-table`元素中注入`option`对象数组后，在`option`中用`data`属性指定展示的数据，用`label`属性来定义表格的列名,`value`属性来定义表格的值。


:::

### 多行显示表格

表格多行省略。
:::demo 当`option`中设置了`multipline`为`true`，并且指定`lineClamp`数值。

:::


### Table Attributes
| 参数   | 说明     | 类型   | 可选值 | 默认值 |
| ------ | -------- | ------ | ------ | ------ |
| option | 表格配置 | object | —      | —      |
| data | 表格数据 | object | —      | —      |


### Option Attributes
| 参数         | 说明                                                                     | 类型    | 可选值 | 默认值 |
| ------------ | ------------------------------------------------------------------------ | ------- | ------ | ------ |
| labelWidth   | 指定标签宽度                                                             | string  | —      | 150px  |
| rowHeight    | 指定每行高度                                                             | string  | —      | 80px   |
| lineClamp    | 指定超过多少行后添加省略号，只有设置了multipleLine                       | int     | —      | 2      |
| multipleLine | 开启多行省略，仅chrome中可用， firefox和ie中无省略号效果，会全部展示出来 | boolean | —      | false  |
| config         | 展示数据， label 为列名称， prop为显示值（对应data中的字段）, width为当前占比，如果未设置，统一100%，同一行数据必须自己计算成100%,否则会出现边框消失的问题                                | array   | —      | -      |

### Config Attributes
| 参数   | 说明     | 类型   | 可选值 | 默认值 |
| ------ | -------- | ------ | ------ | ------ |
| label | 列名称 | string | —      | —      |
| prop | 字段名称 | string | —      | —      |
| width | 字段名称 | string | —      | 100%    |
| slot | 是否插槽 | boolean | —      | false   |
| height | 当前行高,只有在自定义插槽时控制有效 | string | —      | false   |
| overflow | 超出样式 | string | —      | hidden   |