<script setup>
import { ref, onMounted } from "vue";
import api from "../services/api";

const posts = ref([]);

const fetchPosts = async () => {
  const res = await api.get("/posts");
  posts.value = res.data;
};

const deletePost = async (id) => {
  await api.delete(`/posts/${id}`);
  fetchPosts();
};

const startEdit = (post) => {
  post.isEditing = true;
  post.editTitle = post.title;
  post.editContent = post.content;
};

const cancelEdit = (post) => {
  post.isEditing = false;
};

const saveEdit = async (post) => {
  try {
    await api.put(`/posts/${post.id}`, {
      title: post.editTitle,
      content: post.editContent,
    });
    post.isEditing = false;
    fetchPosts();
  } catch (error) {
    console.error('Error updating post:', error);
  }
};

onMounted(fetchPosts);

defineExpose({ fetchPosts });
</script>

<template>
  <div class="space-y-4">
    <div v-for="post in posts" :key="post.id" class="p-4 border rounded">
      <div v-if="!post.isEditing">
        <h2 class="font-bold text-xl">{{ post.title }}</h2>
        <p>{{ post.content }}</p>
        <div class="mt-2 space-x-2">
          <button
            class="text-blue-500"
            @click="startEdit(post)"
          >
            تعديل
          </button>
          <button
            class="text-red-500"
            @click="deletePost(post.id)"
          >
            حذف
          </button>
        </div>
      </div>
      <div v-else>
        <input
          v-model="post.editTitle"
          class="border p-2 w-full mb-2"
          placeholder="عنوان المقال"
        />
        <textarea
          v-model="post.editContent"
          class="border p-2 w-full mb-2"
          placeholder="المحتوى"
        ></textarea>
        <div class="space-x-2">
          <button
            class="bg-green-500 text-white px-4 py-2"
            @click="saveEdit(post)"
          >
            حفظ
          </button>
          <button
            class="bg-gray-500 text-white px-4 py-2"
            @click="cancelEdit(post)"
          >
            إلغاء
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
