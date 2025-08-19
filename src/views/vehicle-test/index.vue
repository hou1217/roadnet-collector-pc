<template>
  <div class="task-detail-container">
    <!-- Header -->
    <TaskHeader :taskId="detailRow.taskNo" />
    <!-- Body -->
    <div class="task-detail-body">
      <z-tabs v-model="activeName" @tab-click="handleClick">
        <z-tab-pane label="胎温测试" name="first">
          <TireTest />
        </z-tab-pane>
        <z-tab-pane label="打哈欠测试" name="second">
          <YawnTest />
        </z-tab-pane>
        <z-tab-pane label="超速测试" name="third">
          <OverSpeed />
        </z-tab-pane>
        <z-tab-pane label="车道偏离测试" name="fourth">
          <LaneDeparture />
        </z-tab-pane>
      </z-tabs>
    </div>
    <!-- Footer -->
    <TaskFooter />
  </div>
</template>
<script>
import Config from './config'
import TaskHeader from './components/taskHeader'
import TireTest from './components/tireTest'
import YawnTest from './components/yawnTest'
import TaskFooter from './components/taskFooter'
import OverSpeed from './components/overSpeed'
import LaneDeparture from './components/laneDeparture'

export default {
  name: 'VehicleTest',
  components: { TaskHeader, TireTest, YawnTest, TaskFooter, OverSpeed, LaneDeparture },
  data() {
    return {
      detailRow: {},
      defaultEditList: [],
      tableData: [],
      selectionData: [],
      locationList: [],
      activeName: 'first',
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
  mounted() {
    this.queryList(true)
  },
  methods: {
    handleClick(tab, event) {
      console.log(tab, event)
    },
    handleCancel() {
      console.log('二次取消')
      this.drawer = false
    },

    showDetail(row) {
      this.drawer = true
      this.detailRow = row
    },

    changeCurrentRow(row) {
      this.currentRow = row
    },

    async queryParkDataLink() {
      const data = await queryParkDataLink({
        centerNo: this.formData.scopeCodeData.centerNo || ''
      })
      this.locationList = data.map(item => {
        const sub = item.sub.filter(i => i.areaType === 20)
        return {
          ...item,
          sub
        }
      })
    },
    queryList(isReset) {
      this.$refs.sTable.fetchData(isReset)
    },
    async tableAjax() {
      const data = await new Promise(resolve => {
        setTimeout(() => {
          resolve([
            {
              taskNo: '3241202195270510',
              routeName: '上海-北京',
              status: '已完成',
              startTime: '2025-08-13 13:12:34',
              endTime: '2025-08-13 13:12:34',
              origin: '上海转运中心',
              destination: '北京转运中心',
              prop1: '2个/900公里',
              prop2: '侯帅/张松'
            },
            {
              taskNo: '3241202195270511',
              routeName: '上海-北京',
              status: '已完成',
              startTime: '2025-08-13 13:12:34',
              endTime: '2025-08-13 13:12:34',
              origin: '上海转运中心',
              destination: '北京转运中心',
              prop1: '2个/900公里',
              prop2: '侯帅/张松'
            },
            {
              taskNo: '3241202195270512',
              routeName: '上海-北京',
              status: '已完成',
              startTime: '2025-08-13 13:12:34',
              endTime: '2025-08-13 13:12:34',
              origin: '上海转运中心',
              destination: '北京转运中心',
              prop1: '2个/900公里',
              prop2: '侯帅/张松'
            },
            {
              taskNo: '3241202195270513',
              routeName: '上海-北京',
              status: '已完成',
              startTime: '2025-08-13 13:12:34',
              endTime: '2025-08-13 13:12:34',
              origin: '上海转运中心',
              destination: '北京转运中心',
              prop1: '2个/900公里',
              prop2: '侯帅/张松'
            },
            {
              taskNo: '3241202195270514',
              routeName: '上海-北京',
              status: '已完成',
              startTime: '2025-08-13 13:12:34',
              endTime: '2025-08-13 13:12:34',
              origin: '上海转运中心',
              destination: '北京转运中心',
              prop1: '2个/900公里',
              prop2: '侯帅/张松'
            },
            {
              taskNo: '3241202195270515',
              routeName: '上海-北京',
              status: '已完成',
              startTime: '2025-08-13 13:12:34',
              endTime: '2025-08-13 13:12:34',
              origin: '上海转运中心',
              destination: '北京转运中心',
              prop1: '2个/900公里',
              prop2: '侯帅/张松'
            },
            {
              taskNo: '3241202195270516',
              routeName: '上海-北京',
              status: '已完成',
              startTime: '2025-08-13 13:12:34',
              endTime: '2025-08-13 13:12:34',
              origin: '上海转运中心',
              destination: '北京转运中心',
              prop1: '2个/900公里',
              prop2: '侯帅/张松'
            },
            {
              taskNo: '3241202195270517',
              routeName: '上海-北京',
              status: '已完成',
              startTime: '2025-08-13 13:12:34',
              endTime: '2025-08-13 13:12:34',
              origin: '上海转运中心',
              destination: '北京转运中心',
              prop1: '2个/900公里',
              prop2: '侯帅/张松'
            },
            {
              taskNo: '3241202195270518',
              routeName: '上海-北京',
              status: '已完成',
              startTime: '2025-08-13 13:12:34',
              endTime: '2025-08-13 13:12:34',
              origin: '上海转运中心',
              destination: '北京转运中心',
              prop1: '2个/900公里',
              prop2: '侯帅/张松'
            },
            {
              taskNo: '3241202195270519',
              routeName: '上海-北京',
              status: '已完成',
              startTime: '2025-08-13 13:12:34',
              endTime: '2025-08-13 13:12:34',
              origin: '上海转运中心',
              destination: '北京转运中心',
              prop1: '2个/900公里',
              prop2: '侯帅/张松'
            }
          ])
        }, 500)
      })
      return {
        rows: data,
        total: 10
      }
    },
    exportAll() {
      exportAllNodePosition().then(res => {
        this.$message.success(res)
      })
    },
    handleSelectionChange(val) {
      this.selectionData = val
      console.log(val)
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
