import { getToken } from '@/api/common'
import { getUrlWithOnlyId } from '.'

/**
 * 获取访问令牌
 * @param code 授权码
 * @param redirectUrl 重定向URL，默认为当前页面URL
 * @returns Promise<boolean> 是否成功获取令牌
 */
export const fetchAccessToken = async (code: string, redirectUrl?: string): Promise<boolean> => {
  if (!code) {
    console.error('code 参数为空')
    return false
  }
  try {
    // const accessToken = localStorage.getItem('accessToken')
    // if (accessToken) {
    //   return true
    // }
    const currentRedirectUrl = redirectUrl || encodeURIComponent(getUrlWithOnlyId())
    const res = await getToken({ code, redirectUrl: currentRedirectUrl })

    if (res?.data) {
      const { access_token: accessToken, expired_time: expiredTime, refresh_token: refreshToken } = res.data

      // 验证必要字段
      if (!accessToken || !expiredTime || !refreshToken) {
        console.error('响应数据缺少必要字段')
        return false
      }

      // 存储令牌信息
      localStorage.setItem('accessToken', String(accessToken))
      localStorage.setItem('expiredTime', String(expiredTime))
      localStorage.setItem('refreshToken', String(refreshToken))

      console.log('令牌获取成功')

      window.history.replaceState({}, '', getUrlWithOnlyId())
      return true
    }

    console.error('响应数据为空')
    return false
  } catch (error) {
    console.error('获取令牌失败')
    return false
  }
}

/**
 * 处理访问令牌获取
 * @param code 授权码
 * @returns Promise<boolean> 是否成功获取令牌
 */
export async function handleTokenFetch(code: string): Promise<boolean> {
  if (!code) {
    console.error('code 参数为空')
    return false
  }

  try {
    const success = await fetchAccessToken(code)
    if (!success) {
      console.error('令牌获取失败')
      return false
    }

    return true
  } catch (error) {
    console.error('获取令牌异常')
    return false
  }
}
