<template>
    <div>
        <PageHeader title="知识文章">
            <template #buttons>
                <el-button type="primary" @click="handleEdit({})">新增</el-button>
            </template>
        </PageHeader>
        <TableSearch :formItem="formItem" @search="handleSearch"/>
        <el-table :data="tableData" style="width: 100%;margin-top: 25px;">
            <el-table-column  label="文章标题" width="450" fixed="left">
                <template #default="scope">
                    <!-- scope拿到当前行的数据 -->
                    <div style="display: flex; align-items: center;">
                        <el-icon><timer /></el-icon>
                         <span>{{ scope.row.title }}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column  label="分类" width="200">
                <template #default="scope">
                     <div style="display: flex; align-items: center;">
                        <el-icon><timer /></el-icon>
                        <span>{{ categoryMap[scope.row.categoryId] }}</span>
                    </div>
                </template>
            </el-table-column>
           <el-table-column prop="authorName" label="作者" width="150" />
           <el-table-column prop="readCount" label="阅读量" width="150" />
           <el-table-column prop="publishedAt" label="发布时间" width="150" />
            <el-table-column  label="操作" width="240" fixed="right">
                <template #default="scope">
                     <el-button @click="handleEdit(scope.row)"  text type="primary" >编辑</el-button>
                     <el-button text  v-if="scope.row.status === 0 || scope.row.status === 2" type="success" @click="handlePublish(scope.row)">发布</el-button>
                     <el-button text  v-if="scope.row.status === 1" type="warning" @click="handleUnpublish(scope.row)">下线</el-button>
                     <el-button text  type="danger" @click="handleDelete(scope.row)">删除</el-button>
                </template>
            </el-table-column>
        </el-table>
        <!-- 分页组件 -->
        <el-pagination
        :page-size="pagination.size"
        layout="prev, pager, next" 
        :total="pagination.total"
        @change="handlePageChange"
         />
         <AticleDialog v-model:modelValue="dialogVisible" :article="currentArticle" :categoryList="categories" @success="handleSuccess" />
    </div>
</template>
<script setup>
import { onMounted, reactive,ref } from 'vue'
import PageHeader from '@/components/PageHeader.vue'
import TableSearch from '@/components/TableSearch.vue'
import { categoryTree,articlePage,getArticleDetail,changeArticleStatus,deleteArticle } from '@/api/admin'
import AticleDialog from '@/components/AticleDialog.vue'
import { ElMessageBox,ElMessage } from 'element-plus'

const formItem = [
    { comp:'input',prop:'title',label:'文章标题',placeholder:'请输入文章标题'},
    { comp:'select',prop:'categoryId',label:'分类',placeholder:'请选择分类'},
    { comp:'select',prop:'status',label:'分类',placeholder:'请选择分类',options:[
        {label:'草稿',value:'0'},
        {label:'已发布',value:'1'},
        {label:'已下线',value:'2'},
    ]}
]
//分页参数
const pagination = reactive({
    currentPage:1,
    size:10,
    total:0
})
//列表数据
const tableData = ref([])
//拿到搜索表单数据
const handleSearch =async (formData) => {
    console.log("查询",formData)
    //合并分页参数
    const params = {...pagination,...formData}
    //调用分页查询接口
    const { records,total} = await articlePage(params)
    tableData.value = records
    pagination.total = total
}
//分页改变
const handlePageChange = (page) => {
    pagination.currentPage = page
    handleSearch()
}
//分类映射
const categoryMap = reactive({})
//新增和编辑
const dialogVisible = ref(false)
//分类列表
const categories = ref([])
onMounted(async() =>{
    const data = await categoryTree()
    categories.value = data.map(item =>{
        categoryMap[item.id] = item.categoryName
        return {
            label:item.categoryName,
            value:item.id
        }
    })
    formItem[1].options=categories.value
    //获取列表
    handleSearch()
})
//新增成功后刷新列表
const handleSuccess = () =>{
    dialogVisible.value = false
    //新增成功后刷新列表
    handleSearch()
}
const currentArticle = ref(null)
//拿到当前行的数据——编辑功能
const handleEdit = (row) => {
    console.log("编辑",row)
    if(!row.id){
        //如果没有id，说明是新增
        dialogVisible.value = true
        currentArticle.value = null
    }else{
        //如果有id，说明是编辑
        getArticleDetail(row.id).then(res =>{
            currentArticle.value = res
            dialogVisible.value = true
        })
    }
}
//发布文章
const handlePublish = (row) => {
    ElMessageBox.confirm(`确定发布文章${row.title}吗？`, '确认', {
        confirmButtonText: '确认发布',
        cancelButtonText: '取消',
        type: 'info'
    }).then(() => {
        changeArticleStatus(row.id,{status:'1'}).then(res =>{
            ElMessage.success('发布成功')
            //刷新列表
            handleSearch()
        })
    })
}
//下线文章
const handleUnpublish = (row) => {
      ElMessageBox.confirm(`确定下线文章${row.title}吗？`, '确认', {
        confirmButtonText: '确认下线',
        cancelButtonText: '取消',
        type: 'warning'
    }).then(() => {
        changeArticleStatus(row.id,{status:'2'}).then(res =>{
            ElMessage.success('下线成功')
            //刷新列表
            handleSearch()
        })
    })
}
const handleDelete = (row) => {
    ElMessageBox.confirm(`确定删除文章${row.title}吗？`, '确认', {
        confirmButtonText: '确认删除',
        cancelButtonText: '取消',
        type: 'danger'
    }).then(() => {
        deleteArticle(row.id).then(res =>{
            ElMessage.success('删除成功')
            //刷新列表
            handleSearch()
        })
    })
}
</script>
