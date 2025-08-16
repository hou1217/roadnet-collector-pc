<template>
  <z-row :gutter="16" class="dashboard-top">
    <z-col :span="6">
      <z-card shadow="hover">
        <div class="stat-title">测试时长</div>
        <div class="stat-value">{{ planHour }}</div>
        <div class="stat-desc">标准测试时长：{{ realHour }}</div>
      </z-card>
    </z-col>
    <z-col :span="6">
      <z-card shadow="hover">
        <div class="stat-title">平均车速</div>
        <div class="stat-value">{{ avgSpeed }} km/h</div>
        <div class="stat-desc">限速 {{ maxSpeed }} km/h</div>
      </z-card>
    </z-col>
    <z-col :span="6">
      <z-card shadow="hover">
        <div class="stat-title">路况评分</div>
        <div class="stat-value">{{ roadRating }}</div>
        <div class="stat-desc"><z-tag type="success">优良路段</z-tag></div>
      </z-card>
    </z-col>
    <z-col :span="6">
      <z-card shadow="hover">
        <div class="stat-title">整体评分</div>
        <div class="stat-value">{{ totalRating }}</div>
        <div class="stat-desc"><z-tag type="info">综合评定</z-tag></div>
      </z-card>
    </z-col>
  </z-row>
</template>

<script lang="ts">
import { Vue, Component, Prop } from 'vue-property-decorator'

@Component
export default class TopStatsCards extends Vue {
  @Prop({ default: '' }) planHour!: string

  @Prop({ default: '' }) realHour!: string

  @Prop({ default: '' }) avgSpeed!: string

  @Prop({ default: '' }) maxSpeed!: string

  @Prop({ default: '' }) roadRating!: string

  @Prop({ default: '' }) totalRating!: string
}
</script>

<style lang="scss" scoped>
.dashboard-top {
  margin-bottom: 16px;
  .z-card {
    min-height: 120px;
  }
  .stat-title {
    color: #6b7b8d;
    font-size: 15px;
    margin-bottom: 4px;
  }
  .stat-value {
    color: #222;
    font-size: 24px;
    font-weight: 600;
    margin-bottom: 2px;
  }
  .stat-desc {
    color: #8a98a9;
    font-size: 13px;
  }
}
</style>
