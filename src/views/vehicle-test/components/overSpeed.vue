<!--
 * @Author: houyishuai
 * @Date: 2025-08-14 22:41:33
 * @LastEditors: houyishuai
 * @LastEditTime: 2025-08-20 11:15:47
 * @Description: 
-->
<template>
  <z-card class="vehicle-test-detail-card">
    <z-row :gutter="24">
      <div class="vehicle-title">
        浙A6Z320（车头）
      </div>
      <!-- 左侧信息区 -->
      <z-col :span="12">
        <VehicleInfoCard title="浙A6Z320（车头）" duration="5" :processCount="2" :resultCount="2" />
      </z-col>
      <!-- 右侧图表区 -->
      <z-col :span="12">
        <!-- 图表内容 -->
        <div class="right-zone">
          <div class="chart-section">
            <SpeedLineChart />
          </div>
        </div>
      </z-col>
    </z-row>
  </z-card>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator'
import VehicleInfoCard from './common/vehicleInfoCard.vue'
import SpeedBandChart from './common/speedBandChart.vue'
import SpeedLineChart from './common/speedLineChart.vue'

@Component({
  components: { VehicleInfoCard, SpeedBandChart, SpeedLineChart }
})
export default class VehicleTestDetail extends Vue {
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
