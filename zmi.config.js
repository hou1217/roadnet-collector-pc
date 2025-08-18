const { defineConfig } = require('@zto/zmi')

module.exports = defineConfig({
  appId:'road-network-collector',
  presets: require.resolve('@zto/zmi-presets-pc'),
  sso: false,
  optimize: {
    // 开启懒加载可提速开发构建，该特性为实验性特性，可能存在一些未知问题
    lazyCompilation: false
  },
  // proxy: {
  //   '/': {
  //     target: 'http://zmap-openapi.gw.zt-express.com',
  //     changeOrigin: true,
  //     secure: false
  //   }
  // },
  zcat: {
    autoTrace: true
  }
})

