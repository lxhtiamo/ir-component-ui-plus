<template>
  <div
    class="wx-material"
    style="height: 100%; width: 100%"
    v-if="this.$slots.default"
  >
    <slot />
  </div>
</template>

