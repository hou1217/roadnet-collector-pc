<template>
  <div class="page-scroll-root">
    <div class="task-header">
      <z-row type="flex" justify="space-between" align="middle">
        <!-- 左侧信息 -->
        <z-col>
          <div class="task-title">
            潍坊-无锡班车线路测试任务
          </div>
          <z-descriptions :column="4" size="small" direction="vertical">
            <z-descriptions-item label="高速公路名称">
              京沪高速/长深高速
            </z-descriptions-item>
            <z-descriptions-item label="路段里程">
              K234+500 - K245+800
            </z-descriptions-item>
            <z-descriptions-item label="采集时间">
              2024-12-31 03:30:25
            </z-descriptions-item>
            <z-descriptions-item label="路段等级">
              高速公路
            </z-descriptions-item>
          </z-descriptions>
        </z-col>
        <!-- 右侧按钮 -->
        <z-col>
          <z-button type="primary" icon="zui-icon-download" @click="onExport">
            导出数据
          </z-button>
        </z-col>
      </z-row>
    </div>
    <div class="dashboard">
      <!-- 顶部统计卡片区 -->
      <z-row :gutter="16" class="dashboard-top">
        <z-col :span="6">
          <z-card shadow="hover">
            <div class="stat-title">测试时长</div>
            <div class="stat-value">48 分钟</div>
            <div class="stat-desc">轨迹里程时长：45分钟</div>
          </z-card>
        </z-col>
        <z-col :span="6">
          <z-card shadow="hover">
            <div class="stat-title">平均车速</div>
            <div class="stat-value">85.6 km/h</div>
            <div class="stat-desc">最快100km/h</div>
          </z-card>
        </z-col>
        <z-col :span="6">
          <z-card shadow="hover">
            <div class="stat-title">路况评分</div>
            <div class="stat-value">92</div>
            <div class="stat-desc"><z-tag type="success">优良路段</z-tag></div>
          </z-card>
        </z-col>
        <z-col :span="6">
          <z-card shadow="hover">
            <div class="stat-title">整体评分</div>
            <div class="stat-value">88</div>
            <div class="stat-desc"><z-tag type="info">综合评定</z-tag></div>
          </z-card>
        </z-col>
      </z-row>

      <!-- 中部内容区 -->
      <z-row :gutter="16" class="dashboard-middle">
        <!-- 左侧：上下结构 -->
        <z-col :span="12">
          <z-card shadow="hover" style="height: 379px; margin-bottom: 16px;">
            <div class="stat-title">测试结果统计</div>
            <div ref="doughnutChart" class="doughnut-chart"></div>
          </z-card>
          <z-card shadow="hover" style="height: 379px;">
            <div class="card-header">
              <div class="stat-title">数据采集趋势</div>
              <z-radio-group v-model="activeTimeRange" size="mini">
                <z-radio-button label="日"></z-radio-button>
                <z-radio-button label="周"></z-radio-button>
                <z-radio-button label="月"></z-radio-button>
              </z-radio-group>
            </div>
            <div ref="lineChart" class="line-chart"></div>
          </z-card>
        </z-col>
        <!-- 右侧：上4卡片，下地图 -->
        <z-col :span="12">
          <z-row :gutter="16" class="dashboard-map-top-cards">
            <z-col :span="12">
              <z-card shadow="hover" class="mini-stat-card">
                <div class="stat-title">测试时长</div>
                <div class="stat-value">48 分钟</div>
                <div class="stat-desc">轨迹里程时长：45分钟</div>
              </z-card>
            </z-col>
            <z-col :span="12">
              <z-card shadow="hover" class="mini-stat-card">
                <div class="stat-title">平均车速</div>
                <div class="stat-value">85.6 km/h</div>
                <div class="stat-desc">最快100km/h</div>
              </z-card>
            </z-col>
            <z-col :span="12">
              <z-card shadow="hover" class="mini-stat-card">
                <div class="stat-title">路况评分</div>
                <div class="stat-value">92</div>
                <div class="stat-desc"><z-tag type="success">优良路段</z-tag></div>
              </z-card>
            </z-col>
            <z-col :span="12">
              <z-card shadow="hover" class="mini-stat-card">
                <div class="stat-title">整体评分</div>
                <div class="stat-value">88</div>
                <div class="stat-desc"><z-tag type="info">综合得分</z-tag></div>
              </z-card>
            </z-col>
          </z-row>
          <z-card shadow="hover" style="height: 506px;" class="map-card">
            <div class="stat-title">地图轨迹展示</div>
            <div class="map-placeholder">
              <div id="map" ref="CenterMap" class="mapContainer"></div>
            </div>
          </z-card>
        </z-col>
      </z-row>

      <!-- 底部表格区 -->
      <z-card shadow="hover" class="dashboard-table">
        <div class="stat-title">数据采集记录</div>
        <z-table :data="tableData" border>
          <z-table-column prop="index" label="排序" width="60" />
          <z-table-column prop="time" label="采集时间" width="180" />
          <z-table-column prop="type" label="采集类型" width="100" />
          <z-table-column prop="location" label="位置描述" />
          <z-table-column prop="value" label="采集值" width="100" />
          <z-table-column prop="result" label="测试结果" width="100" />
          <z-table-column prop="action" label="操作" width="80" />
        </z-table>
      </z-card>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Component, Watch } from 'vue-property-decorator'
import ZMap from '@zto-maps/ZMap-X/dist/ZMap'
import * as echarts from 'echarts'
import { getTaskById } from '@/api/roadnet'

@Component
export default class TaskHeader extends Vue {
  taskInfo: any = {
    taskName: '潍坊-无锡班车线路测试任务',
    roadSection: '京沪高速/长深高速',
    mileage: 'K234+500 - K245+800',
    collectTime: '2024-12-31 03:30:25',
    roadLevel: '高速公路',
    testDuration: '48 分钟',
    averageSpeed: '85.6 km/h',
    roadScore: '92',
    overallScore: '88'
  }

  activeTimeRange = '周'

  map: any

  onExport() {
    // this.$zmi?.message.success('导出功能待实现')
  }

  mounted() {
    this.initDoughnutChart()
    this.initLineChart()
    this.initMap()
    this.initTaskInfo()
  }

  @Watch('activeTimeRange')
  onTimeRangeChange() {
    this.initLineChart()
  }

  async initTaskInfo() {
    const taskId = this.$route.query.taskId || '1'
    const res = await getTaskById({ taskId })
    this.taskInfo = res.data || {}
    console.log(this.taskInfo)
  }

  initLineChart() {
    const chartDom = this.$refs.lineChart as HTMLDivElement
    if (!chartDom) return
    const myChart = echarts.init(chartDom)
    const option = {
      tooltip: {
        trigger: 'axis'
      },
      legend: {
        bottom: 0,
        left: 'center',
        data: ['正常', '异常']
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: ['02-04', '02-05', '02-06', '02-07', '02-08', '02-09', '02-10']
      },
      yAxis: {
        type: 'value'
      },
      series: [
        {
          name: '正常',
          type: 'line',
          stack: '总量',
          areaStyle: {},
          data: [120, 132, 101, 134, 190, 230, 210]
        },
        {
          name: '异常',
          type: 'line',
          stack: '总量',
          areaStyle: {},
          data: [80, 92, 71, 94, 120, 130, 110]
        }
      ]
    }
    myChart.setOption(option)
  }

  initDoughnutChart() {
    const chartDom = this.$refs.doughnutChart as HTMLDivElement
    if (!chartDom) return
    const myChart = echarts.init(chartDom)
    myChart.setOption({
      tooltip: {
        trigger: 'item'
      },
      legend: {
        orient: 'vertical',
        right: '15%',
        top: 'center',
        itemWidth: 10,
        itemHeight: 10,
        textStyle: { fontSize: 14 }
      },
      series: [
        {
          name: '区域类型',
          type: 'pie',
          radius: ['50%', '70%'],
          center: ['25%', '50%'],
          avoidLabelOverlap: false,
          label: {
            show: true,
            position: 'center',
            formatter: '{b|396}\n{c|总量}',
            rich: {
              b: { fontSize: 32, fontWeight: 600, color: '#222' },
              c: { fontSize: 16, color: '#888', padding: [8, 0, 0, 0] }
            }
          },
          emphasis: {
            label: { show: true, fontSize: 32, fontWeight: 'bold' }
          },
          labelLine: { show: false },
          data: [
            { value: 32, name: '限制区域', itemStyle: { color: '#3B7CFF' } },
            { value: 18, name: '限重区域', itemStyle: { color: '#4DC3FF' } },
            { value: 12, name: '限高区域', itemStyle: { color: '#7B8B9C' } },
            { value: 12, name: '限宽区域', itemStyle: { color: '#3AC6A8' } },
            { value: 10, name: '禁止货车通行', itemStyle: { color: '#FF5B7F' } },
            { value: 13, name: '施工区域', itemStyle: { color: '#FFB44D' } }
          ]
        }
      ]
    })
  }

  initMap() {
    this.map = new ZMap.Map({
      container: 'map',
      center: [103.7830633610281, 39.025726960645954],
      zoom: 3
    })
  }

  // 表格数据占位
  tableData = [
    {
      index: 1,
      time: '2024-12-31 03:50:25',
      type: '测速',
      location: '山东省潍坊市北海路15号',
      value: '60km/h',
      result: '通过',
      action: '定位'
    },
    {
      index: 2,
      time: '2024-12-31 03:57:25',
      type: '测距',
      location: '山东省潍坊市荣萍高速上行段',
      value: '15桩',
      result: '待审核',
      action: '定位'
    },
    {
      index: 3,
      time: '2024-12-31 04:30:25',
      type: '测高',
      location: '山东省潍坊市北海路15号',
      value: '4.5米',
      result: '异常',
      action: '定位'
    }
  ]
}
</script>

<style lang="scss" scoped>
.page-scroll-root {
  background: #f5f7fa;
  height: 100%;
  overflow-y: auto;
  .task-header {
    background: #fff;
    border-radius: 4px 4px 0 0;
    padding: 24px 32px 8px;
    .task-title {
      color: #222;
      font-size: 22px;
      font-weight: 600;
      margin-bottom: 12px;
    }
    .z-descriptions {
      margin-bottom: 0;
      ::v-deep .z-descriptions-item__label {
        background-color: #fff;
        color: #6b7b8d;
        font-weight: 400;
      }
      ::v-deep .z-descriptions__content {
        color: #222;
        font-weight: 500;
      }
    }
    .z-button {
      float: right;
      margin-top: 8px;
    }
  }
  .dashboard {
    background: #f5f7fa;
    min-height: 100vh;
    padding: 24px;

    // 1. 先写 .dashboard-table，保证 specificity 顺序
    .dashboard-table {
      .stat-title {
        color: #6b7b8d;
        font-size: 15px;
        margin-bottom: 8px;
      }
      .z-table {
        margin-top: 8px;
      }
    }

    // 2. 再写 .dashboard-top
    .dashboard-top {
      margin-bottom: 16px;
      .z-card {
        min-height: 120px;
      }
      .stat-title {
        color: #6b7b8d;
        font-size: 15px;
        margin-bottom: 4px;
      }
      .stat-value {
        color: #222;
        font-size: 24px;
        font-weight: 600;
        margin-bottom: 2px;
      }
      .stat-desc {
        color: #8a98a9;
        font-size: 13px;
      }
    }

    // 3. 再写 .dashboard-middle
    .dashboard-middle {
      margin-bottom: 16px;
      .z-card {
        box-sizing: border-box;
        height: 100%;
      }
      .stat-title {
        color: #6b7b8d;
        font-size: 15px;
        margin-bottom: 8px;
      }
      .chart-placeholder,
      .map-placeholder {
        align-items: center;
        background: #f0f2f5;
        border-radius: 4px;
        color: #bfcbd9;
        display: flex;
        font-size: 16px;
        height: 100%;
        justify-content: center;
        position: relative;
        width: 100%;
        .mapContainer {
          height: 100%;
          width: 100%;
        }
      }
      // Specific override for the map card layout
      .map-card {
        &::v-deep .z-card__body {
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .map-placeholder {
          flex: 1;
          height: auto;
          min-height: 0;
        }
      }
      .dashboard-map-top-cards {
        .mini-stat-card {
          margin-bottom: 16px;
          min-height: 80px;
          .stat-title {
            font-size: 13px;
          }
          .stat-value {
            font-size: 18px;
            font-weight: 600;
          }
          .stat-desc {
            color: #8a98a9;
            font-size: 12px;
          }
        }
      }
    }
  }
}
.doughnut-chart {
  height: 300px;
  min-height: 240px;
  width: 100%;
}

.line-chart {
  height: 300px;
  min-height: 240px;
  width: 100%;
}

.card-header {
  align-items: center;
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
}
</style>
