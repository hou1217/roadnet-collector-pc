<template>
  <div class="yawn-test">
    <z-card>
      <div class="stat-title">{{ plateNumber }}（车头）</div>
      <z-tabs v-model="activeName" @tab-click="handleClick">
        <z-tab-pane label="图片资料" name="first">
          <div class="image-scroll-container">
            <div class="image-scroll-wrapper">
              <div v-for="(image, index) in images" :key="index" class="image-item">
                <img src="@/assets/overtime.png" :alt="image.name" class="scroll-image" @click="previewImage(image)" />
              </div>
            </div>
          </div>
        </z-tab-pane>
        <z-tab-pane label="视频资料" name="second">
          <div class="image-scroll-container">
            <div class="image-scroll-wrapper">
              <div v-for="(image, index) in images" :key="index" class="image-item">
                <img src="@/assets/overtime.png" :alt="image.name" class="scroll-image" @click="previewImage(image)" />
              </div>
            </div>
          </div>
        </z-tab-pane>
      </z-tabs>
    </z-card>
  </div>
</template>

<script>
export default {
  name: 'YawnTest',
  props: {
    plateNumber: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      activeName: 'first',
      images: [
        {
          url: '@/assets/overtime.png',
          name: '打哈欠截图1'
        },
        {
          url: '../../assets/overtime.png',
          name: '打哈欠截图2'
        },
        {
          url: '../../assets/overtime.png',
          name: '打哈欠截图3'
        }
      ]
    }
  },
  methods: {
    handleClick(tab, event) {
      console.log(tab, event)
    },
    previewImage(image) {
      // 图片预览功能
      console.log('预览图片:', image)
      // 这里可以集成图片预览组件或模态框
    }
  }
}
</script>

<style scoped lang="scss">
.yawn-test {
  padding-top: 10px;
}

.image-scroll-container {
  overflow-x: auto;
  overflow-y: hidden;
  padding: 10px 0;
  white-space: nowrap;
  width: 100%;

  // 隐藏滚动条（可选）
  &::-webkit-scrollbar {
    height: 6px;
  }

  &::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 3px;
  }

  &::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 3px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #a8a8a8;
  }
}

.image-scroll-wrapper {
  display: inline-block;
  white-space: nowrap;
}

.image-item {
  display: inline-block;
  margin-right: 15px;
  text-align: center;
  vertical-align: top;

  &:last-child {
    margin-right: 0;
  }
}

.scroll-image {
  border-radius: 8px;
  cursor: pointer;
  height: 175px;
  object-fit: cover;
  transition: transform 0.2s ease;
  width: 311px;

  &:hover {
    transform: scale(1.05);
  }
}

.image-name {
  color: #606266;
  font-size: 12px;
  margin-top: 8px;
  max-width: 200px;
  white-space: normal;
  word-break: break-all;
}
</style>
