import { get } from '@/utils/fetch'
import { getEnv, request } from '@zto/zmi'

import type { RequestConfig } from '@zto/zmi'

export const getToken = async (params: Record<string, any>) => {
  const res = await request.get(`${getEnv().serve}/collect/getToken`, {
    params,
    headers: {
      'x-dubbo-tag': 'ztdtkfptv1776fat'
    }
  } as RequestConfig)
  return res
}

export const refreshToken = async (params: any) => {
  const res = await request.get(`${getEnv().serve}/collect/refreshToken`, {
    params,
    headers: {
      'x-dubbo-tag': 'ztdtkfptv1776fat'
    }
  } as RequestConfig)
  return res
}