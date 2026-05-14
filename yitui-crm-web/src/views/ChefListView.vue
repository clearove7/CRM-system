<template>
  <div>
    <div class="page-header">
      <div>
        <h2>主厨管理</h2>
        <p>管理主厨资料、菜系风格、试菜偏好、联名意向和推荐价值</p>
      </div>

      <el-button type="primary" @click="openAddDialog">新增主厨</el-button>
    </div>

    <el-card class="filter-card">
      <el-form :inline="true" class="filter-form">
        <el-form-item label="主厨姓名">
          <el-input v-model="searchName" placeholder="请输入主厨姓名" clearable />
        </el-form-item>

        <el-form-item label="菜系">
          <el-select v-model="searchCuisine" placeholder="请选择菜系" clearable style="width: 160px">
            <el-option label="高端中餐" value="高端中餐" />
            <el-option label="云南菜" value="云南菜" />
            <el-option label="Fine Dining" value="Fine Dining" />
            <el-option label="Omakase" value="Omakase" />
            <el-option label="西餐" value="西餐" />
            <el-option label="酒店餐饮" value="酒店餐饮" />
          </el-select>
        </el-form-item>

        <el-form-item label="接受度">
          <el-select
            v-model="searchAcceptance"
            placeholder="请选择接受度"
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
      <el-table :data="filteredChefs" style="width: 100%" table-layout="auto">
        <el-table-column prop="name" label="主厨姓名" min-width="120" />
        <el-table-column prop="restaurant" label="所属餐厅" min-width="180" />
        <el-table-column prop="city" label="城市" width="100" />
        <el-table-column prop="cuisine" label="菜系" min-width="120" />
        <el-table-column prop="specialty" label="擅长方向" min-width="180" />

        <el-table-column prop="acceptance" label="产品接受度" width="120">
          <template #default="scope">
            <el-tag :type="getAcceptanceType(scope.row.acceptance)">
              {{ scope.row.acceptance }}
            </el-tag>
          </template>
        </el-table-column>

        <el-table-column prop="favoritePart" label="喜欢部位" min-width="130" />
        <el-table-column prop="coBranding" label="联名意向" width="120" />
        <el-table-column prop="influence" label="影响力" width="120" />

        <el-table-column label="操作" fixed="right" width="210">
          <template #default="scope">
            <el-button link type="primary" @click="openDetailDialog(scope.row)">
              详情
            </el-button>

            <el-button link type="primary" @click="openEditDialog(scope.row)">
              编辑
            </el-button>

            <el-button link type="danger" @click="deleteChef(scope.row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 新增 / 编辑主厨弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEditMode ? '编辑主厨' : '新增主厨'"
      width="720px"
      :close-on-click-modal="false"
    >
      <el-form :model="chefForm" label-width="110px">
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12">
            <el-form-item label="主厨姓名">
              <el-input v-model="chefForm.name" placeholder="请输入主厨姓名" />
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="所属餐厅">
              <el-input v-model="chefForm.restaurant" placeholder="请输入所属餐厅" />
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="所在城市">
              <el-select v-model="chefForm.city" placeholder="请选择城市" style="width: 100%">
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
            <el-form-item label="菜系">
              <el-select v-model="chefForm.cuisine" placeholder="请选择菜系" style="width: 100%">
                <el-option label="高端中餐" value="高端中餐" />
                <el-option label="云南菜" value="云南菜" />
                <el-option label="Fine Dining" value="Fine Dining" />
                <el-option label="Omakase" value="Omakase" />
                <el-option label="西餐" value="西餐" />
                <el-option label="融合菜" value="融合菜" />
                <el-option label="酒店餐饮" value="酒店餐饮" />
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="擅长方向">
              <el-input v-model="chefForm.specialty" placeholder="如火腿入菜、菌菇菜品" />
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="产品接受度">
              <el-select
                v-model="chefForm.acceptance"
                placeholder="请选择接受度"
                style="width: 100%"
              >
                <el-option label="高" value="高" />
                <el-option label="中" value="中" />
                <el-option label="低" value="低" />
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="喜欢部位">
              <el-input v-model="chefForm.favoritePart" placeholder="如整腿、轻奢片、尊享级" />
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="喜欢熟成度">
              <el-input v-model="chefForm.maturity" placeholder="如轻熟成、中熟成、重熟成" />
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="联名意向">
              <el-select v-model="chefForm.coBranding" placeholder="请选择" style="width: 100%">
                <el-option label="愿意" value="愿意" />
                <el-option label="可沟通" value="可沟通" />
                <el-option label="暂不考虑" value="暂不考虑" />
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="影响力">
              <el-select v-model="chefForm.influence" placeholder="请选择" style="width: 100%">
                <el-option label="高" value="高" />
                <el-option label="中" value="中" />
                <el-option label="低" value="低" />
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="备注">
              <el-input
                v-model="chefForm.remark"
                type="textarea"
                :rows="3"
                placeholder="请输入主厨偏好、试菜反馈、是否愿意推荐等信息"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <template #footer>
        <el-button @click="closeDialog">取消</el-button>
        <el-button type="primary" @click="saveChef">保存</el-button>
      </template>
    </el-dialog>

    <!-- 主厨详情弹窗 -->
    <el-dialog v-model="detailVisible" title="主厨详情" width="760px">
      <el-descriptions v-if="selectedChef" :column="2" border>
        <el-descriptions-item label="主厨姓名">
          {{ selectedChef.name }}
        </el-descriptions-item>

        <el-descriptions-item label="所属餐厅">
          {{ selectedChef.restaurant }}
        </el-descriptions-item>

        <el-descriptions-item label="所在城市">
          {{ selectedChef.city }}
        </el-descriptions-item>

        <el-descriptions-item label="菜系">
          {{ selectedChef.cuisine }}
        </el-descriptions-item>

        <el-descriptions-item label="擅长方向">
          {{ selectedChef.specialty }}
        </el-descriptions-item>

        <el-descriptions-item label="产品接受度">
          <el-tag :type="getAcceptanceType(selectedChef.acceptance)">
            {{ selectedChef.acceptance }}
          </el-tag>
        </el-descriptions-item>

        <el-descriptions-item label="喜欢部位">
          {{ selectedChef.favoritePart }}
        </el-descriptions-item>

        <el-descriptions-item label="喜欢熟成度">
          {{ selectedChef.maturity }}
        </el-descriptions-item>

        <el-descriptions-item label="联名意向">
          {{ selectedChef.coBranding }}
        </el-descriptions-item>

        <el-descriptions-item label="影响力">
          {{ selectedChef.influence }}
        </el-descriptions-item>

        <el-descriptions-item label="备注" :span="2">
          {{ selectedChef.remark || '暂无备注' }}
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

type Chef = {
  id: number
  name: string
  restaurant: string
  city: string
  cuisine: string
  specialty: string
  acceptance: string
  favoritePart: string
  maturity: string
  coBranding: string
  influence: string
  remark?: string
}

const searchName = ref('')
const searchCuisine = ref('')
const searchAcceptance = ref('')

const dialogVisible = ref(false)
const detailVisible = ref(false)

const isEditMode = ref(false)
const editingChefId = ref<number | null>(null)
const selectedChef = ref<Chef | null>(null)

const chefForm = reactive({
  name: '',
  restaurant: '',
  city: '',
  cuisine: '',
  specialty: '',
  acceptance: '',
  favoritePart: '',
  maturity: '',
  coBranding: '',
  influence: '',
  remark: '',
})

const chefs = ref<Chef[]>([
  {
    id: 1,
    name: '李主厨',
    restaurant: '云腿私房菜高端中餐厅',
    city: '昆明',
    cuisine: '云南菜',
    specialty: '火腿入菜、菌菇菜品',
    acceptance: '高',
    favoritePart: '整腿私厨级',
    maturity: '中熟成',
    coBranding: '可沟通',
    influence: '高',
    remark: '对诺邓火腿接受度较高，适合继续沟通菜单上线。',
  },
  {
    id: 2,
    name: '陈主厨',
    restaurant: '上海某高端中餐厅',
    city: '上海',
    cuisine: '高端中餐',
    specialty: '季节菜单、宴席菜',
    acceptance: '中',
    favoritePart: '轻奢片',
    maturity: '轻熟成',
    coBranding: '可沟通',
    influence: '中',
    remark: '',
  },
  {
    id: 3,
    name: '王主厨',
    restaurant: '北京某五星级酒店',
    city: '北京',
    cuisine: '酒店餐饮',
    specialty: '酒店中餐、商务宴请',
    acceptance: '高',
    favoritePart: '尊享级',
    maturity: '中熟成',
    coBranding: '愿意',
    influence: '高',
    remark: '',
  },
])

const filteredChefs = computed(() => {
  return chefs.value.filter((chef) => {
    const keyword = searchName.value.trim()

    const matchName =
      !keyword ||
      chef.name.includes(keyword) ||
      chef.restaurant.includes(keyword)

    const matchCuisine =
      !searchCuisine.value || chef.cuisine === searchCuisine.value

    const matchAcceptance =
      !searchAcceptance.value || chef.acceptance === searchAcceptance.value

    return matchName && matchCuisine && matchAcceptance
  })
})

const getAcceptanceType = (acceptance: string) => {
  if (acceptance === '高') return 'success'
  if (acceptance === '中') return 'warning'
  return 'info'
}

const resetSearch = () => {
  searchName.value = ''
  searchCuisine.value = ''
  searchAcceptance.value = ''
}

const resetForm = () => {
  chefForm.name = ''
  chefForm.restaurant = ''
  chefForm.city = ''
  chefForm.cuisine = ''
  chefForm.specialty = ''
  chefForm.acceptance = ''
  chefForm.favoritePart = ''
  chefForm.maturity = ''
  chefForm.coBranding = ''
  chefForm.influence = ''
  chefForm.remark = ''
}

const openAddDialog = () => {
  isEditMode.value = false
  editingChefId.value = null
  resetForm()
  dialogVisible.value = true
}

const openEditDialog = (chef: Chef) => {
  isEditMode.value = true
  editingChefId.value = chef.id

  chefForm.name = chef.name
  chefForm.restaurant = chef.restaurant
  chefForm.city = chef.city
  chefForm.cuisine = chef.cuisine
  chefForm.specialty = chef.specialty
  chefForm.acceptance = chef.acceptance
  chefForm.favoritePart = chef.favoritePart
  chefForm.maturity = chef.maturity
  chefForm.coBranding = chef.coBranding
  chefForm.influence = chef.influence
  chefForm.remark = chef.remark || ''

  dialogVisible.value = true
}

const openDetailDialog = (chef: Chef) => {
  selectedChef.value = chef
  detailVisible.value = true
}

const closeDialog = () => {
  dialogVisible.value = false
  isEditMode.value = false
  editingChefId.value = null
  resetForm()
}

const saveChef = () => {
  if (!chefForm.name) {
    ElMessage.warning('请填写主厨姓名')
    return
  }

  if (!chefForm.restaurant) {
    ElMessage.warning('请填写所属餐厅')
    return
  }

  if (isEditMode.value) {
    const index = chefs.value.findIndex((item) => item.id === editingChefId.value)

    if (index === -1) {
      ElMessage.error('未找到要编辑的主厨')
      return
    }

    const oldChef = chefs.value[index]

    if (!oldChef) {
      ElMessage.error('主厨数据不存在')
      return
    }

    const updatedChef: Chef = {
      id: oldChef.id,
      name: chefForm.name,
      restaurant: chefForm.restaurant,
      city: chefForm.city,
      cuisine: chefForm.cuisine,
      specialty: chefForm.specialty,
      acceptance: chefForm.acceptance,
      favoritePart: chefForm.favoritePart,
      maturity: chefForm.maturity,
      coBranding: chefForm.coBranding,
      influence: chefForm.influence,
      remark: chefForm.remark,
    }

    chefs.value.splice(index, 1, updatedChef)

    if (selectedChef.value?.id === updatedChef.id) {
      selectedChef.value = updatedChef
    }

    ElMessage.success('主厨信息修改成功')
  } else {
    const newId =
      chefs.value.length > 0
        ? Math.max(...chefs.value.map((item) => item.id)) + 1
        : 1

    const newChef: Chef = {
      id: newId,
      name: chefForm.name,
      restaurant: chefForm.restaurant,
      city: chefForm.city,
      cuisine: chefForm.cuisine,
      specialty: chefForm.specialty,
      acceptance: chefForm.acceptance,
      favoritePart: chefForm.favoritePart,
      maturity: chefForm.maturity,
      coBranding: chefForm.coBranding,
      influence: chefForm.influence,
      remark: chefForm.remark,
    }

    chefs.value.unshift(newChef)

    ElMessage.success('主厨添加成功')
  }

  closeDialog()
}

const deleteChef = (chef: Chef) => {
  ElMessageBox.confirm(
    `确定要删除主厨「${chef.name}」吗？删除后当前页面将不再显示该主厨。`,
    '删除确认',
    {
      confirmButtonText: '确认删除',
      cancelButtonText: '取消',
      type: 'warning',
    },
  )
    .then(() => {
      chefs.value = chefs.value.filter((item) => item.id !== chef.id)

      if (selectedChef.value?.id === chef.id) {
        selectedChef.value = null
        detailVisible.value = false
      }

      ElMessage.success('主厨删除成功')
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