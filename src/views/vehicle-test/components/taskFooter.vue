<template>
  <div class="task-footer-evaluation">
    <div class="evaluation-title">测试结果/评价</div>
    <div class="footer-row">
      <!-- 左侧印章 -->
      <div class="stamp-success">
        <img src="@/assets/success.png" alt="测试成功" class="stamp-img" />
      </div>
      <!-- 右侧评分 -->
      <div class="evaluation-content">
        <div class="evaluation-rates">
          <div class="rate-row">
            <div class="rate-item">
              <span class="rate-label">功能覆盖度</span>
              <z-rate v-model="coverScore" disabled :max="5" allow-half />
              <span v-if="coverScore" class="rate-score">{{ coverScore }}分</span>
            </div>
            <div class="rate-item">
              <span class="rate-label">测试有效性</span>
              <z-rate v-model="validScore" disabled :max="5" allow-half />
              <span v-if="validScore" class="rate-score">{{ validScore }}分</span>
            </div>
          </div>
          <div class="rate-row">
            <div class="rate-item">
              <span class="rate-label">测试效率</span>
              <z-rate v-model="efficiencyScore" disabled :max="5" allow-half />
              <span v-if="efficiencyScore" class="rate-score">{{ efficiencyScore }}分</span>
            </div>
          </div>
        </div>
        <div class="evaluation-comment"></div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Component, Prop } from 'vue-property-decorator'

@Component
export default class TaskFooter extends Vue {
  @Prop({ default: 0 }) coverScore!: number

  @Prop({ default: 0 }) efficiencyScore!: number

  @Prop({ default: 0 }) validScore!: number
}
</script>

<style lang="scss" scoped>
.task-footer-evaluation {
  background: #fff;
  border-radius: 8px;
  margin-top: 24px;
  padding: 24px 32px;

  .evaluation-title {
    border-bottom: 2px solid #3b7cff;
    color: #3b7cff;
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 16px;
    padding-bottom: 4px;
    padding-left: 0;
    width: 120px;
  }

  .footer-row {
    align-items: flex-start;
    display: flex;
    .stamp-success {
      margin-right: 48px;
      .stamp-img {
        display: block;
        height: 120px;
        object-fit: contain;
        width: 120px;
      }
    }
  }
}
.evaluation-content {
  flex: 1;
  .evaluation-rates {
    .rate-row {
      align-items: center;
      display: flex;
      margin-bottom: 8px;
      &:last-child {
        margin-bottom: 0;
      }
      .rate-item {
        align-items: center;
        display: flex;
        margin-right: 40px;
        .rate-label {
          color: #222;
          font-size: 14px;
          margin-right: 8px;
          min-width: 80px;
        }
        .z-rate {
          margin-right: 8px;
        }
        .rate-score {
          color: #f5a623;
          font-size: 15px;
          font-weight: 600;
          margin-left: 2px;
        }
      }
    }
  }
  .evaluation-comment {
    background: #f8fafc;
    border-radius: 4px;
    color: #666;
    font-size: 15px;
    margin-top: 5px;
    min-height: 40px;
    padding: 16px;
  }
}
</style>
