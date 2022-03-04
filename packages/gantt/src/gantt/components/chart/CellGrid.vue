<template>
  <div :style="cellStyle"></div>
</template>

<script>
// TODO 生成网格的背景图片，需要重写
// import { grid } from "@dhtmlx/trial-lib-gantt";
// import { grid } from "../../utils/es6";
import { grid } from "../../utils/lib";

export default {
  props: ["width", "height", "borders"],

  computed: {
    cellStyle() {
      const img = grid(this.width, this.height, "#ebebeb", this.borders);
      return {
        width: "100%",
        height: "100%",
        backgroundImage: `url(${img})`,
      };
    },
  },
};
</script>
