<!--
 * @Author: houyishuai
 * @Date: 2025-08-14 22:41:33
 * @LastEditors: houyishuai
 * @LastEditTime: 2025-08-19 17:12:10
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
          <!-- <z-row :gutter="12" style=" box-sizing: border-box;height: 214px;"> -->
          <!-- <z-col :span="10" style="height: 100%;"> -->
          <!-- 车辆视频 -->
          <div class="video-section">
            <div class="video-title">实时车辆视频</div>
            <img class="video-img" src="@/assets/overtime.png" alt="实时车辆视频" />
          </div>
          <!-- </z-col> -->
          <!-- <z-col :span="12" style="height: 100%;"> -->
          <div class="chart-section">
            <DeviateLineChart />
          </div>
          <!-- </z-col> -->
          <!-- </z-row> -->
        </div>
      </z-col>
    </z-row>
  </z-card>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator'
import VehicleInfoCard from './common/vehicleInfoCard.vue'
import SpeedBandChart from './common/speedBandChart.vue'
import DeviateLineChart from './common/deviateLineChart.vue'

@Component({
  components: { VehicleInfoCard, SpeedBandChart, DeviateLineChart }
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
    text-align: left;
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
}
.video-section {
  // margin-bottom: 24px;
  align-items: flex-end;
  // background: #fafbfc;
  border-radius: 8px;
  box-sizing: border-box;
  height: 100%;
  padding: 15px 20px 0;
  .video-title {
    color: #222;
    font-size: 16px;
    font-weight: 500;
    margin-bottom: 12px;
  }
  .video-img {
    border-radius: 16px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
    display: block;
    height: 151px;
    // max-width: 480px;
    width: 268px;
  }
}
.chart-section {
  width: 50%;
}
</style>
