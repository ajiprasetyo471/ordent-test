<template>
  <article class="sponsored-card" :id="`sponsored-card-${index}`">
    <div class="card-image-wrapper">
      <img
        :src="article.cover"
        :alt="article.title"
        class="card-image"
        loading="lazy"
        @error="handleImageError"
      />
    </div>
    <div class="card-content">
      <h2 class="card-title">{{ article.title }}</h2>
      <p class="card-summary">{{ article.summary }}</p>
      <div class="card-footer">
        <span class="sponsored-label">Sponsored Ad</span>
        <div class="card-stats">
          <span class="likes-count">{{ article.likes }}</span>
          <!-- Heart icon (outline) -->
          <button class="icon-btn" aria-label="Like">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path
                d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
              />
            </svg>
          </button>
          <!-- Bookmark icon (FILLED for sponsored) -->
          <button class="icon-btn bookmark-filled" aria-label="Bookmark">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="19"
              height="19"
              viewBox="0 0 19 19"
              fill="none"
              v-if="article.bookmarked == true"
            >
              <path
                d="M9.83708 18.906C9.30636 18.9076 8.79712 18.6965 8.42308 18.32L0.586076 10.485C0.172548 10.0728 -0.0394513 9.50008 0.00607562 8.918L0.506076 2.352C0.577494 1.36368 1.36549 0.57867 2.35408 0.511003L8.92008 0.0110029C8.97208 1.42399e-06 9.02308 1.42613e-06 9.07508 1.42613e-06C9.60473 -0.000632853 10.1127 0.210331 10.4861 0.586003L18.3231 8.42C18.6983 8.7951 18.9091 9.30393 18.9091 9.8345C18.9091 10.3651 18.6983 10.8739 18.3231 11.249L11.2511 18.32C10.8769 18.6963 10.3678 18.9073 9.83708 18.906ZM5.59408 3.592C4.6889 3.59226 3.89674 4.20044 3.66267 5.07483C3.42861 5.94922 3.81099 6.87181 4.59499 7.32425C5.37898 7.77668 6.36911 7.64616 7.00908 7.006L7.01608 7L7.02308 6.993L7.01508 7C7.58351 6.42656 7.75138 5.56756 7.44064 4.82231C7.1299 4.07706 6.40151 3.59176 5.59408 3.592Z"
                fill="#2E3A59"
              />
            </svg>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="19"
              height="19"
              viewBox="0 0 19 19"
              fill="none"
              v-if="article.bookmarked == false"
            >
              <path
                d="M9.83504 18.906C9.30402 18.9076 8.79446 18.6966 8.42004 18.32L0.586043 10.485C0.172632 10.0728 -0.0393472 9.50006 0.00604268 8.918L0.506043 2.352C0.577341 1.36439 1.36424 0.57962 2.35204 0.511L8.91804 0.011C8.96904 0 9.02104 0 9.07204 0C9.60189 0.00136024 10.1097 0.211979 10.485 0.586L18.32 8.42C18.6953 8.7951 18.9061 9.30393 18.9061 9.8345C18.9061 10.3651 18.6953 10.8739 18.32 11.249L11.249 18.32C10.8749 18.6963 10.3657 18.9073 9.83504 18.906ZM9.07104 2L2.50004 2.5L2.00004 9.071L9.83504 16.906L16.905 9.836L9.07104 2ZM5.59204 7.59201C4.63788 7.5922 3.81645 6.91836 3.63012 5.98257C3.44379 5.04678 3.94445 4.10968 4.82591 3.74438C5.70737 3.37908 6.72413 3.68732 7.25437 4.48058C7.78461 5.27385 7.68063 6.3312 7.00604 7.006C6.63187 7.38232 6.12272 7.59333 5.59204 7.59201Z"
                fill="#2E3A59"
              />
            </svg>
          </button>
          <!-- Share icon -->
          <button class="icon-btn" aria-label="Share">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </article>
</template>

<script setup>
const props = defineProps({
  article: {
    type: Object,
    required: true,
  },
  index: {
    type: Number,
    default: 0,
  },
});

const handleImageError = (e) => {
  e.target.src = `https://picsum.photos/seed/ad${props.index}/600/400`;
};
</script>

<style scoped>
.sponsored-card {
  background: #ffffff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow:
    0 1px 3px rgba(0, 0, 0, 0.06),
    0 1px 2px rgba(0, 0, 0, 0.04);
  border: 1px solid rgba(79, 70, 229, 0.15);
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
  display: flex;
  flex-direction: column;
  position: relative;
}

.sponsored-card:hover {
  transform: translateY(-4px);
  box-shadow:
    0 12px 24px rgba(79, 70, 229, 0.12),
    0 4px 8px rgba(79, 70, 229, 0.06);
}

.card-image-wrapper {
  position: relative;
  width: 100%;
  padding-top: 60%;
  overflow: hidden;
}

.card-image {
  position: absolute;
  top: 16px;
  left: 16px;
  width: calc(100% - 32px);
  height: calc(100% - 32px);
  border-radius: 8px;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.sponsored-card:hover .card-image {
  transform: scale(1.05);
}

.card-content {
  padding: 16px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.card-title {
  font-size: 24px;
  font-weight: 400;
  line-height: 1.4;
  color: #000000;
  margin: 0 0 8px 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-summary {
  font-size: 12px;
  font-weight: 400;
  line-height: 1.6;
  color: #000000;
  margin: 0 0 16px 0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
}

.sponsored-label {
  font-size: 12px;
  font-weight: 700;
  color: #0d81ed;
  letter-spacing: 0.2px;
}

.card-stats {
  display: flex;
  align-items: center;
  gap: 8px;
}

.likes-count {
  font-size: 12px;
  font-weight: 700;
  color: #000000;
}

.icon-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
  color: #2e3a59;
  padding: 4px;
  border-radius: 6px;
  transition:
    color 0.2s ease,
    background-color 0.2s ease;
}
</style>
