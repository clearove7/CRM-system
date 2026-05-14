<template>
  <div>
    <div class="page-header">
      <div>
        <h2>客户详情</h2>
        <p>查看客户基础资料、主厨关系、试菜记录和销售跟进情况</p>
      </div>

      <el-button @click="goBack">返回客户列表</el-button>
    </div>

    <el-card class="section-card">
      <template #header>
        <strong>客户基础信息</strong>
      </template>

      <el-descriptions :column="2" border>
        <el-descriptions-item label="客户名称">
          云腿私房菜
        </el-descriptions-item>

        <el-descriptions-item label="餐厅/企业名称">
          云腿私房菜高端中餐厅
        </el-descriptions-item>

        <el-descriptions-item label="所在城市">
          昆明
        </el-descriptions-item>

        <el-descriptions-item label="客户类型">
          高端中餐
        </el-descriptions-item>

        <el-descriptions-item label="客户等级">
          <el-tag type="danger">A级客户</el-tag>
        </el-descriptions-item>

        <el-descriptions-item label="合作状态">
          已试菜
        </el-descriptions-item>

        <el-descriptions-item label="负责人">
          张三
        </el-descriptions-item>

        <el-descriptions-item label="最近跟进">
          2026-05-14
        </el-descriptions-item>

        <el-descriptions-item label="客户备注" :span="2">
          主厨对诺邓火腿接受度较高，适合继续推动菜单上线。
        </el-descriptions-item>
      </el-descriptions>
    </el-card>

    <el-card class="section-card">
      <template #header>
        <strong>联系人信息</strong>
      </template>

      <el-table :data="contacts" style="width: 100%" table-layout="auto">
        <el-table-column prop="name" label="姓名" />
        <el-table-column prop="position" label="职位" />
        <el-table-column prop="phone" label="手机" />
        <el-table-column prop="wechat" label="微信" />
        <el-table-column prop="isDecisionMaker" label="是否决策人" />
      </el-table>
    </el-card>

    <el-card class="section-card">
      <template #header>
        <strong>主厨信息</strong>
      </template>

      <el-table :data="chefs" style="width: 100%" table-layout="auto">
        <el-table-column prop="name" label="主厨姓名" />
        <el-table-column prop="cuisine" label="菜系" />
        <el-table-column prop="specialty" label="擅长方向" />
        <el-table-column prop="acceptance" label="产品接受度" />
        <el-table-column prop="coBranding" label="是否愿意联名" />
      </el-table>
    </el-card>

    <el-card class="section-card">
      <template #header>
        <strong>试菜记录</strong>
      </template>

      <el-table :data="tastings" style="width: 100%" table-layout="auto">
        <el-table-column prop="date" label="试菜日期" />
        <el-table-column prop="part" label="使用部位" />
        <el-table-column prop="dish" label="菜品名称" />
        <el-table-column prop="feedback" label="主厨反馈" />
        <el-table-column prop="menuStatus" label="是否上菜单" />
      </el-table>
    </el-card>

    <el-card class="section-card">
      <template #header>
        <strong>跟进记录</strong>
      </template>

      <el-timeline>
        <el-timeline-item
          v-for="item in followups"
          :key="item.date"
          :timestamp="item.date"
          placement="top"
        >
          <el-card>
            <p><strong>{{ item.method }}</strong></p>
            <p>{{ item.content }}</p>
            <p class="next-action">下一步：{{ item.nextAction }}</p>
          </el-card>
        </el-timeline-item>
      </el-timeline>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const goBack = () => {
  router.push('/customers')
}

const contacts = [
  {
    name: '李主厨',
    position: '行政总厨',
    phone: '13800000000',
    wechat: 'lichu001',
    isDecisionMaker: '是',
  },
  {
    name: '王经理',
    position: '餐厅经理',
    phone: '13900000000',
    wechat: 'wangmanager',
    isDecisionMaker: '否',
  },
]

const chefs = [
  {
    name: '李主厨',
    cuisine: '云南菜 / 高端中餐',
    specialty: '火腿入菜、菌菇菜品',
    acceptance: '高',
    coBranding: '可沟通',
  },
]

const tastings = [
  {
    date: '2026-05-12',
    part: '整腿私厨级',
    dish: '诺邓火腿蒸鸡枞菌',
    feedback: '香气明显，咸度可接受，适合做季节菜单',
    menuStatus: '待确认',
  },
]

const followups = [
  {
    date: '2026-05-14',
    method: '微信跟进',
    content: '主厨反馈较好，愿意继续测试另一款熟成度产品。',
    nextAction: '发送产品报价，推动首单',
  },
  {
    date: '2026-05-12',
    method: '现场试菜',
    content: '完成第一次试菜，主厨重点关注香气、咸度和油脂表现。',
    nextAction: '72小时内回访',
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

.section-card {
  margin-bottom: 18px;
}

.next-action {
  color: #666;
  font-size: 14px;
}

@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
