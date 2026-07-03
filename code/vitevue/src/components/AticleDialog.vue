<template>
  <el-dialog
    v-model="dialogVisible"
    :title="isEdit ? '编辑文章' : '新增文章'"
    width="1000"
    @close="handleClose"
  >
    <el-form :model="formData" :rules="rules" ref="formRef" label-width="120px">
      <el-form-item label="文章标题" prop="title">
        <el-input
          v-model="formData.title"
          placeholder="请输入文章标题"
          maxlength="200"
          show-word-limit
          clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="分类" prop="categoryId">
        <el-select v-model="formData.categoryId" placeholder="请选择分类">
          <el-option
            v-for="item in props.categoryList"
            :key="item.label"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="文章摘要" prop="summary">
        <el-input
          type="textarea"
          v-model="formData.summary"
          placeholder="请输入文章摘要（可选）"
          maxlength="1000"
          show-word-limit
          :rows="4"
        ></el-input>
      </el-form-item>
      <el-form-item label="标签" prop="tags">
        <el-select
          v-model="formData.tagArry"
          placeholder="请输入文章标签（用逗号分隔）"
          multiple
          filterable
          allow-create
          style="width: 100%"
        >
          <el-option
            v-for="tag in commonTags"
            :key="tag"
            :label="tag"
            :value="tag"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="封面图片">
        <div class="cover-upload">
          <el-upload
            v-model:file-list="fileList"
            class="upload-demo"
            action="#"
            :before-upload="beforeUpload"
            :http-request="handleUploadRequest"
            :show-file-list="false"
            accept="image/*"
          >
            <div v-if="!imgUrl" class="cover-placeholder">
              <p>点击上传封面图片</p>
            </div>
            <div v-else class="cover-preview">
              <img :src="imgUrl" alt="封面图片" class="cover-image" />
            </div>
          </el-upload>
          <div v-if="imgUrl" class="cover-remove">
            <el-button type="danger" @click="handleRemove">删除</el-button>
          </div>
        </div>
      </el-form-item>
      <el-form-item label="文章内容" prop="content">
        <RichTextEditor
          v-model="formData.content"
          placeholder="请输入文章内容,支持文本格式\n\n可以使用加粗、斜体、列表、标题等格式来丰富文章内容。"
          :maxlength="5000"
          @change="handleContentChange"
          @create="handleEditorCreate"
          min-height="400px"
        />
      </el-form-item>
    </el-form>
    <div v-if="btnPreview" class="preview-content">
      <h3>内容预览</h3>
      <div v-html="formData.content"></div>
    </div>
    <template #footer>
      <el-button @click="btnPreview = !btnPreview">{{
        btnPreview ? "隐藏预览" : "预览效果"
      }}</el-button>
      <el-button @click="handleClose">取消</el-button>
      <el-button type="primary" @click="handleSubmit" :loading="loading">{{
        isEdit ? "更新文章" : "创建文章"
      }}</el-button>
    </template>
  </el-dialog>
</template>
<script setup>
import { ref, computed, reactive, nextTick, watch } from "vue";
import { ElMessage } from "element-plus";
import { uploadFile, createArticle, updateArticle } from "@/api/admin";
import { fileBaseUrl } from "@/config/index.js";
import RichTextEditor from "@/components/RichTextEditor.vue";
const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  categoryList: {
    type: Array,
    default: () => [],
  },
  article: {
    type: Object,
    default: null, //刚开始是null，如果父组件传回新数据就会触发watch监听，是编辑模式更新formData
  },
});
//success表单提交时
const emit = defineEmits(["update:modelValue", "success"]);

const handleClose = () => {
  //关闭弹窗时，重置表单数据
  //原理：调用resetFields方法，将表单数据重置为默认值（最开始定义的formData）
  formRef.value.resetFields();
  //重置id
  businessId.value = null;
  //重置封面图片和数据
  handleRemove();
  //重置标签--最初是tags
  formData.tags = "";
  formData.tagArry = [];
  emit("update:modelValue", false);
};
//不能直接修改父组件传过来的属性，可以通过computed属性来监听
//get 方法内部用到的响应式数据发生变化时，get 会重新执行，计算属性的值也会更新。
const dialogVisible = computed({
  get: () => props.modelValue,
  set: (val) => emit("update:modelValue", val), //set接受新值
});
//表单数据
const formData = reactive({
  title: "",
  content: "",
  coverImage: "",
  categoryId: 1,
  summary: "",
  tags: "",
  id: "",
  tagArry: [],
});
const commonTags = [
  "情绪管理",
  "焦虑",
  "抑郁",
  "压力",
  "睡眠",
  "冥想",
  "正念",
  "放松",
  "心理健康",
  "自我成长",
  "人际关系",
  "工作压力",
  "学习方法",
  "生活技巧",
];
//表单验证规则
const rules = reactive({
  title: [{ required: true, message: "请输入文章标题", trigger: "blur" }],
  content: [
    { required: true, message: "请输入文章内容", trigger: "blur" },
    { max: 5000, message: "文章内容不能超过5000字符", trigger: "blur" },
  ],
  coverImage: [{ required: true, message: "请上传文章封面", trigger: "blur" }],
  categoryId: [
    { required: true, message: "请选择文章分类", trigger: "change" },
  ],
});
//上传成功地址
const imgUrl = ref("");
//上传封面图片前的校验
const beforeUpload = (file) => {
  console.log("上传封面图片前的校验", file);
  //startsWith方法判断文件类型是否以image/开头
  const isImage = file.type.startsWith("image/");
  if (!isImage) {
    ElMessage.error("上传封面图片只能是图片格式！");
    return false;
  }
  //限制图像大小字节转为M
  const siLt5M = file.size / 1024 / 1024 < 5;
  if (!siLt5M) {
    ElMessage.error("上传封面图片大小不能超过5MB！");
    return false;
  }
  return true;
};
const businessId = ref(null);
//上传图片请求--发送给服务器
const handleUploadRequest = async ({ file }) => {
  //UUTD生成唯一标识
  businessId.value = crypto.randomUUID();
  const fileRes = await uploadFile(file, {
    businessId: businessId.value,
  });
  console.log(fileRes);
  //拼接完整图片地址
  imgUrl.value = fileBaseUrl + fileRes.filePath;
  //传给后端的地址，是相对地址
  formData.coverImage = fileRes.filePath;
};
//删除封面图片
const handleRemove = () => {
  imgUrl.value = "";
  formData.coverImage = "";
};

const fileList = ref([]);
const editorInstance = ref(null);
// 在父组件中获取用户输入的文章内容
const handleContentChange = (data) => {
  formData.content = data.html;
};
// 富文本编辑器创建完成时触发
const handleEditorCreate = (editor) => {
  editorInstance.value = editor;
  //新增和编辑分开（编辑已经有内容了并且editor被创建）
  //nextTick确保editor实例已经被创建
  nextTick(() => {
    if (formData.id && editor) {
      //编辑
      editor.setHtml(formData.content);
    }
  });
};
const formRef = ref(null);
//底部按钮的状态
const btnPreview = ref(false);
//提交表单
const loading = ref(false);
const handleSubmit = () => {
  //validate方法是表单验证方法，返回一个Promise对象，用来验证表单是否符合规则
  //valid是一个布尔值，用来表示表单是否符合规则
  //fields是一个对象，用来存储表单的所有字段值
  formRef.value.validate((valid, fields) => {
    if (!valid) return;
    loading.value = true;

    // 后端期望接收 tags（逗号分隔字符串），这里用 tagArry 生成 tags
    const submitData = {
      ...formData,
      tags: formData.tagArry.join(","),
    };
    delete submitData.tagArry;
    //接口
    if (!isEdit.value) {
      //新增
      submitData.id = businessId.value;
      createArticle(submitData).then((res) => {
        loading.value = false;
        emit("success");
      });
    } else {
      //编辑
      updateArticle(props.article.id, submitData).then((res) => {
        loading.value = false;
        emit("success");
      });
    }
  });
};
//判断是否是编辑
const isEdit = computed(() => !!props.article?.id);
//监听编辑数据
watch(
  () => props.article,
  (newVal) => {
    //如果有新值，说明是编辑
    if (newVal) {
      //弹窗创建，watch是异步的，所以需要nextTick确保弹窗创建完成
      //nextTick是Vue提供的一个方法，用来在下次DOM更新循环结束之后执行延迟回调
      //在修改数据之后立即使用这个方法，获取更新后的DOM
      nextTick(() => {
        //Object.assign方法将newVal的属性赋值给formData,常用来合并对象，做浅拷贝
        Object.assign(formData, newVal);
        //使用现有的id
        businessId.value = newVal.id;
        //封面url
        imgUrl.value = fileBaseUrl + newVal.coverImage;
      });
    }
  },
);
</script>
<style scoped>
.cover-placeholder {
  width: 200px;
  height: 120px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #f6f8fa;
  color: #8b949e;
}
.cover-image {
  width: 200px;
  height: 120px;
  display: block;
}
</style>
