<template>
  <z-row :gutter="16" class="dashboard-top">
    <z-col :span="12">
      <z-card shadow="hover">
        <div class="stat-title">浙A6Z320（车头）</div>
        <div>
          <z-button
            v-for="(tire, index) in tireList1"
            :key="index"
            :class="{ 'active-tire': activeTire1 === tire }"
            style="margin: 5px;"
            @click="setActiveTire1(tire)"
          >
            {{ tire }}
          </z-button>
        </div>
      </z-card>
    </z-col>
    <z-col :span="12">
      <z-card shadow="hover">
        <div class="stat-title">浙AFH83挂（甩挂）</div>
        <div>
          <z-button
            v-for="(tire, index) in tireList2"
            :key="index"
            :class="{ 'active-tire': activeTire2 === tire }"
            style="margin: 5px;"
            @click="setActiveTire2(tire)"
          >
            {{ tire }}
          </z-button>
        </div>
      </z-card>
    </z-col>
  </z-row>
</template>
<script>
export default {
  name: 'TireTest',
  data() {
    return {
      activeTire1: '1轴左',
      activeTire2: '挂1轴左内',
      tireList1: ['1轴左', '1轴右', '2轴左外', '2轴左内', '2轴右内', '2轴右外'],
      tireList2: ['挂1轴左内', '挂1轴右内', '挂2轴左内', '挂2轴右内', '挂备胎']
    }
  },
  methods: {
    setActiveTire1(tire) {
      this.activeTire1 = tire
    },
    setActiveTire2(tire) {
      this.activeTire2 = tire
    }
  }
}
</script>
<style scoped lang="scss">
.active-tire {
  background-color: #409eff !important;
  border-color: #409eff !important;
  color: #fff !important;
}

.stat-title {
  color: #303133;
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 10px;
}
</style>
