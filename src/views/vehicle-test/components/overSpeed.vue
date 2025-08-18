<!--
 * @Author: houyishuai
 * @Date: 2025-08-14 22:41:33
 * @LastEditors: houyishuai
 * @LastEditTime: 2025-08-17 17:52:22
 * @Description: 
-->
<template>
  <z-card class="vehicle-test-detail-card">
    <z-row :gutter="24">
      <div class="vehicle-title">
        浙A6Z320（车头）
      </div>
      <!-- 左侧信息区 -->
      <z-col :span="8">
        <VehicleInfoCard title="浙A6Z320（车头）" duration="5分钟" processCount="2次" resultCount="2次" />
      </z-col>
      <!-- 右侧图表区 -->
      <z-col :span="16">
        <!-- 图表内容 -->
        <div class="right-zone">
          <!-- <z-row :gutter="16" style=" box-sizing: border-box;height: 214px;">
          <z-col :span="12" style="height: 100%;"> -->
          <div class="chart-section">
            <SpeedBandChart />
          </div>
          <!-- </z-col>
          <z-col :span="12" style="height: 100%;"> -->
          <div class="chart-section">
            <SpeedLineChart />
          </div>
          <!-- </z-col>
        </z-row> -->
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
    width: 50%;
  }
}
</style>
