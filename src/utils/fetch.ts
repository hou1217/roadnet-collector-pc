import { getEnv } from '@zto/zmi'

const errorCallBack = (message: string) => {
  console.log(`${message || '接口传参错误'}`) // 正式使用时使用$message提示
}

const APP_ID = 'ztBq_Lfy-8uznd2idlPE-gK'
const APP_SECRET = 'IEEDBYxBtph0ZKyOYzFrcQ4qwPYxiUiA'

async function request(method: string, path: string, data: any, config = {}, type = 'json', timeout = 20000) {
  if (!isValidRequest(method, path, data, config, type)) {
    errorCallBack('Invalid request parameters')
    return
  }

  function buildInitConfig(method: string, data: any, config: any, signal: AbortSignal, type: string) {
    const headers: HeadersInit = {
      'Content-Type': type === 'json' ? 'application/json' : 'application/json',
      Authorization: localStorage.getItem('accessToken'),
      ...config.headers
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

    if (statusCode === 'S208') {
      redirectLogin()
      getAccessToken()
    }

    return res
  }

  // 跳转一账通登录页
  function redirectLogin() {
    const origin = window.location.origin
    const authUrl = `${getEnv().authServe}`
    console.log(`${origin}`)
    const redirectUrl = encodeURIComponent(`${origin}/road-test-task`)
    const loginUrl = `${authUrl}?app_id=${APP_ID}&redirect_url=${redirectUrl}`
    window.open(loginUrl, '_blank')
  }

  // 获取accessToken
  async function getAccessToken() {
    // 从url中获取query参数code的值
    const urlParams = new URLSearchParams(window.location.search)
    const code = urlParams.get('code')
    const redirectUrl = encodeURIComponent(`${origin}/road-test-task`)

    const authUrl = `${getEnv().accessTokenServe}`
    const params = {
      app_id: APP_ID,
      app_secret: APP_SECRET,
      code,
      grant_type: 'authorization_code',
      redirectUrl
    }
    const res = await get(authUrl, { ...params })
    console.log(res)
    // 请求一账通获取accessToken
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
