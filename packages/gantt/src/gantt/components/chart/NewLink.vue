<template>
  <svg
    class="new newlink-com"
    :style="`top:${link.top}px;left:${link.left}px`"
    :width="link.width"
    :height="link.height"
  >
    <polyline class="line" :points="link.p" />
  </svg>
</template>

<script>
// import { placeLink } from "@dhtmlx/trial-lib-gantt";
import { placeLink } from "../../utils/lib";

export default {
  props: ["layer", "start", "end"],

  computed: {
    link() {
      const box = this.layer.getBoundingClientRect();
      const link = placeLink(box, this.start, this.end);
      return link;
    },
  },
};
</script>
