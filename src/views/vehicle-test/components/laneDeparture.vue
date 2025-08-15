<!--
 * @Author: houyishuai
 * @Date: 2025-08-14 22:41:33
 * @LastEditors: houyishuai
 * @LastEditTime: 2025-08-15 13:10:52
 * @Description: 
-->
<template>
  <z-card class="vehicle-test-detail-card">
    <z-row :gutter="24">
      <div class="vehicle-title">
        浙A6Z320（车头）
      </div>
      <!-- 左侧信息区 -->
      <z-col :span="6">
        <VehicleInfoCard title="浙A6Z320（车头）" duration="5分钟" processCount="2次" resultCount="2次" />
      </z-col>
      <!-- 右侧图表区 -->
      <z-col :span="18">
        <!-- 图表内容 -->
        <z-row :gutter="16" style=" box-sizing: border-box;height: 214px;">
          <z-col :span="12" style="height: 100%;">
            <!-- 车辆视频 -->
            <div class="video-section">
              <div class="video-title">实时车辆视频</div>
              <img class="video-img" src="@/assets/carVideo.png" alt="实时车辆视频" />
            </div>
          </z-col>
          <z-col :span="12" style="height: 100%;">
            <SpeedLineChart />
          </z-col>
        </z-row>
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
    color: #222;
    font-size: 20px;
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
}
.video-section {
  margin-bottom: 24px;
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
    max-width: 480px;
    width: 100%;
  }
}
</style>
