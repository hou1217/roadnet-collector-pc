<template>
  <div class="task-detail-container">
    <!-- Header -->
    <TaskHeader :taskId="detailRow.taskNo" :city="detailRow.city" />
    <!-- Body -->
    <div class="task-detail-body">
      <z-tabs v-model="activeName" @tab-click="handleClick">
        <z-tab-pane label="胎温测试" name="1">
          <TireTest
            :tireData1="detailRow.tireData1"
            :tireData2="detailRow.tireData2"
            :tireTempMap1="detailRow.tireMap1"
            :tireTempMap2="detailRow.tireMap2"
            :updateTime="detailRow.updateTime"
            :tireTemperature1="detailRow.tireTemperature1"
            :tireTemperature2="detailRow.tireTemperature2"
            @selectTire="selectTire"
            @update:tireData1="val => (detailRow.tireData1 = val)"
            @update:tireData2="val => (detailRow.tireData2 = val)"
          />
        </z-tab-pane>
        <z-tab-pane label="胎压测试" name="2">
          <PressureTest
            :pressureData1="detailRow.pressureData1"
            :pressureData2="detailRow.pressureData2"
            :tirePress1="detailRow.tirePress1"
            :tirePress2="detailRow.tirePress2"
          />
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
          <LaneDeparture
            :deviates="detailRow.deviates"
            :processCount="detailRow.processCount"
            :resultCount="detailRow.resultCount"
          />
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
    <TaskFooter
      :coverScore="detailRow.coverScore"
      :efficiencyScore="detailRow.efficiencyScore"
      :validScore="detailRow.validScore"
    />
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
      },
      // 胎温数据
      tireData: {
        '1轴左': { temperature: 70, measuredTemp: 72 },
        '1轴右': { temperature: 70, measuredTemp: 72 },
        '2轴左外': { temperature: 70, measuredTemp: 72 },
        '2轴左内': { temperature: 70, measuredTemp: 72 },
        '2轴右内': { temperature: 70, measuredTemp: 72 },
        '2轴右外': { temperature: 70, measuredTemp: 72 },
        挂1轴左内: { temperature: 70, measuredTemp: 72 },
        挂1轴右内: { temperature: 70, measuredTemp: 72 },
        挂2轴左内: { temperature: 70, measuredTemp: 72 },
        挂2轴右内: { temperature: 70, measuredTemp: 72 },
        挂备胎: { temperature: 70, measuredTemp: 72 }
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
          tireTemperature1: [50, 45, 40, 38, 60],
          tireTemperature2: [55, 42, 36, 41, 66],
          pressureData1: { press: 820, measuredPress: 850 },
          pressureData2: { press: 800, measuredPress: 830 },
          tirePress1: [850, 920, 880, 900, 950],
          tirePress2: [820, 870, 890, 910, 930],
          deviates: [45, 48, 52, 50, 55, 53, 58, 56, 54, 57], // 修改为平稳变化的值
          processCount: 2,
          resultCount: 2,
          coverScore: 5,
          validScore: 5,
          efficiencyScore: 5
        },
        '72': {
          city: '潍坊-无锡',
          tireData1: { temperature: 75, measuredTemp: 77 },
          tireData2: { temperature: 70, measuredTemp: 76 },
          updateTime: '2025-08-09 12:01',
          tireTemperature1: [52, 44, 38, 40, 62],
          tireTemperature2: [58, 46, 36, 39, 64],
          pressureData1: { press: 830, measuredPress: 860 },
          pressureData2: { press: 850, measuredPress: 880 },
          tirePress1: [880, 900, 920, 940, 960],
          tirePress2: [830, 850, 870, 890, 910],
          deviates: [50, 52, 48, 54, 51, 56, 53, 58, 55, 57], // 修改为平稳变化的值
          processCount: 2,
          resultCount: 2,
          coverScore: 5,
          validScore: 5,
          efficiencyScore: 5
        },
        '23': {
          city: '合肥-上饶',
          tireData1: { temperature: 70, measuredTemp: 73 },
          tireData2: { temperature: 65, measuredTemp: 69 },
          updateTime: '2025-08-09 12:01',
          tireTemperature1: [55, 42, 36, 39, 63],
          tireTemperature2: [50, 44, 38, 41, 66],
          pressureData1: { press: 840, measuredPress: 870 },
          pressureData2: { press: 820, measuredPress: 850 },
          tirePress1: [860, 880, 900, 920, 940],
          tirePress2: [840, 860, 880, 900, 920],
          deviates: [55, 53, 57, 54, 59, 56, 60, 58, 55, 57], // 修改为平稳变化的值
          processCount: 2,
          resultCount: 2,
          coverScore: 5,
          validScore: 5,
          efficiencyScore: 5
        },
        '62': {
          city: '潍坊-太原',
          tireData1: { temperature: 75, measuredTemp: 75 },
          tireData2: { temperature: 70, measuredTemp: 73 },
          updateTime: '2025-08-09 12:01',
          tireTemperature1: [58, 46, 36, 42, 64],
          tireTemperature2: [52, 40, 38, 44, 62],
          pressureData1: { press: 810, measuredPress: 840 },
          pressureData2: { press: 860, measuredPress: 890 },
          tirePress1: [870, 890, 910, 930, 950],
          tirePress2: [820, 840, 860, 880, 900],
          deviates: [40, 42, 38, 44, 41, 46, 43, 48, 45, 47], // 修改为平稳变化的值
          processCount: 2,
          resultCount: 2,
          coverScore: 5,
          validScore: 5,
          efficiencyScore: 5
        },
        '04': {
          city: '潍坊-郑州港',
          tireData1: { temperature: 75, measuredTemp: 74 },
          tireData2: { temperature: 70, measuredTemp: 72 },
          updateTime: '2025-08-09 12:01',
          tireTemperature1: [50, 45, 38, 40, 60],
          tireTemperature2: [55, 42, 36, 39, 66],
          pressureData1: { press: 870, measuredPress: 890 },
          pressureData2: { press: 850, measuredPress: 880 },
          tirePress1: [850, 870, 890, 910, 930],
          tirePress2: [830, 850, 870, 890, 910],
          deviates: [60, 58, 62, 59, 64, 61, 66, 63, 65, 62], // 修改为平稳变化的值
          processCount: 2,
          resultCount: 2,
          coverScore: 5,
          validScore: 5,
          efficiencyScore: 5
        }
      }
      this.detailRow = mapData[num]
      // 根据 id 构造不同的轮胎温度映射，传给子组件
      const commonMap1 = {
        '1轴左': { temperature: 70, measuredTemp: 72 },
        '1轴右': { temperature: 69, measuredTemp: 70 },
        '2轴左外': { temperature: 66, measuredTemp: 67 },
        '2轴左内': { temperature: 68, measuredTemp: 69 },
        '2轴右内': { temperature: 71, measuredTemp: 72 },
        '2轴右外': { temperature: 65, measuredTemp: 66 }
      }
      const commonMap2 = {
        挂1轴左内: { temperature: 65, measuredTemp: 66 },
        挂1轴右内: { temperature: 64, measuredTemp: 65 },
        挂2轴左内: { temperature: 67, measuredTemp: 68 },
        挂2轴右内: { temperature: 69, measuredTemp: 70 },
        挂备胎: { temperature: 60, measuredTemp: 61 }
      }
      // 依据 num 做出一些差异
      if (num === '72') {
        this.detailRow.tireMap1 = { ...commonMap1, '1轴左': { temperature: 75, measuredTemp: 77 } }
        this.detailRow.tireMap2 = { ...commonMap2, 挂1轴左内: { temperature: 70, measuredTemp: 72 } }
      } else if (num === '64') {
        this.detailRow.tireMap1 = { ...commonMap1, '2轴右内': { temperature: 73, measuredTemp: 74 } }
        this.detailRow.tireMap2 = { ...commonMap2, 挂2轴右内: { temperature: 71, measuredTemp: 73 } }
      } else {
        this.detailRow.tireMap1 = commonMap1
        this.detailRow.tireMap2 = commonMap2
      }
      this.detailRow.taskNo = id
    },
    handleClick(tab, event) {
      console.log(tab, event)
    },
    selectTire(payload) {
      // payload: { position: 'head'|'trailer', tire: string, temperature, measuredTemp }
      console.debug('选中的轮胎数据：', payload)
      if (!payload) return
      const { position, temperature, measuredTemp } = payload
      if (position === 'head') {
        this.detailRow.tireData1 = { temperature, measuredTemp }
      } else if (position === 'trailer') {
        this.detailRow.tireData2 = { temperature, measuredTemp }
      }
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
<style lang="scss">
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
