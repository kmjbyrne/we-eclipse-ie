<template>
  <div class="streaming-links">
    <div class="links-grid">
      <a
        v-for="platform in platforms"
        :key="platform.name"
        :href="platform.url"
        target="_blank"
        rel="noopener noreferrer"
        class="platform-link"
        :data-platform="platform.name.toLowerCase().replace(/\s+/g, '-')"
      >
        <UIcon :name="platform.icon" class="platform-icon" />
        <span class="platform-name">{{ platform.name }}</span>
      </a>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { StreamingPlatform } from '~/types'

defineProps<{
  platforms: StreamingPlatform[]
}>()
</script>

<style scoped>
.streaming-links {
  width: 100%;
  margin: 2rem 0;
}

.links-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
  align-items: center;
}

.platform-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  color: #979795;
  text-decoration: none;
  font-family: 'Quicksand', sans-serif;
  font-weight: 500;
  transition: all 0.3s ease;
}

.platform-link:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.2);
  color: #ffffff;
  transform: translateY(-2px);
}

.platform-link[data-platform='spotify'] {
  border-color: rgba(30, 215, 96, 0.3);
  color: #1db954;
}

.platform-link[data-platform='spotify']:hover {
  background: rgba(30, 215, 96, 0.2);
  border-color: rgba(30, 215, 96, 0.5);
  color: #1ed760;
}

.platform-link[data-platform='apple-music'] {
  border-color: rgba(252, 60, 68, 0.3);
  color: #fc3c44;
}

.platform-link[data-platform='apple-music']:hover {
  background: rgba(252, 60, 68, 0.2);
  border-color: rgba(252, 60, 68, 0.5);
  color: #ff5057;
}

.platform-link[data-platform='deezer'] {
  border-color: rgba(160, 51, 255, 0.3);
  color: #a033ff;
}

.platform-link[data-platform='deezer']:hover {
  background: rgba(160, 51, 255, 0.2);
  border-color: rgba(160, 51, 255, 0.5);
  color: #b855ff;
}

.platform-link[data-platform='youtube-music'] {
  border-color: rgba(255, 0, 0, 0.3);
  color: #ff0000;
}

.platform-link[data-platform='youtube-music']:hover {
  background: rgba(255, 0, 0, 0.2);
  border-color: rgba(255, 0, 0, 0.5);
  color: #ff3333;
}

.platform-link[data-platform='tidal'] {
  border-color: rgba(255, 255, 255, 0.2);
}

.platform-link[data-platform='tidal']:hover {
  border-color: rgba(255, 255, 255, 0.3);
}

.platform-icon {
  font-size: 1.5rem;
}

.platform-link[data-platform='spotify'] .platform-icon {
  color: #1db954;
}

.platform-link[data-platform='apple-music'] .platform-icon {
  color: #fc3c44;
}

.platform-link[data-platform='deezer'] .platform-icon {
  color: #a033ff;
}

.platform-link[data-platform='youtube-music'] .platform-icon {
  color: #ff0000;
}

.platform-name {
  font-size: 0.95rem;
}

@media (max-width: 640px) {
  .links-grid {
    flex-direction: column;
    width: 100%;
  }

  .platform-link {
    width: 100%;
    justify-content: center;
  }
}
</style>
