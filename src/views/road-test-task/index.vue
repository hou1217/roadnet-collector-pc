<template>
  <div class="page-scroll-root">
    <div class="task-header">
      <z-row type="flex" justify="space-between" align="middle">
        <!-- 左侧信息 -->
        <z-col>
          <div class="task-title">
            {{ taskInfo.taskName }}
          </div>
          <z-descriptions :column="4" size="small" direction="vertical">
            <z-descriptions-item label="高速公路名称">
              {{ taskInfo.roadSection }}
            </z-descriptions-item>
            <z-descriptions-item label="路段里程">
              {{ taskInfo.mileage }}
            </z-descriptions-item>
            <z-descriptions-item label="采集时间">
              {{ taskInfo.collectTime }}
            </z-descriptions-item>
            <z-descriptions-item label="路段等级">
              {{ taskInfo.roadLevel }}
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
            <div class="stat-value">{{ taskInfo.planTime }}</div>
            <div class="stat-desc">标准测试时长：{{ taskInfo.mileage }}</div>
          </z-card>
        </z-col>
        <z-col :span="6">
          <z-card shadow="hover">
            <div class="stat-title">平均车速</div>
            <div class="stat-value">{{ taskInfo.avgSpeed }} km/h</div>
            <div class="stat-desc">限速 {{ taskInfo.maxSpeed }} km/h</div>
          </z-card>
        </z-col>
        <z-col :span="6">
          <z-card shadow="hover">
            <div class="stat-title">路况评分</div>
            <div class="stat-value">{{ taskInfo.roadRating }}</div>
            <div class="stat-desc"><z-tag type="success">优良路段</z-tag></div>
          </z-card>
        </z-col>
        <z-col :span="6">
          <z-card shadow="hover">
            <div class="stat-title">整体评分</div>
            <div class="stat-value">{{ taskInfo.totalRating }}</div>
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
                <z-radio-button :label="1">日</z-radio-button>
                <z-radio-button :label="2">周</z-radio-button>
                <z-radio-button :label="3">月</z-radio-button>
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
                <div class="stat-title">限速信息</div>
                <div class="stat-value">{{ taskInfo.totalLimitSpeed }}</div>
                <div class="stat-desc">今日采集 {{ taskInfo.collectLimitSpeed }}</div>
              </z-card>
            </z-col>
            <z-col :span="12">
              <z-card shadow="hover" class="mini-stat-card">
                <div class="stat-title">限重信息</div>
                <div class="stat-value">{{ taskInfo.totalLimitWeight }}</div>
                <div class="stat-desc">今日采集 {{ taskInfo.collectLimitWeight }}</div>
              </z-card>
            </z-col>
            <z-col :span="12">
              <z-card shadow="hover" class="mini-stat-card">
                <div class="stat-title">限高信息</div>
                <div class="stat-value">{{ taskInfo.totalLimitHeight }}</div>
                <div class="stat-desc">今日采集 {{ taskInfo.collectLimitHeight }}</div>
              </z-card>
            </z-col>
            <z-col :span="12">
              <z-card shadow="hover" class="mini-stat-card">
                <div class="stat-title">限宽信息</div>
                <div class="stat-value">{{ taskInfo.totalLimitWide }}</div>
                <div class="stat-desc">今日采集 {{ taskInfo.collectLimitWide }}</div>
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
          <z-table-column label="序号" width="60">
            <template slot-scope="scope">
              {{ scope.$index + 1 }}
            </template>
          </z-table-column>
          <z-table-column prop="collectTime" label="采集时间" width="180" />
          <z-table-column
            prop="type"
            label="采集类型"
            width="100"
            :filters="typeFilters"
            :filter-method="filterType"
            filter-placement="bottom-end"
          >
            <template slot-scope="scope">
              {{ typeMap[Number(scope.row.type)] || '-' }}
            </template>
          </z-table-column>
          <z-table-column prop="address" label="位置信息" with="100" />
          <z-table-column prop="collectValue" label="采集值" width="100" />
          <z-table-column prop="collectResult" label="测试结果" width="100">
            <template slot-scope="scope">
              <z-tag :type="getResultTagType(scope.row.collectResult)" effect="plain" size="mini">
                {{ resultMap[Number(scope.row.collectResult)] || '-' }}
              </z-tag>
            </template>
          </z-table-column>
          <z-table-column label="操作" width="80">
            <z-button type="text" size="small">定位</z-button>
          </z-table-column>
        </z-table>
      </z-card>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Component, Watch } from 'vue-property-decorator'
import ZMap from '@zto-maps/ZMap-X/dist/ZMap'
import * as echarts from 'echarts'
import { getTaskById, getTaskList, getCollectRecord, getCollectTrend } from '@/api/roadnet'
import { getToken } from '@/api/common'
import { getQueryParam } from '@/utils'

@Component
export default class RoadTestTask extends Vue {
  taskInfo: any = {
    taskName: '潍坊-无锡班车线路测试任务',
    roadSection: '京沪高速/长深高速',
    mileage: 'K234+500 - K245+800',
    collectTime: '2024-12-31 03:30:25',
    roadLevel: '高速公路',

    planTime: '48 分钟', // 测试时长
    avgSpeed: '85.6 km/h', // 平均车速
    maxSpeed: '100 km/h', // 最高限速
    roadRating: '92', // 路况评分
    totalRating: '88', // 整体评分

    totalLimitSpeed: 2345, // 限速信息
    collectLimitSpeed: 125, // 今日采集限速
    totalLimitWeight: 1789, // 限重信息
    collectLimitWeight: 95, // 今日采集限重
    totalLimitHeight: 1234, // 限高信息
    collectLimitHeight: 45, // 今日采集限高信息
    totalLimitWide: 856, // 限宽信息
    collectLimitWide: 45 // 今日采集限宽信息
  }

  activeTimeRange = '1' // 1=日，2=周，3=月

  // 表格数据占位
  tableData: any[] = [
    {
      type: 1, // 1=限速，2=限重，3=限高，4=限宽，5=禁行，6=施工
      address: '北京市海淀区',
      collectTime: '2024-01-01 12:00:00',
      collectValue: '100 km/h',
      collectResult: 1 // 1=通过，2=待复核，3=异常
    }
  ]

  trendData: any

  typeMap: any = {
    1: '限速',
    2: '限重',
    3: '限高',
    4: '限宽',
    5: '禁行',
    6: '施工'
  }

  resultMap: any = {
    1: '通过',
    2: '待复核',
    3: '异常'
  }

  scope: any

  pageSize: any

  currentPage: any

  typeFilters = [
    { text: '限速', value: 1 },
    { text: '限重', value: 2 },
    { text: '限高', value: 3 },
    { text: '限宽', value: 4 },
    { text: '禁行', value: 5 },
    { text: '施工', value: 6 }
  ]

  @Watch('activeTimeRange')
  onTimeRangeChange() {
    this.fetchTrendData()
  }

  mounted() {
    this.initDoughnutChart()
    this.initLineChart()
    this.initMap()
    this.init()
  }

  async init() {
    const code = getQueryParam('code')
    if (code) {
      // 正在换 token，阻止业务请求
      await this.fetchAccessToken(code)
      // 现在可以正常发业务请求
      this.fetchBusinessData()
    } else {
      // 没有 code，直接发业务请求
      this.fetchBusinessData()
    }
  }

  // 请求业务数据
  fetchBusinessData() {
    // 任务详情
    this.initTaskInfo()

    // 数据采集趋势
    this.fetchTrendData()

    // 数据采集记录
    this.fetchTableData()
  }

  async fetchAccessToken(code: string) {
    const origin = window.location.origin
    const redirectUrl = encodeURIComponent(`${origin}/road-test-task`)
    const res = await getToken({ code, redirectUrl })
  }

  // 任务详情
  async initTaskInfo() {
    // const res = await getTaskList()

    const id = getQueryParam('id')
    try {
      const res = await getTaskById({ id })
      this.taskInfo = res || this.taskInfo
    } catch (error) {
      console.log(error)
    }
  }

  // 请求数据采集趋势
  async fetchTrendData() {
    // type: 1=日, 2=周, 3=月
    const res = await getCollectTrend({ type: this.activeTimeRange })
    this.trendData = res || []
    this.initLineChart()
  }

  // 请求数据采集记录
  async fetchTableData() {
    const res = await getCollectRecord({
      pageSize: this.pageSize,
      currentPage: this.currentPage,
      collectCode: this.taskInfo.id
    })
    // 帮我生成几条默认数据
    this.tableData = res || []
  }

  // 测试结果统计
  initDoughnutChart() {
    const pieData = [
      { value: 32, name: '限制区域', itemStyle: { color: '#3B7CFF' } },
      { value: 18, name: '限重区域', itemStyle: { color: '#4DC3FF' } },
      { value: 12, name: '限高区域', itemStyle: { color: '#7B8B9C' } },
      { value: 12, name: '限宽区域', itemStyle: { color: '#3AC6A8' } },
      { value: 10, name: '禁止货车通行', itemStyle: { color: '#FF5B7F' } },
      { value: 13, name: '施工区域', itemStyle: { color: '#FFB44D' } }
    ]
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
        textStyle: { fontSize: 14 },
        data: pieData.map(item => item.name),
        formatter(name: string) {
          const item = pieData.find(d => d.name === name)
          return `${name}  ${item ? item.value : ''} %`
        }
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
          data: pieData
        }
      ]
    })
  }

  // 请求数据采集趋势
  initLineChart() {
    const chartDom = this.$refs.lineChart as HTMLDivElement
    if (!chartDom) return
    const myChart = echarts.init(chartDom)
    console.log(this.trendData)
    const xData = (this.trendData && this.trendData.map((item: any) => item.time)) || []
    const normalData = (this.trendData && this.trendData.map((item: any) => item.normal_num)) || []
    const errorData = (this.trendData && this.trendData.map((item: any) => item.error_num)) || []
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
          lineStyle: { color: '#3ac67c' },
          itemStyle: { color: '#3ac67c' },
          data: [120, 132, 101, 134, 190, 230, 210]
        },
        {
          name: '异常',
          type: 'line',
          stack: '总量',
          areaStyle: {},
          data: [80, 92, 71, 94, 120, 130, 110],
          lineStyle: { color: '#f56c6c' }, // 红色
          itemStyle: { color: '#f56c6c' }
        }
      ]
    }
    myChart.setOption(option)
  }

  initMap() {
    const map = new ZMap.Map({
      container: 'map',
      center: [103.7830633610281, 39.025726960645954],
      zoom: 3
    })
    map.addControl(new ZMap.FullscreenControl(), 'top-right')
  }

  filterType(value: number, row: any) {
    return Number(row.type) === value
  }

  getResultTagType(val: number) {
    switch (Number(val)) {
      case 1:
        return 'success' // 通过：绿色
      case 2:
        return 'warning' // 待复核：橙色
      case 3:
        return 'danger' // 异常：红色
      default:
        return 'info'
    }
  }

  onExport() {
    // this.$zmi?.message.success('导出功能待实现')
  }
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
