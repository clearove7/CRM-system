<template>
  <div>
    <div class="page-header">
      <div>
        <h2>订单管理</h2>
        <p>记录客户订单、产品结构、成交金额、回款状态和复购情况</p>
      </div>

      <el-button type="primary" @click="openAddDialog">新增订单</el-button>
    </div>

    <el-card class="filter-card">
      <el-form :inline="true" class="filter-form">
        <el-form-item label="客户名称">
          <el-input v-model="searchCustomer" placeholder="请输入客户名称" clearable />
        </el-form-item>

        <el-form-item label="订单状态">
          <el-select v-model="searchStatus" placeholder="请选择状态" clearable style="width: 160px">
            <el-option label="待付款" value="待付款" />
            <el-option label="已付款" value="已付款" />
            <el-option label="已发货" value="已发货" />
            <el-option label="已签收" value="已签收" />
          </el-select>
        </el-form-item>

        <el-form-item label="是否复购">
          <el-select
            v-model="searchRepurchase"
            placeholder="请选择"
            clearable
            style="width: 160px"
          >
            <el-option label="是" value="是" />
            <el-option label="否" value="否" />
          </el-select>
        </el-form-item>

        <el-form-item>
          <el-button type="primary">查询</el-button>
          <el-button @click="resetSearch">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card class="table-card">
      <el-table :data="filteredOrders" style="width: 100%" table-layout="auto">
        <el-table-column prop="date" label="订单日期" width="120" />
        <el-table-column prop="customer" label="客户名称" min-width="160" />
        <el-table-column prop="city" label="城市" width="90" />
        <el-table-column prop="sku" label="产品SKU" min-width="150" />

        <el-table-column label="订单金额" width="120">
          <template #default="scope">
            {{ formatAmount(scope.row.amount) }}
          </template>
        </el-table-column>

        <el-table-column prop="grossProfit" label="毛利率" width="100" />
        <el-table-column prop="payment" label="付款方式" width="110" />

        <el-table-column prop="status" label="订单状态" width="110">
          <template #default="scope">
            <el-tag :type="getStatusType(scope.row.status)">
              {{ scope.row.status }}
            </el-tag>
          </template>
        </el-table-column>

        <el-table-column prop="deliveryCycle" label="配送周期" width="120" />

        <el-table-column prop="repurchase" label="是否复购" width="100">
          <template #default="scope">
            <el-tag :type="scope.row.repurchase === '是' ? 'success' : 'info'">
              {{ scope.row.repurchase }}
            </el-tag>
          </template>
        </el-table-column>

        <el-table-column label="操作" fixed="right" width="210">
          <template #default="scope">
            <el-button link type="primary" @click="openDetailDialog(scope.row)">
              详情
            </el-button>

            <el-button link type="primary" @click="openEditDialog(scope.row)">
              编辑
            </el-button>

            <el-button link type="danger" @click="deleteOrder(scope.row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 新增 / 编辑订单弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEditMode ? '编辑订单' : '新增订单'"
      width="760px"
      :close-on-click-modal="false"
    >
      <el-form :model="orderForm" label-width="110px">
        <el-row :gutter="16">
          <el-col :xs="24" :sm="12">
            <el-form-item label="订单日期">
              <el-date-picker
                v-model="orderForm.date"
                type="date"
                placeholder="选择日期"
                style="width: 100%"
                value-format="YYYY-MM-DD"
              />
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="客户名称">
              <el-input v-model="orderForm.customer" placeholder="请输入客户名称" />
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="所在城市">
              <el-select v-model="orderForm.city" placeholder="请选择城市" style="width: 100%">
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
            <el-form-item label="产品SKU">
              <el-select v-model="orderForm.sku" placeholder="请选择产品" style="width: 100%">
                <el-option label="36g轻奢片" value="36g轻奢片" />
                <el-option label="整腿私厨级" value="整腿私厨级" />
                <el-option label="尊享级" value="尊享级" />
                <el-option label="企业礼盒" value="企业礼盒" />
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="订单金额">
              <el-input-number
                v-model="orderForm.amount"
                :min="0"
                :step="100"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="毛利率">
              <el-input v-model="orderForm.grossProfit" placeholder="例如 35%" />
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="付款方式">
              <el-select v-model="orderForm.payment" placeholder="请选择付款方式" style="width: 100%">
                <el-option label="现款" value="现款" />
                <el-option label="月结" value="月结" />
                <el-option label="合同账期" value="合同账期" />
                <el-option label="预付款" value="预付款" />
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="订单状态">
              <el-select v-model="orderForm.status" placeholder="请选择订单状态" style="width: 100%">
                <el-option label="待付款" value="待付款" />
                <el-option label="已付款" value="已付款" />
                <el-option label="已发货" value="已发货" />
                <el-option label="已签收" value="已签收" />
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="配送周期">
              <el-input v-model="orderForm.deliveryCycle" placeholder="例如 3天 / 7天" />
            </el-form-item>
          </el-col>

          <el-col :xs="24" :sm="12">
            <el-form-item label="是否复购">
              <el-select v-model="orderForm.repurchase" placeholder="请选择" style="width: 100%">
                <el-option label="是" value="是" />
                <el-option label="否" value="否" />
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="备注">
              <el-input
                v-model="orderForm.remark"
                type="textarea"
                :rows="3"
                placeholder="请输入订单备注，例如首单、复购、客户特殊要求、配送注意事项等"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <template #footer>
        <el-button @click="closeDialog">取消</el-button>
        <el-button type="primary" @click="saveOrder">保存</el-button>
      </template>
    </el-dialog>

    <!-- 订单详情弹窗 -->
    <el-dialog v-model="detailVisible" title="订单详情" width="820px">
      <el-descriptions v-if="selectedOrder" :column="2" border>
        <el-descriptions-item label="订单日期">
          {{ selectedOrder.date }}
        </el-descriptions-item>

        <el-descriptions-item label="客户名称">
          {{ selectedOrder.customer }}
        </el-descriptions-item>

        <el-descriptions-item label="所在城市">
          {{ selectedOrder.city }}
        </el-descriptions-item>

        <el-descriptions-item label="产品SKU">
          {{ selectedOrder.sku }}
        </el-descriptions-item>

        <el-descriptions-item label="订单金额">
          {{ formatAmount(selectedOrder.amount) }}
        </el-descriptions-item>

        <el-descriptions-item label="毛利率">
          {{ selectedOrder.grossProfit }}
        </el-descriptions-item>

        <el-descriptions-item label="付款方式">
          {{ selectedOrder.payment }}
        </el-descriptions-item>

        <el-descriptions-item label="订单状态">
          <el-tag :type="getStatusType(selectedOrder.status)">
            {{ selectedOrder.status }}
          </el-tag>
        </el-descriptions-item>

        <el-descriptions-item label="配送周期">
          {{ selectedOrder.deliveryCycle }}
        </el-descriptions-item>

        <el-descriptions-item label="是否复购">
          <el-tag :type="selectedOrder.repurchase === '是' ? 'success' : 'info'">
            {{ selectedOrder.repurchase }}
          </el-tag>
        </el-descriptions-item>

        <el-descriptions-item label="备注" :span="2">
          {{ selectedOrder.remark || '暂无备注' }}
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

type Order = {
  id: number
  date: string
  customer: string
  city: string
  sku: string
  amount: number
  grossProfit: string
  payment: string
  status: string
  deliveryCycle: string
  repurchase: string
  remark?: string
}

const searchCustomer = ref('')
const searchStatus = ref('')
const searchRepurchase = ref('')

const dialogVisible = ref(false)
const detailVisible = ref(false)

const isEditMode = ref(false)
const editingOrderId = ref<number | null>(null)
const selectedOrder = ref<Order | null>(null)

const orderForm = reactive({
  date: '',
  customer: '',
  city: '',
  sku: '',
  amount: 0,
  grossProfit: '',
  payment: '',
  status: '',
  deliveryCycle: '',
  repurchase: '',
  remark: '',
})

const orders = ref<Order[]>([
  {
    id: 1,
    date: '2026-05-14',
    customer: '云腿私房菜',
    city: '昆明',
    sku: '整腿私厨级',
    amount: 12800,
    grossProfit: '35%',
    payment: '现款',
    status: '已付款',
    deliveryCycle: '3天',
    repurchase: '否',
    remark: '首单订单，后续可重点推动复购。',
  },
  {
    id: 2,
    date: '2026-05-12',
    customer: '北京某酒店中餐厅',
    city: '北京',
    sku: '尊享级',
    amount: 28000,
    grossProfit: '42%',
    payment: '合同账期',
    status: '已发货',
    deliveryCycle: '5天',
    repurchase: '是',
    remark: '',
  },
  {
    id: 3,
    date: '2026-05-10',
    customer: '成都企业礼赠客户',
    city: '成都',
    sku: '企业礼盒',
    amount: 36000,
    grossProfit: '38%',
    payment: '预付款',
    status: '已签收',
    deliveryCycle: '7天',
    repurchase: '否',
    remark: '',
  },
])

const filteredOrders = computed(() => {
  return orders.value.filter((order) => {
    const keyword = searchCustomer.value.trim()

    const matchCustomer =
      !keyword ||
      order.customer.includes(keyword) ||
      order.sku.includes(keyword) ||
      order.city.includes(keyword)

    const matchStatus = !searchStatus.value || order.status === searchStatus.value

    const matchRepurchase =
      !searchRepurchase.value || order.repurchase === searchRepurchase.value

    return matchCustomer && matchStatus && matchRepurchase
  })
})

const formatAmount = (amount: number) => {
  return `¥${amount.toLocaleString()}`
}

const getStatusType = (status: string) => {
  if (status === '已付款') return 'success'
  if (status === '已发货') return 'warning'
  if (status === '已签收') return 'primary'
  return 'info'
}

const resetSearch = () => {
  searchCustomer.value = ''
  searchStatus.value = ''
  searchRepurchase.value = ''
}

const resetForm = () => {
  orderForm.date = ''
  orderForm.customer = ''
  orderForm.city = ''
  orderForm.sku = ''
  orderForm.amount = 0
  orderForm.grossProfit = ''
  orderForm.payment = ''
  orderForm.status = ''
  orderForm.deliveryCycle = ''
  orderForm.repurchase = ''
  orderForm.remark = ''
}

const openAddDialog = () => {
  isEditMode.value = false
  editingOrderId.value = null
  resetForm()
  dialogVisible.value = true
}

const openEditDialog = (order: Order) => {
  isEditMode.value = true
  editingOrderId.value = order.id

  orderForm.date = order.date
  orderForm.customer = order.customer
  orderForm.city = order.city
  orderForm.sku = order.sku
  orderForm.amount = order.amount
  orderForm.grossProfit = order.grossProfit
  orderForm.payment = order.payment
  orderForm.status = order.status
  orderForm.deliveryCycle = order.deliveryCycle
  orderForm.repurchase = order.repurchase
  orderForm.remark = order.remark || ''

  dialogVisible.value = true
}

const openDetailDialog = (order: Order) => {
  selectedOrder.value = order
  detailVisible.value = true
}

const closeDialog = () => {
  dialogVisible.value = false
  isEditMode.value = false
  editingOrderId.value = null
  resetForm()
}

const saveOrder = () => {
  if (!orderForm.date) {
    ElMessage.warning('请选择订单日期')
    return
  }

  if (!orderForm.customer) {
    ElMessage.warning('请填写客户名称')
    return
  }

  if (!orderForm.sku) {
    ElMessage.warning('请选择产品SKU')
    return
  }

  if (isEditMode.value) {
    const index = orders.value.findIndex((item) => item.id === editingOrderId.value)

    if (index === -1) {
      ElMessage.error('未找到要编辑的订单')
      return
    }

    const oldOrder = orders.value[index]

    if (!oldOrder) {
      ElMessage.error('订单数据不存在')
      return
    }

    const updatedOrder: Order = {
      id: oldOrder.id,
      date: orderForm.date,
      customer: orderForm.customer,
      city: orderForm.city,
      sku: orderForm.sku,
      amount: orderForm.amount,
      grossProfit: orderForm.grossProfit,
      payment: orderForm.payment,
      status: orderForm.status,
      deliveryCycle: orderForm.deliveryCycle,
      repurchase: orderForm.repurchase,
      remark: orderForm.remark,
    }

    orders.value.splice(index, 1, updatedOrder)

    if (selectedOrder.value?.id === updatedOrder.id) {
      selectedOrder.value = updatedOrder
    }

    ElMessage.success('订单修改成功')
  } else {
    const newId =
      orders.value.length > 0
        ? Math.max(...orders.value.map((item) => item.id)) + 1
        : 1

    const newOrder: Order = {
      id: newId,
      date: orderForm.date,
      customer: orderForm.customer,
      city: orderForm.city,
      sku: orderForm.sku,
      amount: orderForm.amount,
      grossProfit: orderForm.grossProfit,
      payment: orderForm.payment,
      status: orderForm.status,
      deliveryCycle: orderForm.deliveryCycle,
      repurchase: orderForm.repurchase,
      remark: orderForm.remark,
    }

    orders.value.unshift(newOrder)
    ElMessage.success('订单添加成功')
  }

  closeDialog()
}

const deleteOrder = (order: Order) => {
  ElMessageBox.confirm(
    `确定要删除「${order.customer} - ${order.sku} - ${formatAmount(order.amount)}」这条订单吗？`,
    '删除确认',
    {
      confirmButtonText: '确认删除',
      cancelButtonText: '取消',
      type: 'warning',
    },
  )
    .then(() => {
      orders.value = orders.value.filter((item) => item.id !== order.id)

      if (selectedOrder.value?.id === order.id) {
        selectedOrder.value = null
        detailVisible.value = false
      }

      ElMessage.success('订单删除成功')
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