<template>
    <div class="page-header">
        <p class="page-title">{{ props.title }}</p>
        <div class="action-btu">
            <!-- button使用具名插槽是因为每个button的功能不同，所以需要使用具名插槽 -->
            <slot name="buttons"></slot>
        </div>
    </div>
</template>
<script setup>
const props = defineProps({
    title: {
        type: String,
        default: '页面标题'
    }
})
</script>
<style scoped>
.page-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
}
.page-title {
    font-size: 24px;
    color: #2d3748;
}
</style>
