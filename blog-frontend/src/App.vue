<script setup>
import { ref } from "vue";
import PostForm from "./components/PostForm.vue";
import PostList from "./components/PostList.vue";

const postListRef = ref();

const onPostAdded = () => {
  postListRef.value?.fetchPosts();
};
</script>

<template>
  <div class="max-w-2xl mx-auto p-6">
    <h1 class="text-3xl font-bold mb-4">مدونة بسيطة</h1>
    <PostForm @post-added="onPostAdded" />
    <PostList ref="postListRef" />
  </div>
</template>
