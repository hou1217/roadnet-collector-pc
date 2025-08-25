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
      <TopStatsCards
        :planHour="taskInfo.planHour"
        :realHour="taskInfo.realHour"
        :avgSpeed="taskInfo.avgSpeed"
        :maxSpeed="taskInfo.maxSpeed"
        :roadRating="taskInfo.roadRating"
        :totalRating="taskInfo.totalRating"
      />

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
                <z-radio-button :label="2">周</z-radio-button>
                <z-radio-button :label="3">月</z-radio-button>
              </z-radio-group>
            </div>
            <div ref="lineChart" class="line-chart"></div>
          </z-card>
        </z-col>
        <!-- 右侧：上4卡片，下地图 -->
        <z-col :span="12">
          <LimitInfoCards
            :totalLimitSpeed="taskInfo.totalLimitSpeed"
            :collectLimitSpeed="taskInfo.collectLimitSpeed"
            :totalLimitWeight="taskInfo.totalLimitWeight"
            :collectLimitWeight="taskInfo.collectLimitWeight"
            :totalLimitHeight="taskInfo.totalLimitHeight"
            :collectLimitHeight="taskInfo.collectLimitHeight"
            :totalLimitWide="taskInfo.totalLimitWide"
            :collectLimitWide="taskInfo.collectLimitWide"
          />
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
        <z-table v-loading="loading" :data="tableData" border>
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
              <z-tag type="primary" effect="plain" size="mini">
                {{ typeMap[Number(scope.row.type)] || '-' }}
              </z-tag>
            </template>
          </z-table-column>
          <z-table-column prop="address" label="位置信息" />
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

        <!-- 分页组件 -->
        <div class="pagination-wrapper">
          <z-pagination
            :current-page="currentPage"
            :page-size="pageSize"
            :total="total"
            :page-sizes="[10, 20, 50, 100]"
            layout="total, sizes, prev, pager, next, jumper"
            background
            @current-change="handleCurrentChange"
            @size-change="handleSizeChange"
          />
        </div>
      </z-card>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Component, Watch } from 'vue-property-decorator'
import ZMap from '@zto-maps/ZMap-X/dist/ZMap'
import { getTaskById, getCollectRecord, getCollectTrend } from '@/api/roadnet'
import { getToken } from '@/api/common'
import { getQueryParam } from '@/utils'
import LimitInfoCards from '@/views/road-test-task/components/LimitInfoCards.vue'
import TopStatsCards from '@/views/road-test-task/components/TopStatsCards.vue'
import { initDoughnutChart, initLineChart, filterType, getResultTagType, initMapTrack } from '.'

@Component({
  components: {
    LimitInfoCards,
    TopStatsCards
  }
})
export default class RoadTestTask extends Vue {
  taskInfo: any = {
    taskName: '潍坊-无锡班车线路测试任务',
    roadSection: '京沪高速/长深高速',
    mileage: 'K234+500 - K245+800',
    collectTime: '2024-12-31 03:30:25',
    roadLevel: '高速公路',

    planHour: '48 分钟', // 测试时长
    realHour: '48 分钟', // 测试标准时长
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

  activeTimeRange = '2' // 1=日，2=周，3=月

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

  typeFilters = [
    { text: '限速', value: 1 },
    { text: '限重', value: 2 },
    { text: '限高', value: 3 },
    { text: '限宽', value: 4 },
    { text: '禁行', value: 5 },
    { text: '施工', value: 6 }
  ]

  map: any = null

  mapIsLoad: boolean = false

  scope: any

  pageSize: number = 10

  currentPage: number = 1

  total: number = 0

  loading: boolean = false

  filterType = filterType

  getResultTagType = getResultTagType

  @Watch('activeTimeRange')
  onTimeRangeChange() {
    this.fetchTrendData()
  }

  mounted() {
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
  async fetchBusinessData() {
    // 任务列表
    // const res = await getTaskList()

    // 任务详情
    await this.initTaskInfo()

    // 数据采集趋势
    await this.fetchTrendData()

    // 数据采集记录
    await this.fetchTableData()
  }

  async fetchAccessToken(code: string) {
    const origin = window.location.origin
    const redirectUrl = encodeURIComponent(`${origin}/road-test-task`)
    const res = await getToken({ code, redirectUrl })
    if (res.data) {
      localStorage.setItem('accessToken', String(res.data.access_token))
      localStorage.setItem('expiredTime', String(res.data.expired_time))
      localStorage.setItem('refreshToken', String(res.data.refresh_token))
    }
  }

  // 任务详情
  async initTaskInfo() {
    const id = getQueryParam('id')
    try {
      const res = await getTaskById({ id })
      this.taskInfo = res || this.taskInfo
      const pieData = [
        { value: this.taskInfo.collectLimitSpeed ?? 0, name: '限速区域', itemStyle: { color: '#3B7CFF' } },
        { value: this.taskInfo.collectLimitWeight ?? 0, name: '限重区域', itemStyle: { color: '#4DC3FF' } },
        { value: this.taskInfo.collectLimitHeight ?? 0, name: '限高区域', itemStyle: { color: '#7B8B9C' } },
        { value: this.taskInfo.collectLimitWide ?? 0, name: '限宽区域', itemStyle: { color: '#3AC6A8' } },
        { value: this.taskInfo.collectLimitNoPass ?? 0, name: '禁止货车通行', itemStyle: { color: '#FF5B7F' } },
        { value: this.taskInfo.collectLimitConstruction ?? 0, name: '施工区域', itemStyle: { color: '#FFB44D' } }
      ]
      const total: number = this.taskInfo.testPoint ?? 0

      const geom: any = this.taskInfo.geom
        ? JSON.parse(this.taskInfo.geom as string)
        : { type: 'FeatureCollection', features: [] }
      this.$nextTick(() => {
        // 测试结果统计
        initDoughnutChart(this.$refs.doughnutChart as HTMLDivElement, pieData, total)

        // 地图轨迹展示
        if (this.mapIsLoad) {
          initMapTrack(this.map, geom)
        } else {
          this.map.on('load', () => {
            initMapTrack(this.map, geom)
          })
        }
      })
    } catch (error) {
      this.$message.error('获取任务信息失败')
    }
  }

  // 请求数据采集趋势
  async fetchTrendData() {
    // type: 1=日, 2=周, 3=月
    const res = await getCollectTrend({ type: this.activeTimeRange })
    // 确保数据不为 null，如果为 null 则使用默认数据
    const trendData = res || [
      { time: '2025-01', normalNum: 45, errorNum: 0 },
      { time: '2025-02', normalNum: 48, errorNum: 2 },
      { time: '2025-03', normalNum: 42, errorNum: 1 },
      { time: '2025-04', normalNum: 50, errorNum: 0 },
      { time: '2025-05', normalNum: 38, errorNum: 3 },
      { time: '2025-06', normalNum: 47, errorNum: 1 },
      { time: '2025-07', normalNum: 50, errorNum: 0 }
    ]
    this.$nextTick(() => {
      initLineChart(this.$refs.lineChart as HTMLDivElement, trendData as any[])
    })
  }

  // 请求数据采集记录
  async fetchTableData() {
    const id = getQueryParam('id')

    this.loading = true
    try {
      const res = await getCollectRecord({
        pageSize: this.pageSize,
        currentPage: this.currentPage,
        collectCode: id
      })
      // 确保数据不为 null，如果为 null 则使用空数组
      this.tableData = res?.list || []
      this.total = res?.total || res?.count || 0
    } catch (error) {
      this.$message.error('获取数据采集记录失败')
    } finally {
      this.loading = false
    }
  }

  // 处理页码变化
  handleCurrentChange(page: number) {
    this.currentPage = page
    this.fetchTableData()
  }

  // 处理每页条数变化
  handleSizeChange(size: number) {
    this.pageSize = size
    this.currentPage = 1 // 重置到第一页
    this.fetchTableData()
  }

  onExport() {
    // this.$message.success('导出功能待实现')
  }

  initMap() {
    this.map = new ZMap.Map({
      container: 'map',
      center: [103.7830633610281, 39.025726960645954],
      zoom: 3
    })
    this.map.addControl(new ZMap.FullscreenControl(), 'top-right')
    this.map.on('load', () => {
      this.mapIsLoad = true
    })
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
      .pagination-wrapper {
        margin-top: 16px;
        text-align: right;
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
