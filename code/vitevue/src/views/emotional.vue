<template>
    <div>
        <PageHeader title="情绪日志" />
        <TableSearch :formItem="formItem" @search="handleSearch" />
        <el-table :data="tableData" style="width: 100%">
            <el-table-column prop="id" label="用户ID" width="80" />
            <el-table-column label="会话ID" width="80">
                <template #default="scope">
                   <el-avatar>{{scope.row.nickname}}</el-avatar>
                </template>
             </el-table-column>
            <el-table-column prop="diaryDate" label="记录日期" width="120" />
            <el-table-column  label="情绪评分">
                <template #default="scope">
                   <el-rate v-model="scope.row.moodScore" :max="10" disabled />
                </template>
             </el-table-column>
             <el-table-column  label="生活指标" width="120">
                <template #default="scope">
                   <div>
                    <p>睡眠： {{scope.row.sleepQuality}}/5</p>
                    <p>压力： {{scope.row.stressLevel}}/5</p>
                   </div>
                </template>
             </el-table-column>
             <el-table-column prop="emotionTriggers" label="情绪触发因素" width="120" />
             <el-table-column prop="diaryContent" label="日记内容" width="250" />
              <el-table-column  label="操作" width="240" fixed="right">
                <template #default="scope">
                     <el-button  text type="primary" @click="viewSectionDetail(scope.row)">详情</el-button>
                     <el-button text  type="danger" @click="handleDelete(scope.row)">删除</el-button>
                </template>
            </el-table-column>
        </el-table>
        <el-pagination
        :page-size="pagination.size"
        layout="prev, pager, next" 
        :total="pagination.total"
        @change="handlePageChange"
         />
    </div>
    <!--弹窗-->
    <el-dialog
    v-model="detailDialogvisiable"
    width="800px"
    title="情绪日志详情"
    :close-on-click-modal="false">
    <div class="detail-content" v-if="currentDetail">
        <div class="detail-section">
            <h4>用户信息</h4>
            <el-descriptions :column="2" border>
                <el-descriptions-item label="用户名">{{currentDetail.username}}</el-descriptions-item>
                <el-descriptions-item label="昵称">{{currentDetail.nickname}}</el-descriptions-item>
                <el-descriptions-item label="用户ID">{{currentDetail.userId}}</el-descriptions-item>
                <el-descriptions-item label="记录日期">{{currentDetail.diaryDate}}</el-descriptions-item>
            </el-descriptions>
        </div>
        <div class="detail-section">
            <h4>情绪状态</h4>
            <el-descriptions :column="2" border>
                <el-descriptions-item label="情绪评分">
                    <el-rate v-model="currentDetail.moodScore" :max="10" disabled />
                </el-descriptions-item>
                <el-descriptions-item label="主要情绪">
                    <el-tag :type="getEmotionTagType(currentDetail.mainEmotion)">{{currentDetail.mainEmotion || '-'}}</el-tag>
                </el-descriptions-item>
                <el-descriptions-item label="睡眠质量">{{currentDetail.sleepQuality || '-'}}/5</el-descriptions-item>
                <el-descriptions-item label="压力水平">{{currentDetail.stressLevel || '-'}}/5</el-descriptions-item>
            </el-descriptions>
        </div>
         <div class="detail-section">
            <h4>日记内容</h4>
            <el-descriptions :column="1" border>
                <el-descriptions-item label="情绪触发因素">{{currentDetail.emotionTriggers || '无'}}</el-descriptions-item>
                <el-descriptions-item label="日记内容">{{currentDetail.diaryContent || '无'}}</el-descriptions-item>
            </el-descriptions>
        </div>
         <div class="detail-section">
            <h4>AI情绪分析结果</h4>
            <div class="ai-analysis-result">
                <el-descriptions :column="2" border>
                <el-descriptions-item label="主要情绪">
                    <el-tag :type="getAiEmotionTagType(aiData.primaryEmotion)">{{aiData.primaryEmotion}}</el-tag>
                </el-descriptions-item>
                <el-descriptions-item label="情绪强度">
                    <!-- 进度条 -->
                    <el-progress :percentage="aiData.emotionScore" :color="getEmotionScoreColor(aiData.emotionScore)" :stroke-width="8" />
                </el-descriptions-item>
                <el-descriptions-item label="风险等级">
                    <el-tag :type="getRiskLevelTagType(aiData.riskLevel)">{{getRiskLevelText(aiData.riskLevel) || '-'}}</el-tag>
                </el-descriptions-item>
                <el-descriptions-item label="情绪性质">
                   <el-tag :type="aiData.isNegative ? 'danger' : 'success'">{{aiData.isNegative ? '负面情绪' : '正面情绪'}}</el-tag>
                </el-descriptions-item>
            </el-descriptions>
            </div>
            <div class="ai-suggestion-section">
                <h5>专业建议</h5>
                <div class="suggestion-content">
                    {{aiData.suggestion || '无'}}
                </div>
            </div>
             <div class="ai-suggestion-section">
                <h5>风险描述</h5>
                <div class="risk-content">
                    {{aiData.riskDescription || '无'}}
                </div>
            </div>
             <div class="ai-suggestion-section">
                <h5>改善建议</h5>
               <ul class="improvement-list">
                    <li v-for="item in aiData.improvementSuggestions" :key="item">{{item}}</li>
                </ul>
            </div>
        </div>
        <div class="detail-section">
            <h4>时间信息</h4>
            <el-descriptions :column="2" border>
                    <el-descriptions-item label="创建时间">{{currentDetail.createdAt}}</el-descriptions-item>
                    <el-descriptions-item label="更新时间">{{currentDetail.updatedAt}}</el-descriptions-item>
            </el-descriptions>
        </div>
    </div>
     <template #footer>
        <el-button @click="detailDialogvisiable = false">关闭</el-button>
    </template>
    </el-dialog>
</template>
<script setup>
import PageHeader from '@/components/PageHeader.vue'
import TableSearch from '@/components/TableSearch.vue'
import { getEmotionalLogPage,deleteEmotionalLog } from '@/api/admin'
import { ref,onMounted,reactive } from 'vue'
import { ElMessageBox,ElMessage } from 'element-plus'
const getEmotionTagType = (emotion) => {
  const emotionTypes = {
    '快乐': 'success',
    '平静': 'info',
    '兴奋': 'warning',
    '愤怒': 'danger',
    '悲伤': 'info',
    '焦虑': 'warning'
  }
  return emotionTypes[emotion] || 'info'
}

const getAiEmotionTagType = (emotion) => {
  const emotionTagMap = {
    '快乐': 'success',
    '平静': 'success',
    '兴奋': 'warning',
    '满足': 'success',
    '愤怒': 'danger',
    '悲伤': 'info',
    '焦虑': 'warning',
    '恐惧': 'danger',
    '沮丧': 'info',
    '压力': 'warning'
  }
  return emotionTagMap[emotion] || 'info'
}

const getEmotionScoreColor = (score) => {
  if (score >= 80) return '#f56c6c'
  if (score >= 60) return '#e6a23c'
  if (score >= 40) return '#909399'
  return '#67c23a'
}

const getRiskLevelTagType = (riskLevel) => {
  const riskTagMap = {
    0: 'success',
    1: 'info',
    2: 'warning',
    3: 'danger'
  }
  return riskTagMap[riskLevel] || 'info'
}

const getRiskLevelText = (riskLevel) => {
  const riskTextMap = {
    0: '正常',
    1: '关注',
    2: '预警',
    3: '危机'
  }
  return riskTextMap[riskLevel] || '未知风险等级'
}
const formItem = [
    { comp:'input',prop:'userId',label:'用户ID',placeholder:'请输入用户ID' },
    { comp:'select',prop:'moodScreRange',label:'情绪评分',placeholder:'请选择情绪评分范围',options:[{label:'低分（1-3）',value:'1-3'},{label:'中分（4-6）',value:'4-6'},{label:'高分（7-10）',value:'7-10'}] },
]

//列表
const tableData = ref([])
//分页
const pagination = reactive({
    currentPage:1,
    size:10,
    total:0
})
const handleSearch = async(formData) =>{
    const params = {
        ...pagination,
        ...formData
    }
    const { records,total} = await getEmotionalLogPage(params)
    tableData.value = records
    pagination.total = total    
}
onMounted(() =>{
    handleSearch()
})
//分页改变
const handlePageChange = (page) => {
    pagination.currentPage = page
    handleSearch()
}
//弹窗
const detailDialogvisiable = ref(false)
const currentDetail = ref(null)
const aiData = ref(null)
//详情内容
const viewSectionDetail = (row) =>{
    currentDetail.value = row
    detailDialogvisiable.value = true
    if(row.aiEmotionAnalysis){
        aiData.value = JSON.parse(row.aiEmotionAnalysis)
    }
    else{
        aiData.value = {}
    }
}
//删除
const handleDelete = (row) =>{
    ElMessageBox.confirm('确定删除该条记录吗？', '删除确认', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'danger'
      }).then(() => {
        // 确认删除，调用删除接口
        deleteEmotionalLog(row.id).then(res =>{
           ElMessage.success('删除成功')
           handleSearch()
      })
      })
}
</script>
<style scoped>
/* 详情内容 */
.detail-content .detail-section {
  margin-bottom: 24px;
}
.detail-content .detail-section h4 {
  margin: 0 0 16px 0;
  color: #303133;
  font-size: 16px;
}
.detail-content .detail-section h4 i {
  margin-right: 8px;
  color: #409eff;
}

/* AI分析状态 */
.ai-analysis-status .ai-status-tag {
  margin-bottom: 4px;
}
.ai-analysis-status .ai-status-tag i {
  margin-right: 4px;
}
.ai-analysis-status .ai-analysis-preview {
  font-size: 11px;
  color: #909399;
  margin-top: 2px;
}

/* AI分析结果 */
.ai-analysis-result .ai-keywords-section,
.ai-analysis-result .ai-suggestion-section,
.ai-analysis-result .ai-risk-section,
.ai-analysis-result .ai-improvements-section {
  margin-top: 16px;
  padding: 12px;
  background-color: #f8f9fa;
  border-radius: 4px;
}
.ai-analysis-result .ai-keywords-section h5,
.ai-analysis-result .ai-suggestion-section h5,
.ai-analysis-result .ai-risk-section h5,
.ai-analysis-result .ai-improvements-section h5 {
  margin: 0 0 8px 0;
  color: #606266;
  font-size: 14px;
  font-weight: 600;
}
.ai-analysis-result .ai-keywords-section h5 i,
.ai-analysis-result .ai-suggestion-section h5 i,
.ai-analysis-result .ai-risk-section h5 i,
.ai-analysis-result .ai-improvements-section h5 i {
  margin-right: 6px;
  color: #909399;
}

.ai-analysis-result .keywords-container {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.ai-analysis-result .keywords-container .keyword-tag {
  background-color: #e1f3d8;
  color: #67c23a;
  border-color: #b3d8a4;
}

.ai-analysis-result .suggestion-content,
.ai-analysis-result .risk-content {
  line-height: 1.6;
  color: #606266;
  background-color: white;
  padding: 8px;
  border-radius: 4px;
  border: 1px solid #ebeef5;
}

.ai-analysis-result .improvement-list {
  margin: 0;
  padding-left: 20px;
}
.ai-analysis-result .improvement-list li {
  margin-bottom: 4px;
  color: #606266;
  line-height: 1.5;
}

.ai-analysis-result .ai-analysis-meta {
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid #ebeef5;
}
.ai-analysis-result .ai-analysis-meta .analysis-time {
  margin: 0;
  font-size: 12px;
  color: #909399;
}
.ai-analysis-result .ai-analysis-meta .analysis-time i {
  margin-right: 4px;
}

.ai-analysis-result .el-progress .el-progress__text {
  font-size: 12px !important;
}
</style>
