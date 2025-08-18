<template>
  <z-row type="flex" justify="space-between" align="middle" class="task-header-row">
    <!-- 左侧信息 -->
    <z-col>
      <div class="task-title">{{ taskInfo.taskName }}</div>
      <z-descriptions :column="4" size="small" direction="vertical">
        <z-descriptions-item label="高速公路名称">
          {{ taskInfo.roadSection }}
        </z-descriptions-item>
        <z-descriptions-item label="路段里程">
          {{ taskInfo.mileage }}
        </z-descriptions-item>
        <z-descriptions-item label="采集时间">
          {{ taskInfo.collectTime }}
        </z-descriptions-item>
        <z-descriptions-item label="路段等级">
          {{ taskInfo.roadLevel }}
        </z-descriptions-item>
      </z-descriptions>
    </z-col>
    <!-- 右侧按钮 -->
    <z-col>
      <z-button type="primary" icon="zui-icon-download" @click="$emit('export')">
        导出数据
      </z-button>
    </z-col>
  </z-row>
</template>

<script lang="ts">
import { Vue, Component, Prop } from 'vue-property-decorator'

@Component
export default class TaskBaseInfo extends Vue {
  @Prop({ required: true, type: Object }) taskInfo!: any
}
</script>

<style lang="scss" scoped>
.task-header-row {
  .task-title {
    color: #222;
    font-size: 22px;
    font-weight: 600;
    margin-bottom: 12px;
  }
  .z-descriptions {
    margin-bottom: 0;
    ::v-deep .z-descriptions-item__label {
      background-color: #fff;
      color: #8a98a9;
      font-size: 13px;
      font-weight: 400;
    }
    ::v-deep .z-descriptions__content {
      color: #222;
      font-size: 15px;
      font-weight: 500;
    }
  }
  .z-button {
    float: right;
    margin-top: 8px;
  }
}
</style>
