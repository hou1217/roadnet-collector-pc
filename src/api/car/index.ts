/*
 * @Author: houyishuai
 * @Date: 2025-08-21 13:14:58
 * @LastEditors: houyishuai
 * @LastEditTime: 2025-08-21 13:58:45
 * @Description:
 */
import { get } from '@/utils/fetch'
import { getEnv } from '@zto/zmi'

// 获取车辆基础数据
export const fetchPlanData = async (params?: any) => {
  const res = await get(`${getEnv().serve}/transport/plan`, { ...params })
  // const res = await get(`/api/transport/plan`, { ...params })
  return res
}

// 获取车辆速度数据
export const fetchTrackData = async (params: any) => {
  const res = await get(`${getEnv().serve}/truck/segment/track`, { ...params })
  // const res = await get(`/truck/segment/track`, { ...params })
  return res
}
