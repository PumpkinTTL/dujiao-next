<template>
  <div
    class="min-h-screen bg-background pb-16 pt-24 text-foreground">
    <div class="container mx-auto px-4 max-w-4xl">
      <div class="mb-6">
        <h1 class="text-[28px] font-bold tracking-tight md:text-[40px]">{{ heroTitle }}</h1>
        <p
          class="mt-2 max-w-2xl text-[17px] leading-relaxed text-muted-foreground">
          {{ heroSubtitle }}
        </p>
      </div>

      <div v-if="hasIntroduction || hasServices || hasContact" class="theme-float rounded-[22px] bg-card p-5 md:rounded-[28px] md:p-10">

        <div v-if="hasIntroduction" class="mb-10">
          <p class="text-muted-foreground text-lg leading-relaxed whitespace-pre-line">
            {{ introductionText }}
          </p>
        </div>

        <div v-if="hasServices" class="mb-10">
          <h2 v-if="servicesTitle" class="mb-4 text-[17px] font-bold">
            {{ servicesTitle }}
          </h2>
          <div class="grid grid-cols-1 gap-2 md:grid-cols-2">
            <div
              v-for="(service, index) in serviceItems"
              :key="`about-service-${index}`"
              class="flex items-start gap-3 rounded-2xl bg-secondary/60 p-4">
              <Check class="mt-0.5 h-5 w-5 shrink-0" :stroke-width="2.5" />
              <span class="text-muted-foreground">{{ service }}</span>
            </div>
          </div>
        </div>

        <div v-if="hasContact">
          <h2 v-if="contactTitle" class="mb-4 text-[17px] font-bold">
            {{ contactTitle }}
          </h2>
          <p v-if="contactText" class="text-muted-foreground mb-8 whitespace-pre-line">
            {{ contactText }}
          </p>
          <div v-if="hasContactLinks" class="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <a v-for="item in contactList" :key="item.key"
              :href="item.key === 'email' ? `mailto:${item.value}` : item.value"
              :target="item.isLink ? '_blank' : undefined" rel="noopener noreferrer"
              class="flex items-center justify-center gap-3 rounded-2xl bg-secondary px-6 py-4 text-foreground transition-colors hover:bg-foreground hover:text-background">
              <svg class="h-6 w-6 shrink-0" :style="{ color: item.color }" fill="currentColor" :viewBox="item.viewBox">
                <path :d="item.path" />
              </svg>
              <span class="font-semibold">{{ item.label }}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Check } from 'lucide-vue-next'
import { useAbout } from '../composables/useAbout'

const { t } = useI18n()

const {
  contactConfig, heroTitle, heroSubtitle, introductionText, servicesTitle, contactTitle, contactText,
  serviceItems, hasIntroduction, hasServices, hasContactLinks, hasContact, contactList,
} = useAbout()
</script>
