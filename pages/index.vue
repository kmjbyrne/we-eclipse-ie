<template>
  <v-container fluid class="text-center" align="center">
    <v-row>
      <v-col
        cols="12"
        lg="4"
        offset-lg="4"
        justify="center"
        class="text-center"
      >
        <img
          class="image-container"
          src="/assets/we-eclipse-constellations.png"
          alt="We Eclipse Constellations"
        />
      </v-col>
      <v-col cols="12">
        <p class="color">Now available to stream on all platforms.</p>

        <Links :platforms="platforms"></Links>

        <p class="color">
          For past releases, visit this
          <NuxtLink to="/releases/lagom">link.</NuxtLink>
        </p>
      </v-col>
    </v-row>
  </v-container>
</template>

<script lang="ts" setup>
import '~/assets/main.css'
import type { StreamingPlatform } from '~/types'

useHead({
  title: 'We Eclipse',
})

const platforms: StreamingPlatform[] = [
  {
    name: 'Spotify',
    url: 'https://open.spotify.com/artist/1R6rxDDJdJNTWuHKTT3DMK?si=yArlYNbPTpyjFrZVk_geyw',
    icon: 'i-simple-icons-spotify',
    color: 'green',
  },
  {
    name: 'Apple Music',
    url: 'https://music.apple.com/us/album/constellations-ep/1870704106',
    icon: 'i-simple-icons-applemusic',
    color: 'red',
  },
  {
    name: 'Tidal',
    url: 'https://tidal.com/track/491229211/u',
    icon: 'i-simple-icons-tidal',
    color: 'gray',
  },
  {
    name: 'Deezer',
    url: 'https://link.deezer.com/s/32dRnnmj1KwVBmU3XcHZm',
    icon: 'i-simple-icons-deezer',
    color: 'orange',
  },
  {
    name: 'YouTube Music',
    url: 'https://music.youtube.com/watch?v=LDsv_PNqT-M&si=bPcE5pnOn4elM6IQ',
    icon: 'i-simple-icons-youtubemusic',
    color: 'red',
  },
]
</script>

<style lang="css" scoped></style>
