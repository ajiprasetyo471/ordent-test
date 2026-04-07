<template>
  <div class="app">
    <main>
      <ArticleGrid :items="mergedItems" />
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import ArticleGrid from './components/ArticleGrid.vue';
import { mergeArticlesWithAds } from './utils/primeHelper';
import articles from './data/articles.json';
import ads from './data/ads.json';

const mergedItems = ref(mergeArticlesWithAds(articles, ads));
</script>

<style>
/* Global styles are in style.css */
</style>
