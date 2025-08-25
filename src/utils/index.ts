export const getQueryParam = (name: string) => {
  const match = window.location.search.match(new RegExp(`[?&]${name}=([^&]*)`))
  return match ? decodeURIComponent(match[1]) : null
}

/**
 * 获取只包含 id 参数的 URL
 * @returns string 清理后的 URL
 */
export function getUrlWithOnlyId(): string {
  const url = new URL(window.location.href)
  const id = url.searchParams.get('id')

  // 清空所有参数
  url.search = ''

  // 只保留 id 参数
  if (id) {
    url.searchParams.set('id', id)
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
