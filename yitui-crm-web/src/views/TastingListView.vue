<template>
  <div>
    <div class="page-header">
      <div>
        <h2>试菜记录</h2>
        <p>记录试菜日期、主厨反馈、使用部位、菜品表现和后续跟进计划</p>
      </div>

      <el-button type="primary" @click="openAddDialog">新增试菜记录</el-button>
    </div>

    <el-card class="filter-card">
      <el-form :inline="true" class="filter-form">
        <el-form-item label="客户名称">
          <el-input v-model="searchCustomer" placeholder="请输入客户名称" clearable />
        </el-form-item>

        <el-form-item label="城市">
          <el-select v-model="searchCity" placeholder="请选择城市" clearable style="width: 160px">
            <el-option label="昆明" value="昆明" />
            <el-option label="上海" value="上海" />
            <el-option label="北京" value="北京" />
            <el-option label="成都" value="成都" />
          </el-select>
        </el-form-item>

        <el-form-item label="是否上菜单">
          <el-select v-model="searchMenuStatus" placeholder="请选择" clearable style="width: 160px">
            <el-option label="已上菜单" value="已上菜单" />
            <el-option label="待确认" value="待确认" />
            <el-option label="未上菜单" value="未上菜单" />
          </el-select>
        </el-form-item>

        <el-form-item>
          <el-button type="primary">查询</el-button>
          <el-button @click="resetSearch">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card class="table-card">
      <el-table :data="filteredTastings" style="width: 100%" table-layout="auto">
        <el-table-column prop="date" label="试菜日期" width="120" />
        <el-table-column prop="customer" label="客户名称" min-width="160" />
        <el-table-column prop="city" label="城市" width="90" />
        <el-table-column prop="chef" label="主厨" width="100" />
        <el-table-column prop="part" label="使用部位" min-width="140" />
        <el-table-column prop="dish" label="菜品名称" min-width="180" />
        <el-table-column prop="feedback" label="主厨反馈" min-width="220" />

        <el-table-column prop="menuStatus" label="菜单状态" width="120">
          <template #default="scope">
            <el-tag :type="getMenuStatusType(scope.row.menuStatus)">
              {{ scope.row.menuStatus }}
            </el-tag>
          </template>
        </el-table-column>

        <el-table-column prop="nextFollowUp" label="后续跟进" width="130" />

        <el-table-column label="操作" fixed="right" width="210">
          <template #default="scope">
            <el-button link type="primary" @click="openDetailDialog(scope.row)">
              详情
            </el-button>

            <el-button link type="primary" @click="openEditDialog(scope.row)">
              编辑
            </el-button>

            <el-button link type="danger" @click="deleteTasting(scope.row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 新增 / 编辑试菜记录弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEditMode ? '编辑试菜记录' : '新增试菜记录'"
      width="760px"
      :close-on-click-modal="false"
    >
      <el-form :model="tastingForm" label-width="110px">
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12">
            <el-form-item label="试菜日期">
              <el-date-picker
                v-model="tastingForm.date"
                type="date"
                placeholder="选择日期"
                style="width: 100%"
                value-format="YYYY-MM-DD"
              />
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="客户名称">
              <el-input v-model="tastingForm.customer" placeholder="请输入客户名称" />
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="所在城市">
              <el-select v-model="tastingForm.city" placeholder="请选择城市" style="width: 100%">
                <el-option label="昆明" value="昆明" />
                <el-option label="上海" value="上海" />
                <el-option label="北京" value="北京" />
                <el-option label="成都" value="成都" />
                <el-option label="杭州" value="杭州" />
                <el-option label="深圳" value="深圳" />
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="主厨姓名">
              <el-input v-model="tastingForm.chef" placeholder="请输入主厨姓名" />
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="参与人数">
              <el-input-number v-model="tastingForm.peopleCount" :min="1" style="width: 100%" />
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="使用部位">
              <el-select v-model="tastingForm.part" placeholder="请选择使用部位" style="width: 100%">
                <el-option label="36g轻奢片" value="36g轻奢片" />
                <el-option label="整腿私厨级" value="整腿私厨级" />
                <el-option label="尊享级" value="尊享级" />
                <el-option label="其他" value="其他" />
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="菜品名称">
              <el-input v-model="tastingForm.dish" placeholder="请输入菜品名称" />
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="菜单状态">
              <el-select v-model="tastingForm.menuStatus" placeholder="请选择" style="width: 100%">
                <el-option label="已上菜单" value="已上菜单" />
                <el-option label="待确认" value="待确认" />
                <el-option label="未上菜单" value="未上菜单" />
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="后续跟进">
              <el-date-picker
                v-model="tastingForm.nextFollowUp"
                type="date"
                placeholder="选择日期"
                style="width: 100%"
                value-format="YYYY-MM-DD"
              />
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="菜单适配度">
              <el-select v-model="tastingForm.fitLevel" placeholder="请选择" style="width: 100%">
                <el-option label="高" value="高" />
                <el-option label="中" value="中" />
                <el-option label="低" value="低" />
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="主厨反馈">
              <el-input
                v-model="tastingForm.feedback"
                type="textarea"
                :rows="3"
                placeholder="例如香气、咸度、油脂、熟成度、切法、菜品适配情况"
              />
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="改良建议">
              <el-input
                v-model="tastingForm.suggestion"
                type="textarea"
                :rows="3"
                placeholder="请输入主厨建议或后续产品调整方向"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <template #footer>
        <el-button @click="closeDialog">取消</el-button>
        <el-button type="primary" @click="saveTasting">保存</el-button>
      </template>
    </el-dialog>

    <!-- 试菜详情弹窗 -->
    <el-dialog v-model="detailVisible" title="试菜详情" width="820px">
      <el-descriptions v-if="selectedTasting" :column="2" border>
        <el-descriptions-item label="试菜日期">
          {{ selectedTasting.date }}
        </el-descriptions-item>

        <el-descriptions-item label="客户名称">
          {{ selectedTasting.customer }}
        </el-descriptions-item>

        <el-descriptions-item label="所在城市">
          {{ selectedTasting.city }}
        </el-descriptions-item>

        <el-descriptions-item label="主厨姓名">
          {{ selectedTasting.chef }}
        </el-descriptions-item>

        <el-descriptions-item label="参与人数">
          {{ selectedTasting.peopleCount }}
        </el-descriptions-item>

        <el-descriptions-item label="使用部位">
          {{ selectedTasting.part }}
        </el-descriptions-item>

        <el-descriptions-item label="菜品名称">
          {{ selectedTasting.dish }}
        </el-descriptions-item>

        <el-descriptions-item label="菜单状态">
          <el-tag :type="getMenuStatusType(selectedTasting.menuStatus)">
            {{ selectedTasting.menuStatus }}
          </el-tag>
        </el-descriptions-item>

        <el-descriptions-item label="后续跟进">
          {{ selectedTasting.nextFollowUp }}
        </el-descriptions-item>

        <el-descriptions-item label="菜单适配度">
          {{ selectedTasting.fitLevel }}
        </el-descriptions-item>

        <el-descriptions-item label="主厨反馈" :span="2">
          {{ selectedTasting.feedback || '暂无反馈' }}
        </el-descriptions-item>

        <el-descriptions-item label="改良建议" :span="2">
          {{ selectedTasting.suggestion || '暂无建议' }}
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

type Tasting = {
  id: number
  date: string
  customer: string
  city: string
  chef: string
  peopleCount: number
  part: string
  dish: string
  feedback: string
  menuStatus: string
  nextFollowUp: string
  fitLevel: string
  suggestion: string
}

const searchCustomer = ref('')
const searchCity = ref('')
const searchMenuStatus = ref('')

const dialogVisible = ref(false)
const detailVisible = ref(false)

const isEditMode = ref(false)
const editingTastingId = ref<number | null>(null)
const selectedTasting = ref<Tasting | null>(null)

const tastingForm = reactive({
  date: '',
  customer: '',
  city: '',
  chef: '',
  peopleCount: 1,
  part: '',
  dish: '',
  feedback: '',
  menuStatus: '',
  nextFollowUp: '',
  fitLevel: '',
  suggestion: '',
})

const tastings = ref<Tasting[]>([
  {
    id: 1,
    date: '2026-05-12',
    customer: '云腿私房菜',
    city: '昆明',
    chef: '李主厨',
    peopleCount: 4,
    part: '整腿私厨级',
    dish: '诺邓火腿蒸鸡枞菌',
    feedback: '香气明显，咸度可接受，适合做季节菜单',
    menuStatus: '待确认',
    nextFollowUp: '2026-05-15',
    fitLevel: '高',
    suggestion: '可继续测试不同熟成度。',
  },
  {
    id: 2,
    date: '2026-05-10',
    customer: '上海某高端中餐厅',
    city: '上海',
    chef: '陈主厨',
    peopleCount: 3,
    part: '36g轻奢片',
    dish: '火腿薄片配时令蔬菜',
    feedback: '出品稳定，适合冷盘或前菜',
    menuStatus: '已上菜单',
    nextFollowUp: '2026-05-20',
    fitLevel: '中',
    suggestion: '',
  },
  {
    id: 3,
    date: '2026-05-08',
    customer: '北京某酒店中餐厅',
    city: '北京',
    chef: '王主厨',
    peopleCount: 5,
    part: '尊享级',
    dish: '诺邓火腿高汤炖菜',
    feedback: '香味突出，适合商务宴请菜单',
    menuStatus: '已上菜单',
    nextFollowUp: '2026-05-18',
    fitLevel: '高',
    suggestion: '适合与酒店宴会菜单结合。',
  },
])

const filteredTastings = computed(() => {
  return tastings.value.filter((tasting) => {
    const keyword = searchCustomer.value.trim()

    const matchCustomer =
      !keyword ||
      tasting.customer.includes(keyword) ||
      tasting.chef.includes(keyword) ||
      tasting.dish.includes(keyword)

    const matchCity = !searchCity.value || tasting.city === searchCity.value

    const matchMenuStatus =
      !searchMenuStatus.value || tasting.menuStatus === searchMenuStatus.value

    return matchCustomer && matchCity && matchMenuStatus
  })
})

const getMenuStatusType = (status: string) => {
  if (status === '已上菜单') return 'success'
  if (status === '待确认') return 'warning'
  return 'info'
}

const resetSearch = () => {
  searchCustomer.value = ''
  searchCity.value = ''
  searchMenuStatus.value = ''
}

const resetForm = () => {
  tastingForm.date = ''
  tastingForm.customer = ''
  tastingForm.city = ''
  tastingForm.chef = ''
  tastingForm.peopleCount = 1
  tastingForm.part = ''
  tastingForm.dish = ''
  tastingForm.feedback = ''
  tastingForm.menuStatus = ''
  tastingForm.nextFollowUp = ''
  tastingForm.fitLevel = ''
  tastingForm.suggestion = ''
}

const openAddDialog = () => {
  isEditMode.value = false
  editingTastingId.value = null
  resetForm()
  dialogVisible.value = true
}

const openEditDialog = (tasting: Tasting) => {
  isEditMode.value = true
  editingTastingId.value = tasting.id

  tastingForm.date = tasting.date
  tastingForm.customer = tasting.customer
  tastingForm.city = tasting.city
  tastingForm.chef = tasting.chef
  tastingForm.peopleCount = tasting.peopleCount
  tastingForm.part = tasting.part
  tastingForm.dish = tasting.dish
  tastingForm.feedback = tasting.feedback
  tastingForm.menuStatus = tasting.menuStatus
  tastingForm.nextFollowUp = tasting.nextFollowUp
  tastingForm.fitLevel = tasting.fitLevel
  tastingForm.suggestion = tasting.suggestion

  dialogVisible.value = true
}

const openDetailDialog = (tasting: Tasting) => {
  selectedTasting.value = tasting
  detailVisible.value = true
}

const closeDialog = () => {
  dialogVisible.value = false
  isEditMode.value = false
  editingTastingId.value = null
  resetForm()
}

const saveTasting = () => {
  if (!tastingForm.date) {
    ElMessage.warning('请选择试菜日期')
    return
  }

  if (!tastingForm.customer) {
    ElMessage.warning('请填写客户名称')
    return
  }

  if (!tastingForm.chef) {
    ElMessage.warning('请填写主厨姓名')
    return
  }

  if (isEditMode.value) {
    const index = tastings.value.findIndex((item) => item.id === editingTastingId.value)

    if (index === -1) {
      ElMessage.error('未找到要编辑的试菜记录')
      return
    }

    const oldTasting = tastings.value[index]

    if (!oldTasting) {
      ElMessage.error('试菜记录不存在')
      return
    }

    const updatedTasting: Tasting = {
      id: oldTasting.id,
      date: tastingForm.date,
      customer: tastingForm.customer,
      city: tastingForm.city,
      chef: tastingForm.chef,
      peopleCount: tastingForm.peopleCount,
      part: tastingForm.part,
      dish: tastingForm.dish,
      feedback: tastingForm.feedback,
      menuStatus: tastingForm.menuStatus,
      nextFollowUp: tastingForm.nextFollowUp,
      fitLevel: tastingForm.fitLevel,
      suggestion: tastingForm.suggestion,
    }

    tastings.value.splice(index, 1, updatedTasting)

    if (selectedTasting.value?.id === updatedTasting.id) {
      selectedTasting.value = updatedTasting
    }

    ElMessage.success('试菜记录修改成功')
  } else {
    const newId =
      tastings.value.length > 0
        ? Math.max(...tastings.value.map((item) => item.id)) + 1
        : 1

    const newTasting: Tasting = {
      id: newId,
      date: tastingForm.date,
      customer: tastingForm.customer,
      city: tastingForm.city,
      chef: tastingForm.chef,
      peopleCount: tastingForm.peopleCount,
      part: tastingForm.part,
      dish: tastingForm.dish,
      feedback: tastingForm.feedback,
      menuStatus: tastingForm.menuStatus,
      nextFollowUp: tastingForm.nextFollowUp,
      fitLevel: tastingForm.fitLevel,
      suggestion: tastingForm.suggestion,
    }

    tastings.value.unshift(newTasting)
    ElMessage.success('试菜记录添加成功')
  }

  closeDialog()
}

const deleteTasting = (tasting: Tasting) => {
  ElMessageBox.confirm(
    `确定要删除「${tasting.customer} - ${tasting.dish}」这条试菜记录吗？`,
    '删除确认',
    {
      confirmButtonText: '确认删除',
      cancelButtonText: '取消',
      type: 'warning',
    },
  )
    .then(() => {
      tastings.value = tastings.value.filter((item) => item.id !== tasting.id)

      if (selectedTasting.value?.id === tasting.id) {
        selectedTasting.value = null
        detailVisible.value = false
      }

      ElMessage.success('试菜记录删除成功')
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