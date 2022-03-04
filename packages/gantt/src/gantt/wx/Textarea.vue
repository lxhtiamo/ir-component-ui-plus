<template>
  <div class="area textarea-com">
    <label class="label">{{ label }}</label>
    <textarea
      class="textarea"
      :value="value"
      :placeholder="placeholder"
      :readonly="readonly"
      :disabled="disabled"
      @input="input"
    />
  </div>
</template>

<script>
export default {
  props: {
    label: { type: String, default: "" },
    value: { type: String, default: "" },
    placeholder: { type: String, default: "" },
    readonly: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
  },
  emits: ["change"],

  methods: {
    input(e) {
      this.$emit("change", e.target.value);
    },
  },
};
</script>
