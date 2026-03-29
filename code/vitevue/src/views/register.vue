<template>
    <div class="container">
        <div class="title">
            <div class="title-text">
                <h2>注册账号</h2>
                <p>请填写注册信息</p>
            </div>
        </div>
        <div class="form-container">
            <!-- ref就是给表单挂一个"遥控器"，控制表单(校验+重置)-->
            <el-form label-position="top" :model="formData" :rules="rules" ref="submitFormRef">
                <el-form-item label="用户名或邮箱" prop="username">
                    <el-input v-model="formData.username" placeholder="请输入用户名" size="large"></el-input>
                </el-form-item>
                <el-form-item label="邮箱" prop="email">
                    <el-input v-model="formData.email" placeholder="请输入邮箱" size="large"></el-input>
                </el-form-item>
                <el-form-item label="昵称" prop="nickname">
                    <el-input v-model="formData.nickname" placeholder="请输入昵称(可选项)" size="large"></el-input>
                </el-form-item>
                <el-form-item label="手机号" prop="phone">
                    <el-input v-model="formData.phone" placeholder="请输入手机号(可选项)" size="large"></el-input>
                </el-form-item>
                <el-form-item label="密码" prop="password">
                    <el-input v-model="formData.password" placeholder="请输入密码" size="large" type="password" show-password></el-input>
                </el-form-item>
                <el-form-item label="确认密码" prop="confirmPassword">
                    <el-input v-model="formData.confirmPassword" placeholder="请输入确认密码" size="large" type="password" show-password></el-input>
                </el-form-item>
                <el-form-item >
                    <el-button class="btn" type="primary" @click="submitForm(submitFormRef)">注册</el-button>
                </el-form-item>
            </el-form>
        </div>
    </div>
</template>
<script setup>
import { ref, reactive, onMounted} from 'vue'
import { register } from '@/api/frontend'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
const router = useRouter()
const formData = ref({
    "username": "",
    "email": "",
    "nickname": "",
    "phone": "",
    "password": "",
    "confirmPassword": "",
    "gender": 0,//性别 0：男 1：女
    "userType": 1,//用户类型 1：普通用户 
})
//校验规则
const rules = reactive({
    "username": [
        { required: true, message: "请输入用户名", trigger: "blur" }
    ],
    "email": [
        { required: true, message: "请输入邮箱", trigger: "blur" }
    ],
    "password": [
        { required: true, message: "请输入密码", trigger: "blur" }
    ],
    "confirmPassword": [
        { required: true, message: "请输入确认密码", trigger: "blur" }
    ]  
})
//表单提交
const submitFormRef = ref(null)
//提交表单
const submitForm = async (formEl) => {
    if(!formEl){
        return
    }
    formEl.validate(async (valid) => {
        register(formData.value).then(({data}) =>{
           if(!data){
            ElMessage.success('注册成功')
            //重置表单
            router.push('/author/login')
           }
           if(data.code === "BUSINESS_ERROR"){
            ElMessage.error(data.message)
           }
           
        })
    })
}
</script>
<style scoped>
.container {
  width: 384px;
}

.container .flex-box {
  display: flex;
  align-items: center;
}

.title .title-text {
  text-align: center;
}

/* 标题主文字 */
.title-text h2 {
  font-size: 36px;
  margin-bottom: 10px;
}

/* 标题副标题 */
.title-text p {
  font-size: 18px;
  color: #6b7280;
}

.container .form-container {
  margin-top: 30px;
}

/* 表单按钮 */
.form-container .btn {
  margin-top: 40px;
  width: 100%;
}

/* 表单底部区域 */
.form-container .footer {
  padding: 30px;
  text-align: center;
}
</style>
