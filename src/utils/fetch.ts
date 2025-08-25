import { getEnv } from '@zto/zmi'
import { refreshToken } from '@/api/common'
import { getUrlWithOnlyId } from '.'

const errorCallBack = (message: string) => {
  console.log(`${message || '接口传参错误'}`) // 正式使用时使用$message提示
}

let isRedirecting = false
// 跳转一账通登录页
export function redirectLogin() {
  if (isRedirecting) return
  isRedirecting = true
  const authUrl = `${getEnv().authServe}`
  const redirectUrl = encodeURIComponent(getUrlWithOnlyId())
  const loginUrl = `${authUrl}?app_id=${getEnv().appId}&redirect_url=${redirectUrl}`
  location.href = loginUrl
}

// 检查并刷新token
let isRefreshing = false
async function checkAndRefreshToken() {
  const expiredTime = localStorage.getItem('expiredTime')
  const refreshTokenStr = localStorage.getItem('refreshToken')
  if (expiredTime && refreshTokenStr) {
    const now = new Date().getTime()
    const expired = new Date(expiredTime).getTime()
    if (now > expired && !isRefreshing) {
      isRefreshing = true
      try {
        const res = await refreshToken({ refreshToken: refreshTokenStr })
        if (res.data) {
          localStorage.setItem('accessToken', String(res.data.access_token))
          localStorage.setItem('expiredTime', String(res.data.expired_time))
          localStorage.setItem('refreshToken', String(res.data.refresh_token))
          return
        }
        if (res.error_code === 'refresh_token_err') {
          redirectLogin()
        }
      } catch (error) {
        redirectLogin()
      } finally {
        isRefreshing = false
      }
    }
  }
}

async function request(method: string, path: string, data: any, config = {}, type = 'json', timeout = 20000) {
  if (!isValidRequest(method, path, data, config, type)) {
    errorCallBack('Invalid request parameters')
    return
  }

  await checkAndRefreshToken()

  function buildInitConfig(method: string, data: any, config: any, signal: AbortSignal, type: string) {
    const headers: HeadersInit = {
      'Content-Type': type === 'json' ? 'application/json' : 'application/json',
      'x-iam-token': localStorage.getItem('accessToken') || '',
      ...config.headers,
      'x-dubbo-tag': 'ztdtkfptv1782fat'
    }
    const body = method.toLowerCase() !== 'get' ? JSON.stringify(data) : undefined

    return {
      method,
      headers,
      signal,
      body,
      ...config
    }
  }

  async function handleResponse(response: Response, initConfig: any, url: any) {
    if (!response.ok) {
      throw new Error('Network response was not ok')
    }

    const res = await response.json()
    const statusCode = res?.statusCode
    const status = res?.status
    const message = res?.message || ''

    if (statusCode === 'S208' && !status) {
      if (message === 'Token不能为空') {
        redirectLogin()
      } else {
        console.error(message)
        // 提示信息
      }
    }

    return res
  }

  const controller = new AbortController()
  const url = buildUrl(path, data, method)
  const initConfig: any = buildInitConfig(method, data, config, controller.signal, type)
  const id = setTimeout(() => controller.abort(), timeout)

  try {
    const response = await fetch(url, initConfig as RequestInit)
    clearTimeout(id)
    const res = await handleResponse(response, initConfig, url)
    return res.result
  } catch (error) {
    errorCallBack('Something went wrong on API server!')
    throw new Error('Something went wrong on API server!')
  }
}

function isValidRequest(method: string, path: string, data: any, config: any, type: string): boolean {
  return (
    typeof method === 'string' &&
    ['get', 'post', 'delete', 'put'].includes(method) &&
    typeof path === 'string' &&
    (data === undefined || typeof data === 'object') &&
    typeof config === 'object' &&
    typeof type === 'string'
  )
}

function buildUrl(path: string, data: any, method: string): string {
  let url = path

  if (method.toLowerCase() === 'get' && data) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    Object.keys(data).forEach(item => {
      if (data[item] === undefined) {
        data[item] = ''
      }
    })
    const params = new URLSearchParams(
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      Object.keys(data).reduce((acc, key) => {
        acc[key] = data[key] !== undefined && data[key] !== null ? String(data[key]) : ''
        return acc
      }, {} as Record<string, string>)
    ).toString()
    url += `${url.includes('?') ? '&' : '?'}${params}`
  }
  return url
}

export function get(path: string, params?: any, options: any = { type: 'json' }) {
  const config = options.config || {}
  const type: string = typeof options.type === 'string' ? options.type : 'json'
  const timeout: number = typeof options.timeout === 'number' ? options.timeout : 20000
  return request('get', path, params, config as Record<string, unknown>, type, timeout)
}

export function post(path: string, params?: any, options: any = { type: 'json' }) {
  const config = options.config || {}
  const type: string = typeof options.type === 'string' ? options.type : 'json'
  const timeout: number = typeof options.timeout === 'number' ? options.timeout : 20000
  return request('post', path, params, config as Record<string, unknown>, type, timeout)
}
