<template>
  <div>
    <div class="page-header">
      <div>
        <h2>客户管理</h2>
        <p>管理高端餐厅、酒店、企业礼赠客户及渠道资源</p>
      </div>

      <el-button type="primary" @click="openAddDialog">新增客户</el-button>
    </div>

    <el-card class="filter-card">
      <el-form :inline="true" class="filter-form">
        <el-form-item label="客户名称">
          <el-input v-model="searchName" placeholder="请输入客户名称" clearable />
        </el-form-item>

        <el-form-item label="城市">
          <el-select v-model="searchCity" placeholder="请选择城市" clearable style="width: 160px">
            <el-option label="昆明" value="昆明" />
            <el-option label="上海" value="上海" />
            <el-option label="北京" value="北京" />
            <el-option label="成都" value="成都" />
          </el-select>
        </el-form-item>

        <el-form-item label="客户等级">
          <el-select v-model="searchLevel" placeholder="请选择等级" clearable style="width: 160px">
            <el-option label="A级客户" value="A级客户" />
            <el-option label="B级客户" value="B级客户" />
            <el-option label="C级客户" value="C级客户" />
            <el-option label="D级客户" value="D级客户" />
          </el-select>
        </el-form-item>

        <el-form-item>
          <el-button type="primary">查询</el-button>
          <el-button @click="resetSearch">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card class="table-card">
      <el-table :data="filteredCustomers" style="width: 100%" table-layout="auto">
        <el-table-column prop="name" label="客户名称" min-width="160" />
        <el-table-column prop="restaurant" label="餐厅/企业名称" min-width="180" />
        <el-table-column prop="city" label="城市" width="100" />
        <el-table-column prop="type" label="客户类型" min-width="130" />

        <el-table-column prop="level" label="客户等级" width="120">
          <template #default="scope">
            <el-tag :type="getLevelType(scope.row.level)">
              {{ scope.row.level }}
            </el-tag>
          </template>
        </el-table-column>

        <el-table-column prop="status" label="合作状态" min-width="120" />
        <el-table-column prop="owner" label="负责人" width="100" />
        <el-table-column prop="lastFollowUp" label="最近跟进" width="130" />

        <el-table-column label="操作" fixed="right" width="210">
          <template #default="scope">
            <el-button link type="primary" @click="goDetail(scope.row)">
              详情
            </el-button>

            <el-button link type="primary" @click="openEditDialog(scope.row)">
              编辑
            </el-button>

            <el-button link type="danger" @click="deleteCustomer(scope.row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog
      v-model="dialogVisible"
      :title="isEditMode ? '编辑客户' : '新增客户'"
      width="720px"
      :close-on-click-modal="false"
    >
      <el-form :model="customerForm" label-width="110px">
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12">
            <el-form-item label="客户名称">
              <el-input v-model="customerForm.name" placeholder="请输入客户名称" />
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="餐厅/企业">
              <el-input v-model="customerForm.restaurant" placeholder="请输入餐厅或企业名称" />
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="所在城市">
              <el-select v-model="customerForm.city" placeholder="请选择城市" style="width: 100%">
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
            <el-form-item label="客户类型">
              <el-select v-model="customerForm.type" placeholder="请选择客户类型" style="width: 100%">
                <el-option label="米其林餐厅" value="米其林餐厅" />
                <el-option label="黑珍珠餐厅" value="黑珍珠餐厅" />
                <el-option label="Fine Dining" value="Fine Dining" />
                <el-option label="高端中餐" value="高端中餐" />
                <el-option label="酒店餐饮" value="酒店餐饮" />
                <el-option label="企业礼赠" value="企业礼赠" />
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="客户等级">
              <el-select v-model="customerForm.level" placeholder="请选择客户等级" style="width: 100%">
                <el-option label="A级客户" value="A级客户" />
                <el-option label="B级客户" value="B级客户" />
                <el-option label="C级客户" value="C级客户" />
                <el-option label="D级客户" value="D级客户" />
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="合作状态">
              <el-select
                v-model="customerForm.status"
                placeholder="请选择合作状态"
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

          <el-col :xs="24" :sm="12">
            <el-form-item label="负责人">
              <el-input v-model="customerForm.owner" placeholder="请输入销售负责人" />
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="最近跟进">
              <el-date-picker
                v-model="customerForm.lastFollowUp"
                type="date"
                placeholder="选择日期"
                style="width: 100%"
                value-format="YYYY-MM-DD"
              />
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="备注">
              <el-input
                v-model="customerForm.remark"
                type="textarea"
                :rows="3"
                placeholder="请输入客户备注，例如主厨偏好、采购潜力、跟进重点等"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <template #footer>
        <el-button @click="closeDialog">取消</el-button>
        <el-button type="primary" @click="saveCustomer">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'

type Customer = {
  id: number
  name: string
  restaurant: string
  city: string
  type: string
  level: string
  status: string
  owner: string
  lastFollowUp: string
  remark?: string
}

const router = useRouter()

const searchName = ref('')
const searchCity = ref('')
const searchLevel = ref('')

const dialogVisible = ref(false)
const isEditMode = ref(false)
const editingCustomerId = ref<number | null>(null)

const customerForm = reactive({
  name: '',
  restaurant: '',
  city: '',
  type: '',
  level: '',
  status: '',
  owner: '',
  lastFollowUp: '',
  remark: '',
})

const customers = ref<Customer[]>([
  {
    id: 1,
    name: '云腿私房菜',
    restaurant: '云腿私房菜高端中餐厅',
    city: '昆明',
    type: '高端中餐',
    level: 'A级客户',
    status: '已试菜',
    owner: '张三',
    lastFollowUp: '2026-05-14',
    remark: '主厨对诺邓火腿接受度较高，适合继续推动菜单上线。',
  },
  {
    id: 2,
    name: '上海某高端中餐厅',
    restaurant: '上海某高端中餐厅',
    city: '上海',
    type: 'Fine Dining',
    level: 'B级客户',
    status: '已加微信',
    owner: '李四',
    lastFollowUp: '2026-05-13',
    remark: '',
  },
  {
    id: 3,
    name: '北京某酒店中餐厅',
    restaurant: '北京某五星级酒店',
    city: '北京',
    type: '酒店餐饮',
    level: 'A级客户',
    status: '已首单',
    owner: '王五',
    lastFollowUp: '2026-05-12',
    remark: '',
  },
  {
    id: 4,
    name: '成都企业礼赠客户',
    restaurant: '成都某高端地产集团',
    city: '成都',
    type: '企业礼赠',
    level: 'C级客户',
    status: '初次接触',
    owner: '赵六',
    lastFollowUp: '2026-05-10',
    remark: '',
  },
])

const filteredCustomers = computed(() => {
  return customers.value.filter((customer) => {
    const keyword = searchName.value.trim()

    const matchName =
      !keyword ||
      customer.name.includes(keyword) ||
      customer.restaurant.includes(keyword)

    const matchCity = !searchCity.value || customer.city === searchCity.value

    const matchLevel = !searchLevel.value || customer.level === searchLevel.value

    return matchName && matchCity && matchLevel
  })
})

const getLevelType = (level: string) => {
  if (level === 'A级客户') return 'danger'
  if (level === 'B级客户') return 'warning'
  if (level === 'C级客户') return 'success'
  return 'info'
}

const resetSearch = () => {
  searchName.value = ''
  searchCity.value = ''
  searchLevel.value = ''
}

const resetForm = () => {
  customerForm.name = ''
  customerForm.restaurant = ''
  customerForm.city = ''
  customerForm.type = ''
  customerForm.level = ''
  customerForm.status = ''
  customerForm.owner = ''
  customerForm.lastFollowUp = ''
  customerForm.remark = ''
}

const openAddDialog = () => {
  isEditMode.value = false
  editingCustomerId.value = null
  resetForm()
  dialogVisible.value = true
}

const openEditDialog = (customer: Customer) => {
  isEditMode.value = true
  editingCustomerId.value = customer.id

  customerForm.name = customer.name
  customerForm.restaurant = customer.restaurant
  customerForm.city = customer.city
  customerForm.type = customer.type
  customerForm.level = customer.level
  customerForm.status = customer.status
  customerForm.owner = customer.owner
  customerForm.lastFollowUp = customer.lastFollowUp
  customerForm.remark = customer.remark || ''

  dialogVisible.value = true
}

const closeDialog = () => {
  dialogVisible.value = false
  isEditMode.value = false
  editingCustomerId.value = null
  resetForm()
}

const saveCustomer = () => {
  if (!customerForm.name) {
    ElMessage.warning('请填写客户名称')
    return
  }

  if (!customerForm.city) {
    ElMessage.warning('请选择所在城市')
    return
  }

  if (isEditMode.value) {
    const index = customers.value.findIndex((item) => item.id === editingCustomerId.value)

    if (index === -1) {
      ElMessage.error('未找到要编辑的客户')
      return
    }

    const oldCustomer = customers.value[index]

    if (!oldCustomer) {
      ElMessage.error('客户数据不存在')
      return
    }

    const updatedCustomer: Customer = {
      id: oldCustomer.id,
      name: customerForm.name,
      restaurant: customerForm.restaurant,
      city: customerForm.city,
      type: customerForm.type,
      level: customerForm.level,
      status: customerForm.status,
      owner: customerForm.owner,
      lastFollowUp: customerForm.lastFollowUp,
      remark: customerForm.remark,
    }

    customers.value.splice(index, 1, updatedCustomer)

    ElMessage.success('客户信息修改成功')
  } else {
    const newId =
      customers.value.length > 0
        ? Math.max(...customers.value.map((item) => item.id)) + 1
        : 1

    const newCustomer: Customer = {
      id: newId,
      name: customerForm.name,
      restaurant: customerForm.restaurant,
      city: customerForm.city,
      type: customerForm.type,
      level: customerForm.level,
      status: customerForm.status,
      owner: customerForm.owner,
      lastFollowUp: customerForm.lastFollowUp,
      remark: customerForm.remark,
    }

    customers.value.unshift(newCustomer)

    ElMessage.success('客户添加成功')
  }

  closeDialog()
}

const deleteCustomer = (customer: Customer) => {
  ElMessageBox.confirm(
    `确定要删除客户「${customer.name}」吗？删除后当前页面将不再显示该客户。`,
    '删除确认',
    {
      confirmButtonText: '确认删除',
      cancelButtonText: '取消',
      type: 'warning',
    },
  )
    .then(() => {
      customers.value = customers.value.filter((item) => item.id !== customer.id)
      ElMessage.success('客户删除成功')
    })
    .catch(() => {
      ElMessage.info('已取消删除')
    })
}

const goDetail = (customer: Customer) => {
  router.push(`/customers/${customer.id}`)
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