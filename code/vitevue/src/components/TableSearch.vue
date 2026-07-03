<template>
  <el-form ref="ruleFormRef" :model="formDate">
    <el-row :gutter="24">
      <template v-for="item in formItemAttrs" :key="item.prop">
        <el-col v-bind="item.col">
          <el-form-item :label="item.label" :prop="item.prop">
            <component
              v-model="formDate[item.prop]"
              :is="isComp(item.comp)"
              :placeholder="item.placeholder"
            >
              <template v-if="item.comp === 'select'">
                <el-option label="全部" value="" />
                <el-option
                  v-for="opt in item.options"
                  :key="opt.value || ''"
                  :label="opt.label"
                  :value="opt.value || ''"
                />
              </template>
            </component>
          </el-form-item>
        </el-col>
      </template>
    </el-row>
    <el-row class="search-btu">
      <el-button type="primary" @click="handleSearch">查询</el-button>
      <el-button @click="handleReset(ruleFormRef)">重置</el-button>
    </el-row>
  </el-form>
</template>
<script setup>
import { ref, reactive, computed } from "vue";
//声明子组件向父组件发送的事件
const emit = defineEmits(["search"]);
//表单数据
const ruleFormRef = ref();
const formDate = reactive({});
const props = defineProps({
  formItem: {
    type: Array,
    default: () => [],
  },
});

const formItemAttrs = computed(() => {
  const { formItem } = props;
  formItem.forEach((item) => {
    item.col = { xs: 24, sm: 12, md: 8, lg: 6, xl: 6 }; //栅格占据24列，意思是每个表单项都占满一行
  });
  return formItem;
});
const isComp = (comp) => {
  return {
    input: "el-input",
    select: "el-select",
  }[comp];
};
const handleSearch = () => {
  //console.log(formDate)
  emit("search", formDate);
};
const handleReset = (formEl) => {
  //先重置表单再触发查询
  if (!formEl) return;
  formEl.resetFields();
  emit("search", formDate);
};
</script>
<style scoped>
:deep(.el-col) {
  margin-top: 15px;
}
</style>
