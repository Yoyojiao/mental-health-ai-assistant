import { createRouter, createWebHistory } from 'vue-router'
import BackendLayout from '@/components/BackendLayout.vue'
import AuthLayout from '@/components/AuthLayout.vue'
import FrontendLayout from '@/components/FrontendLayout.vue'



const backendRoutes =[
    {
        path:'/back',
        redirect:'/back/data',//重定向
        component:BackendLayout,
        children:[
            {
                path:'data',
                component:()=>import('@/views/data.vue'),
                meta:{
                    title:'数据分析',
                    icon:'PieChart'
                }
            },
            {
                path:'knowledge',
                component:()=>import('@/views/knowledge.vue'),
                meta:{
                    title:'知识文章',
                    icon:'Document'
                }
            },
            {
                path:'consultations',
                component:()=>import('@/views/consultations.vue'),
                meta:{
                    title:'咨询分析',
                    icon:'ChatSquare'
                }
            },
            {
                path:'emotional',
                component:()=>import('@/views/emotional.vue'),
                meta:{
                    title:'情绪日志',
                    icon:'User'
                }
            }
           
        ]
    },
    {
        path:'/author',
        component:AuthLayout,
        children:[
            {
                path:'login',
                component:()=>import('@/views/login.vue'),
                meta:{
                    title:'登录'
                }
            },
            {
                path:'register',
                component:()=>import('@/views/register.vue'),
                meta:{
                    title:'注册'
                }
            }
        ]
    }


]

const frontendRoutes =[
    {
        path:'/',
        component:FrontendLayout,
        children:[
            {
                path:'',
                component:()=>import('@/views/home.vue')
            },
            {
                path:'consultation',
                component:()=>import('@/views/consultation.vue')
            },
            {
                path:'emotion-diary',
                component:()=>import('@/views/emotionDiary.vue')
            },
            {
                path:'knowledge',
                component:()=>import('@/views/frontendKnowledge.vue')
            },
            {
                path:'knowledge/article/:id',
                component:()=>import('@/views/articleDetail.vue'),
                props:true
            },
        ]
    }   
]
const router = createRouter({
    history:createWebHistory(),
    routes:[...backendRoutes,...frontendRoutes]
})

//路由前置守卫
router.beforeEach((to,from,next) =>{
    const token = localStorage.getItem('token')
    //
    if(token){
        //如果是后台用户
        const userInfo = JSON.parse(localStorage.getItem('userInfo'))
        if(userInfo.userType === 2){
            //且访问后台
            if(to.path.startsWith('/back')){
                next()
            }else{
                //如果不是后台路由，就跳转到后台首页
                next('/back/data')
            }
        }else if(userInfo.userType === 1){
            //用户端账号只能访问前台路由
            //如果访问后台路由或者注册和登录页面，就跳转到前台首页，防止重复登录
            if(to.path.startsWith('/back') || to.path.startsWith('/author')){
                next('/')
            }
            else{
                next()
            }
        }
        else{
            //如果不是管理员，就跳转到登录页
            next('/author/login')
        }

    }
    else{
        //如果没有token，但是访问的是后端路由，就跳转到登录页
        if(to.path.startsWith('/back')){
            next('/author/login')
        }
        else{
            //如果没有token，但是访问的是登录页或注册页或者前台页面，就放行
            next()
        }
    }
})
export default router