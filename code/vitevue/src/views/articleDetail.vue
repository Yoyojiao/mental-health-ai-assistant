<template>
    <div class="articleDetail-container">
        <div class="header-section">
            <div class="header-content">
                <el-image :src="iconUrl" style="width: 60px;height: 60px;"></el-image>
                <h1>知识文章详情</h1>
            </div>
        </div>
        <div class="content">
            <div class="diary-card">
                <p class="title">
                    文章信息
                </p>
                <div class="sub-title">
                    <el-tag type="primary" size="large" class="category-tag">{{articleDetail.categoryName}}</el-tag>
                    <div class="flex-box">
                        <el-icon><List /></el-icon>
                        <span>{{dayjs(articleDetail.updatedAt).format('YYYY-MM-DD')}}</span>
                    </div>
                </div>
                <h1 class="article-title">{{articleDetail.title}}</h1>
                <div class="summary-content" v-if="articleDetail.summary">
                    <p>{{ articleDetail.summary }}</p>
                </div>
                <div :style="{marginTop:'20px'}" class="flex-box">
                    <div class="item flex-box">
                        <el-icon><Avatar /></el-icon>
                        <span>{{articleDetail.authorName}}</span>
                    </div>
                    <div class="item flex-box">
                        <el-icon><Platform /></el-icon>
                        <span>{{articleDetail.readCount}} 次阅读</span>
                    </div>
                </div>
            </div>
            <div class="diary-card">
                <div class="title">正文内容</div>
                <div class="content-wrapper" v-html="formatContent(articleDetail.content)"></div>
                <div class="tags-content" v-if="articleDetail.tagArray && articleDetail.tagArray.length">
                    <h4 class="tags-title">相关标签</h4>
                    <div class="tag-list">
                        <el-tag v-for="tag in articleDetail.tagArray" :key="tag" class="tag-item" type="info" effect="light">{{tag}}</el-tag>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup>
import { dayjs } from 'element-plus'
import { getKnowledgeDetail } from '@/api/frontend'
import { onMounted, ref } from 'vue'
import { Avatar } from '@element-plus/icons-vue'
const iconUrl = new URL('@/assets/images/book.png', import.meta.url).href
const props = defineProps({
    id: {
        type:String
    }
})
const articleDetail = ref({})
// 格式化文章内容
const formatContent = (content) => {
    if (!content) return ''

    // 基本的HTML清理和格式化
    let formatted = content
        .replace(/\n/g, '<br>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')

    return formatted
}
onMounted(() =>{
    getKnowledgeDetail(props.id).then(res =>{
       articleDetail.value = res
    })
})
</script>
<style scoped>
/* 文章详情容器主样式 */
.articleDetail-container {
    background: linear-gradient(135deg, #fafbfc 0%, #f7f9fc 50%, #f2f6fa 100%);
}

/* 弹性盒子样式 */
.articleDetail-container .flex-box {
    display: flex;
    align-items: center;
}
.flex-box .item {
    margin-right: 20px;
}
.flex-box .item span {
    margin-left: 5px;
}

/* 头部区域样式 */
.articleDetail-container .header-section {
    background: linear-gradient(135deg, #f59e0b 0%, #8b5cf6 100%);
    color: white;
    padding: 48px;
}
.header-section .header-content {
    display: flex;
    align-items: center;
    gap: 12px;
}

/* 内容区域基础布局 */
.articleDetail-container .content {
    margin: 0 auto;
    width: 980px;
    padding: 20px;
}

/* 日记卡片核心样式 */
.content .diary-card {
    margin-bottom: 20px;
    background: white;
    border-radius: 10px;
    padding: 20px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

/* 日记卡片内部元素样式 */
.diary-card .title {
    margin-bottom: 15px;
    font-size: 20px;
    font-weight: 600;
    color: #374151;
}
.diary-card .sub-title {
    margin-top: 20px;
    display: flex;
    align-items: center;
}
.sub-title .category-tag {
    margin-right: 20px;
}
.diary-card .article-title {
    font-size: 28px;
    font-weight: bold;
    color: #111827;
    margin-top: 30px;
    margin-bottom: 10px;
}

/* 摘要内容样式 */
.diary-card .summary-content {
    background: rgba(126, 211, 33, 0.1);
    border-left: 4px solid #7ED321;
    padding: 10px 15px;
    border-radius: 0 8px 8px 0;
    position: relative;
}

/* 文章内容容器样式（适配 :deep 语法，转为普通后代选择器） */
.diary-card .content-wrapper {
    font-size: 15px;
    color: #374151;
}
/* 替换 :deep 为普通后代选择器（CSS 原生不支持 :deep，适配通用场景） */
.diary-card .content-wrapper p {
    margin-bottom: 10px;
}
.content-wrapper h1,
.content-wrapper h2,
.content-wrapper h3,
.content-wrapper h4,
.content-wrapper h5,
.content-wrapper h6 {
    margin: 15px 0 10px;
    color: #111827;
    font-weight: 600;
}
.content-wrapper h2 {
    font-size: 15px;
    border-bottom: 2px solid #e5e7eb;
    padding-bottom: 5px;
}
.content-wrapper h3 {
    font-size: 13px;
}
.content-wrapper ul,
.content-wrapper ol {
    padding-left: 15px;
    margin-bottom: 10px;
}
.content-wrapper li {
    margin-bottom: 5px;
}

/* 标签区域样式 */
.diary-card .tags-content {
    margin-top: 20px;
    padding-top: 15px;
    border-top: 1px solid #e5e7eb;
}
.tags-content .tags-title {
    margin-bottom: 10px;
    font-size: 14px;
    font-weight: 600;
    color: #374151;
}
.tags-content .tags-list {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
}
</style>