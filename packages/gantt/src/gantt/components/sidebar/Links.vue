<template>
  <div class="link-com">
    <div v-for="(links, index) in linksData" :key="index">
      <div v-if="links.data.length" class="links">
        <p class="label">{{ links.title }}</p>

        <table class="table" @click="click">
          <tr v-for="(obj, oindex) in links.data" :key="oindex" class="row">
            <td class="cell">
              <div class="task-name">
                {{ obj.task.text || obj.task.textRight || obj.task.textLeft }}
              </div>
            </td>

            <td class="cell">
              <div class="wrapper">
                <select
                  class="select"
                  :value="obj.link.type"
                  :data-id="obj.link.id"
                  @change="select"
                >
                  <option v-for="item in list" :key="item.id" :value="item.id">
                    {{ item.text }}
                  </option>
                </select>
                <div class="icon-more" />
              </div>
            </td>

            <td>
              <div
                class="icon-delete"
                data-action="delete-link"
                :data-id="obj.link.id"
              />
            </td>
          </tr>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: ["linksData"],

  emits: ["action"],

  data: () => ({
    list: [
      { id: 0, text: "End-to-start" },
      { id: 1, text: "Start-to-start" },
      { id: 2, text: "End-to-end" },
      { id: 3, text: "Start-to-end" },
    ],
  }),

  methods: {
    click(e) {
      const { action, id } = e.target.dataset;
      if (action) {
        this.$emit("action", { action, id });
      }
    },

    select(e) {
      const id = e.target.dataset.id;
      const value = e.target.value * 1;
      this.$emit("action", {
        action: "update-link",
        id,
        obj: { type: value },
      });
    },
  },
};
</script>
