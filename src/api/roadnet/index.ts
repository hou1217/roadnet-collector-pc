import { get } from '@/utils/fetch'
import { getEnv } from '@zto/zmi'

export const getTaskList = async (params?: any) => {
  const res = await get(`${getEnv().serve}/collect/task/page`, { ...params })

  return res
}

export const getTaskById = async (params: any) => {
  const res = await get(`${getEnv().serve}/collect/task/queryById`, { ...params })
  return res
}

export const getCollectRecord = async (params: any) => {
  const res = await get(`${getEnv().serve}/collect/task/record`, { ...params })
  return res
}

export const getCollectTrend = async (params: any) => {
  const res = await get(`${getEnv().serve}/collect/trend`, { ...params })
  return res
}
