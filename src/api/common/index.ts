import { get } from '@/utils/fetch'
import { getEnv } from '@zto/zmi'

import type { RequestConfig } from '@zto/zmi'

export const getToken = async (params: Record<string, any>) => {
  const res = await get(`${getEnv().serve}/collect/getToken`, {
    ...params,
    
  } as RequestConfig)
  return res
}

export const refreshToken = async (params: any) => {
  const res = await get(`${getEnv().serve}/collect/refreshToken`, {
    ...params,
  } as RequestConfig)
  return res
}