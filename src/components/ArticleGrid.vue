<template>
  <section class="article-grid-section">
    <div class="article-grid" id="article-grid">
      <template v-for="(item, index) in items" :key="index">
        <SponsoredCard v-if="item.isSponsored" :article="item" :index="index" />
        <ArticleCard v-else :article="item" :index="index" />
      </template>
    </div>
  </section>
</template>

<script setup>
import ArticleCard from './ArticleCard.vue';
import SponsoredCard from './SponsoredCard.vue';

defineProps({
  items: {
    type: Array,
    required: true,
    default: () => [],
  },
});
</script>

<style scoped>
.article-grid-section {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 24px 60px;
}

.article-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

@media (max-width: 1024px) {
  .article-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }
}

@media (max-width: 640px) {
  .article-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .article-grid-section {
    padding: 24px 16px 40px;
  }

  .section-title {
    font-size: 24px;
  }
}
</style>
