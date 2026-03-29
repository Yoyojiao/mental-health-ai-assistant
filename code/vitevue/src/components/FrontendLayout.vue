<template>
    <div class="frontend-layout">
       <div class="navbar-container">
        <div class="brand-section">
            <el-image
                :src="iconUrl"
                style="width: 50px; height: 50px;"
            />
            <h1 class="brand-name">心理健康AI助手</h1>
        </div>
        <div class="nav-section">
            <router-link to="/" class="nav-link">首页</router-link>
            <router-link to="/consultation" class="nav-link" v-if="isLogin">AI咨询</router-link>
            <router-link to="/emotion-diary" class="nav-link" v-if="isLogin">情绪日记</router-link>
            <router-link to="/knowledge" class="nav-link">知识库</router-link>
            <el-button class="logiut-btn" v-if="isLogin" @click="handleout">退出登录</el-button>
            <template v-else>
                <router-link to="/author/login" class="nav-link">登录</router-link>
                <router-link to="/author/register" class="nav-link">
                    <el-button type="primary">注册</el-button>
                </router-link>
            </template>
        </div>
      </div>
      <div class="main-content">
        <router-view></router-view>
      </div>
    </div>
    <div class="footer-container">
        <div class="footer-bottom">
            <p>&copy; 2026 心理健康AI助手. All rights reserved.</p>
        </div>
    </div>
</template>
<script setup>
import { ref, onMounted } from 'vue'
import {logout} from '@/api/admin'
import { useRouter } from 'vue-router'

const router = useRouter()
const iconUrl = new URL('@/assets/images/机器人.png', import.meta.url).href
const isLogin = ref(false)
onMounted(() => {
    isLogin.value = localStorage.getItem('token') !== null
})
//退出登录
const handleout = async () =>{
    await logout()
    //清除token和用户信息
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
    //跳转到登录页
    router.push('/author/login')
}
</script>
<style scoped>
/* 前端布局容器 */
.frontend-layout {
  background-color: #fff;
}

/* 导航栏容器 */
.navbar-container {
  max-width: 1200px;
  height: 100%;
  margin: 0 auto;
  padding: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* 品牌区域 */
.navbar-container .brand-section {
  display: flex;
  align-items: center;
}

/* 品牌名称 */
.brand-section .brand-name {
  margin-left: 10px;
  font-size: 24px;
  font-weight: 600;
  color: #333;
}

/* 导航链接区域 */
.navbar-container .nav-section {
  display: flex;
  align-items: center;
  gap: 40px;
}

/* 导航链接 */
.nav-section .nav-link {
  color: #4b5563;
  font-size: 16px;
  font-weight: 500;
}

/* 导航链接 hover 效果 */
.nav-section .nav-link:hover {
  color: #4A90E2;
}

/* 页脚容器 */
.footer-container {
  background: #1f2937;
  color: white;
  padding: 15px 0;
  margin-top: auto;
}

/* 页脚底部内容 */
.footer-container .footer-bottom {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 10px;
  text-align: center;
}
</style>
