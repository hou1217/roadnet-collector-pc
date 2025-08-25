<template>
  <div class="speed-line">
    <div class="chart-title">5分钟横向偏移量变化曲线</div>
    <div ref="speedLineChart" class="echart-line"></div>
  </div>
</template>

<script lang="ts">
import { Vue, Component, Prop } from 'vue-property-decorator'
import * as echarts from 'echarts'

@Component
export default class SpeedLineChart extends Vue {
  @Prop({ default: () => ['00:30', '01:00', '01:30', '02:00', '02:30', '03:00', '03:30', '04:00', '04:30', '05:00'] })
  times!: string[]

  @Prop({ default: () => [28, 39, 54, 69, 82, 98, 102, 91, 83, 72] }) deviates!: number[]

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
    const deviates = this.deviates
    // 创建标记线数据
    const markLineData = [] as any[]
    deviates.forEach((speed: any, index: any) => {
      if (speed > 80) {
        markLineData.push({
          xAxis: this.times[index],
          name: deviates[index]
        })
      }
    })
    this.chartInstance.setOption({
      legend: {
        data: ['横向偏移量'],
        bottom: 0,
        left: 'center'
      },
      grid: { left: 40, right: 20, top: 20, bottom: 40, containLabel: true },
      xAxis: {
        type: 'category',
        data: this.times,
        boundaryGap: false,
        axisLabel: { color: '#999', fontSize: 12 },
        axisLine: { lineStyle: { color: '#e0e0e0' } }
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: 105,
        axisLabel: { color: '#999', fontSize: 12, formatter: '{value}' },
        splitLine: { lineStyle: { type: 'dashed', color: '#e0e0e0' } },
        axisLine: { lineStyle: { color: '#e0e0e0' } }
      },
      series: [
        {
          name: '横向偏移量',
          type: 'line',
          data: deviates,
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
          //   data: [
          //     {
          //       coord: ['03:00', 98],
          //       value: 98,
          //       itemStyle: { color: '#e53935' },
          //       label: { show: true, color: '#e53935', fontSize: 12, fontWeight: 700, formatter: '{c}' }
          //     },
          //     {
          //       coord: ['03:30', 102],
          //       value: 102,
          //       itemStyle: { color: '#e53935' },
          //       label: { show: true, color: '#e53935', fontSize: 12, fontWeight: 700, formatter: '{c}' }
          //     }
          //   ]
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
          return `${param.name}<br/>${param.marker} ${param.seriesName}: ${param.value}cm`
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
