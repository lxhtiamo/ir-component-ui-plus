<template>
  <div class="select-com">
    <label class="label">{{ label }}</label>
    <div class="wrapper">
      <select class="select" :value="value" @change="select">
        <option
          v-for="(option, index) in options"
          :key="index"
          :value="option.value"
        >
          {{ option.name }}
        </option>
      </select>
      <div class="icon" />
    </div>
  </div>
</template>

<script>
export default {
  props: {
    label: { type: String, default: "" },
    value: { type: String, default: "" },
    options: { type: Array, default: () => [] },
  },
  emits: ["change"],

  methods: {
    select(e) {
      this.$emit("change", e.target.value);
    },
  },
};
</script>
