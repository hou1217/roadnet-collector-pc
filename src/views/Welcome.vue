<template>
  <div class="zmi-welcome">
    <div class="container">
      <h1>欢迎使用 Zmi 框架</h1>
      <p>加入Zmi支持群，获取帮助和参与讨论 🤝🔧💬:</p>
      <img src="@/assets/baohe-group.png" alt="Zmi Support Group QR Code" class="qr-code" />

      <h2>一起探索 Zmi 🥳 🥳:</h2>
      <ul>
        <li>
          <a href="https://framework.dev.ztosys.com/zmi/#/zh-cn/guide" target="_blank">Zmi 使用文档</a>
        </li>
        <li>
          <a href="https://e.test.ztosys.com/e/zmi-micro-demo/communication" target="_blank">Zmi 微应用示例</a>
        </li>
        <li>
          <a href="https://zmi-h5-demo.test.ztosys.com/#/home" target="_blank">Zmi H5应用示例</a>
        </li>
        <li>
          <a href="https://zmi-pc-demo1.test.ztosys.com/#/welcome" target="_blank">Zmi PC应用示例</a>
        </li>
      </ul>
    </div>
  </div>
</template>

<script lang="ts">
import { Component, Vue } from 'vue-property-decorator'

@Component({
  name: 'Welcome'
})
export default class extends Vue {}
</script>

<style lang="scss" scoped>
.zmi-welcome {
  background-color: white;
  margin: 8px;
  padding: 30px;
  text-align: center;
  font-family: sans-serif;
}

h1 {
  font-size: 3em;
  margin-bottom: 20px;
  color: #333;
}

p {
  font-size: 1.2em;
  margin-bottom: 30px;
  color: #555;
}

.qr-code {
  display: block;
  margin: 0px auto;
  width: 360px;
}

h2 {
  font-size: 2em;
  margin-top: 10px;
  color: #333;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  margin-bottom: 10px;
}

a {
  color: #007bff;
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}
</style>
