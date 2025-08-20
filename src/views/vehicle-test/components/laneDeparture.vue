<!--
 * @Author: houyishuai
 * @Date: 2025-08-14 22:41:33
 * @LastEditors: houyishuai
 * @LastEditTime: 2025-08-20 13:17:21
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
        <VehicleInfoCard
          title="浙A6Z320（车头）"
          duration="5"
          :processCount="processCount"
          processName="车道偏离"
          :resultCount="resultCount"
        />
      </z-col>
      <!-- 右侧图表区 -->
      <z-col :span="16">
        <!-- 图表内容 -->
        <div class="right-zone">
          <!-- 车辆视频 -->
          <div class="video-section">
            <div class="video-title">实时车辆视频</div>
            <img class="video-img" src="@/assets/overtime.png" alt="实时车辆视频" />
          </div>
          <div class="chart-section">
            <DeviateLineChart :deviates="deviates" />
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
import DeviateLineChart from './common/deviateLineChart.vue'

@Component({
  components: { VehicleInfoCard, SpeedBandChart, DeviateLineChart }
})
export default class VehicleTestDetail extends Vue {
  @Prop({ default: 2 }) processCount!: number

  @Prop({ default: 2 }) resultCount!: number

  @Prop({ default: () => [] }) deviates!: Array<number>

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
