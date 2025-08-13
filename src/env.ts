import { Env } from '@zto/zmi'

export interface Property {
  readonly frontDomain: string[] // 前端域名，必须配置，详细配置规则参见 https://framework.dev.ztosys.com/zmi/#/zh-cn/env?id=frontdomain
  readonly serve: string // 后端服务域名
}

const envObj: Record<Env, Property> = {
  // 生产
  PROD: {
    frontDomain: [],
    serve: ''
  },
  // 预发
  PRE: {
    frontDomain: [],
    serve: ''
  },
  // 集成测试
  SIT: {
    frontDomain: [],
    serve: ''
  },
  // 测试
  TEST: {
    frontDomain: [],
    serve: ''
  },
  // 开发
  DEV: {
    frontDomain: [],
    serve: ''
  }
}

export default envObj
