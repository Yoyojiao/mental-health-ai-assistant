<template>
    <div class="backend-layout">
        <el-container class="main-container">
            <BackMenu />
        <el-container>
            <el-header>
                <Navbar  class="navbar"/>
            </el-header>
            <el-main class="main-content">
                <router-view class="content-container"></router-view>
            </el-main>
        </el-container>
        </el-container>
  </div>
</template>
<script setup>
import BackMenu from './Menubar.vue'
import Navbar from './Navbar.vue'
</script>
<style scoped>
.backend-layout {
    height: 100vh;
}
.main-container {
    height: 100%;
}
.main-content{
    flex:1
}
.content-container {
    padding: 20px;
    min-height: calc(100% - 74px);
    background-color: #fff;
}
.navbar {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 15px;
    background: white;
    box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
    border-bottom: 1px solid #e5e7eb;
}
:deep(.el-header){
    height: 70px;
}
</style>