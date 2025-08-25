import { defineRuntimeHooks } from '@zto/zmi'
import '@zto/zui-screw/lib/style/zui/index.css'
import Zui from '@zto/zui'
import { ZuiScrew } from '@zto/zui-screw'
import { globalRouteGuard } from './router/guard'

export default defineRuntimeHooks({
  onAppBeforeCreate({ Vue }) {
    Vue.use(ZuiScrew(Zui))
    Vue.use(Zui, { size: 'small', zIndex: 3000, buttonSize: 'mini' })
  },
  patchRoutes(routeConfig) {
    routeConfig.mode = 'history'

    // 为每个路由添加前置守卫
    routeConfig.routes?.forEach((route: any) => {
      const originalBeforeEnter = route.beforeEnter
      route.beforeEnter = async (to: any, from: any, next: any) => {
        try {
          const canProceed = await globalRouteGuard(to)
          if (canProceed) {
            if (originalBeforeEnter) {
              originalBeforeEnter(to, from, next)
            } else {
              next()
            }
          } else {
            next(false)
          }
        } catch (error) {
          console.error('路由守卫执行失败')
          next(false)
        }
      }
    })

    return routeConfig
  },
  // 响应拦截器
  onResponseInterceptor(response) {
    return response
  },
  // 请求拦截器
  onRequestInterceptor(config) {
    return config
  },

  defineLayout() {
    return Promise.resolve({
      // 开启路由组件自动缓存，参考文档: https://framework.dev.ztosys.com/zmi/#/zh-cn/faq?id=%e8%b7%af%e7%94%b1%e7%bb%84%e4%bb%b6%e7%bc%93%e5%ad%98%e4%b8%8d%e7%94%9f%e6%95%88%e5%a6%82%e4%bd%95%e9%85%8d%e7%bd%ae%ef%bc%9f
      autoCache: true
    })
  },
  // 获取用户信息
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  ssoGetUserInfo() {
    // return getUserInfo()
    return {
      user_id: 4984949,
      permissions: ['me_welcome'],
      menus: [
        {
          code: 'test',
          menu_name: '业务系统',
          children: [
            {
              code: 'welcome',
              menu_url: 'views/Welcome',
              menu_name: '首页',
              children: []
            }
          ]
        }
      ]
    }
  }
})
