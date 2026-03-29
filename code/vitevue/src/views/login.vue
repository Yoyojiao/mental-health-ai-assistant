<template>
    <div class="container">
        <div class="title">
            <div class="back-home">
                <el-icon><Back /></el-icon>
                <span>返回首页</span>
            </div>
            <div class="title-text">
                <h2>登录您的账户</h2>
                <p>输入您的登录信息</p>
            </div>
        </div>
        <div class="form-container">
            <el-form ref="ruleFormRef" 
            :model="formData" 
            :rules="rules"
            label-position="top"
            >
            <el-form-item label="用户名" prop="username">
                <el-input v-model="formData.username" size="large" placeholder="请输入用户名" />
            </el-form-item>
            <el-form-item label="密码" prop="password">
                <el-input v-model="formData.password" size="large" placeholder="请输入密码" type="password" show-password />
            </el-form-item>
            <el-button class="btn" size="large" type="primary" @click="submitForm(ruleFormRef)">登录</el-button>
            </el-form>
            <div class="footer">还没有账户？<router-link to="/author/register">去注册</router-link></div>
            </div>
    </div>
</template>
<script setup>
import { ref,reactive } from 'vue'
import { login } from '@/api/admin'
import { useRouter } from 'vue-router'
const router = useRouter()
const ruleFormRef = ref(null)
const formData = reactive({
    username:'',
    password:''
})
const rules = reactive({
    username:[
        //是否必填，触发事件为失去焦点时
        { required: true, message: '请输入用户名', trigger: 'blur' }
    ],
    password:[
        { required: true, message: '请输入密码', trigger: 'blur' }
    ]
})
//登录
const submitForm = async (formEl) =>{
    if(!formEl) return
    await formEl.validate((valid) =>{
        if(valid){
            // console.log('登录信息',formData)
            login(formData).then(data =>{
                //判断token是否存在
                if(!data.token){
                    return console.log( '登录失败')
                }
                else{
                    //保存token 和用户信息
                    localStorage.setItem('token',data.token)
                    //JSON.stringify将用户信息转换为字符串存储
                    localStorage.setItem('userInfo',JSON.stringify(data.userInfo))
                    //根据用户的角色决定跳转的路径
                    if(data.userInfo.userType === 2){
                        router.push('/back/data')
                    }
                    else{
                        router.push('/')
                    }
                }
            })
        }
    })
}
</script>
<style scoped>
.container {
   width: 384px;
}
.container .back-home {
    margin-bottom: 60px;
}
.title-text{
    text-align: center;
}
.title-text h2{
   font-size: 32px;
   margin-bottom: 10px;
}
.title-text p{
    font-size: 18px;
    color:#6b7280;
}
.form-container{
    margin-top: 30px;
}
.form-container .btn{
    margin-top: 40px;
    width: 100%;
}
.form-container .footer{
    padding:30px;
    text-align: center;
}
</style>
