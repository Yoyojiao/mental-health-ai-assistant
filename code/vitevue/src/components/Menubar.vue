<template>
    <el-aside :width="isCollapsed ? '64px' : '264px'">
       <el-menu
       :collapse="isCollapsed"
        default-active="2"
        class="menu-style"
        :collapse-transition="false"
      >
      <div class="brand">
        <el-image style="width: 50px; height: 50px; margin-right: 10px;" :src="images" alt="logo" />
        <div v-show="!isCollapsed" class="info-card" >
          <div class="brand-title">心理健康AI助手</div>
          <div class="brand-subtitle">管理后台</div>
        </div>
      </div>
        <el-menu-item
          @click="selectMenu(item)"
          v-for="item in router.options.routes[0].children"
          :key="item.path"
          :index="item.path"
        >
          <el-icon><component :is="item.meta.icon" /></el-icon>
          <span>{{ item.meta.title }}</span>
        </el-menu-item>
      </el-menu>
    </el-aside>
</template>
<script setup>
import { useRouter } from 'vue-router'
import { useAdminStore } from '@/stores/admin'
import { computed } from 'vue'

const router = useRouter()
//图片引入
const images = new URL('@/assets/images/机器人.png', import.meta.url).href
// 选择菜单项并跳转
const selectMenu = (item) => {
  const backRoute = router.options.routes.find((r) => r.path === '/back') || router.options.routes[0]
  const targetPath = item.path.startsWith('/') ? item.path : `${backRoute.path}/${item.path}`
  router.push(targetPath)
}
//监听isCollapsed的变化处理侧边栏的展开和收起
const isCollapsed = computed(() => useAdminStore().isCollapsed)
</script>
<style scoped>
.brand {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  background-color: #fff;
  border-bottom: 1px solid #e5e7eb;
}
.brand .brand-title {
  font-size: 20px;
  font-weight: bold;
  color: #1f2937;
}
.brand .brand-subtitle {
  font-size: 14px;
  font-weight: normal;
  color: #6b7280;
}
.menu-style{
  height: 100%;
}
</style>
