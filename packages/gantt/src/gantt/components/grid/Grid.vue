<template>
  <div class="grid grid-com" :style="{ flex: `0 0 ${basis}` }">
    <GanttHeader
      :compactMode="compactMode"
      :columns="cols"
      :height="scales.height"
      @action="action"
    />

    <GanttBody
      :tasks="tasks"
      :columns="cols"
      :cellHeight="cellHeight"
      :scrollTop="scrollTop"
      :scrollDelta="scrollDelta"
      :selected="selected"
      @action="action"
    />
  </div>
</template>

<script>
import GanttHeader from "./Header.vue";
import GanttBody from "./Body.vue";

export default {
  components: {
    GanttHeader,
    GanttBody,
  },

  data: () => ({
    showFull: false,
  }),

  props: [
    "compactMode",
    "width",
    "tasks",
    "columns",
    "scales",
    "cellHeight",
    "scrollTop",
    "scrollDelta",
    "selected",
  ],

  methods: {
    action(ev) {
      const { action } = ev;

      switch (action) {
        case "toggle-grid":
          this.showFull = !this.showFull;
          break;

        default:
          this.$emit("action", ev);
          break;
      }
    },
  },

  computed: {
    cols() {
      const { compactMode, columns } = this;
      // compactMode = true
      return compactMode
        ? [columns[columns.length - 1], ...columns.slice(0, columns.length - 1)]
        : columns;
    },

    basis() {
      return this.showFull ? "100%" : `${this.width}px`;
    },
  },

  watch: {
    compactMode() {
      if (!this.compactMode) {
        this.showFull = false;
      }
    },
  },
};
</script>
