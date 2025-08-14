/*
 * @Author: houyishuai
 * @Date: 2025-08-06 14:51:04
 * @LastEditors: houyishuai
 * @LastEditTime: 2025-08-14 13:09:27
 * @Description:
 */
const columns = [
  {
    label: '任务号',
    prop: 'nodeCode'
  },
  {
    label: '线路名称',
    prop: 'nodeName'
  },
  {
    label: '状态',
    prop: 'isDeleted'
  },
  {
    label: '计划发车时间',
    prop: 'nodeUseStatus'
  },
  {
    label: '实际发车时间',
    prop: 'scopeName'
  },
  {
    label: '始发站',
    prop: 'parkName'
  },
  {
    label: '终点站',
    prop: 'buildingName'
  },
  {
    label: '站点数/公里数',
    prop: 'floorName'
  },
  {
    label: '主驾/副驾',
    prop: 'areaName'
  }
]

export default {
  columns
}
