<template>
  <div>
    <div class="page-header">
      <div>
        <h2>数据分析</h2>
        <p>查看销售、客户、试菜转化、复购和菜单渗透情况</p>
      </div>
    </div>

    <el-row :gutter="20" class="stat-row">
      <el-col :xs="24" :sm="12" :md="12" :lg="6">
        <el-card>
          <div class="stat-title">本月销售额</div>
          <div class="stat-number">¥86,000</div>
          <div class="stat-desc">较上月 +12%</div>
        </el-card>
      </el-col>

      <el-col :xs="24" :sm="12" :md="12" :lg="6">
        <el-card>
          <div class="stat-title">试菜转化率</div>
          <div class="stat-number">42%</div>
          <div class="stat-desc">试菜后产生首单客户占比</div>
        </el-card>
      </el-col>

      <el-col :xs="24" :sm="12" :md="12" :lg="6">
        <el-card>
          <div class="stat-title">复购率</div>
          <div class="stat-number">35%</div>
          <div class="stat-desc">已成交客户中复购客户占比</div>
        </el-card>
      </el-col>

      <el-col :xs="24" :sm="12" :md="12" :lg="6">
        <el-card>
          <div class="stat-title">菜单渗透率</div>
          <div class="stat-number">28%</div>
          <div class="stat-desc">已上菜单餐厅占比</div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20">
      <el-col :xs="24" :lg="12">
        <el-card class="section-card">
          <template #header>
            <strong>城市销售排行</strong>
          </template>

          <el-table :data="citySales" style="width: 100%" table-layout="auto">
            <el-table-column prop="city" label="城市" />
            <el-table-column prop="sales" label="销售额" />
            <el-table-column prop="customers" label="客户数" />
            <el-table-column prop="rank" label="排名" />
          </el-table>
        </el-card>
      </el-col>

      <el-col :xs="24" :lg="12">
        <el-card class="section-card">
          <template #header>
            <strong>客户等级分布</strong>
          </template>

          <el-table :data="customerLevels" style="width: 100%" table-layout="auto">
            <el-table-column prop="level" label="客户等级" />
            <el-table-column prop="count" label="数量" />
            <el-table-column prop="percent" label="占比" />
            <el-table-column prop="description" label="说明" />
          </el-table>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20">
      <el-col :xs="24" :lg="12">
        <el-card class="section-card">
          <template #header>
            <strong>试菜转化分析</strong>
          </template>

          <el-table :data="tastingAnalysis" style="width: 100%" table-layout="auto">
            <el-table-column prop="stage" label="阶段" />
            <el-table-column prop="count" label="数量" />
            <el-table-column prop="rate" label="比例" />
          </el-table>
        </el-card>
      </el-col>

      <el-col :xs="24" :lg="12">
        <el-card class="section-card">
          <template #header>
            <strong>复购提醒</strong>
          </template>

          <el-table :data="repurchaseReminders" style="width: 100%" table-layout="auto">
            <el-table-column prop="customer" label="客户名称" min-width="150" />
            <el-table-column prop="lastOrder" label="最近下单" width="120" />
            <el-table-column prop="days" label="未下单天数" width="110" />
            <el-table-column prop="action" label="建议动作" min-width="160" />
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
const citySales = [
  {
    city: '昆明',
    sales: '¥32,000',
    customers: 36,
    rank: 1,
  },
  {
    city: '北京',
    sales: '¥28,000',
    customers: 21,
    rank: 2,
  },
  {
    city: '成都',
    sales: '¥18,000',
    customers: 18,
    rank: 3,
  },
  {
    city: '上海',
    sales: '¥8,000',
    customers: 15,
    rank: 4,
  },
]

const customerLevels = [
  {
    level: 'A级客户',
    count: 18,
    percent: '14%',
    description: '高价值、稳定复购、适合品牌联动',
  },
  {
    level: 'B级客户',
    count: 36,
    percent: '28%',
    description: '有稳定潜力，可重点培养',
  },
  {
    level: 'C级客户',
    count: 42,
    percent: '33%',
    description: '已成交但复购不稳定',
  },
  {
    level: 'D级客户',
    count: 32,
    percent: '25%',
    description: '已接触但未成交，需要孵化',
  },
]

const tastingAnalysis = [
  {
    stage: '已预约试菜',
    count: 28,
    rate: '100%',
  },
  {
    stage: '已完成试菜',
    count: 22,
    rate: '79%',
  },
  {
    stage: '已产生首单',
    count: 12,
    rate: '43%',
  },
  {
    stage: '已上菜单',
    count: 8,
    rate: '29%',
  },
]

const repurchaseReminders = [
  {
    customer: '云腿私房菜',
    lastOrder: '2026-04-12',
    days: 32,
    action: '提醒复购，推荐整腿私厨级',
  },
  {
    customer: '北京某酒店中餐厅',
    lastOrder: '2026-04-08',
    days: 36,
    action: '结合菜单换季做新品推荐',
  },
  {
    customer: '成都企业礼赠客户',
    lastOrder: '2026-03-20',
    days: 55,
    action: '提前沟通节日礼赠方案',
  },
]
</script>

<style scoped>
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
  gap: 16px;
}

.page-header h2 {
  margin: 0;
}

.page-header p {
  margin: 8px 0 0;
  color: #666;
  font-size: 14px;
}

.stat-row {
  margin-bottom: 20px;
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

.stat-desc {
  margin-top: 8px;
  color: #999;
  font-size: 13px;
}

.section-card {
  margin-bottom: 20px;
}

@media (max-width: 768px) {
  .page-header {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>