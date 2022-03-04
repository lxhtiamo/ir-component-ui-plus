<template>
  <div class="scale scale-com" :style="scaleStyle">
    <div
      v-for="(row, ind) in scales.rows"
      :key="ind"
      class="row"
      :style="{ height: `${row.height}px` }"
    >
      <div
        v-for="(cell, index) in row.cells"
        :key="index"
        class="cell"
        :style="{ width: `${cell.width}px` }"
      >
        {{ cell.width != 0 ? cell.value : "" }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: ["scales", "scrollLeft"],

  computed: {
    scaleStyle() {
      return {
        width: `${this.scales.width}px`,
        left: `${-this.scrollLeft}px`,
      };
    },
  },
};
</script>
