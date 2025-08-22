<!--
 * @Author: houyishuai
 * @Date: 2025-08-14 22:41:33
 * @LastEditors: houyishuai
 * @LastEditTime: 2025-08-21 16:45:27
 * @Description: 
-->
<template>
  <z-card class="vehicle-test-detail-card">
    <z-row :gutter="24">
      <div class="vehicle-title">{{ plateNumber }}（车头）</div>
      <!-- 左侧信息区 -->
      <z-col :span="12">
        <VehicleInfoCard duration="5" :processCount="overSpeedCount" :warnCount="warnCount" />
      </z-col>
      <!-- 右侧图表区 -->
      <z-col :span="12">
        <!-- 图表内容 -->
        <div class="right-zone">
          <div class="chart-section">
            <SpeedLineChart :backData="backData" />
          </div>
        </div>
      </z-col>
    </z-row>
  </z-card>
</template>

<script lang="ts">
import { Vue, Component, Prop } from 'vue-property-decorator'
import VehicleInfoCard from './common/vehicleInfoCard.vue'
import SpeedBandChart from './common/speedBandChart.vue'
import SpeedLineChart from './common/speedLineChart.vue'

@Component({
  components: { VehicleInfoCard, SpeedBandChart, SpeedLineChart }
})
export default class VehicleTestDetail extends Vue {
  @Prop({ default: '浙A6Z320' }) plateNumber!: string

  @Prop({ default: 0 }) overSpeedCount!: number

  @Prop({ default: 0 }) warnCount!: number

  @Prop({
    default: () => ({
      gpsDates: ['04:00', '04:05', '04:10', '04:15', '04:20', '04:25', '04:30', '04:35', '04:40', '04:45'],
      speeds: [75.86, 78.85, 77.63, 77.81, 77.38, 77.45, 79.07, 79.25, 77.63, 77.81]
    })
  })
  backData!: { gpsDates: string[]; speeds: number[] }

  mounted() {}
}
</script>

<style lang="scss" scoped>
.vehicle-test-detail-card {
  border-radius: 12px;
  height: 300px;
  margin-top: 10px;
  .vehicle-title {
    color: #303133;
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 10px;
    padding-left: 12px;
  }
  .charts-area {
    padding: 24px 24px 0 0;
    .charts-row {
      display: flex;
    }
  }
  .right-zone {
    align-items: center;
    border: 1px solid #e4e7ed;
    border-radius: 8px;
    display: flex;
    height: 100%;
    justify-content: space-around;
    padding: 10px;
  }
  .chart-section {
    width: 98%;
  }
}
</style>
