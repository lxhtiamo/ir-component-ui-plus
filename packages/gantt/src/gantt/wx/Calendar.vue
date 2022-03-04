<template>
  <div class="calendar calendar-com">
    <div class="controls">
      <div class="icon mdi mdi-chevron-left" @click="changeMonth(-1)" />
      <div class="month">{{ currentDate }}</div>
      <div class="icon mdi mdi-chevron-right" @click="changeMonth(1)" />
    </div>

    <div class="days">
      <div class="day" v-for="(day, index) in dayNames" :key="index">
        {{ day }}
      </div>
    </div>

    <div class="dates" @click="selectDate">
      <div
        class="date"
        v-for="(date, index) in dates()"
        :key="index"
        :class="date.c"
        :data-index="index"
      >
        <span>{{ date.v }}</span>
      </div>
    </div>
  </div>
</template>

<script>
import { inject } from "vue";
import locale from "./locales/en";
import { LocaleContext } from "./locale";

export default {
  props: ["value", "date", "startOnMonday"],
  emits: ["change"],
  setup() {
    const locDates = (inject(LocaleContext, null) || locale())._("__dates");
    return { locDates };
  },
  data() {
    const days = this.locDates.days;
    const shift = this.startOnMonday ? 1 : 0;
    return {
      v: this.value || null,
      d: this.date || new Date(),
      shiftDays: shift,
      dayNames: shift ? days : days.slice(1).concat(days[6]),
      month: null,
      year: null,
    };
  },

  methods: {
    changeMonth(dir) {
      const temp = new Date(this.d);
      temp.setMonth(temp.getMonth() + dir);
      this.d = temp;
    },

    hashDate(d) {
      if (!d) return 0;
      return d.getFullYear() * 12 * 40 + d.getMonth() * 40 + d.getDate();
    },

    selectDate(e) {
      let ind = e.target.dataset.index;
      if (!ind) ind = e.target.parentNode.dataset.index;
      if (!ind) return;

      const temp = new Date(this.start);
      temp.setDate(temp.getDate() + ind * 1);
      this.v = temp;
      this.$emit("change", temp);
    },

    dates() {
      const date = this.d;
      const value = this.v;

      this.year = date.getFullYear();
      this.month = date.getMonth();

      this.start = new Date(date);
      this.start.setDate(1);
      const sDay = -this.start.getDay() - this.shiftDays + 2;
      this.start.setDate(sDay);

      const valueHash = this.hashDate(value);
      const now = new Date(this.start);

      const dates = [];

      for (let i = 0; i < 6 * 7; i++) {
        const nowDay = now.getDay();
        const nowMonth = now.getMonth();
        const weekDay = nowDay === 0 || nowDay === 6;
        const currentMonth = nowMonth === this.month;
        const selected = valueHash === this.hashDate(now);

        dates.push({
          v: now.getDate(),
          c:
            "date " +
            (selected ? "selected " : "") +
            (weekDay ? "weekend " : "") +
            (!currentMonth ? "outside " : ""),
        });

        now.setDate(now.getDate() + 1);
      }

      return dates;
    },
  },

  computed: {
    currentDate() {
      return this.locDates.months[this.month] + " " + this.year;
    },
  },
};
</script>
