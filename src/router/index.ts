/*
 * @Author: houyishuai
 * @Date: 2025-08-14 13:16:41
 * @LastEditors: houyishuai
 * @LastEditTime: 2025-08-21 11:05:05
 * @Description:
 */
import { RouteConfig } from 'vue-router'

const routers: RouteConfig[] = [
  // 默认路由重定向到/road-test-task
  {
    path: '/',
    redirect: '/road-test-task'
  },
  {
    name: '路网采集线路任务',
    path: '/road-test-task',
    component: () => import('@/views/road-test-task/index.vue')
  },
  {
    name: '车辆设备测试',
    path: '/cat-test',
    component: () => import('@/views/vehicle-test/index.vue')
  }
]

export default routers
