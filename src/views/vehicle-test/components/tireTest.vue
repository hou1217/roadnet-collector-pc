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
          <div class="temperature-title">车辆实时胎温 (℃) ({{ activeTire1 }})</div>

          <!-- 温度计 -->
          <div class="temperature-gauge">
            <div class="gauge-background">
              <div class="gauge-fill" :style="{ width: getTemperaturePercentage(tireState1.temperature) + '%' }"></div>
              <div class="temperature-label" :style="{ left: getTemperaturePercentage(tireState1.temperature) + '%' }">
                {{ tireState1.temperature }}
              </div>
            </div>

            <!-- 阈值线 -->
            <div class="threshold-line mild" style="left: 80%">
              <div class="threshold-label">轻微</div>
              <div class="threshold-value">80</div>
            </div>
            <div class="threshold-line severe" style="left: 85%">
              <div class="threshold-label">严重</div>
              <div class="threshold-value">85</div>
            </div>

            <!-- 刻度 -->
            <div class="scale-labels">
              <span>0</span>
              <span>50</span>
              <span>100</span>
            </div>
          </div>

          <!-- 实测温度显示 -->
          <div class="measured-temperature">
            <span class="label">司机实测胎温:</span>
            <span class="value">{{ tireState1.measuredTemp }}</span>
            <span class="unit">°C</span>
          </div>
          <div ref="lineChart1" class="line-chart"></div>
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
          <div class="temperature-title">车辆实时胎温 (℃) ({{ activeTire2 }})</div>

          <!-- 温度计 -->
          <div class="temperature-gauge">
            <div class="gauge-background">
              <div class="gauge-fill" :style="{ width: getTemperaturePercentage(tireState2.temperature) + '%' }"></div>
              <div class="temperature-label" :style="{ left: getTemperaturePercentage(tireState2.temperature) + '%' }">
                {{ tireState2.temperature }}
              </div>
            </div>

            <!-- 阈值线 -->
            <div class="threshold-line mild" style="left: 80%">
              <div class="threshold-label">轻微</div>
              <div class="threshold-value">80</div>
            </div>
            <div class="threshold-line severe" style="left: 85%">
              <div class="threshold-label">严重</div>
              <div class="threshold-value">85</div>
            </div>

            <!-- 刻度 -->
            <div class="scale-labels">
              <span>0</span>
              <span>50</span>
              <span>100</span>
            </div>
          </div>

          <!-- 实测温度显示 -->
          <div class="measured-temperature">
            <span class="label">司机实测胎温:</span>
            <span class="value">{{ tireState2.measuredTemp }}</span>
            <span class="unit">°C</span>
          </div>
          <div ref="lineChart2" class="line-chart"></div>
        </div>
      </z-card>
    </z-col>
  </z-row>
</template>
<script>
import * as echarts from 'echarts/dist/echarts.min.js'

export default {
  name: 'TireTest',
  props: {
    // 车牌号
    plateNumber: {
      type: String,
      default: ''
    },
    plateNumber2: {
      type: String,
      default: ''
    },
    tireData1: {
      type: Object,
      default: () => ({ temperature: 70, measuredTemp: 72 })
    },
    tireData2: {
      type: Object,
      default: () => ({ temperature: 65, measuredTemp: 68 })
    },
    // 父组件可传入每个轮位对应的温度映射（可选）
    tireTempMap1: {
      type: Object,
      default: null
    },
    tireTempMap2: {
      type: Object,
      default: null
    },
    updateTime: {
      type: String,
      default: () => '2025-08-09 12:01'
    },
    tempTimes: {
      type: Array,
      default: () => []
    },
    tireTemperature1: {
      type: Array,
      default: () => [50, 35, 30, 30, 60]
    },
    tireTemperature2: {
      type: Array,
      default: () => [50, 35, 30, 30, 60]
    }
  },
  data() {
    return {
      activeTire1: '1轴左',
      activeTire2: '挂1轴左内',
      tireList1: ['1轴左', '1轴右', '2轴左外', '2轴左内', '2轴右内', '2轴右外'],
      tireList2: ['挂1轴左内', '挂1轴右内', '挂2轴左内', '挂2轴右内', '挂备胎'],
      chart1: null,
      chart2: null,
      // 本地胎温显示状态（与选择的轮胎联动），以父级传入的初始值为准
      tireState1: { temperature: this.tireData1.temperature, measuredTemp: this.tireData1.measuredTemp },
      tireState2: { temperature: this.tireData2.temperature, measuredTemp: this.tireData2.measuredTemp },
      // 各轮胎对应的温度与实测温度映射（可被父组件传入覆盖）
      tireMap1: this.tireTempMap1 || {
        '1轴左': { temperature: 70, measuredTemp: 72 },
        '1轴右': { temperature: 66, measuredTemp: 67 },
        '2轴左外': { temperature: 62, measuredTemp: 63 },
        '2轴左内': { temperature: 68, measuredTemp: 69 },
        '2轴右内': { temperature: 71, measuredTemp: 73 },
        '2轴右外': { temperature: 64, measuredTemp: 65 }
      },
      tireMap2: this.tireTempMap2 || {
        挂1轴左内: { temperature: 65, measuredTemp: 66 },
        挂1轴右内: { temperature: 63, measuredTemp: 64 },
        挂2轴左内: { temperature: 67, measuredTemp: 68 },
        挂2轴右内: { temperature: 69, measuredTemp: 70 },
        挂备胎: { temperature: 60, measuredTemp: 61 }
      }
      // 胎温数据
    }
  },
  watch: {
    // 监听 tempTimes 变化
    tempTimes: {
      handler(newVal, oldVal) {
        // 确保数据有效且图表已初始化
        console.debug('tempTimes changed:', newVal, oldVal)
        console.debug('tempTimes length:', newVal?.length)
        if (newVal && newVal.length > 0) {
          this.$nextTick(() => {
            this.updateChart1()
            this.updateChart2()
          })
        }
      },
      deep: true // 深度监听数组变化
    },
    // 监听updateTimes变化
    updateTime: {
      handler(newVal, oldVal) {
        // 确保数据有效且图表已初始化
        console.debug('updateTimes changed:', newVal, oldVal)
        console.debug('updateTimes length:', newVal?.length)
        if (newVal && newVal.length > 0) {
          this.$nextTick(() => {
            this.updateChart1()
            this.updateChart2()
          })
        }
      }
    }
  },
  mounted() {
    console.debug('tempTimes:', this.tempTimes)
    this.$nextTick(() => {
      if (this.tempTimes && this.tempTimes.length > 0) {
        this.initLineChart1()
        this.initLineChart2()
        // eslint-disable-next-line
        window.addEventListener('resize', this.handleResize)
      } else {
        console.debug('tempTimes is empty, skipping chart initialization')
      }
    })
  },
  beforeDestroy() {
    // eslint-disable-next-line
    window.removeEventListener('resize', this.handleResize)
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
    // 更新图表1
    updateChart1() {
      if (this.chart1 && this.tempTimes.length > 0) {
        const option = {
          title: {
            text: '12小时胎温变化曲线',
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
            data: this.tempTimes
          },
          yAxis: [
            {
              name: '胎温℃',
              type: 'value',
              position: 'left',
              axisLabel: {
                formatter: '{value}'
              }
            }
            // {
            //   name: '胎压kPa',
            //   type: 'value',
            //   position: 'right',
            //   axisLabel: {
            //     formatter: '{value}'
            //   }
            // }
          ],
          series: [
            {
              name: '胎温',
              type: 'line',
              yAxisIndex: 0,
              stack: '总量',
              data: this.tireTemperature1,
              smooth: true,
              itemStyle: {
                color: '#f00'
              }
            }
            // {
            //   name: '胎压',
            //   type: 'line',
            //   yAxisIndex: 1,
            //   stack: '总量',
            //   data: [800, 500, 470, 470, 1000],
            //   smooth: true,
            //   itemStyle: {
            //     color: '#00f'
            //   }
            // }
          ]
        }
        this.chart1.setOption(option)
      } else if (this.tempTimes.length > 0) {
        // 如果图表未初始化，则初始化
        this.initLineChart1()
      }
    },
    // 更新图表2
    updateChart2() {
      if (this.chart2 && this.tempTimes.length > 0) {
        const option = {
          title: {
            text: '12小时胎温变化曲线',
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
            data: this.tempTimes
          },
          yAxis: [
            {
              name: '胎温℃',
              type: 'value',
              position: 'left',
              axisLabel: {
                formatter: '{value}'
              }
            }
            // {
            //   name: '胎压kPa',
            //   type: 'value',
            //   position: 'right',
            //   axisLabel: {
            //     formatter: '{value}'
            //   }
            // }
          ],
          series: [
            {
              name: '胎温',
              type: 'line',
              yAxisIndex: 0,
              stack: '总量',
              data: this.tireTemperature2,
              smooth: true,
              itemStyle: {
                color: '#f00'
              }
            }
            // {
            //   name: '胎压',
            //   type: 'line',
            //   yAxisIndex: 1,
            //   stack: '总量',
            //   data: [800, 500, 470, 470, 1000],
            //   smooth: true,
            //   itemStyle: {
            //     color: '#00f'
            //   }
            // }
          ]
        }
        this.chart2.setOption(option)
      } else if (this.tempTimes.length > 0) {
        // 如果图表未初始化，则初始化
        this.initLineChart2()
      }
    },
    // 计算温度百分比位置
    getTemperaturePercentage(temperature) {
      return Math.min(Math.max((temperature / 100) * 100, 0), 100)
    },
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
          text: '12小时胎温变化曲线',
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
          data: this.tempTimes
        },
        yAxis: [
          {
            name: '胎温℃',
            type: 'value',
            position: 'left',
            axisLabel: {
              formatter: '{value}'
            }
          }
          // {
          //   name: '胎压kPa',
          //   type: 'value',
          //   position: 'right',
          //   axisLabel: {
          //     formatter: '{value}'
          //   }
          // }
        ],
        series: [
          {
            name: '胎温',
            type: 'line',
            yAxisIndex: 0,
            stack: '总量',
            data: this.tireTemperature1,
            smooth: true,
            itemStyle: {
              color: '#f00'
            }
          }
          // {
          //   name: '胎压',
          //   type: 'line',
          //   yAxisIndex: 1,
          //   stack: '总量',
          //   data: [800, 500, 470, 470, 1000],
          //   smooth: true,
          //   itemStyle: {
          //     color: '#00f'
          //   }
          // }
        ]
      }
      this.chart1.setOption(option)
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
          text: '12小时胎温变化曲线',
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
          data: this.tempTimes
        },
        yAxis: [
          {
            name: '胎温℃',
            type: 'value',
            position: 'left',
            axisLabel: {
              formatter: '{value}'
            }
          }
          // {
          //   name: '胎压kPa',
          //   type: 'value',
          //   position: 'right',
          //   axisLabel: {
          //     formatter: '{value}'
          //   }
          // }
        ],
        series: [
          {
            name: '胎温',
            type: 'line',
            yAxisIndex: 0,
            stack: '总量',
            data: this.tireTemperature2,
            smooth: true,
            itemStyle: {
              color: '#f00'
            }
          }
          // {
          //   name: '胎压',
          //   type: 'line',
          //   yAxisIndex: 1,
          //   stack: '总量',
          //   data: [800, 500, 470, 470, 1000],
          //   smooth: true,
          //   itemStyle: {
          //     color: '#00f'
          //   }
          // }
        ]
      }
      this.chart2.setOption(option)
    },
    handleResize() {
      if (this.chart1) {
        this.chart1.resize()
      }
      if (this.chart2) {
        this.chart2.resize()
      }
    },
    // 选择车头轮胎
    setActiveTire1(tire) {
      this.activeTire1 = tire
      // 更新车头对应的胎温与实测温度
      const next = this.tireMap1[tire]
      if (next) {
        this.tireState1 = { ...this.tireState1, ...next }
      }
      // 同步通知父组件：选择变化与数据变化
      this.$emit('selectTire', { position: 'head', tire, ...this.tireState1 })
      this.$emit('update:tireData1', { ...this.tireState1 })
    },
    // 选择挂车轮胎
    setActiveTire2(tire) {
      this.activeTire2 = tire
      // 更新甩挂对应的胎温与实测温度
      const next = this.tireMap2[tire]
      if (next) {
        this.tireState2 = { ...this.tireState2, ...next }
      }
      // 同步通知父组件：选择变化与数据变化
      this.$emit('selectTire', { position: 'trailer', tire, ...this.tireState2 })
      this.$emit('update:tireData2', { ...this.tireState2 })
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
