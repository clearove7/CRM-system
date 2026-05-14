<script setup lang="ts">
import { computed } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'
import {
  House,
  User,
  Avatar,
  Notebook,
  ChatLineRound,
  Goods,
  DataAnalysis,
} from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()

const username = computed(() => localStorage.getItem('username') || '管理员')

const role = computed(() => localStorage.getItem('role') || '')

const roleText = computed(() => {
  if (role.value === 'chairman') return '董事长'
  if (role.value === 'city_manager') return '城市负责人'
  if (role.value === 'sales') return '销售人员'

  return '管理员'
})

const canViewReports = computed(() => {
  return role.value === 'chairman' || role.value === 'city_manager'
})

const activeMenu = computed(() => route.path)

const goTo = (path: string) => {
  router.push(path)
}

const logout = () => {
  localStorage.removeItem('isLogin')
  localStorage.removeItem('username')
  localStorage.removeItem('role')
  router.push('/login')
}
</script>

<template>
  <el-container class="admin-layout">
    <el-aside class="sidebar">
      <div class="logo">一腿 CRM</div>

      <el-menu
        :default-active="activeMenu"
        class="side-menu"
        background-color="#1f2937"
        text-color="#d1d5db"
        active-text-color="#ffffff"
        router
      >
        <el-menu-item index="/" @click="goTo('/')">
          <el-icon><House /></el-icon>
          <span>首页看板</span>
        </el-menu-item>

        <el-menu-item index="/customers" @click="goTo('/customers')">
          <el-icon><User /></el-icon>
          <span>客户管理</span>
        </el-menu-item>

        <el-menu-item index="/chefs" @click="goTo('/chefs')">
          <el-icon><Avatar /></el-icon>
          <span>主厨管理</span>
        </el-menu-item>

        <el-menu-item index="/tastings" @click="goTo('/tastings')">
          <el-icon><Notebook /></el-icon>
          <span>试菜记录</span>
        </el-menu-item>

        <el-menu-item index="/followups" @click="goTo('/followups')">
          <el-icon><ChatLineRound /></el-icon>
          <span>跟进记录</span>
        </el-menu-item>

        <el-menu-item index="/orders" @click="goTo('/orders')">
          <el-icon><Goods /></el-icon>
          <span>订单管理</span>
        </el-menu-item>

        <el-menu-item
          v-if="canViewReports"
          index="/reports"
          @click="goTo('/reports')"
        >
          <el-icon><DataAnalysis /></el-icon>
          <span>数据分析</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <el-container>
      <el-header class="top-header">
        <div class="system-title">
          <strong>“一腿”牌诺邓火腿 CRM 管理系统</strong>
        </div>

        <div class="header-right">
          <span class="user-info">
            当前用户：{{ username }}（{{ roleText }}）
          </span>

          <el-button size="small" @click="logout">
            退出登录
          </el-button>
        </div>
      </el-header>

      <el-main class="main-content">
        <RouterView />
      </el-main>
    </el-container>
  </el-container>
</template>

<style scoped>
.admin-layout {
  min-height: 100vh;
  width: 100%;
  background-color: #f5f7fa;
}

.sidebar {
  width: 220px;
  min-width: 220px;
  background-color: #1f2937;
  color: white;
}

.logo {
  height: 60px;
  line-height: 60px;
  text-align: center;
  font-size: 20px;
  font-weight: bold;
  background-color: #111827;
}

.side-menu {
  border-right: none;
}

.top-header {
  height: 60px;
  background-color: white;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  flex-wrap: wrap;
  gap: 12px;
}

.system-title {
  font-size: 16px;
  color: #111827;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-info {
  color: #666;
  font-size: 14px;
}

.main-content {
  padding: 24px;
  width: 100%;
  min-width: 0;
  overflow-x: hidden;
}

/* 笔记本小屏幕适配 */
@media (max-width: 1200px) {
  .sidebar {
    width: 190px;
    min-width: 190px;
  }

  .logo {
    font-size: 18px;
  }

  .main-content {
    padding: 18px;
  }

  .system-title {
    font-size: 15px;
  }
}

/* 平板或更小屏幕适配 */
@media (max-width: 768px) {
  .admin-layout {
    display: block;
  }

  .sidebar {
    width: 100%;
    min-width: 100%;
  }

  .top-header {
    height: auto;
    padding: 12px 16px;
    align-items: flex-start;
  }

  .header-right {
    width: 100%;
    justify-content: space-between;
  }

  .main-content {
    padding: 14px;
  }
}
</style>