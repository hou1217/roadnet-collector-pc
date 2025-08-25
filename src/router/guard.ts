import { getRouter } from '@zto/zmi'
import { handleTokenFetch } from '@/utils/auth'
import { redirectLogin } from '@/utils/fetch'
import { validateRouteParams } from '@/utils'

/**
 * 全局路由守卫
 * 处理路由参数验证和访问令牌获取
 * @param to 目标路由对象
 * @returns Promise<boolean> 是否允许继续
 */
export async function globalRouteGuard(to?: any): Promise<boolean> {
  debugger
  try {
    // 优先使用传入的 to 参数，如果没有则使用 getRoute()
    const route = to || getRouter().currentRoute

    // 调试信息
    console.log(
      `路由信息: ${JSON.stringify({
        path: route?.path,
        query: route?.query,
        params: route?.params
      })}`
    )

    if (!route?.query) {
      // 如果没有查询参数，允许继续（可能是直接访问页面）
      console.error('没有查询参数，允许继续')
      return true
    }

    // 验证路由参数
    if (!validateRouteParams(route.query)) {
      return false
    }

    // 提取路由参数
    const { code: routeCode } = route.query
    const code = (routeCode as string) || ''

    // 处理访问令牌获取
    if (code) {
      const tokenSuccess = await handleTokenFetch(code)
      if (!tokenSuccess) {
        console.error('获取访问令牌失败，code码失效')
        redirectLogin()
        return false
      }
    }

    return true
  } catch (error) {
    console.error('路由守卫执行失败')
    return false
  }
}

/**
 * 获取路由参数
 * @param route 路由对象，如果不传则使用 getRoute()
 * @returns 包含 code、id 和 mileage 的对象
 */
export function getRouteParams(route?: any): { code: string; id: string; mileage: number } {
  const currentRoute = route || getRouter().currentRoute
  const { code: routeCode, id: routeId, mileage: routeMileage } = currentRoute?.query || {}

  return {
    code: (routeCode as string) || '',
    id: (routeId as string) || '',
    mileage: (routeMileage as number) || 0
  }
}
