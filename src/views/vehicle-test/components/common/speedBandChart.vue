<template>
  <div class="speed-band">
    <div class="chart-title">车辆实时速度（km/h）</div>
    <div ref="speedBandChart" class="echart-band"></div>
    <div class="band-metrics">
      <div>提速率 <span class="metric-value">100%/5min</span></div>
      <div>减速率 <span class="metric-value">20%/5min</span></div>
      <div>瞬时TPS <span class="metric-value">42 tps</span></div>
      <div>峰值TPS <span class="metric-value">110 tps</span></div>
      <div>稳定度 <span class="metric-value">SLO合规</span></div>
      <div>预警 <span class="metric-value">无</span></div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator'
import * as echarts from 'echarts'

@Component
export default class SpeedBandChart extends Vue {
  mounted() {
    this.initSpeedBandChart()
  }

  initSpeedBandChart() {
    const chartDom = this.$refs.speedBandChart as HTMLDivElement
    if (!chartDom) return
    const myChart = echarts.init(chartDom)
    myChart.setOption({
      grid: { left: 0, right: 0, top: 30, bottom: 30 },
      xAxis: {
        type: 'category',
        data: ['0', '20', '40', '60', '80', '100', '120', '140'],
        axisTick: { show: false },
        axisLine: { show: false },
        axisLabel: {
          color: '#999',
          margin: 3,
          aligh: 'left',
          padding: [0, 10, 0, 0]
        }
      },
      yAxis: { show: false },
      series: [
        {
          type: 'bar',
          data: [100, 100, 100, 100, 100, 100, 100],
          barWidth: 30,
          itemStyle: {
            color: (params: any) => {
              const colors = ['#fbe4e4', '#f8bfbf', '#f88c8c', '#f55c5c', '#e53a3a', '#c91c1c', '#a80000']
              return colors[params.dataIndex] || '#fbe4e4'
            }
          },
          label: {
            show: true,
            position: 'top',
            formatter: (params: any) => (params.dataIndex === 3 ? '70' : ''),
            color: '#fff',
            fontSize: 12,
            backgroundColor: 'rgba(0,0,0,.72)',
            borderRadius: 2,
            width: 20,
            padding: [3, 5]
          }
        }
      ],
      tooltip: { show: false }
    })
  }
}
</script>

<style lang="scss" scoped>
.speed-band {
  align-items: flex-start;
  // background: #fafbfc;
  border-radius: 8px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 15px 20px 0;
  .chart-title {
    color: #222;
    font-size: 15px;
    font-weight: 500;
    margin-bottom: 8px;
  }
  .echart-band {
    height: 80px;
    margin-bottom: 12px;
    width: 100%;
  }
  .band-metrics {
    color: #666;
    display: grid;
    font-size: 13px;
    gap: 4px 24px; // 行间距4px，列间距24px
    grid-template-columns: repeat(2, 1fr);
    .metric-value {
      color: #222;
      font-weight: 600;
      margin-left: 4px;
      margin-right: 16px;
    }
  }
}
</style>
