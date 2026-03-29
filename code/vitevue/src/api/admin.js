import service from '@/utils/request'
export function login(data) {
    return service.post('/user/login',data)
}
export function categoryTree() {
    return service.get('/knowledge/category/tree')
}
export function articlePage(params) {
    //对于query参数，需要使用params属性
    return service.get('/knowledge/article/page',{params})
}
export function uploadFile(file,businssInfo) {
    const formData = new FormData()
    formData.append('file',file)
    formData.append('businessType','ARTICLE')
    formData.append('businessId',businssInfo.businessId)
    formData.append('businessField','cover')
    return service.post('/file/upload',formData,{
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    })
}
//创建文章
export function createArticle(data) {
    return service.post('/knowledge/article',data)
}
//得到文章详情
export function getArticleDetail(id) {
    return service.get(`/knowledge/article/${id}`)
}
//更新文章
export function updateArticle(id,data) {
    return service.put(`/knowledge/article/${id}`,data)
}
export function changeArticleStatus(id,data) {
    return service.put(`/knowledge/article/${id}/status`,data)
}
export function deleteArticle(id) {
    return service.delete(`/knowledge/article/${id}`)
}
export function getConsultationPage(params) {
    return service.get('/psychological-chat/sessions',{params})
}
export function getSessionDetail(sessionId) {
    return service.get(`/psychological-chat/sessions/${sessionId}/messages`)
}
//情绪日志列表
export function getEmotionalLogPage(params) {
    return service.get('/emotion-diary/admin/page',{params})
}
export function deleteEmotionalLog(id) {
    return service.delete(`/emotion-diary/admin/${id}`)
}
//数据统计
export function getOverview() {
    return service.get('/data-analytics/overview')
}
//退出
export function logout() {
    return service.post('/user/logout')
}
