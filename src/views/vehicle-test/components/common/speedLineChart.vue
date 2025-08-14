<template>
  <div class="speed-line">
    <div class="chart-title">5分钟车速变化曲线</div>
    <div ref="speedLineChart" class="echart-line"></div>
  </div>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator'
import * as echarts from 'echarts'

@Component
export default class SpeedLineChart extends Vue {
  mounted() {
    this.initSpeedLineChart()
  }

  initSpeedLineChart() {
    const chartDom = this.$refs.speedLineChart as HTMLDivElement
    if (!chartDom) return
    const myChart = echarts.init(chartDom)
    myChart.setOption({
      legend: {
        data: ['GPS车速记录'],
        bottom: 0,
        left: 'center'
      },
      grid: { left: 40, right: 20, top: 30, bottom: 30 },
      xAxis: {
        type: 'category',
        data: ['00:23', '01:13', '01:53', '02:33', '03:13', '03:53', '04:33', '05:13'],
        axisLabel: { color: '#999' }
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: 140,
        axisLabel: { color: '#999' }
      },
      series: [
        {
          name: 'GPS车速记录',
          type: 'line',
          data: [20, 54, 86, 94, 142, 81, 93, 72],
          symbol: 'circle',
          symbolSize: 8,
          lineStyle: { color: '#3b7cff', width: 2 },
          itemStyle: { color: '#3b7cff' },
          label: { show: true }
        }
      ],
      tooltip: { trigger: 'axis' }
    })
  }
}
</script>

<style lang="scss" scoped>
.speed-line {
  align-items: flex-start;
  background: #fafbfc;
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
    height: 180px;
    margin-bottom: 8px;
  }
  .echart-line {
    height: 120px;
    width: 100%;
  }
}
</style>
