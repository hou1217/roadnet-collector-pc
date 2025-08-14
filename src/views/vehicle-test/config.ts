/*
 * @Author: houyishuai
 * @Date: 2025-08-06 14:51:04
 * @LastEditors: houyishuai
 * @LastEditTime: 2025-08-14 14:25:06
 * @Description:
 */
const columns = [
  {
    label: '任务号',
    prop: 'taskNo'
  },
  {
    label: '线路名称',
    prop: 'routeName'
  },
  {
    label: '状态',
    prop: 'status'
  },
  {
    label: '计划发车时间',
    prop: 'startTime'
  },
  {
    label: '实际发车时间',
    prop: 'endTime'
  },
  {
    label: '始发站',
    prop: 'origin'
  },
  {
    label: '终点站',
    prop: 'destination'
  },
  {
    label: '站点数/公里数',
    prop: 'prop1'
  },
  {
    label: '主驾/副驾',
    prop: 'prop2'
  }
]

export default {
  columns
}
