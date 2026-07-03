import axios from 'axios'
import { ElMessage } from 'element-plus'
// 创建axios实例
const service = axios.create({
    baseURL:'/api',// 所有请求的基础URL
    timeout:5000,// 请求超时时间
})

//请求拦截器
//service是axios实例，用于发送请求
//use接收两个参数，一个是成功回调，一个是失败回调
//成功回调接收请求配置对象，返回请求配置对象
//失败回调接收错误对象，返回错误对象
service.interceptors.request.use(
    //config是请求配置对象，包含请求方法、URL、请求头、请求体等信息
    (config)=>{
        //发送请求之前做什么
        const token = localStorage.getItem('token')
        if(token) {
            // 如果有token，添加到请求头
            config.headers['token'] = token
        }
        return config
    },
    (error) =>{
        //对请求错误做点什么
        return Promise.reject(error)
    }
)
//响应拦截器
service.interceptors.response.use(
    (response)=>{
        //对响应数据做点什么
        const { data,config } = response
        //分清业务处理码和http状态码
        //处理业务状态码
        if(data.code === '200') {
            return data.data
        }else {
            //登录过期
            if(data.code === '-1') {
                if(!config.url?.includes('/login')) {
                    // 登录过期，跳转到登录页
                    ElMessage.error('登录过期，请重新登录')   
                    // 清除token
                    localStorage.removeItem('token')
                    localStorage.removeItem('userInfo')
                    window.location.href = '/login'
                }
                else{
                    ElMessage.error(data.msg || '登录过期，请重新登录')
                    return Promise.reject('网络请求失败....')
                }
            }
        }
    },
    (error) =>{
        //对响应错误做点什么
        return Promise.reject(error)
    }
)
export default service
