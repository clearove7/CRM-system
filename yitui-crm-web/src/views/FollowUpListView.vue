<template>
  <div>
    <div class="page-header">
      <div>
        <h2>跟进记录</h2>
        <p>记录客户沟通、销售动作、下次跟进时间和复购提醒</p>
      </div>

      <el-button type="primary" @click="openAddDialog">新增跟进记录</el-button>
    </div>

    <el-card class="filter-card">
      <el-form :inline="true" class="filter-form">
        <el-form-item label="客户名称">
          <el-input v-model="searchCustomer" placeholder="请输入客户名称" clearable />
        </el-form-item>

        <el-form-item label="跟进方式">
          <el-select v-model="searchMethod" placeholder="请选择方式" clearable style="width: 160px">
            <el-option label="微信" value="微信" />
            <el-option label="电话" value="电话" />
            <el-option label="现场拜访" value="现场拜访" />
            <el-option label="试菜回访" value="试菜回访" />
            <el-option label="节日营销" value="节日营销" />
            <el-option label="复购提醒" value="复购提醒" />
          </el-select>
        </el-form-item>

        <el-form-item label="客户意向">
          <el-select
            v-model="searchIntention"
            placeholder="请选择意向"
            clearable
            style="width: 160px"
          >
            <el-option label="高" value="高" />
            <el-option label="中" value="中" />
            <el-option label="低" value="低" />
          </el-select>
        </el-form-item>

        <el-form-item>
          <el-button type="primary">查询</el-button>
          <el-button @click="resetSearch">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card class="table-card">
      <el-table :data="filteredFollowups" style="width: 100%" table-layout="auto">
        <el-table-column prop="date" label="跟进日期" width="120" />
        <el-table-column prop="customer" label="客户名称" min-width="160" />
        <el-table-column prop="contact" label="联系人/主厨" width="120" />
        <el-table-column prop="method" label="跟进方式" width="110" />
        <el-table-column prop="content" label="跟进内容" min-width="240" />

        <el-table-column prop="intention" label="客户意向" width="100">
          <template #default="scope">
            <el-tag :type="getIntentionType(scope.row.intention)">
              {{ scope.row.intention }}
            </el-tag>
          </template>
        </el-table-column>

        <el-table-column prop="nextAction" label="下一步动作" min-width="180" />
        <el-table-column prop="nextFollowUp" label="下次跟进" width="130" />
        <el-table-column prop="owner" label="负责人" width="100" />

        <el-table-column label="操作" fixed="right" width="210">
          <template #default="scope">
            <el-button link type="primary" @click="openDetailDialog(scope.row)">
              详情
            </el-button>

            <el-button link type="primary" @click="openEditDialog(scope.row)">
              编辑
            </el-button>

            <el-button link type="danger" @click="deleteFollowup(scope.row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 新增 / 编辑跟进记录弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEditMode ? '编辑跟进记录' : '新增跟进记录'"
      width="760px"
      :close-on-click-modal="false"
    >
      <el-form :model="followupForm" label-width="110px">
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12">
            <el-form-item label="跟进日期">
              <el-date-picker
                v-model="followupForm.date"
                type="date"
                placeholder="选择日期"
                style="width: 100%"
                value-format="YYYY-MM-DD"
              />
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="客户名称">
              <el-input v-model="followupForm.customer" placeholder="请输入客户名称" />
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="联系人/主厨">
              <el-input v-model="followupForm.contact" placeholder="请输入联系人或主厨姓名" />
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="跟进方式">
              <el-select
                v-model="followupForm.method"
                placeholder="请选择跟进方式"
                style="width: 100%"
              >
                <el-option label="微信" value="微信" />
                <el-option label="电话" value="电话" />
                <el-option label="现场拜访" value="现场拜访" />
                <el-option label="试菜回访" value="试菜回访" />
                <el-option label="节日营销" value="节日营销" />
                <el-option label="复购提醒" value="复购提醒" />
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="客户意向">
              <el-select
                v-model="followupForm.intention"
                placeholder="请选择客户意向"
                style="width: 100%"
              >
                <el-option label="高" value="高" />
                <el-option label="中" value="中" />
                <el-option label="低" value="低" />
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="负责人">
              <el-input v-model="followupForm.owner" placeholder="请输入销售负责人" />
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="下次跟进">
              <el-date-picker
                v-model="followupForm.nextFollowUp"
                type="date"
                placeholder="选择日期"
                style="width: 100%"
                value-format="YYYY-MM-DD"
              />
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="当前阶段">
              <el-select
                v-model="followupForm.stage"
                placeholder="请选择客户阶段"
                style="width: 100%"
              >
                <el-option label="初次接触" value="初次接触" />
                <el-option label="已加微信" value="已加微信" />
                <el-option label="已发资料" value="已发资料" />
                <el-option label="已预约试菜" value="已预约试菜" />
                <el-option label="已试菜" value="已试菜" />
                <el-option label="已首单" value="已首单" />
                <el-option label="已上菜单" value="已上菜单" />
                <el-option label="稳定复购" value="稳定复购" />
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="跟进内容">
              <el-input
                v-model="followupForm.content"
                type="textarea"
                :rows="3"
                placeholder="请输入本次沟通内容，例如客户反馈、主厨意见、报价沟通、试菜结果等"
              />
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="下一步动作">
              <el-input
                v-model="followupForm.nextAction"
                type="textarea"
                :rows="3"
                placeholder="例如72小时回访、发送报价、推动首单、提醒复购、预约下次试菜"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <template #footer>
        <el-button @click="closeDialog">取消</el-button>
        <el-button type="primary" @click="saveFollowup">保存</el-button>
      </template>
    </el-dialog>

    <!-- 跟进详情弹窗 -->
    <el-dialog v-model="detailVisible" title="跟进详情" width="820px">
      <el-descriptions v-if="selectedFollowup" :column="2" border>
        <el-descriptions-item label="跟进日期">
          {{ selectedFollowup.date }}
        </el-descriptions-item>

        <el-descriptions-item label="客户名称">
          {{ selectedFollowup.customer }}
        </el-descriptions-item>

        <el-descriptions-item label="联系人/主厨">
          {{ selectedFollowup.contact }}
        </el-descriptions-item>

        <el-descriptions-item label="跟进方式">
          {{ selectedFollowup.method }}
        </el-descriptions-item>

        <el-descriptions-item label="客户意向">
          <el-tag :type="getIntentionType(selectedFollowup.intention)">
            {{ selectedFollowup.intention }}
          </el-tag>
        </el-descriptions-item>

        <el-descriptions-item label="负责人">
          {{ selectedFollowup.owner }}
        </el-descriptions-item>

        <el-descriptions-item label="下次跟进">
          {{ selectedFollowup.nextFollowUp }}
        </el-descriptions-item>

        <el-descriptions-item label="当前阶段">
          {{ selectedFollowup.stage }}
        </el-descriptions-item>

        <el-descriptions-item label="跟进内容" :span="2">
          {{ selectedFollowup.content || '暂无内容' }}
        </el-descriptions-item>

        <el-descriptions-item label="下一步动作" :span="2">
          {{ selectedFollowup.nextAction || '暂无下一步动作' }}
        </el-descriptions-item>
      </el-descriptions>

      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

type Followup = {
  id: number
  date: string
  customer: string
  contact: string
  method: string
  content: string
  intention: string
  nextAction: string
  nextFollowUp: string
  owner: string
  stage: string
}

const searchCustomer = ref('')
const searchMethod = ref('')
const searchIntention = ref('')

const dialogVisible = ref(false)
const detailVisible = ref(false)

const isEditMode = ref(false)
const editingFollowupId = ref<number | null>(null)
const selectedFollowup = ref<Followup | null>(null)

const followupForm = reactive({
  date: '',
  customer: '',
  contact: '',
  method: '',
  content: '',
  intention: '',
  nextAction: '',
  nextFollowUp: '',
  owner: '',
  stage: '',
})

const followups = ref<Followup[]>([
  {
    id: 1,
    date: '2026-05-14',
    customer: '云腿私房菜',
    contact: '李主厨',
    method: '微信',
    content: '主厨反馈较好，愿意继续测试另一款熟成度产品。',
    intention: '高',
    nextAction: '发送产品报价，推动首单',
    nextFollowUp: '2026-05-15',
    owner: '张三',
    stage: '已试菜',
  },
  {
    id: 2,
    date: '2026-05-13',
    customer: '上海某高端中餐厅',
    contact: '陈主厨',
    method: '电话',
    content: '已介绍产品基础信息，对方希望先看产品册和价格表。',
    intention: '中',
    nextAction: '发送产品册并预约试菜',
    nextFollowUp: '2026-05-16',
    owner: '李四',
    stage: '已加微信',
  },
  {
    id: 3,
    date: '2026-05-12',
    customer: '北京某酒店中餐厅',
    contact: '王主厨',
    method: '复购提醒',
    content: '上次采购后反馈较稳定，可在下次菜单更新前继续沟通。',
    intention: '高',
    nextAction: '提醒复购，推荐尊享级产品',
    nextFollowUp: '2026-05-18',
    owner: '王五',
    stage: '已首单',
  },
])

const filteredFollowups = computed(() => {
  return followups.value.filter((followup) => {
    const keyword = searchCustomer.value.trim()

    const matchCustomer =
      !keyword ||
      followup.customer.includes(keyword) ||
      followup.contact.includes(keyword) ||
      followup.content.includes(keyword) ||
      followup.nextAction.includes(keyword)

    const matchMethod =
      !searchMethod.value || followup.method === searchMethod.value

    const matchIntention =
      !searchIntention.value || followup.intention === searchIntention.value

    return matchCustomer && matchMethod && matchIntention
  })
})

const getIntentionType = (intention: string) => {
  if (intention === '高') return 'success'
  if (intention === '中') return 'warning'
  return 'info'
}

const resetSearch = () => {
  searchCustomer.value = ''
  searchMethod.value = ''
  searchIntention.value = ''
}

const resetForm = () => {
  followupForm.date = ''
  followupForm.customer = ''
  followupForm.contact = ''
  followupForm.method = ''
  followupForm.content = ''
  followupForm.intention = ''
  followupForm.nextAction = ''
  followupForm.nextFollowUp = ''
  followupForm.owner = ''
  followupForm.stage = ''
}

const openAddDialog = () => {
  isEditMode.value = false
  editingFollowupId.value = null
  resetForm()
  dialogVisible.value = true
}

const openEditDialog = (followup: Followup) => {
  isEditMode.value = true
  editingFollowupId.value = followup.id

  followupForm.date = followup.date
  followupForm.customer = followup.customer
  followupForm.contact = followup.contact
  followupForm.method = followup.method
  followupForm.content = followup.content
  followupForm.intention = followup.intention
  followupForm.nextAction = followup.nextAction
  followupForm.nextFollowUp = followup.nextFollowUp
  followupForm.owner = followup.owner
  followupForm.stage = followup.stage

  dialogVisible.value = true
}

const openDetailDialog = (followup: Followup) => {
  selectedFollowup.value = followup
  detailVisible.value = true
}

const closeDialog = () => {
  dialogVisible.value = false
  isEditMode.value = false
  editingFollowupId.value = null
  resetForm()
}

const saveFollowup = () => {
  if (!followupForm.date) {
    ElMessage.warning('请选择跟进日期')
    return
  }

  if (!followupForm.customer) {
    ElMessage.warning('请填写客户名称')
    return
  }

  if (!followupForm.content) {
    ElMessage.warning('请填写跟进内容')
    return
  }

  if (isEditMode.value) {
    const index = followups.value.findIndex((item) => item.id === editingFollowupId.value)

    if (index === -1) {
      ElMessage.error('未找到要编辑的跟进记录')
      return
    }

    const oldFollowup = followups.value[index]

    if (!oldFollowup) {
      ElMessage.error('跟进记录不存在')
      return
    }

    const updatedFollowup: Followup = {
      id: oldFollowup.id,
      date: followupForm.date,
      customer: followupForm.customer,
      contact: followupForm.contact,
      method: followupForm.method,
      content: followupForm.content,
      intention: followupForm.intention,
      nextAction: followupForm.nextAction,
      nextFollowUp: followupForm.nextFollowUp,
      owner: followupForm.owner,
      stage: followupForm.stage,
    }

    followups.value.splice(index, 1, updatedFollowup)

    if (selectedFollowup.value?.id === updatedFollowup.id) {
      selectedFollowup.value = updatedFollowup
    }

    ElMessage.success('跟进记录修改成功')
  } else {
    const newId =
      followups.value.length > 0
        ? Math.max(...followups.value.map((item) => item.id)) + 1
        : 1

    const newFollowup: Followup = {
      id: newId,
      date: followupForm.date,
      customer: followupForm.customer,
      contact: followupForm.contact,
      method: followupForm.method,
      content: followupForm.content,
      intention: followupForm.intention,
      nextAction: followupForm.nextAction,
      nextFollowUp: followupForm.nextFollowUp,
      owner: followupForm.owner,
      stage: followupForm.stage,
    }

    followups.value.unshift(newFollowup)
    ElMessage.success('跟进记录添加成功')
  }

  closeDialog()
}

const deleteFollowup = (followup: Followup) => {
  ElMessageBox.confirm(
    `确定要删除「${followup.customer}」在 ${followup.date} 的跟进记录吗？`,
    '删除确认',
    {
      confirmButtonText: '确认删除',
      cancelButtonText: '取消',
      type: 'warning',
    },
  )
    .then(() => {
      followups.value = followups.value.filter((item) => item.id !== followup.id)

      if (selectedFollowup.value?.id === followup.id) {
        selectedFollowup.value = null
        detailVisible.value = false
      }

      ElMessage.success('跟进记录删除成功')
    })
    .catch(() => {
      ElMessage.info('已取消删除')
    })
}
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

.filter-card {
  margin-bottom: 18px;
}

.filter-form {
  display: flex;
  flex-wrap: wrap;
}

.table-card {
  width: 100%;
}

@media (max-width: 768px) {
  .page-header {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>