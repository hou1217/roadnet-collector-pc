<template>
  <div class="task-info-header">
    <div class="header-row">
      <span class="task-label">任务号</span>
      <span class="divider"></span>
      <span class="task-id">{{ taskId }}</span>
      <z-button type="text" icon="zui-icon-copy" class="copy-btn" title="复制任务号" @click="copyTaskId" />
    </div>
    <div class="tag-row">
      <z-tag type="primary" effect="plain" class="tag tag-blue">{{ city }}</z-tag>
      <z-tag type="primary" effect="plain" class="tag tag-blue">{{ date }} {{ timeType }}</z-tag>
      <z-tag type="info" effect="plain" class="tag tag-gray">规划里程: {{ distance }}km</z-tag>
      <z-tag type="info" effect="plain" class="tag tag-gray">规划时长: {{ timeCost }}</z-tag>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Component, Prop } from 'vue-property-decorator'

@Component
export default class TaskInfoHeader extends Vue {
  @Prop({ default: '3241202195270510' }) taskId!: string

  @Prop({ default: '广州-保定' }) city!: string

  @Prop({ default: '2024-12-03 14:46' }) date!: string

  @Prop({ default: '白天' }) timeType!: string

  @Prop({ default: '199KM' }) distance!: string

  @Prop({ default: '2时16分' }) timeCost!: string

  copyTaskId() {}
}
</script>

<style lang="scss" scoped>
.task-info-header {
  background: linear-gradient(90deg, #f8fafc 0%, #f3f6fb 100%);
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  font-size: 15px;
  padding: 12px 24px;

  .header-row {
    align-items: center;
    display: flex;
    margin-bottom: 8px;
    .task-label {
      color: #6b7b8d;
      font-weight: 500;
      margin-right: 8px;
    }
    .task-id {
      color: #222;
      font-size: 16px;
      font-weight: 600;
      margin-right: 4px;
    }
    .copy-btn {
      color: #3b7cff;
      font-size: 16px;
      margin-right: 16px;
      vertical-align: middle;
    }
    .divider {
      background: #000;
      display: inline-block;
      height: 16px;
      margin: 0 8px;
      vertical-align: middle;
      width: 2px;
    }
  }

  .tag-row {
    align-items: flex-start;
    display: flex;
    .tag {
      background: #fff;
      border-radius: 4px;
      color: #3b7cff;
      font-size: 13px;
      height: 24px;
      line-height: 22px;
      margin-right: 8px;
      padding: 0 10px;
      &.z-tag--info {
        background: #f5f7fa;
        color: #6b7b8d;
      }
    }
  }
}

.tag-blue {
  background: #3693ff !important;
  border: none !important;
  color: #fff !important;
}

.tag-gray {
  background: rgba(144, 147, 153, 0.1) !important;
  border: none !important;
  color: #333 !important;
}
</style>
