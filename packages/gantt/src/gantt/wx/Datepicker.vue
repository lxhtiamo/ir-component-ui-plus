<template>
  <div class="datepicker datepicker-com">
    <label class="label">{{ label }}</label>
    <div class="input-wrapper">
      <input
        type="text"
        class="input"
        :value="formatDate"
        :placeholder="placeholder"
        :readonly="readonly"
        @focus="focus"
        @blur="blur"
      />
      <div class="wrapper" v-if="show" ref="node">
        <Calendar :date="value" :value="value" @change="selectDate" />
      </div>
      <div class="icon" />
    </div>
  </div>
</template>

<script>
import Calendar from "./Calendar";

function zeros(value) {
  const str = value.toString();
  return str.length === 1 ? "0" + str : str;
}

export default {
  components: {
    Calendar,
  },

  props: {
    id: { default: "" },
    label: { default: "" },
    placeholder: { default: "" },
    format: {
      type: Function,
      default: (v) =>
        v.getFullYear() +
        "." +
        zeros(v.getMonth() + 1) +
        "." +
        zeros(v.getDate()),
    },
    parse: { type: Function, default: (v) => new Date(v) },
    value: { default: new Date() },
    readonly: { default: false },
  },
  emits: ["change"],

  data: () => ({
    show: false,
  }),

  methods: {
    selectDate(v) {
      this.show = false;
      this.$emit("change", v);
    },

    focus() {
      this.show = true;
    },

    blur(e) {
      if (!this.readonly) {
        const v = e.target.value;
        const d = this.parse(v);
        if (this.isDate(d)) {
          this.$emit("change", d);
        }
      }
    },

    isDate(date) {
      return date instanceof Date && !isNaN(date.valueOf());
    },

    down(e) {
      if (this.$refs.node && !this.$refs.node.contains(e.target)) {
        this.show = false;
      }
    },
  },

  mounted() {
    document.body.addEventListener("mousedown", this.down);
  },

  beforeUnmount() {
    document.body.removeEventListener("mousedown", this.down);
  },

  computed: {
    formatDate() {
      return this.value ? this.format(this.value) : "";
    },
  },
};
</script>
