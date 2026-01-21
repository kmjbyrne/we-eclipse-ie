<template>
  <main class="page-wrapper">
    <v-container fluid align="center" class="content-wrapper">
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
            src="/assets/we-eclipse-lagom-print.jpg"
            alt="We Eclipse Constellations"
          />
        </v-col>
      </v-row>

      <v-row>
        <v-col cols="12">
          <p class="color">Now available to stream on all platforms.</p>
          <Links :platforms="platforms"></Links>

          <p class="color">
            Back to latest release, click
            <NuxtLink to="/">link.</NuxtLink>
          </p>
        </v-col>
      </v-row>
    </v-container>
  </main>
</template>

<script setup lang="ts">
import '~/assets/main.css'
import type { StreamingPlatform } from '~/types'

const platforms: StreamingPlatform[] = [
  {
    name: 'Spotify',
    url: 'https://open.spotify.com/album/6wVHDVtHiUhjaRgQYH8VRi',
    icon: 'i-simple-icons-spotify',
    color: 'green',
  },
  {
    name: 'Apple Music',
    url: 'https://music.apple.com/us/album/lagom-single/1825884953',
    icon: 'i-simple-icons-applemusic',
    color: 'red',
  },
  {
    name: 'Tidal',
    url: 'https://tidal.com/track/447237137',
    icon: 'i-simple-icons-tidal',
    color: 'gray',
  },
  {
    name: 'Deezer',
    url: 'https://link.deezer.com/s/325Eo7NX7cFiI8ej0CzlA',
    icon: 'i-simple-icons-deezer',
    color: 'orange',
  },
  {
    name: 'YouTube Music',
    url: 'https://music.youtube.com/watch?v=8_s7gKihnSw',
    icon: 'i-simple-icons-youtubemusic',
    color: 'red',
  },
]
</script>
