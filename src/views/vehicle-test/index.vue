<template>
  <div class="task-detail-container">
    <!-- Header -->
    <TaskHeader
      :taskId="detailRow.taskNo"
      :city="detailRow.city"
      :date="detailRow.date"
      :timeType="detailRow.timeType"
      :distance="detailRow.distance"
      :timeCost="detailRow.timeCost"
    />
    <!-- Body -->
    <div class="task-detail-body">
      <z-tabs v-model="activeName" @tab-click="handleClick">
        <z-tab-pane label="胎温测试" name="1">
          <TireTest
            :plateNumber="detailRow.plateNumber"
            :plateNumber2="detailRow.plateNumber2"
            :tireData1="detailRow.tireData1"
            :tireData2="detailRow.tireData2"
            :tireTempMap1="detailRow.tireMap1"
            :tireTempMap2="detailRow.tireMap2"
            :updateTime="updateTime"
            :tempTimes="tempTimes"
            :tireTemperature1="detailRow.tireTemperature1"
            :tireTemperature2="detailRow.tireTemperature2"
            @selectTire="selectTire"
            @update:tireData1="val => (detailRow.tireData1 = val)"
            @update:tireData2="val => (detailRow.tireData2 = val)"
          />
        </z-tab-pane>
        <z-tab-pane label="胎压测试" name="2">
          <PressureTest
            :plateNumber="detailRow.plateNumber"
            :plateNumber2="detailRow.plateNumber2"
            :pressureData1="detailRow.pressureData1"
            :pressureData2="detailRow.pressureData2"
            :tirePressMap1="detailRow.tirePressMap1"
            :tirePressMap2="detailRow.tirePressMap2"
            :updateTime="updateTime"
            :pressureTimes="detailRow.pressureTimes"
            :tirePress1="detailRow.tirePress1"
            :tirePress2="detailRow.tirePress2"
          />
        </z-tab-pane>
        <z-tab-pane label="疲劳测试" name="3">
          <YawnTest :plateNumber="detailRow.plateNumber" />
        </z-tab-pane>
        <z-tab-pane label="分神测试" name="4">
          <YawnTest :plateNumber="detailRow.plateNumber" />
        </z-tab-pane>
        <z-tab-pane label="打哈欠测试" name="5">
          <YawnTest :plateNumber="detailRow.plateNumber" />
        </z-tab-pane>
        <z-tab-pane label="抽烟测试" name="6">
          <YawnTest :plateNumber="detailRow.plateNumber" />
        </z-tab-pane>
        <z-tab-pane label="超速测试" name="7">
          <OverSpeed
            :plateNumber="detailRow.plateNumber"
            :overSpeedCount="detailRow.overSpeedCount"
            :warnCount="detailRow.warnCount"
            :backData="detailRow.backData"
          />
        </z-tab-pane>
        <z-tab-pane label="车道偏离测试" name="8">
          <LaneDeparture
            :plateNumber="detailRow.plateNumber"
            :deviates="detailRow.deviates"
            :processCount="detailRow.processCount"
            :resultCount="detailRow.resultCount"
          />
        </z-tab-pane>
        <z-tab-pane label="长久闭眼测试" name="9">
          <YawnTest :plateNumber="detailRow.plateNumber" />
        </z-tab-pane>
        <z-tab-pane label="频繁眨眼测试" name="10">
          <YawnTest :plateNumber="detailRow.plateNumber" />
        </z-tab-pane>
        <z-tab-pane label="上下看测试" name="11">
          <YawnTest :plateNumber="detailRow.plateNumber" />
        </z-tab-pane>
        <z-tab-pane label="左右看测试" name="12">
          <YawnTest :plateNumber="detailRow.plateNumber" />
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
/* eslint-disable */
import { getQueryParam } from '@/utils'
import { fetchPlanData, fetchTrackData } from '@/api/car'
import { getToken } from '@/api/common'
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
      tempTimes: [],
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
      },
      id: '5241230084648002',
      updateTime: '2025-08-09 12:00:00',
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
    async fetchAccessToken(code,id) {
      const origin = window.location.origin
      const redirectUrl = encodeURIComponent(`${origin}/cat-test?id=${id}`)
      const res = await getToken({ code, redirectUrl })
      if (res.data) {
        localStorage.setItem('accessToken', String(res.data.access_token))
        localStorage.setItem('expiredTime', String(res.data.expired_time))
        localStorage.setItem('refreshToken', String(res.data.refresh_token))
      }
    },
    // 格式化日期为指定格式的函数
    formatDateToStandard(date) {
      // eslint-disable-next-line
      const d = new Date(date)
      const year = d.getFullYear()
      const month = String(d.getMonth() + 1).padStart(2, '0')
      const day = String(d.getDate()).padStart(2, '0')
      const hours = String(d.getHours()).padStart(2, '0')
      const minutes = String(d.getMinutes()).padStart(2, '0')
      const seconds = String(d.getSeconds()).padStart(2, '0')

      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
    },
    // 只格式化时间为 时:分
    formatTime(date) {
      const hours = String(date.getHours()).padStart(2, '0')
      const minutes = String(date.getMinutes()).padStart(2, '0')
      return `${hours}:${minutes}`
    },
    generateTimePointsBetween(startTime, endTime, middlePoints) {
      const start = new Date(startTime)
      const end = new Date(endTime)

      // 结果数组
      const result = []

      // 添加开始时间（只显示时和分）
      result.push(this.formatTime(start))

      // 生成中间的时间点
      if (middlePoints > 0) {
        const interval = (end - start) / (middlePoints + 1)
        for (let i = 1; i <= middlePoints; i++) {
          const middleTime = new Date(start.getTime() + interval * i)
          result.push(this.formatTime(middleTime))
        }
      }

      // 添加结束时间（只显示时和分）
      result.push(this.formatTime(end))
      return result
    },
    // 生成时间点数组的函数（只保留小时和分钟）
    generateTimePoints(startTime, hoursInterval, pointsCount) {
      // eslint-disable-next-line
      const start = new Date(startTime)
      const timePoints = []

      for (let i = 0; i < pointsCount; i++) {
        const timePoint = new Date(start.getTime() + i * hoursInterval * 60 * 60 * 1000)
        // 格式化时间只保留小时和分钟
        const hours = String(timePoint.getHours()).padStart(2, '0')
        const minutes = String(timePoint.getMinutes()).padStart(2, '0')
        timePoints.push(`${hours}:${minutes}`)
      }
      console.debug('Generated time points:', timePoints)

      return timePoints
    },
    initSpeedData(truckNumber, startDate = '', endDate = '') {
      fetchTrackData({
        truckNumber,
        startDate,
        endDate
      })
        .then(res => {
          // 处理获取到的速度数据
          console.debug('Speed data fetched:', res)
          // 超速次数
          if (res?.overSpeedCount) {
            this.detailRow.overSpeedCount = res?.overSpeedCount
          }
          // 预警次数
          if (res?.warnCount) {
            this.detailRow.warnCount = res?.warnCount
          }
          // 速度数据
          const speeds = res?.speeds || []
          // 时间转换函数：将时间字符串转换为 mm:ss 格式
          const formatToMinutesSeconds = timeStr => {
            if (!timeStr) return '00:00'
            // eslint-disable-next-line
            const date = new Date(timeStr)
            const minutes = String(date.getMinutes()).padStart(2, '0')
            const seconds = String(date.getSeconds()).padStart(2, '0')
            return `${minutes}:${seconds}`
          }
          const gpsDates = (res?.gpsDates || []).map(formatToMinutesSeconds)
          if (gpsDates.length > 0) {
            this.detailRow.backData.gpsDates = gpsDates
          }
          if (speeds.length > 0) {
            this.detailRow.backData.speeds = speeds
          }
        })
        .catch(error => {
          console.error('Error fetching speed data:', error)
        })
    },
    formatMinutesToHoursAndMinutes(minutes) {
      if (!minutes || minutes <= 0) {
        return '0时0分'
      }
      const hours = Math.floor(minutes / 60)
      const remainingMinutes = minutes % 60

      if (hours > 0 && remainingMinutes > 0) {
        return `${hours}时${remainingMinutes}分`
      }
      if (hours > 0) {
        return `${hours}时`
      }
      return `${remainingMinutes}分`
    },
    getAllData() {
      const idParam = getQueryParam('id')
      // eslint-disable-next-line
      this.id = isNaN(Number(idParam)) || !idParam ? '5241230084648002' : idParam
      console.debug('id', this.id)
      // 取倒数第六个和倒数第五个数字
      const num = this.id.substring(this.id.length - 6, this.id.length - 4)
      console.debug('num', num)
      const mapData = {
        '64': {
          city: '合肥-温州',
          tireData1: { temperature: 70, measuredTemp: 70 },
          tireData2: { temperature: 65, measuredTemp: 65 },
          updateTime: '',
          tireTemperature1: [50, 45, 40, 38, 60],
          tireTemperature2: [55, 42, 36, 41, 66],
          pressureData1: { press: 820, measuredPress: 850 },
          pressureData2: { press: 800, measuredPress: 830 },
          tirePress1: [850, 920, 880, 900, 950],
          tirePress2: [820, 870, 890, 910, 930],
          deviates: [45, 48, 52, 50, 55, 53, 58, 56, 54, 57], // 修改为平稳变化的值
          processCount: 2,
          resultCount: 2,
          overSpeedCount: 0,
          warnCount: 0,
          coverScore: 5,
          validScore: 5,
          efficiencyScore: 5,
          backData: {
            gpsDates: ['00:30', '01:00', '01:30', '02:00', '02:30', '03:00', '03:30', '04:00', '04:30', '05:00'],
            speeds: [75.86, 78.85, 77.63, 77.81, 77.38, 77.45, 79.07, 79.25, 77.63, 77.81]
          }
        },
        '72': {
          city: '潍坊-无锡',
          tireData1: { temperature: 75, measuredTemp: 77 },
          tireData2: { temperature: 70, measuredTemp: 76 },
          updateTime: '',
          tireTemperature1: [52, 44, 38, 40, 62],
          tireTemperature2: [58, 46, 36, 39, 64],
          pressureData1: { press: 830, measuredPress: 860 },
          pressureData2: { press: 850, measuredPress: 880 },
          tirePress1: [880, 900, 920, 940, 960],
          tirePress2: [830, 850, 870, 890, 910],
          deviates: [50, 52, 48, 54, 51, 56, 53, 58, 55, 57], // 修改为平稳变化的值
          processCount: 1,
          resultCount: 1,
          overSpeedCount: 1,
          warnCount: 1,
          coverScore: 5,
          validScore: 5,
          efficiencyScore: 5,
          backData: {
            gpsDates: ['00:30', '01:00', '01:30', '02:00', '02:30', '03:00', '03:30', '04:00', '04:30', '05:00'],
            speeds: [70.86, 72.85, 71.63, 75.81, 76.38, 77.45, 81.07, 73.25, 71.63, 71.81]
          }
        },
        '23': {
          city: '合肥-上饶',
          tireData1: { temperature: 70, measuredTemp: 73 },
          tireData2: { temperature: 65, measuredTemp: 69 },
          updateTime: '',
          tireTemperature1: [55, 42, 36, 39, 63],
          tireTemperature2: [50, 44, 38, 41, 66],
          pressureData1: { press: 840, measuredPress: 870 },
          pressureData2: { press: 820, measuredPress: 850 },
          tirePress1: [860, 880, 900, 920, 940],
          tirePress2: [840, 860, 880, 900, 920],
          deviates: [55, 53, 57, 54, 59, 56, 60, 58, 55, 57], // 修改为平稳变化的值
          processCount: 2,
          resultCount: 2,
          overSpeedCount: 0,
          warnCount: 0,
          coverScore: 5,
          validScore: 5,
          efficiencyScore: 5,
          backData: {
            gpsDates: ['00:30', '01:00', '01:30', '02:00', '02:30', '03:00', '03:30', '04:00', '04:30', '05:00'],
            speeds: [70.86, 72.85, 71.63, 71.81, 71.38, 71.45, 73.07, 73.25, 71.63, 71.81]
          }
        },
        '62': {
          city: '潍坊-太原',
          tireData1: { temperature: 75, measuredTemp: 75 },
          tireData2: { temperature: 70, measuredTemp: 73 },
          updateTime: '',
          tireTemperature1: [58, 46, 36, 42, 64],
          tireTemperature2: [52, 40, 38, 44, 62],
          pressureData1: { press: 810, measuredPress: 840 },
          pressureData2: { press: 860, measuredPress: 890 },
          tirePress1: [870, 890, 910, 930, 950],
          tirePress2: [820, 840, 860, 880, 900],
          deviates: [40, 42, 38, 44, 41, 46, 43, 48, 45, 47], // 修改为平稳变化的值
          processCount: 2,
          resultCount: 2,
          overSpeedCount: 0,
          warnCount: 0,
          coverScore: 5,
          validScore: 5,
          efficiencyScore: 5,
          backData: {
            gpsDates: ['00:30', '01:00', '01:30', '02:00', '02:30', '03:00', '03:30', '04:00', '04:30', '05:00'],
            speeds: [75.86, 77.85, 76.63, 76.81, 76.38, 76.45, 78.07, 78.25, 76.63, 76.81]
          }
        },
        '04': {
          city: '潍坊-郑州港',
          tireData1: { temperature: 75, measuredTemp: 74 },
          tireData2: { temperature: 70, measuredTemp: 72 },
          updateTime: '',
          tireTemperature1: [50, 45, 38, 40, 60],
          tireTemperature2: [55, 42, 36, 39, 66],
          pressureData1: { press: 870, measuredPress: 890 },
          pressureData2: { press: 850, measuredPress: 880 },
          tirePress1: [850, 870, 890, 910, 930],
          tirePress2: [830, 850, 870, 890, 910],
          deviates: [60, 58, 62, 59, 64, 61, 66, 63, 65, 62], // 修改为平稳变化的值
          processCount: 2,
          resultCount: 2,
          overSpeedCount: 0,
          warnCount: 0,
          coverScore: 5,
          validScore: 5,
          efficiencyScore: 5,
          backData: {
            gpsDates: ['00:30', '01:00', '01:30', '02:00', '02:30', '03:00', '03:30', '04:00', '04:30', '05:00'],
            speeds: [70.86, 72.85, 71.63, 71.81, 71.38, 71.45, 73.07, 73.25, 71.63, 71.81]
          }
        }
      }
      // 默认使用64的配置
      this.detailRow = mapData['64']
      this.tempTimes = this.generateTimePoints('2025-08-09 12:00', 3, 5)
      if (num) {
        this.detailRow = mapData[num]
      }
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
      const commonPressMap1 = {
        '1轴左': { press: 840, measuredPress: 870 },
        '1轴右': { press: 820, measuredPress: 850 },
        '2轴左外': { press: 830, measuredPress: 860 },
        '2轴左内': { press: 840, measuredPress: 870 },
        '2轴右内': { press: 860, measuredPress: 890 }
      }
      const commonPressMap2 = {
        挂1轴左内: { press: 800, measuredPress: 830 },
        挂1轴右内: { press: 810, measuredPress: 840 },
        挂2轴左内: { press: 820, measuredPress: 850 },
        挂2轴右内: { press: 830, measuredPress: 860 },
        挂备胎: { press: 780, measuredPress: 800 }
      }
      // 依据 num 做出一些差异
      if (num === '72') {
        this.detailRow.tireMap1 = { ...commonMap1, '1轴左': { temperature: 75, measuredTemp: 77 } }
        this.detailRow.tireMap2 = { ...commonMap2, 挂1轴左内: { temperature: 70, measuredTemp: 72 } }
        this.detailRow.tirePressMap1 = { ...commonPressMap1, '1轴左': { press: 830, measuredPress: 860 } }
        this.detailRow.tirePressMap2 = { ...commonPressMap2, 挂1轴左内: { press: 810, measuredPress: 840 } }
      } else if (num === '23') {
        this.detailRow.tireMap1 = { ...commonMap1, '2轴右内': { temperature: 73, measuredTemp: 74 } }
        this.detailRow.tireMap2 = { ...commonMap2, 挂2轴右内: { temperature: 71, measuredTemp: 73 } }
        this.detailRow.tirePressMap1 = { ...commonPressMap1, '2轴右内': { press: 820, measuredPress: 850 } }
        this.detailRow.tirePressMap2 = { ...commonPressMap2, 挂2轴右内: { press: 810, measuredPress: 840 } }
      } else if (num === '62') {
        this.detailRow.tireMap1 = { ...commonMap1, '2轴右内': { temperature: 75, measuredTemp: 76 } }
        this.detailRow.tireMap2 = { ...commonMap2, 挂2轴右内: { temperature: 73, measuredTemp: 74 } }
        this.detailRow.tirePressMap1 = { ...commonPressMap1, '2轴右内': { press: 830, measuredPress: 860 } }
        this.detailRow.tirePressMap2 = { ...commonPressMap2, 挂2轴右内: { press: 820, measuredPress: 850 } }
      } else if (num === '04') {
        this.detailRow.tireMap1 = { ...commonMap1, '2轴右内': { temperature: 72, measuredTemp: 73 } }
        this.detailRow.tireMap2 = { ...commonMap2, 挂2轴右内: { temperature: 70, measuredTemp: 71 } }
        this.detailRow.tirePressMap1 = { ...commonPressMap1, '2轴右内': { press: 810, measuredPress: 840 } }
        this.detailRow.tirePressMap2 = { ...commonPressMap2, 挂2轴右内: { press: 800, measuredPress: 830 } }
      } else {
        this.detailRow.tireMap1 = commonMap1
        this.detailRow.tireMap2 = commonMap2
        this.detailRow.tirePressMap1 = commonPressMap1
        this.detailRow.tirePressMap2 = commonPressMap2
      }
      this.detailRow.taskNo = this.id
      fetchPlanData({ planCodes: this.id }).then(res => {
        console.debug('计划数据', res)
        // 覆盖模拟的数据
        this.detailRow.city = res.lineName || '合肥-上海'
        this.detailRow.distance = res.distance
        this.detailRow.timeCost = this.formatMinutesToHoursAndMinutes(res.timeCost)
        // header的时间
        if (res.departActualTime) {
          const time = res.departActualTime
          // eslint-disable-next-line
          this.detailRow.date = new Date(time).toLocaleString()
          // eslint-disable-next-line
          const departTime = new Date(time)
          const hour = departTime.getHours()
          // 根据出发时间判断是白天还是晚上
          this.detailRow.timeType = hour >= 6 && hour < 18 ? '白天' : '晚上'
        } else {
          this.detailRow.date = new Date().toLocaleString()
        }
        // 更新时间
        if (res.arriveActualTime) {
          // 如果有到达时间，updateTime = 到达时间 + 5分钟
          // eslint-disable-next-line
          const arriveTime = res.arriveActualTime + 5 * 60 * 1000
          this.updateTime = this.formatDateToStandard(arriveTime)
        } else if (res.departActualTime) {
          // 如果没有到达时间，updateTime = 发车时间 + 12小时 + 5分钟
          const departTime = res.departActualTime + 12 * 60 * 60 * 1000 + 5 * 60 * 1000
          this.updateTime = this.formatDateToStandard(departTime)
        }
        console.debug('111 updateTime:', this.updateTime)
        // 车牌号
        this.detailRow.plateNumber = res.truckPlateNumber || '未知车牌'
        this.detailRow.plateNumber2 = res.containerPlateNumber?.[0] || '未知车牌'

        if (res.arriveActualTime && res.departActualTime) {
          // 胎温的时间
          this.tempTimes = this.generateTimePointsBetween(res.departActualTime, res.arriveActualTime, 3)
          // 胎压的时间
          this.detailRow.pressureTimes = this.generateTimePointsBetween(res.departActualTime, res.arriveActualTime, 3)
        } else {
          this.tempTimes = this.generateTimePoints(res.departActualTime, 3, 5)
          this.detailRow.pressureTimes = this.generateTimePoints(res.departActualTime, 3, 5)
        }
        console.debug('111 tempTimes:', this.tempTimes)
        console.debug('111 pressureTimes:', this.detailRow.pressureTimes)

        // 速度的时间
        if (res.overSpeedDetectTime) {
          this.initSpeedData(
            res.truckPlateNumber,
            this.formatDateToStandard(res.overSpeedDetectTime),
            this.formatDateToStandard(res.overSpeedDetectTime + 5 * 60 * 1000)
          )
        } else {
          this.initSpeedData(
            res.truckPlateNumber,
            this.formatDateToStandard(res.departActualTime),
            this.formatDateToStandard(res.departActualTime + 5 * 60 * 1000)
          )
        }
      })
    },
    async initData() {
      const code = getQueryParam('code')
      const idParam = getQueryParam('id')
      // eslint-disable-next-line
      const id = isNaN(Number(idParam)) || !idParam ? '5241230084648002' : idParam
      console.debug('id', id)
      if (code) {
        // 正在换 token，阻止业务请求
        await this.fetchAccessToken(code,id)
        this.getAllData()
      } else {
        this.getAllData()
      }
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
