<template>
  <div class="slider slider-com">
    <label class="label">{{ label }}</label>
    <input
      type="range"
      class="range"
      :style="bgStyle"
      :value="value"
      :min="min"
      :max="max"
      :step="step"
      @input="input"
    />
  </div>
</template>

<script>
export default {
  props: {
    label: { type: String, default: "" },
    value: { type: Number, default: 0 },
    min: { type: Number, default: 0 },
    max: { type: Number, default: 100 },
    step: { type: Number, default: 1 },
    inactive: { type: String, default: "#dbdbdb" },
  },
  emits: ["change"],

  methods: {
    input(e) {
      this.$emit("change", +e.target.value);
    },
  },

  computed: {
    bgStyle() {
      const { value, min, max, inactive } = this;
      const progress = ((value - min) / (max - min)) * 100 + "%";
      return `background: linear-gradient(90deg, var(--wx-input-focus-color) 0% ${progress}, ${inactive} ${progress} 100%);`;
    },
  },
};
</script>
