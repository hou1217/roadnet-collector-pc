import { post } from '@/utils/fetch'
import { getEnv } from '@zto/zmi'

export const getTaskById = async (params: any) => {
  console.log(getEnv().serve)
  const res = await post(`${getEnv().serve}/collect/task/queryById`, params)
  return res
}
