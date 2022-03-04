<template>
  <div :class="['sidebar-com', 'sidebar', { compact: compactMode }]">
    <div class="header">
      <div class="icon-close" @click="hide"></div>
      <div class="buttons">
        <GanttButton @click="hide"> {{ t("gantt", "Save") }} </GanttButton>
        <GanttButton v-show="false" appearance="danger" @click="remove">
          {{ t("gantt", "Delete") }}
        </GanttButton>
      </div>
    </div>
    <div class="body">
      <component
        v-if="template"
        :is="templates.sidebarForm"
        :task="task"
        :linksData="linksData"
        @action="action"
      ></component>

      <template v-else>
        <GanttText
          :label="t('gantt', 'Name')"
          :value="task.text"
          :autofocus="true"
          :maxlength="60"
          @change="(v) => update('text', v)"
        />

        <GanttTextarea
          :label="t('gantt', 'Type')"
          :value="task.details"
          @change="(v) => update('details', v)"
        />

        <GanttSelect
          v-if="taskTypes.length > 1"
          :label="t('gantt', 'Type')"
          :value="task.type"
          :options="taskTypes"
          @change="(v) => update('type', v)"
        />

        <!-- 暂时不修改日期，导入的甘特图包含节假日和周末的删除 -->
        <Datepicker
          v-if="false"
          :label="t('gantt', 'Start Date')"
          :value="task.start_date"
          :readonly="true"
          @change="(v) => update('start_date', v)"
        />

        <!-- 暂时不修改日期，导入的甘特图包含节假日和周末的删除 -->
        <template v-if="!milestone && false">
          <Datepicker
            :label="t('gantt', 'End Date')"
            :value="task.end_date"
            :readonly="true"
            @change="(v) => update('end_date', v)"
          />

          <Counter
            :label="t('gantt', 'Duration')"
            :value="task.duration"
            @change="(v) => update('duration', v)"
          />

          <Slider
            :label="`${t('gantt', 'Progress')}: ${task.progress}%`"
            :value="task.progress"
            @change="(v) => update('progress', v)"
          />
        </template>

        <Links :linksData="linksData" @action="action" />
      </template>
    </div>
  </div>
</template>

<script>
// import { getDiffer, getAdder } from "@dhtmlx/trial-lib-gantt";
import { addDay, diffDay } from "../../utils/lib";
import GanttButton from "../../wx/Button.vue";
import GanttText from "../../wx/Text.vue";
import GanttSelect from "../../wx/Select.vue";
import GanttTextarea from "../../wx/Textarea.vue";
import Slider from "../../wx/Slider.vue";
import Datepicker from "../../wx/Datepicker.vue";
import Counter from "../../wx/Counter.vue";
import Links from "./Links.vue";

import { LocaleContext } from "../../wx/locale";
import { inject } from 'vue'

// 保存任务信息
// import { editGantt } from "@/api/gantt";

// const addDay = getAdder("day");
// const diffDay = getDiffer("day");

export default {
  components: {
    GanttButton,
    GanttText,
    GanttTextarea,
    GanttSelect,
    Slider,
    Datepicker,
    Counter,
    Links,
  },

  props: ["compactMode", "taskTypes", "templates", "task", "links", "tasksMap"],

  setup() {
    return { t: inject(LocaleContext).__ };
  },
  methods: {
    hide() {
      if (!this.task.text) {
        this.$message.warning("任务名称不能为空");
        return;
      }
      let req = {};
      req.unid = this.task.id;
      req.commentsType = this.task.type ? this.task.type : "";
      req.comments = this.task.details;
      req.taskName = this.task.text;
      this.$emit("action", { action: "hide-details" });
      this.$emit("editGantt", req);
    },

    remove() {
      this.$emit("action", { action: "delete-task", id: this.task.id });
      this.$emit("action", { action: "hide-details" });
    },

    action(e) {
      this.$emit("action", e);
    },

    update(name, value) {
      const { task } = this;
      task[name] = value;

      switch (name) {
        case "start_date":
        case "end_date":
          // 如果选择的结束日期小于开始日期，则需要限制
          if (task.end_date.getTime() <= task.start_date.getTime()) {
            task.end_date = addDay(task.start_date, 1);
          }
          task.duration = diffDay(task.end_date, task.start_date);
          break;

        case "duration":
          task.duration = value * 1;
          task.end_date = addDay(task.start_date, task.duration);
          break;
      }

      this.$emit("action", { action: "update-task", id: task.id, obj: task });
    },
  },

  computed: {
    linksData() {
      const inLinks = this.links
        .filter((a) => a.target == this.task.id)
        .map((link) => ({ link, task: this.tasksMap[link.source] }));

      const outLinks = this.links
        .filter((a) => a.source == this.task.id)
        .map((link) => ({ link, task: this.tasksMap[link.target] }));

      return [
        { title: this.t("gantt", "Predecessors"), data: inLinks },
        { title: this.t("gantt", "Successors"), data: outLinks },
      ];
    },

    milestone() {
      return this.task.type === "milestone";
    },

    template() {
      return this.templates && this.templates.sidebarForm;
    },
  },
};
</script>
