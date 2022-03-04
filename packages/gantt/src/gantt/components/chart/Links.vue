<template>
  <svg class="links links-com" :width="width" :height="height">
    <polyline
      class="line"
      v-for="link in links"
      :key="link.id"
      :points="link.$p"
    />
  </svg>
</template>

<script>
export default {
  props: ["links", "width", "height"],
};
</script>
