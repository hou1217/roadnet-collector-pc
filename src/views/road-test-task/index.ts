import * as echarts from 'echarts'
import ZMap from '@zto-maps/ZMap-X/dist/ZMap'

// 饼状图
export function initDoughnutChart(chartDom: HTMLDivElement, pieData: any[], total: number) {
  if (!chartDom) return
  // 确保数据不为 null，如果为 null 则使用空数组
  const safePieData = pieData || []
  const safeTotal = total ?? 0
  const myChart = echarts.init(chartDom)
  myChart.setOption({
    tooltip: {
      trigger: 'item'
    },
    legend: {
      orient: 'vertical',
      right: '15%',
      top: 'center',
      itemWidth: 10,
      itemHeight: 10,
      textStyle: { fontSize: 14 },
      data: safePieData.map(item => item.name),
      formatter(name: string) {
        const item = safePieData.find(d => d.name === name)
        return `${name}  ${item ? item.value : ''}`
      }
    },
    series: [
      {
        name: '区域类型',
        type: 'pie',
        radius: ['50%', '70%'],
        center: ['25%', '50%'],
        avoidLabelOverlap: false,
        label: {
          show: true,
          position: 'center',
          formatter: `{b|${safeTotal}}\n{c|总量}`,
          rich: {
            b: { fontSize: 32, fontWeight: 600, color: '#222' },
            c: { fontSize: 16, color: '#888', padding: [8, 0, 0, 0] }
          }
        },
        emphasis: {
          label: { show: true, fontSize: 32, fontWeight: 'bold' }
        },
        labelLine: { show: false },
        data: safePieData
      }
    ]
  })
}

// 折线图
export function initLineChart(chartDom: HTMLDivElement, trendData: any[]) {
  if (!chartDom) return
  if (echarts.getInstanceByDom(chartDom)) {
    echarts.dispose(chartDom)
  }
  const myChart = echarts.init(chartDom)

  const xData = (trendData && trendData.map((item: any) => item.time)) || []
  const normalData = (trendData && trendData.map((item: any) => item.normalNum ?? 0)) || []
  const errorData = (trendData && trendData.map((item: any) => item.errorNum ?? 0)) || []
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'cross'
      }
    },
    legend: {
      bottom: 0,
      left: 'center',
      data: ['正常', '异常'],
      textStyle: {
        fontSize: 12
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '15%',
      top: '10%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: xData,
      axisLine: {
        lineStyle: {
          color: '#e5e6eb'
        }
      },
      axisLabel: {
        color: '#999',
        fontSize: 12
      }
    },
    yAxis: {
      type: 'value',
      axisLine: {
        lineStyle: {
          color: '#e5e6eb'
        }
      },
      axisLabel: {
        color: '#999',
        fontSize: 12
      },
      splitLine: {
        lineStyle: {
          color: '#f5f5f5'
        }
      }
    },
    series: [
      {
        name: '正常',
        type: 'line',
        areaStyle: {
          color: 'rgba(58, 198, 124, 0.1)'
        },
        lineStyle: { color: '#3ac67c', width: 2 },
        itemStyle: { color: '#3ac67c' },
        data: normalData,
        smooth: true
      },
      {
        name: '异常',
        type: 'line',
        areaStyle: {
          color: 'rgba(245, 108, 108, 0.1)'
        },
        data: errorData,
        lineStyle: { color: '#f56c6c', width: 2 },
        itemStyle: { color: '#f56c6c' },
        smooth: true
      }
    ]
  }
  myChart.setOption(option)
}

// 地图轨迹展示
export function initMapTrack(map: any, geom: any) {
  // 确保 geom 数据不为 null
  const safeGeom = geom || { type: 'FeatureCollection', features: [] }
  map.addSource('line', {
    type: 'geojson',
    data: safeGeom
  })

  map.addLayer({
    id: 'line',
    type: 'line',
    source: 'line',
    paint: {
      'line-color': '#3ac67c',
      'line-width': 4
    }
  })

  // 确保有有效的坐标数据
  if (!safeGeom.features || safeGeom.features.length === 0 || !safeGeom.features[0].geometry) {
    return
  }

  const coordinatesList = safeGeom.features[0].geometry.coordinates
  if (!coordinatesList || coordinatesList.length === 0) {
    return
  }

  const bounds = coordinatesList.reduce((bounds: any, coord: any) => {
    return bounds.extend(coord)
  }, new ZMap.LngLatBounds(coordinatesList[0], coordinatesList[0]))

  map.fitBounds(bounds, {
    padding: 50,
    maxZoom: 18
  })
}

export function filterType(value: number, row: any) {
  return Number(row.type) === value
}

export function getResultTagType(val: number) {
  switch (Number(val)) {
    case 1:
      return 'success' // 通过：绿色
    case 2:
      return 'warning' // 待复核：橙色
    case 3:
      return 'danger' // 异常：红色
    default:
      return 'info'
  }
}
