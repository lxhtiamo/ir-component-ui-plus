<template>
  <material-theme>
    <CNLocale :words="locales.cn">
      <Gantt
        :borders="borders"
        :cellHeight="cellHeight"
        :tasks="data.tasks"
        :links="data.links"
        :scales="data.scales"
        :columns="data.columns"
        @editGantt="editGantt"
      />
    </CNLocale>
  </material-theme>
</template>

<script>
import { wx, locales } from "./gantt/main.js";
import Gantt from "./gantt/components/Gantt.vue";
import {dayStyle } from "./gantt/common/data";
const { CNLocale, MaterialTheme } = wx;
import addDays from "date-fns/esm/addDays";
import differenceInDays from "date-fns/differenceInDays/index.js";

export default {
  name: "gantt",
  components: {
    Gantt,
    CNLocale,
    MaterialTheme,
  },
  props: ["taskData"],
  data: () => ({
    data: {},
    locales,
    borders: "full",
    cellHeight: 38,
  }),
  created() {
    console.log(this.taskData);
    this.data = this.genTaskData(this.taskData);
      console.log(this.data);
  },
  methods: {
    // 保存gante图的时候时候的回调
    editGantt(req) {
      this.$emit("editGantt", req);
    },
    // 生成任务数据
    genTaskData(data) {
      if (!data) {
        return;
      }
      const tasks = [];
      data.forEach((task) => {
        let startDate = new Date(task.startTime);
        // let endDate = new Date(task.endTime);
        let endDate = addDays(new Date(task.endTime), 1);
        startDate.setHours(0);
        startDate.setMinutes(0);
        startDate.setSeconds(0);
        endDate.setHours(0);
        endDate.setMinutes(0);
        endDate.setSeconds(0);
        if (differenceInDays(endDate, startDate) == 0) {
          endDate = addDays(startDate, 1);
        }
        tasks.push({
          id: task.unid,
          details: task.comments,
          start_date: startDate,
          end_date: endDate,
          text: task.taskName,
          progress: 100,
          parent: task.punid,
          type: task.commentsType,
          fixDuration: task.durationDate ? task.durationDate.split(".")[0] : "",
        });
      });
      const links = [];
      // const scales = [{ unit: "day", step: 1, format: "d", css: dayStyle }];
      const scales = [
        { unit: "month", step: 1, format: "MMMM, yyy" },
        { unit: "week", step: 1, format: "第w周" },
        { unit: "day", step: 1, format: "MM-dd, eeee", css: dayStyle },
      ];
      const columns = [
        {
          name: "text",
          label: "Task name",
          width: "100%",
          padding: "0 0 0 25px",
        },
        { name: "start", label: "Start time", align: "center" },
        // { name: "duration", label: "Duration", width: "70px", align: "center" },
        {
          name: "fixduration",
          label: "FixDuration",
          width: "70px",
          align: "center",
        },
        // 添加子节点的列
        // { name: "add-task", label: "", width: "50px", align: "center" },
      ];
      return { tasks, links, scales, columns };
    },
  },
};
</script>
