<template>
  <z-row :gutter="16" class="tire-test">
    <z-col :span="12">
      <z-card shadow="hover">
        <div class="stat-title">浙A6Z320（车头）</div>
        <div>
          <z-button
            v-for="(tire, index) in tireList1"
            :key="index"
            :class="{ 'active-tire': activeTire1 === tire }"
            style="margin: 5px;"
            @click="setActiveTire1(tire)"
          >
            {{ tire }}
          </z-button>
        </div>
        <div ref="lineChart1" class="line-chart"></div>
      </z-card>
    </z-col>
    <z-col :span="12">
      <z-card shadow="hover">
        <div class="stat-title">浙AFH83挂（甩挂）</div>
        <div>
          <z-button
            v-for="(tire, index) in tireList2"
            :key="index"
            :class="{ 'active-tire': activeTire2 === tire }"
            style="margin: 5px;"
            @click="setActiveTire2(tire)"
          >
            {{ tire }}
          </z-button>
        </div>
        <div ref="lineChart2" class="line-chart"></div>
      </z-card>
    </z-col>
  </z-row>
</template>
<script>
import * as echarts from 'echarts/dist/echarts.min.js'

export default {
  name: 'TireTest',
  data() {
    return {
      activeTire1: '1轴左',
      activeTire2: '挂1轴左内',
      tireList1: ['1轴左', '1轴右', '2轴左外', '2轴左内', '2轴右内', '2轴右外'],
      tireList2: ['挂1轴左内', '挂1轴右内', '挂2轴左内', '挂2轴右内', '挂备胎'],
      chart1: null,
      chart2: null
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.initLineChart1()
      this.initLineChart2()
    })
  },
  beforeDestroy() {
    // 销毁图表实例，防止内存泄漏
    if (this.chart1) {
      this.chart1.dispose()
      this.chart1 = null
    }
    if (this.chart2) {
      this.chart2.dispose()
      this.chart2 = null
    }
  },
  methods: {
    initLineChart1() {
      const chartDom = this.$refs.lineChart1
      if (!chartDom) return
      // 销毁之前的实例
      if (this.chart1) {
        this.chart1.dispose()
      }
      console.log(chartDom)
      // 初始化图表
      this.chart1 = echarts.init(chartDom)
      const option = {
        title: {
          text: '24小时胎温胎压变化曲线',
          subtext: '更新时间：2025-08-09 12:01:32',
          subtextStyle: {
            fontSize: 14,
            color: '#666'
          }
        },
        tooltip: {
          trigger: 'axis'
        },
        legend: {
          bottom: 0,
          left: 'center',
          data: ['胎温', '胎压']
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: ['12:00', '18:00', '00:00', '06:00', '12:00']
        },
        yAxis: [
          {
            name: '胎温℃',
            type: 'value',
            position: 'left',
            axisLabel: {
              formatter: '{value}'
            }
          },
          {
            name: '胎压kPa',
            type: 'value',
            position: 'right',
            axisLabel: {
              formatter: '{value}'
            }
          }
        ],
        series: [
          {
            name: '胎温',
            type: 'line',
            yAxisIndex: 0,
            stack: '总量',
            data: [50, 35, 30, 30, 60],
            smooth: true,
            itemStyle: {
              color: '#f00'
            }
          },
          {
            name: '胎压',
            type: 'line',
            yAxisIndex: 1,
            stack: '总量',
            data: [800, 500, 470, 470, 1000],
            smooth: true,
            itemStyle: {
              color: '#00f'
            }
          }
        ]
      }
      this.chart1.setOption(option)
      // 监听窗口大小变化，自适应图表
      window.addEventListener('resize', this.handleResize)
    },
    initLineChart2() {
      const chartDom = this.$refs.lineChart2
      if (!chartDom) return
      // 销毁之前的实例
      if (this.chart2) {
        this.chart2.dispose()
      }
      console.log(chartDom)
      // 初始化图表
      this.chart2 = echarts.init(chartDom)
      const option = {
        title: {
          text: '24小时胎温胎压变化曲线',
          subtext: '更新时间：2025-08-09 12:01:32',
          subtextStyle: {
            fontSize: 14,
            color: '#666'
          }
        },
        tooltip: {
          trigger: 'axis'
        },
        legend: {
          bottom: 0,
          left: 'center',
          data: ['胎温', '胎压']
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: ['12:00', '18:00', '00:00', '06:00', '12:00']
        },
        yAxis: [
          {
            name: '胎温℃',
            type: 'value',
            position: 'left',
            axisLabel: {
              formatter: '{value}'
            }
          },
          {
            name: '胎压kPa',
            type: 'value',
            position: 'right',
            axisLabel: {
              formatter: '{value}'
            }
          }
        ],
        series: [
          {
            name: '胎温',
            type: 'line',
            yAxisIndex: 0,
            stack: '总量',
            data: [50, 35, 30, 30, 60],
            smooth: true,
            itemStyle: {
              color: '#f00'
            }
          },
          {
            name: '胎压',
            type: 'line',
            yAxisIndex: 1,
            stack: '总量',
            data: [800, 500, 470, 470, 1000],
            smooth: true,
            itemStyle: {
              color: '#00f'
            }
          }
        ]
      }
      this.chart2.setOption(option)
      // 监听窗口大小变化，自适应图表
      window.addEventListener('resize', this.handleResize)
    },
    handleResize() {
      if (this.chart1) {
        this.chart1.resize()
      }
      if (this.chart2) {
        this.chart2.resize()
      }
    },
    setActiveTire1(tire) {
      this.activeTire1 = tire
    },
    setActiveTire2(tire) {
      this.activeTire2 = tire
    }
  }
}
</script>
<style scoped lang="scss">
.tire-test {
  padding-top: 10px;
}
.line-chart {
  height: 300px;
  margin-top: 20px;
  width: 100%;
}
.active-tire {
  background-color: #409eff !important;
  border-color: #409eff !important;
  color: #fff !important;
}
</style>
