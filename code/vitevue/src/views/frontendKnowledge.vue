<template>
        <div class="knowledge-container">
            <div class="header-section">
                <div class="header-content">
                        <el-image :src="iconUrl" style="width: 60px;height: 60px;"></el-image>
                        <h2>心理健康知识库</h2>
                </div>
            </div>
            <div class="content">
                <!-- 左侧菜单 -->
                 <div class="recommend-section">
                        <div class="section-title">推荐阅读</div>
                        <div class="recommend-list">
                                <div class="recommend-item" v-for="item in recommendList" :key="item.id" @click="goToArticle(item.id)">
                                        <h4>{{ item.title }}</h4>
                                        <p class="read-count">
                                                <el-icon><Histogram/></el-icon>
                                                阅读量 {{ item.readCount }}
                                        </p>
                                </div>
                        </div>
                 </div>
                 <!-- 右侧内容 -->
                 <div class="article-list">
                        <div class="article-item" v-for="item in articleList" :key="item.id" @click="goToArticle(item.id)">
                                <el-image style="width: 240px; height: 150px;" :src="getImage(item.coverImage)"></el-image>
                                <div class="info">
                                        <div class="title">
                                                <h3>{{ item.title }}</h3>
                                                <el-tag Plain type="primary">{{ item.categoryName}}</el-tag>
                                        </div>
                                        <div :style="{marginTop: '10px'}">
                                                <div class="flex-box">
                                                        <el-icon><Avatar /></el-icon>
                                                        <span>{{ item.authorName }}</span>
                                                </div>
                                                 <div class="flex-box">
                                                        <el-icon><List /></el-icon>
                                                        <span>{{ dayjs(item.updatedAt).format('YYYY-MM-DD') }}</span>
                                                 </div>
                                        </div>
                                        <div :style="{marginTop: '10px'}">
                                                <div class="flex-box">
                                                        <el-icon><Platform /></el-icon>
                                                        <span>观看人数 {{ item.readCount}}</span>
                                                </div>
                                        </div>
                                </div>
                        </div>
                 </div>
            </div>
            <div class="pagination-wrapper">
                <el-pagination
                style="margin-top:25px"
                :page-size="pagination.size"
                layout="prev, pager, next"
                :total="pagination.total"
                @change="handleChange"
                />
        </div>
        </div>
</template>
<script setup>
import { dayjs } from 'element-plus'
import { getKnowledgeList } from '@/api/frontend'
import { onMounted, ref, reactive } from 'vue'
import { fileBaseUrl } from '@/config'
import { useRouter } from 'vue-router'
const router = useRouter()
const iconUrl =new URL('@/assets/images/book.png', import.meta.url).href
//获取推荐列表
const recommendList = ref([])
const articleList = ref([])
//右侧列表数据
const pagination = reactive({
    currentPage:1,
    size:10,
    total:0
})
//获取列表数据方法（onmounted的时候+分页的时候）
const getPageList = () =>{
    const params = {
        sortField:'publishedAt',
        sortDirection:'desc',
        ...pagination
    }
    getKnowledgeList(params).then(res =>{
        articleList.value = res.records
        pagination.total = res.total
    })
}
//获取图片方法
const getImage = (url) =>{
        return url? fileBaseUrl + url:'https://file.itndedu.com/psychology_ai.png'
}
//分页切换方法
const handleChange = (val) =>{
    pagination.currentPage = val
    getPageList()
}

//跳转到详情页
const goToArticle =(id) =>{
    router.push(`/knowledge/article/${id}`)
}

onMounted(() =>{
   //获取推荐阅读推荐列表
   const params = {
        sortField:'readCount',
        sortOrder:'desc',
        currentPage:1,
        size:5
   }
   getKnowledgeList(params).then(res =>{
        recommendList.value = res.records
   })
   getPageList()
})
</script>
<style scoped>
/* 知识容器主样式 */
.knowledge-container {
    background: linear-gradient(135deg, #fafbfc 0%, #f7f9fc 50%, #f2f6fa 100%);
}

/* flex-box 样式 */
.knowledge-container .flex-box {
    display: flex;
    align-items: center;
}
.flex-box span {
    margin-left: 10px;
}

/* 头部区域样式 */
.knowledge-container .header-section {
    background: linear-gradient(135deg, #f59e0b 0%, #8b5cf6 100%);
    color: white;
    padding: 48px;
}
.header-section .header-content {
    display: flex;
    align-items: center;
    gap: 12px;
}

/* 内容区域布局 */
.knowledge-container .content {
    display: flex;
    gap: 20px;
    margin: 0 auto;
    width: 1200px;
    padding: 20px;
}

/* 推荐侧边栏 */
.content .recommend-section {
    width: 280px;
    background: white;
    border-radius: 12px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
    padding: 15px;
    height: 400px;
}
.recommend-section .section-title {
    font-size: 12px; /* 补充原代码缺失的 px 单位 */
    font-weight: 600;
    color: #374151;
    margin-bottom: 10px;
    display: flex;
    align-items: center;
    gap: 5px;
}
.recommend-section .recommend-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}
.recommend-list .recommend-item {
    border-left: 4px solid #f59e0b;
    padding-left: 10px;
    cursor: pointer;
}
.recommend-item .read-count {
    margin-top: 15px;
    font-size: 12px;
    color: #6b7280;
    display: flex;
    align-items: center;
    gap: 10px;
}

/* 文章列表区域 */
.article-list {
    flex: 1;
}
.article-item {
    background: white;
    border-radius: 12px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
    padding: 15px;
    margin-bottom: 20px;
    display: flex;
}
.article-item .info {
    margin-left: 20px;
}
.article-item .info .title {
    display: flex;
    align-items: center;
    gap: 10px;
}

/* 分页区域 */
.knowledge-container .pagination-wrapper {
    display: flex;
    justify-content: center;
    padding-bottom: 30px;
}
</style>