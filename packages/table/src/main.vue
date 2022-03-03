<template>
    <div class="ir-table">
        <div class="ir-table__wrapper">
            <div class="ir-table__tr" v-for="(it, index) in rowCount" :key="index">
                <div
                    class="ir-table__td"
                    :style="tdStyleObj(index, item)"
                    v-for="(item, i) in getRowData(index)"
                    :key="i">
                    <div class="ir-table__cell" :class="`ir-table__cell${index}`">
                        <span :style="labelStyleObj(item)" class="ir-table__label">{{ item.label }}</span>
                        <span
                            v-if="!isMultipleLine && item.slot != true"
                            :style="valueStyleObj(item)"
                            class="ir-table__value ellipsis-style"
                            :title="data[item.prop]">{{ data[item.prop] }}</span>
                        <span
                            v-if="isMultipleLine && item.slot != true"
                            :style="valueStyleObj(item)"
                            class="ir-table__value"
                            :title="data[item.prop]">
              <p class="clamp-style">
                <span :style="valueLineClamp()">{{data[item.prop]}}</span>
              </p>
            </span>
                        <span v-if="item.slot" :style="valueStyleObj(item)"
                              class="ir-table__value">
                <slot :name="item.prop">{{
                        data[item.prop]
                    }}</slot>
            </span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import Locale from "../../../src/mixins/locale";
import Migrating from "../../../src/mixins/migrating";

export default {
    name: "IrTable",
    mixins: [Locale, Migrating],
    data() {
        return {
            tableOption: {
                // column: 2,
                labelWidth: "150px",
                rowHeight: "48px",
                lineClamp: 2,
                multipleLine: false
            }
        };
    },

    props: {
        option: {
            type: Object,
            default() {
                return {};
            }
        },
        data: {
            type: Object,
            default() {
                return {};
            }
        }
    },
    computed: {
        isMultipleLine() {
            return this.tableOption.multipleLine;
        },
        rowCount: function () {
            return 1;
            //   return new Array(
            //     Math.ceil(this.tableOption.config.length / this.tableOption.column)
            //   ).fill(0);
        },
        rowHeight: function () {
            return this.tableOption.rowHeight;
        },
        // labelColumn: function() {
        //   return this.tableOption.column;
        // },
        labelWidth: function () {
            return this.tableOption.labelWidth;
        }
    },
    created() {
        this.tableOption = Object.assign({}, this.tableOption, this.option);
    },
    mounted() {
    },
    methods: {
        // eslint-disable-next-line no-unused-vars
        getRowData(i) {
            //   let min = i * this.tableOption.column,
            // max = (i + 1) * this.tableOption.column;
            // eslint-disable-next-line no-unused-vars
            if (this.tableOption&&this.tableOption.config){
                // eslint-disable-next-line no-unused-vars
                return this.tableOption.config.filter((element, index) => {
                    // if (min <= index && index < max) {
                    return element;
                    // }
                });
            }
        },
        tdStyleObj(index, item) {
            if (item.width) {
                return {
                    width: item.width,
                    'height': item.slot ? item.height : `${this.rowHeight}`
                };
            } else {
                return {
                    width: "100%",
                    //   width:
                    //     this.getRowData(index).length >= this.labelColumn
                    //       ? `${100 / this.labelColumn}%`
                    //       : `100%`,
                    'height': `${this.rowHeight}`
                };
            }
        },
        labelStyleObj(item) {
            return {
                width: `calc(${this.labelWidth})`,
                'height': item.slot ? item.height : `${this.rowHeight}`,
                "line-height": item.slot ? item.height : `${this.rowHeight}`
            };
        },
        valueStyleObj(item) {
            return {
                width: `calc(100% - ${this.labelWidth})`,
                'height': item.slot ? item.height : `${this.rowHeight}`,
                "line-height": item.slot ? `unset` : `${this.rowHeight}`,
                display: this.isMultipleLine ? "table" : "inline-block",
                overflow: item.overflow ? item.overflow : "hidden"
            };
        },
        valueLineClamp() {
            return this.tableOption.lineClamp != 0
                ? {
                    "-webkit-line-clamp": this.tableOption.lineClamp
                }
                : {};
        }
    }
};
</script>
