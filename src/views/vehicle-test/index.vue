<template>
  <div class="task-detail-container">
    <!-- Header -->
    <TaskHeader :taskId="detailRow.taskNo" :city="detailRow.city" />
    <!-- Body -->
    <div class="task-detail-body">
      <z-tabs v-model="activeName" @tab-click="handleClick">
        <z-tab-pane label="胎温测试" name="1">
          <TireTest :tireData1="detailRow.tireData1" :tireData2="detailRow.tireData2" />
        </z-tab-pane>
        <z-tab-pane label="胎压测试" name="2">
          <PressureTest />
        </z-tab-pane>
        <z-tab-pane label="疲劳测试" name="3">
          <YawnTest />
        </z-tab-pane>
        <z-tab-pane label="分神测试" name="4">
          <YawnTest />
        </z-tab-pane>
        <z-tab-pane label="打哈欠测试" name="5">
          <YawnTest />
        </z-tab-pane>
        <z-tab-pane label="抽烟测试" name="6">
          <YawnTest />
        </z-tab-pane>
        <z-tab-pane label="超速测试" name="7">
          <OverSpeed />
        </z-tab-pane>
        <z-tab-pane label="车道偏离测试" name="8">
          <LaneDeparture :processCount="detailRow.processCount" />
        </z-tab-pane>
        <z-tab-pane label="长久闭眼测试" name="9">
          <YawnTest />
        </z-tab-pane>
        <z-tab-pane label="频繁眨眼测试" name="10">
          <YawnTest />
        </z-tab-pane>
        <z-tab-pane label="上下看测试" name="11">
          <YawnTest />
        </z-tab-pane>
        <z-tab-pane label="左右看测试" name="12">
          <YawnTest />
        </z-tab-pane>
      </z-tabs>
    </div>
    <!-- Footer -->
    <TaskFooter />
  </div>
</template>
<script>
import { getQueryParam } from '@/utils'
import Config from './config'
import TaskHeader from './components/taskHeader'
import TireTest from './components/tireTest'
import PressureTest from './components/pressureTest'
import YawnTest from './components/yawnTest'
import TaskFooter from './components/taskFooter'
import OverSpeed from './components/overSpeed'
import LaneDeparture from './components/laneDeparture'

export default {
  name: 'VehicleTest',
  components: { TaskHeader, TireTest, PressureTest, YawnTest, TaskFooter, OverSpeed, LaneDeparture },
  data() {
    return {
      detailRow: {},
      defaultEditList: [],
      tableData: [],
      selectionData: [],
      locationList: [],
      activeName: '1',
      currentRow: {},
      columns: Config.columns,
      formData: {
        pageSize: 20,
        pageNum: 1,
        nodeName: '',
        nodeCode: '',
        siteCode: '',
        typeId: '',
        typeIdList: [],
        areaId: null,
        floorId: null,
        buildingId: null,
        parkId: null,
        scopeCodeData: {},
        scopeCode: '',
        scopeType: null,
        isDeleted: 0,
        nodeUseStatus: null
      },
      drawer: false,

      direction: 'rtl',
      reconfirmOptions: {
        title: '是否确认关闭弹窗？'
      }
    }
  },
  computed: {
    formConfig() {
      return [
        {
          label: '任务号',
          prop: 'taskNo',
          itemType: 'input',
          type: 'textarea',
          rowSpan: 2,
          rows: 3
        },
        {
          label: '日期',
          prop: 'startTime',
          toProp: 'endTime',
          itemType: 'dateRange'
        },
        {
          label: '状态',
          prop: 'status',
          itemType: 'select',
          clearable: true,
          options: [
            { label: '未完成', value: 0 },
            { label: '已完成', value: 1 }
          ]
        },
        {
          label: '线路名称',
          prop: 'routeName',
          itemType: 'select',
          clearable: true,
          options: [
            { label: '上海-北京', value: 0 },
            { label: '北京-上海', value: 1 }
          ]
        },
        {
          label: '司机姓名',
          prop: 'diverName',
          itemType: 'input'
        }
      ]
    }
  },
  created() {
    this.initData()
  },
  methods: {
    initData() {
      const id = getQueryParam('id')
      console.debug(id)
      // 取倒数第六个和倒数第五个数字
      const num = id.substring(id.length - 6, id.length - 4)
      console.debug(num)
      const mapData = {
        '64': {
          city: '合肥-温州',
          tireData1: { temperature: 70, measuredTemp: 70 },
          tireData2: { temperature: 65, measuredTemp: 65 },
          updateTime: '2025-08-09 12:01',
          tireTemperature1: [50, 35, 30, 30, 60],
          tireTemperature2: [50, 35, 30, 30, 60],
          pressureData1: { press: 700, measuredPress: 700 },
          pressureData2: { press: 650, measuredPress: 680 },
          processCount: 2,
          resultCount: 2
        },
        '72': {
          city: '潍坊-无锡',
          tireData1: { temperature: 75, measuredTemp: 78 },
          tireData2: { temperature: 70, measuredTemp: 73 },
          updateTime: '2025-08-09 12:01',
          tireTemperature1: [50, 35, 30, 30, 60],
          tireTemperature2: [50, 35, 30, 30, 60],
          pressureData1: { press: 650, measuredPress: 680 },
          pressureData2: { press: 700, measuredPress: 720 },
          processCount: 2,
          resultCount: 2
        },
        '23': {
          city: '合肥-上饶',
          tireData1: { temperature: 70, measuredTemp: 73 },
          tireData2: { temperature: 65, measuredTemp: 68 },
          updateTime: '2025-08-09 12:01',
          tireTemperature1: [50, 35, 30, 30, 60],
          tireTemperature2: [50, 35, 30, 30, 60],
          pressureData1: { press: 700, measuredPress: 720 },
          pressureData2: { press: 650, measuredPress: 680 },
          processCount: 2,
          resultCount: 2
        },
        '62': {
          city: '潍坊-太原',
          tireData1: { temperature: 75, measuredTemp: 78 },
          tireData2: { temperature: 70, measuredTemp: 73 },
          updateTime: '2025-08-09 12:01',
          tireTemperature1: [50, 35, 30, 30, 60],
          tireTemperature2: [50, 35, 30, 30, 60],
          pressureData1: { press: 650, measuredPress: 680 },
          pressureData2: { press: 700, measuredPress: 720 },
          processCount: 2,
          resultCount: 2
        },
        '04': {
          city: '潍坊-郑州港',
          tireData1: { temperature: 75, measuredTemp: 78 },
          tireData2: { temperature: 70, measuredTemp: 73 },
          updateTime: '2025-08-09 12:01',
          tireTemperature1: [50, 35, 30, 30, 60],
          tireTemperature2: [50, 35, 30, 30, 60],
          pressureData1: { press: 700, measuredPress: 720 },
          pressureData2: { press: 700, measuredPress: 720 },
          processCount: 2,
          resultCount: 2
        }
      }
      this.detailRow = mapData[num]
      this.detailRow.taskNo = id
    },
    handleClick(tab, event) {
      console.log(tab, event)
    }
  }
}
</script>
<style scoped lang="scss">
.task-detail-container {
  height: 100%;
  overflow-y: auto;
  .label {
    color: #606266;
    font-size: 14px;
  }
  .z-row {
    color: #303133;
  }
  .task-detail-body {
    padding: 20px;
  }
}
</style>
<!-- 公共样式 -->
<style>
.task-detail-container {
  .stat-title {
    color: #303133;
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 10px;
  }
  .z-tabs {
    height: auto !important;
  }
}
</style>
