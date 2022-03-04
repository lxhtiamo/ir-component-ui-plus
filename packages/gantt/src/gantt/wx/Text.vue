<template>
  <div class="text text-com">
    <label class="label">{{ label }}</label>
    <input
      ref="node"
      type="text"
      class="input"
      :value="value"
      :placeholder="placeholder"
      :readonly="readonly"
      :disabled="disabled"
      @input="input"
      :maxlength="maxlength"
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
    autofocus: { type: Boolean, default: false },
    maxlength: { type: Number, default: 250 },
  },
  emits: ["change"],

  data: () => ({
    node: null,
  }),

  methods: {
    input(e) {
      this.$emit("change", e.target.value);
    },
  },

  mounted() {
    if (this.autofocus) {
      this.$refs.node.focus();
    }
  },
};
</script>
