<template>
  <div class="vehicle-info">
    <div class="info-row">
      <span class="info-label">测试时长：</span>
      <span class="info-value">{{ duration }}</span>
    </div>
    <div class="info-row">
      <span class="info-label">测试过程：</span>
      <span class="info-value">
        产生 <span class="highlight">{{ processCount }}</span> 超速行为
      </span>
    </div>
    <div class="info-row">
      <span class="info-label">测试结果：</span>
      <span class="info-value">
        已正常产生 <span class="highlight">{{ resultCount }}</span> 报警
      </span>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Component, Prop } from 'vue-property-decorator'

@Component
export default class VehicleInfoCard extends Vue {
  @Prop({ default: '浙A6Z320' }) title!: string

  @Prop({ default: '5分钟' }) duration!: string

  @Prop({ default: '2次' }) processCount!: string

  @Prop({ default: '2次' }) resultCount!: string
}
</script>

<style lang="scss" scoped>
.vehicle-info {
  .info-row {
    align-items: center;
    background: #fff;
    border: 1px solid #e5e6eb;
    border-radius: 6px;
    display: flex;
    margin-bottom: 15px;
    min-height: 32px;
    padding: 0 10px;
    .info-row:last-child {
      margin-bottom: 0;
    }
    .info-label {
      color: #6b7b8d;
      font-size: 15px;
      min-width: 80px;
    }
    .info-value {
      color: #222;
      font-size: 15px;
      .highlight {
        color: #f56c6c;
        font-weight: 600;
        margin: 0 2px;
      }
    }
  }
}
</style>
