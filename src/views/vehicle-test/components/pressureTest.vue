<template>
  <z-row :gutter="16" class="tire-test">
    <z-col :span="12">
      <z-card shadow="hover">
        <div class="stat-title">{{ plateNumber }}（车头）</div>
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

        <!-- 胎温监控UI -->
        <div class="tire-temperature-monitor">
          <div class="temperature-title">车辆实时胎压 (kPa) ({{ activeTire1 }})</div>

          <!-- 温度计 -->
          <div class="temperature-gauge">
            <div class="gauge-background">
              <div class="gauge-fill" :style="{ width: getPressurePercentage(tireState1.press) + '%' }"></div>
              <div class="temperature-label" :style="{ left: getPressurePercentage(tireState1.press) + '%' }">
                {{ tireState1.press }}
              </div>
            </div>

            <!-- 阈值线 -->
            <div class="threshold-line mild" style="left: 56.66%">
              <div class="threshold-label">轻微</div>
              <div class="threshold-value">850</div>
            </div>
            <div class="threshold-line severe" style="left: 83.33%">
              <div class="threshold-label">严重</div>
              <div class="threshold-value">1250</div>
            </div>

            <!-- 刻度 -->
            <div class="scale-labels">
              <span>0</span>
              <span>750</span>
              <span>1500</span>
            </div>
          </div>

          <!-- 实测温度显示 -->
          <div class="measured-temperature">
            <span class="label">司机实测胎压:</span>
            <span class="value">{{ tireState1.measuredPress }}</span>
            <span class="unit">kPa</span>
          </div>
          <div ref="lineChart3" class="line-chart"></div>
        </div>
      </z-card>
    </z-col>
    <z-col :span="12">
      <z-card shadow="hover">
        <div class="stat-title">{{ plateNumber2 }}（甩挂）</div>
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

        <!-- 胎温监控UI -->
        <div class="tire-temperature-monitor">
          <div class="temperature-title">车辆实时胎压 (kPa) ({{ activeTire2 }})</div>

          <!-- 温度计 -->
          <div class="temperature-gauge">
            <div class="gauge-background">
              <div class="gauge-fill" :style="{ width: getPressurePercentage(tireState2.press) + '%' }"></div>
              <div class="temperature-label" :style="{ left: getPressurePercentage(tireState2.press) + '%' }">
                {{ tireState2.press }}
              </div>
            </div>

            <!-- 阈值线 -->
            <div class="threshold-line mild" style="left: 56.66%">
              <div class="threshold-label">轻微</div>
              <div class="threshold-value">850</div>
            </div>
            <div class="threshold-line severe" style="left: 83.33%">
              <div class="threshold-label">严重</div>
              <div class="threshold-value">1250</div>
            </div>

            <!-- 刻度 -->
            <div class="scale-labels">
              <span>0</span>
              <span>750</span>
              <span>1500</span>
            </div>
          </div>

          <!-- 实测温度显示 -->
          <div class="measured-temperature">
            <span class="label">司机实测胎压:</span>
            <span class="value">{{ tireState2.measuredPress }}</span>
            <span class="unit">kPa</span>
          </div>
          <div ref="lineChart4" class="line-chart"></div>
        </div>
      </z-card>
    </z-col>
  </z-row>
</template>
<script>
import * as echarts from 'echarts/dist/echarts.min.js'

export default {
  name: 'PressureTest',
  props: {
    plateNumber: {
      type: String,
      default: ''
    },
    plateNumber2: {
      type: String,
      default: ''
    },
    pressureData1: {
      type: Object,
      default: () => {
        return {
          press: 700,
          measuredPress: 720
        }
      }
    },
    pressureData2: {
      type: Object,
      default: () => {
        return {
          press: 650,
          measuredPress: 680
        }
      }
    },
    tirePress1: {
      type: Array,
      default: () => [700, 680, 690, 710, 720] // 修改为600-800之间的值
    },
    tirePress2: {
      type: Array,
      default: () => [680, 670, 690, 700, 710] // 修改为600-800之间的值
    },
    updateTime: {
      type: String,
      default: () => '2025-08-09 12:01'
    },
    pressureTimes: {
      type: Array,
      default: () => []
    },
    tirePressMap1: {
      type: Object,
      default: null
    },
    tirePressMap2: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      activeTire1: '1轴左',
      activeTire2: '挂1轴左内',
      tireList1: ['1轴左', '1轴右', '2轴左外', '2轴左内', '2轴右内', '2轴右外'],
      tireList2: ['挂1轴左内', '挂1轴右内', '挂2轴左内', '挂2轴右内', '挂备胎'],
      chart3: null,
      chart4: null,
      // 胎压数据
      tireState1: { press: this.pressureData1.press, measuredPress: this.pressureData1.measuredPress },
      tireState2: { press: this.pressureData2.press, measuredPress: this.pressureData2.measuredPress },
      tireMap1: this.tirePressMap1 || {
        '1轴左': { press: 700, measuredPress: 720 },
        '1轴右': { press: 710, measuredPress: 730 },
        '2轴左外': { press: 680, measuredPress: 700 },
        '2轴左内': { press: 690, measuredPress: 710 },
        '2轴右内': { press: 720, measuredPress: 740 },
        '2轴右外': { press: 730, measuredPress: 750 }
      },
      tireMap2: {
        挂1轴左内: { press: 680, measuredPress: 700 },
        挂1轴右内: { press: 670, measuredPress: 690 },
        挂2轴左内: { press: 690, measuredPress: 710 },
        挂2轴右内: { press: 700, measuredPress: 720 },
        挂备胎: { press: 710, measuredPress: 730 }
        // 添加其他 tireMap2 数据
      }
    }
  },
  watch: {
    // 监听 pressureTimes 变化
    pressureTimes: {
      handler(newVal, oldVal) {
        // 确保数据有效且图表已初始化
        if (newVal && newVal.length > 0) {
          this.$nextTick(() => {
            this.updateChart3()
            this.updateChart4()
          })
        }
      },
      deep: true // 深度监听数组变化
    }
  },
  mounted() {
    this.$nextTick(() => {
      setTimeout(() => {
        this.initLineChart3()
        this.initLineChart4()
        // eslint-disable-next-line
        window.addEventListener('resize', this.handleResize)
      }, 100)
    })
  },
  beforeDestroy() {
    // eslint-disable-next-line
    window.removeEventListener('resize', this.handleResize)
    // 销毁图表实例，防止内存泄漏
    if (this.chart3) {
      this.chart3.dispose()
      this.chart3 = null
    }
    if (this.chart4) {
      this.chart4.dispose()
      this.chart4 = null
    }
  },
  methods: {
    // 更新图表3
    updateChart3() {
      if (this.chart3 && this.pressureTimes.length > 0) {
        const option = {
          title: {
            text: '12小时胎压变化曲线',
            subtext: `更新时间：${this.updateTime}`,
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
            data: this.pressureTimes
          },
          yAxis: [
            // {
            //   name: '胎温℃',
            //   type: 'value',
            //   position: 'left',
            //   axisLabel: {
            //     formatter: '{value}'
            //   }
            // },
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
            // {
            //   name: '胎温',
            //   type: 'line',
            //   yAxisIndex: 0,
            //   stack: '总量',
            //   data: [50, 35, 30, 30, 60],
            //   smooth: true,
            //   itemStyle: {
            //     color: '#f00'
            //   }
            // },
            {
              name: '胎压',
              type: 'line',
              yAxisIndex: 0,
              stack: '总量',
              data: this.tirePress1,
              smooth: true,
              itemStyle: {
                color: '#00f'
              }
            }
          ]
        }
        this.chart3.setOption(option)
      } else if (this.pressureTimes.length > 0) {
        // 如果图表未初始化，则初始化
        this.initLineChart3()
      }
    },
    // 更新图表4
    updateChart4() {
      if (this.chart4 && this.pressureTimes.length > 0) {
        const option = {
          title: {
            text: '12小时胎压变化曲线',
            subtext: `更新时间：${this.updateTime}`,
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
            data: this.pressureTimes
          },
          yAxis: [
            // {
            //   name: '胎温℃',
            //   type: 'value',
            //   position: 'left',
            //   axisLabel: {
            //     formatter: '{value}'
            //   }
            // },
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
            // {
            //   name: '胎温',
            //   type: 'line',
            //   yAxisIndex: 0,
            //   stack: '总量',
            //   data: [50, 35, 30, 30, 60],
            //   smooth: true,
            //   itemStyle: {
            //     color: '#f00'
            //   }
            // },
            {
              name: '胎压',
              type: 'line',
              yAxisIndex: 0,
              stack: '总量',
              data: this.tirePress2,
              smooth: true,
              itemStyle: {
                color: '#00f'
              }
            }
          ]
        }
        this.chart4.setOption(option)
      } else if (this.pressureTimes.length > 0) {
        // 如果图表未初始化，则初始化
        this.initLineChart4()
      }
    },
    // 处理窗口大小变化
    handleResize() {
      if (this.chart3) {
        setTimeout(() => {
          this.chart3.resize()
        }, 100)
      }
      if (this.chart4) {
        setTimeout(() => {
          this.chart4.resize()
        }, 100)
      }
    },
    // 计算胎压百分比位置
    getPressurePercentage(press) {
      return Math.min(Math.max((press / 1500) * 100, 0), 1500)
    },
    initLineChart3() {
      const chartDom = this.$refs.lineChart3
      if (!chartDom) return
      // 确保容器有正确的尺寸
      if (chartDom.clientWidth === 0 || chartDom.clientHeight === 0) {
        console.warn('Chart container has zero size, delaying initialization')
        // 如果容器还没有尺寸，延迟初始化
        setTimeout(() => {
          this.initLineChart3()
        }, 100)
        return
      }

      // 销毁之前的实例
      if (this.chart3) {
        this.chart3.dispose()
      }
      console.log(chartDom)
      // 初始化图表
      this.chart3 = echarts.init(chartDom)
      const option = {
        title: {
          text: '12小时胎压变化曲线',
          subtext: `更新时间：${this.updateTime}`,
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
          data: this.pressureTimes
        },
        yAxis: [
          // {
          //   name: '胎温℃',
          //   type: 'value',
          //   position: 'left',
          //   axisLabel: {
          //     formatter: '{value}'
          //   }
          // },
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
          // {
          //   name: '胎温',
          //   type: 'line',
          //   yAxisIndex: 0,
          //   stack: '总量',
          //   data: [50, 35, 30, 30, 60],
          //   smooth: true,
          //   itemStyle: {
          //     color: '#f00'
          //   }
          // },
          {
            name: '胎压',
            type: 'line',
            yAxisIndex: 0,
            stack: '总量',
            data: this.tirePress1,
            smooth: true,
            itemStyle: {
              color: '#00f'
            }
          }
        ]
      }
      this.chart3.setOption(option)
      // 监听窗口大小变化，自适应图表
    },
    initLineChart4() {
      const chartDom = this.$refs.lineChart4
      if (!chartDom) return
      // 确保容器有正确的尺寸
      if (chartDom.clientWidth === 0 || chartDom.clientHeight === 0) {
        console.warn('Chart container has zero size, delaying initialization')
        // 如果容器还没有尺寸，延迟初始化
        setTimeout(() => {
          this.initLineChart4()
        }, 100)
        return
      }
      // 销毁之前的实例
      if (this.chart4) {
        this.chart4.dispose()
      }
      console.log(chartDom)
      // 初始化图表
      this.chart4 = echarts.init(chartDom)
      const option = {
        title: {
          text: '12小时胎压变化曲线',
          subtext: `更新时间：${this.updateTime}`,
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
          data: this.pressureTimes
        },
        yAxis: [
          // {
          //   name: '胎温℃',
          //   type: 'value',
          //   position: 'left',
          //   axisLabel: {
          //     formatter: '{value}'
          //   }
          // },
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
          // {
          //   name: '胎温',
          //   type: 'line',
          //   yAxisIndex: 0,
          //   stack: '总量',
          //   data: [50, 35, 30, 30, 60],
          //   smooth: true,
          //   itemStyle: {
          //     color: '#f00'
          //   }
          // },
          {
            name: '胎压',
            type: 'line',
            yAxisIndex: 0,
            stack: '总量',
            data: this.tirePress2,
            smooth: true,
            itemStyle: {
              color: '#00f'
            }
          }
        ]
      }
      this.chart4.setOption(option)
      // 监听窗口大小变化，自适应图表
      // window.addEventListener('resize', this.handleResize)
    },

    setActiveTire1(tire) {
      this.activeTire1 = tire
      // 更新车头对应的胎压与实测胎压
      const next = this.tireMap1[tire]
      if (next) {
        this.tireState1 = { ...this.tireState1, ...next }
      }
    },
    setActiveTire2(tire) {
      this.activeTire2 = tire
      // 更新车头对应的胎压与实测胎压
      const next = this.tireMap2[tire]
      if (next) {
        this.tireState2 = { ...this.tireState2, ...next }
      }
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

// 胎温监控样式
.tire-temperature-monitor {
  background: #fff;
  border: 1px solid #e4e7ed;
  border-radius: 8px;
  margin: 20px 0;
  padding: 20px;
}

.temperature-title {
  // font-weight: 600;
  color: #303133;
  font-size: 14px;
  margin-bottom: 20px;
  text-align: left;
}

.temperature-gauge {
  margin: 20px 0;
  position: relative;
}

.gauge-background {
  background: #f0f0f0;
  border-radius: 10px;
  height: 20px;
  overflow: hidden;
  // position: relative;
}

.gauge-fill {
  background: linear-gradient(90deg, #409eff, #67c23a);
  border-radius: 10px;
  height: 100%;
  transition: width 0.3s ease;
}

.temperature-label {
  background: #303133;
  border-radius: 4px;
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  padding: 4px 8px;
  position: absolute;
  top: -30px;
  transform: translateX(-50%);
  white-space: nowrap;
  &::after {
    border-left: 5px solid transparent;
    border-right: 5px solid transparent;
    border-top: 6px solid #303133;
    bottom: -4px;
    content: '';
    height: 0;
    left: 50%;
    position: absolute;
    transform: translateX(-50%);
    width: 0;
  }
}

.threshold-line {
  background: #f56c6c;
  height: 30px;
  position: absolute;
  top: -25px;
  width: 2px;
}

.threshold-line.mild {
  background: #e6a23c;
}

.threshold-line.severe {
  background: #f56c6c;
}

.threshold-label {
  color: #606266;
  font-size: 10px;
  left: 50%;
  position: absolute;
  top: -20px;
  transform: translateX(-50%);
  white-space: nowrap;
}

.threshold-value {
  bottom: -20px;
  color: #606266;
  font-size: 10px;
  font-weight: 600;
  left: 50%;
  position: absolute;
  transform: translateX(-50%);
}

.scale-labels {
  color: #909399;
  display: flex;
  font-size: 12px;
  justify-content: space-between;
  margin-top: 10px;
}

.measured-temperature {
  align-items: center;
  background: #f0f9ff;
  border: 2px solid #e1f3ff;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  margin-top: 20px;
  padding: 15px;
}

.measured-temperature .label {
  color: #606266;
  font-size: 14px;
  margin-right: 10px;
}

.measured-temperature .value {
  color: #409eff;
  font-size: 24px;
  font-weight: 700;
  margin-right: 5px;
}

.measured-temperature .unit {
  color: #909399;
  font-size: 14px;
}
</style>
