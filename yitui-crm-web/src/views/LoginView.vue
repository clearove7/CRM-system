<template>
  <div class="login-page">
    <el-card class="login-card">
      <div class="login-title">
        <h2>一腿 CRM 管理系统</h2>
        <p>高端餐饮客户与主厨关系管理平台</p>
      </div>

      <el-form :model="loginForm" label-position="top">
        <el-form-item label="账号">
          <el-input
            v-model="loginForm.username"
            placeholder="请输入账号"
            size="large"
          />
        </el-form-item>

        <el-form-item label="密码">
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            size="large"
            show-password
          />
        </el-form-item>

        <el-form-item label="角色">
          <el-select
            v-model="loginForm.role"
            placeholder="请选择登录角色"
            size="large"
            style="width: 100%"
          >
            <el-option label="董事长" value="chairman" />
            <el-option label="城市负责人" value="city_manager" />
            <el-option label="销售人员" value="sales" />
          </el-select>
        </el-form-item>

        <el-button
          type="primary"
          size="large"
          class="login-button"
          @click="handleLogin"
        >
          登录
        </el-button>
      </el-form>

      <div class="demo-info">
        测试账号：任意输入即可登录
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const router = useRouter()

const loginForm = reactive({
  username: '',
  password: '',
  role: '',
})

const handleLogin = () => {
  if (!loginForm.username) {
    ElMessage.warning('请输入账号')
    return
  }

  if (!loginForm.password) {
    ElMessage.warning('请输入密码')
    return
  }

  if (!loginForm.role) {
    ElMessage.warning('请选择角色')
    return
  }

  localStorage.setItem('isLogin', 'true')
  localStorage.setItem('username', loginForm.username)
  localStorage.setItem('role', loginForm.role)

  ElMessage.success('登录成功')
  router.push('/')
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    linear-gradient(135deg, #111827 0%, #374151 100%);
  padding: 20px;
}

.login-card {
  width: 420px;
  max-width: 100%;
  border-radius: 12px;
}

.login-title {
  text-align: center;
  margin-bottom: 28px;
}

.login-title h2 {
  margin: 0;
  font-size: 26px;
}

.login-title p {
  margin-top: 10px;
  color: #666;
  font-size: 14px;
}

.login-button {
  width: 100%;
  margin-top: 10px;
}

.demo-info {
  margin-top: 18px;
  text-align: center;
  color: #999;
  font-size: 13px;
}
</style>