<template>
  <z-row :gutter="16" class="dashboard-map-top-cards">
    <z-col :span="12">
      <z-card shadow="hover" class="mini-stat-card">
        <div class="stat-title">限速信息</div>
        <div class="stat-value">{{ totalLimitSpeed }}</div>
        <div class="stat-desc">今日采集 {{ collectLimitSpeed }}</div>
      </z-card>
    </z-col>
    <z-col :span="12">
      <z-card shadow="hover" class="mini-stat-card">
        <div class="stat-title">限重信息</div>
        <div class="stat-value">{{ totalLimitWeight }}</div>
        <div class="stat-desc">今日采集 {{ collectLimitWeight }}</div>
      </z-card>
    </z-col>
    <z-col :span="12">
      <z-card shadow="hover" class="mini-stat-card">
        <div class="stat-title">限高信息</div>
        <div class="stat-value">{{ totalLimitHeight }}</div>
        <div class="stat-desc">今日采集 {{ collectLimitHeight }}</div>
      </z-card>
    </z-col>
    <z-col :span="12">
      <z-card shadow="hover" class="mini-stat-card">
        <div class="stat-title">限宽信息</div>
        <div class="stat-value">{{ totalLimitWide }}</div>
        <div class="stat-desc">今日采集 {{ collectLimitWide }}</div>
      </z-card>
    </z-col>
  </z-row>
</template>

<script lang="ts">
import { Vue, Component, Prop } from 'vue-property-decorator'

@Component
export default class LimitInfoCards extends Vue {
  @Prop({ default: 0 }) totalLimitSpeed!: number

  @Prop({ default: 0 }) collectLimitSpeed!: number

  @Prop({ default: 0 }) totalLimitWeight!: number

  @Prop({ default: 0 }) collectLimitWeight!: number

  @Prop({ default: 0 }) totalLimitHeight!: number

  @Prop({ default: 0 }) collectLimitHeight!: number

  @Prop({ default: 0 }) totalLimitWide!: number

  @Prop({ default: 0 }) collectLimitWide!: number
}
</script>

<style lang="scss" scoped>
.dashboard-map-top-cards {
  .mini-stat-card {
    margin-bottom: 16px;
    min-height: 80px;
    .stat-title {
      font-size: 13px;
    }
    .stat-value {
      font-size: 18px;
      font-weight: 600;
    }
    .stat-desc {
      color: #8a98a9;
      font-size: 12px;
    }
  }
}
</style>
