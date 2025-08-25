/*
 * @Author: houyishuai
 * @Date: 2025-08-25 14:36:48
 * @LastEditors: houyishuai
 * @LastEditTime: 2025-08-25 15:09:01
 * @Description:
 */
export const getQueryParam = (name: string) => {
  const match = window.location.search.match(new RegExp(`[?&]${name}=([^&]*)`))
  return match ? decodeURIComponent(match[1]) : null
}

/**
 * 获取包含 id mileage等参数的 URL
 * @returns string 清理后的 URL
 */
export function getUrlParams(): string {
  const url = new URL(window.location.href)
  const id = url.searchParams.get('id')
  const mileage = url.searchParams.get('mileage')

  // 清空所有参数
  url.search = ''

  // 只保留 id 参数
  if (id) {
    url.searchParams.set('id', id)
  }
  if (mileage) {
    url.searchParams.set('mileage', mileage)
  }

  return url.toString()
}

// 验证路由参数
export const validateRouteParams = (query: any): boolean => {
  const { id: routeId } = query

  if (!routeId) {
    console.error('缺少必要的任务ID参数')
    return false
  }

  return true
}
