<template>
    <div class="navbar">
        <div class="flex-box">
            <el-button @click ="handleCollapsed">
                <el-icon><Expand /></el-icon>
            </el-button>
            <p class="page-title">{{ route.meta.title }}</p>
        </div>
        <div class="flex-box">
            <el-dropdown @command="handleCommand"> 
               <div class="flex-box">
                 <el-avatar src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png" />
                 <p class="user-name">用户昵称</p>
                 <el-icon><ArrowDown /></el-icon>
               </div>
                <!-- 插槽 -->
                <template #dropdown>
                    <el-dropdown-menu>
                        <el-dropdown-item command="layout">退出登录</el-dropdown-item>
                    </el-dropdown-menu>
                </template>
            </el-dropdown>
        </div>
    </div>
</template>
<script setup>
import { useRouter,useRoute } from 'vue-router'
import { useAdminStore } from '@/stores/admin'
import { ElMessageBox } from 'element-plus'
import { logout } from '@/api/admin'

const router = useRouter()
// 获取当前路由
const route = useRoute()
// 处理命令
const handleCommand = (command) => {
    if(command === 'layout'){
        ElMessageBox.confirm('确定退出登录吗？', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
        }).then(() => {
            logout().then(res =>{
                //清除缓存
                localStorage.removeItem('token')
                localStorage.removeItem('userInfo')
                router.push('/author/login')
            })
        })
    }
}
// 处理侧边栏收起和展开
const handleCollapsed = () => {
    useAdminStore().toggleCollapsed()
}
</script>
<style scoped>
.page-title {
    margin-left: 20px;
    font-size: 26px;
    font-weight: bold;
    color: #1f2937;
}
.flex-box {
    display: flex;
    align-items: center;
}
.user-name {
    margin: 0 5px;
    font-weight: bold;
}
.usename{
    margin: 0 5px;
    font-weight: bold;
}
</style>
