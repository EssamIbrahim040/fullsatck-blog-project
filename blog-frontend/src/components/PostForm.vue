<script setup>
import { ref } from "vue";
import api from "../services/api";

const emit = defineEmits(['post-added']);

const title = ref("");
const content = ref("");

const submit = async () => {
  try {
    await api.post("/posts", {
      title: title.value,
      content: content.value,
    });
    title.value = "";
    content.value = "";
    emit('post-added');
  } catch (error) {
    console.error('Error adding post:', error);
  }
};
</script>

<template>
  <div class="space-y-4 mb-6">
    <input
      v-model="title"
      placeholder="عنوان المقال"
      class="border p-2 w-full"
    />
    <textarea
      v-model="content"
      placeholder="المحتوى"
      class="border p-2 w-full"
    ></textarea>
    <button class="bg-blue-500 text-white px-4 py-2" @click="submit">
      إضافة
    </button>
  </div>
</template>
