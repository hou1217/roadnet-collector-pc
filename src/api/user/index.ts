/* eslint-disable camelcase */
import { request, getEnv } from '@zto/zmi'

export interface User {
  user_id: number
  permissions: string[]
  menus: any[]
}

export const getUserInfo = async () => {
  const res = await request.get<User>(`${getEnv().serve}/getUserInfo`)
  return res
}
