import { Env } from '@zto/zmi'

export interface Property {
  readonly frontDomain: string[] // 前端域名，必须配置，详细配置规则参见 https://framework.dev.ztosys.com/zmi/#/zh-cn/env?id=frontdomain
  readonly serve: string // 后端服务域名
  readonly authServe?: string // 一账通服务域名
  readonly accessTokenServe?: string // 一账通服务域名
}

const envObj: Record<Env, Property> = {
  // 生产
  PROD: {
    frontDomain: ['roadnet.zto.com'],
    serve: 'http://zmap-openapi.gw.zt-express.com',
    authServe: 'https://iam-web.zto.com/oauth2'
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
    serve: 'http://zmap-openapi.gw-test.ztosys.com',
    authServe: 'https://iam-web.test.ztosys.com/oauth2',
    accessTokenServe: 'https://iam.test.ztosys.com/api/oauth2/access_token'
  },
  // 开发
  DEV: {
    frontDomain: ['http://localhost:8080', 'http://localhost:8081'],
    serve: 'http://zmap-openapi.gw-test.ztosys.com',
    authServe: 'https://iam-web.test.ztosys.com/oauth2',
    accessTokenServe: 'https://iam.test.ztosys.com/api/oauth2/access_token'
  }
}

export default envObj
