<template>
  <button
    :class="['icon-btn-com', 'button', appearance]"
    @click="$emit('click')"
  >
    <span v-if="icon" :class="['icon', icon]"></span>
  </button>
</template>

<script>
export default {
  props: {
    appearance: { type: String, default: "primary" },
    icon: { type: String, default: "" },
  },
};
</script>
