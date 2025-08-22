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
