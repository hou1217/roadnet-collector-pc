import * as echarts from 'echarts'
import ZMap from '@zto-maps/ZMap-X/dist/ZMap'

// 饼状图
export function initDoughnutChart(chartDom: HTMLDivElement, pieData: any[], total: number) {
  if (!chartDom) return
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
      data: pieData.map(item => item.name),
      formatter(name: string) {
        const item = pieData.find(d => d.name === name)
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
          formatter: `{b|${total}}\n{c|总量}`,
          rich: {
            b: { fontSize: 32, fontWeight: 600, color: '#222' },
            c: { fontSize: 16, color: '#888', padding: [8, 0, 0, 0] }
          }
        },
        emphasis: {
          label: { show: true, fontSize: 32, fontWeight: 'bold' }
        },
        labelLine: { show: false },
        data: pieData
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
  const normalData = (trendData && trendData.map((item: any) => item.normalNum)) || []
  const errorData = (trendData && trendData.map((item: any) => item.errorNum)) || []
  const option = {
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      bottom: 0,
      left: 'center',
      data: ['正常', '异常']
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: xData
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: '正常',
        type: 'line',
        stack: '总量',
        areaStyle: {},
        lineStyle: { color: '#3ac67c' },
        itemStyle: { color: '#3ac67c' },
        data: normalData
      },
      {
        name: '异常',
        type: 'line',
        stack: '总量',
        areaStyle: {},
        data: errorData,
        lineStyle: { color: '#f56c6c' },
        itemStyle: { color: '#f56c6c' }
      }
    ]
  }
  myChart.setOption(option)
}

// 地图轨迹展示
export function initMapTrack(map: any, geom: any) {
  map.addSource('line', {
    type: 'geojson',
    data: geom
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

  const coordinatesList = geom.features[0].geometry.coordinates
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
