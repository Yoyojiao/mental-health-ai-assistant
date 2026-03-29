import { defineStore } from 'pinia'
import { ref } from 'vue'
export const useAdminStore = defineStore('admin',()=>{
    // 默认情况下，侧边栏是收起的
    const isCollapsed = ref(false)
    const toggleCollapsed = () => {
        isCollapsed.value = !isCollapsed.value
    }
    return {
        isCollapsed,
        toggleCollapsed
    }
})