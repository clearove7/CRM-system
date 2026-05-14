<template>
  <div>
    <h2>首页看板</h2>

    <el-row :gutter="20" class="stat-row">
      <el-col :xs="24" :sm="12" :md="12" :lg="6" :xl="6">
        <el-card>
          <div class="stat-title">客户总数</div>
          <div class="stat-number">128</div>
        </el-card>
      </el-col>

      <el-col :xs="24" :sm="12" :md="12" :lg="6" :xl="6">
        <el-card>
          <div class="stat-title">本月新增客户</div>
          <div class="stat-number">18</div>
        </el-card>
      </el-col>

      <el-col :xs="24" :sm="12" :md="12" :lg="6" :xl="6">
        <el-card>
          <div class="stat-title">本月试菜次数</div>
          <div class="stat-number">12</div>
        </el-card>
      </el-col>

      <el-col :xs="24" :sm="12" :md="12" :lg="6" :xl="6">
        <el-card>
          <div class="stat-title">本月成交金额</div>
          <div class="stat-number">¥86,000</div>
        </el-card>
      </el-col>
    </el-row>

    <el-card class="section-card">
      <template #header>
        <strong>今日待跟进客户</strong>
      </template>

      <el-table :data="followups" style="width: 100%" table-layout="auto">
        <el-table-column prop="customer" label="客户名称" />
        <el-table-column prop="city" label="城市" />
        <el-table-column prop="status" label="当前状态" />
        <el-table-column prop="nextAction" label="下一步动作" />
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
const followups = [
  {
    customer: '云腿私房菜',
    city: '昆明',
    status: '已试菜',
    nextAction: '72小时回访，推动首单',
  },
  {
    customer: '上海某高端中餐厅',
    city: '上海',
    status: '已加微信',
    nextAction: '发送产品册并预约试菜',
  },
  {
    customer: '北京某酒店中餐厅',
    city: '北京',
    status: '已首单',
    nextAction: '提醒复购',
  },
]
</script>

<style scoped>
.stat-row {
  margin-top: 20px;
  margin-bottom: 24px;
}

.stat-title {
  color: #666;
  font-size: 14px;
}

.stat-number {
  margin-top: 10px;
  font-size: 28px;
  font-weight: bold;
}

.section-card {
  margin-top: 20px;
}
</style>