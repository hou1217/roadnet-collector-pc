<template>
  <div class="speed-line">
    <div class="chart-title">5分钟车速变化曲线</div>
    <div ref="speedLineChart" class="echart-line"></div>
  </div>
</template>

<script lang="ts">
import { Vue, Component, Prop } from 'vue-property-decorator'
import * as echarts from 'echarts'

// const backData = {
//   gpsDates: [
//     '04:00',
//     '04:05',
//     '04:10',
//     '04:15',
//     '04:20',
//     '04:25',
//     '04:30',
//     '04:35',
//     '04:40',
//     '04:45',
//     '04:50',
//     '04:55',
//     '05:00',
//     '05:05',
//     '05:10',
//     '05:15',
//     '05:20',
//     '05:25',
//     '05:30',
//     '05:35',
//     '05:40',
//     '05:45',
//     '05:50',
//     '05:55',
//     '06:00',
//     '06:05',
//     '06:10',
//     '06:15',
//     '06:20',
//     '06:25',
//     '06:30',
//     '06:35',
//     '06:40',
//     '06:45',
//     '06:50',
//     '06:55',
//     '07:00',
//     '07:05',
//     '07:10',
//     '07:15',
//     '07:20',
//     '07:25',
//     '07:30',
//     '07:35',
//     '07:40',
//     '07:45',
//     '07:50',
//     '07:55',
//     '08:00',
//     '08:05',
//     '08:10',
//     '08:15',
//     '08:20',
//     '08:25',
//     '08:31',
//     '08:58',
//     '09:00'
//   ],
//   speeds: [
//     75.86,
//     88.85,
//     77.63,
//     77.81,
//     77.38,
//     77.45,
//     79.07,
//     79.25,
//     77.63,
//     77.81,
//     76.69,
//     75.79,
//     74.96,
//     74.89,
//     75.25,
//     76.94,
//     76.69,
//     77.59,
//     76.8,
//     74.93,
//     73.74,
//     73.06,
//     73.16,
//     72.95,
//     71.54,
//     71.62,
//     70.82,
//     71.36,
//     74.14,
//     75.4,
//     75.94,
//     74.57,
//     74.21,
//     72.34,
//     71.72,
//     70.03,
//     68.99,
//     66.86,
//     63.95,
//     60.82,
//     56.14,
//     58.37,
//     57.61,
//     56.68,
//     56.86,
//     57.18,
//     60.02,
//     66.04,
//     66.11,
//     66.47,
//     70.14,
//     75.58,
//     75.83,
//     76.12,
//     30.0,
//     70.03,
//     71.26
//   ],
//   overSpeedCount: 38,
//   warnCount: 38
// }
@Component
export default class SpeedLineChart extends Vue {
  @Prop() backData!: { gpsDates: string[]; speeds: number[] }

  private chartInstance: echarts.ECharts | null = null

  mounted() {
    this.$nextTick(() => {
      // 使用setTimeout确保DOM完全渲染后再初始化图表
      setTimeout(() => {
        this.initSpeedLineChart()
        window.addEventListener('resize', this.handleResize)
      }, 0)
    })
  }

  beforeDestroy() {
    window.removeEventListener('resize', this.handleResize)
    if (this.chartInstance) {
      this.chartInstance.dispose()
      this.chartInstance = null
    }
  }

  handleResize = () => {
    // this.chartInstance?.resize()
    if (this.chartInstance) {
      // 延迟执行resize以确保容器尺寸已更新
      setTimeout(() => {
        this.chartInstance?.resize()
      }, 100)
    }
  }

  initSpeedLineChart() {
    const chartDom = this.$refs.speedLineChart as HTMLDivElement
    if (!chartDom) return
    // 确保容器有正确的尺寸
    if (chartDom.clientWidth === 0 || chartDom.clientHeight === 0) {
      console.warn('Chart container has zero size, delaying initialization')
      // 如果容器还没有尺寸，延迟初始化
      setTimeout(() => {
        this.initSpeedLineChart()
      }, 100)
      return
    }
    if (this.chartInstance) {
      this.chartInstance.dispose()
    }
    this.chartInstance = echarts.init(chartDom)

    // 示例数据（每30秒一个点）
    const times = this.backData.gpsDates
    // ['00:30', '01:00', '01:30', '02:00', '02:30', '03:00', '03:30', '04:00', '04:30', '05:00']
    const speeds = this.backData.speeds
    // [28, 39, 54, 69, 82, 98, 102, 91, 83, 72]
    // 创建标记线数据
    const markLineData = [] as any[]
    // const markPointData = [] as any[]
    speeds.forEach((speed: any, index: any) => {
      if (speed > 80) {
        markLineData.push({
          xAxis: times[index],
          name: speeds[index]
        })
        // markPointData.push({
        //   coord: [times[index], speed],
        //   value: speed,
        //   symbol: 'circle',
        //   symbolSize: 10,
        //   itemStyle: {
        //     color: '#e53935'
        //   },
        //   label: {
        //     show: true,
        //     color: '#e53935',
        //     fontSize: 12,
        //     fontWeight: 700,
        //     formatter: '{c}km/h',
        //     position: 'top'
        //   }
        // })
      }
    })
    this.chartInstance.setOption({
      legend: {
        data: ['GPS车速记录'],
        bottom: 0,
        left: 'center'
      },
      grid: { left: 40, right: 20, top: 20, bottom: 40, containLabel: true },
      xAxis: {
        type: 'category',
        data: times,
        boundaryGap: false,
        axisLabel: { color: '#999', fontSize: 12 },
        axisLine: { lineStyle: { color: '#e0e0e0' } }
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: 120,
        axisLabel: { color: '#999', fontSize: 12, formatter: '{value}' },
        splitLine: { lineStyle: { type: 'dashed', color: '#e0e0e0' } },
        axisLine: { lineStyle: { color: '#e0e0e0' } }
      },
      series: [
        {
          name: 'GPS车速记录',
          type: 'line',
          data: speeds,
          symbol: 'circle',
          symbolSize: 6,
          lineStyle: { color: '#3b7cff', width: 2 },
          itemStyle: { color: '#3b7cff', borderWidth: 1, borderColor: '#fff' },
          label: { show: false },
          smooth: true,
          areaStyle: { color: 'rgba(59, 124, 255, 0.15)' },
          // markPoint: {
          //   symbol: 'circle',
          //   symbolSize: 10,
          //   data: markPointData
          // },
          markLine: {
            symbol: 'none',
            label: { show: true, position: 'end', color: '#e53935', formatter: (p: any) => p?.name || '' },
            lineStyle: {
              color: '#e53935',
              width: 2,
              type: 'dashed'
            },
            data: markLineData
          }
        }
      ],
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        textStyle: { color: '#fff' },
        formatter: (params: any) => {
          const param = params[0]
          return `${param.name}<br/>${param.marker} ${param.seriesName}: ${param.value}km/h`
        }
      }
    })

    // 初始化后调整大小确保正确显示
    setTimeout(() => {
      this.chartInstance?.resize()
    }, 100)
  }
}
</script>

<style lang="scss" scoped>
.speed-line {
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
    font-weight: 700;
    margin: 8px auto;
    text-align: center;
  }
  .echart-line {
    height: 163px;
    min-width: 0;
    // 确保容器有明确的定位上下文
    position: relative;
    width: 100%;
  }
}
</style>
