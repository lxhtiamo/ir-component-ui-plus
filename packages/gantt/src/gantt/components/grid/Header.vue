<template>
  <div class="table table-com">
    <div class="row" :style="headerStyle">
      <div
        v-for="column in columns"
        :key="column.name"
        class="cell"
        :style="cellStyle(column)"
      >
        <template v-if="column.action">
          <span
            v-if="compactMode"
            class="mdi mdi-menu"
            @click="toggleGrid"
          ></span>
          <span v-else class="add" @click="addTask"></span>
        </template>
        <template v-else>{{ t("gantt", column.label) }}</template>
      </div>
    </div>
  </div>
</template>

<script>
import { LocaleContext } from "../../wx/locale";
import { inject } from 'vue';

export default {
  props: ["compactMode", "columns", "height"],

  setup() {
    return { t: inject(LocaleContext).__ };
  },

  methods: {
    cellStyle(column) {
      const align = `text-align:${column.align}`;
      const width =
        column.width === "100%" ? `flex:1` : `width:${column.width}`;
      // 头部的文字需要
      if (column.padding) {
        const padding = `padding: ${column.padding}`;
        return `${width};${align};${padding}`;
      }
      return `${width};${align}`;
    },

    addTask() {
      this.$emit("action", { action: "add-task", id: 0 });
    },

    toggleGrid() {
      this.$emit("action", { action: "toggle-grid" });
    },
  },

  computed: {
    headerStyle() {
      return {
        height: this.height + "px",
      };
    },
  },
};
</script>
