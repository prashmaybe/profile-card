<script setup lang="ts">
import { computed, ref } from 'vue';

export interface ProfileCardProps {
  name: string;
  bio: string;
  avatarUrl: string;
  avatarAlt?: string;
  verified?: boolean;
  followers?: number | string;
  projects?: number | string;
  variant?: 'default' | 'overlay';
  dark?: boolean;
  darkOverlay?: boolean;
  isFollowing?: boolean;
}

const props = withDefaults(defineProps<ProfileCardProps>(), {
  verified: true,
  followers: 0,
  projects: 0,
  variant: 'default',
  dark: false,
  darkOverlay: false,
  isFollowing: undefined,
});

const emit = defineEmits<{
  (e: 'follow', isFollowing: boolean): void;
}>();

const internalFollowing = ref(false);
const following = computed(() =>
  props.isFollowing !== undefined ? props.isFollowing : internalFollowing.value
);

const cardClasses = computed(() => [
  'boodoo-profile-card',
  props.variant === 'overlay' ? 'boodoo-profile-card--overlay' : '',
  props.dark ? 'is-dark' : '',
  props.darkOverlay ? 'is-dark-overlay' : '',
]);

const handleFollow = () => {
  const next = !following.value;
  if (props.isFollowing === undefined) {
    internalFollowing.value = next;
  }
  emit('follow', next);
};
</script>

<template>
  <article :class="cardClasses" :aria-label="`Profile card for ${name}`">
    <div v-if="variant === 'overlay'" class="boodoo-profile-card__frame">
      <div class="boodoo-profile-card__media">
        <img
          :src="avatarUrl"
          :alt="avatarAlt || `Portrait of ${name}`"
          class="boodoo-profile-card__img"
          loading="lazy"
        />
      </div>
      <div class="boodoo-profile-card__scrim" aria-hidden="true"></div>
      <div class="boodoo-profile-card__body">
        <div class="boodoo-profile-card__header">
          <h2 class="boodoo-profile-card__name">{{ name }}</h2>
          <span
            v-if="verified"
            class="boodoo-profile-card__verified"
            aria-label="Verified account"
            title="Verified"
          >
            <i class="hi-check-circle" aria-hidden="true"></i>
          </span>
        </div>

        <p class="boodoo-profile-card__bio">
          <span>{{ bio }}</span>
        </p>

        <div class="boodoo-profile-card__footer">
          <div class="boodoo-profile-card__stats">
            <span class="boodoo-profile-card__stat" :aria-label="`${followers} followers`">
              <i class="hi-user" aria-hidden="true"></i>
              <span>{{ followers }}</span>
            </span>
            <span class="boodoo-profile-card__stat" :aria-label="`${projects} projects`">
              <i class="hi-checkbox" aria-hidden="true"></i>
              <span>{{ projects }}</span>
            </span>
          </div>

          <button
            type="button"
            class="boodoo-profile-card__follow"
            :aria-pressed="following"
            @click="handleFollow"
          >
            <span>{{ following ? 'Following' : 'Follow' }}</span>
            <i v-if="following" class="hi-check" aria-hidden="true"></i>
            <span v-else aria-hidden="true">+</span>
          </button>
        </div>
      </div>
    </div>

    <template v-else>
      <div class="boodoo-profile-card__media">
        <img
          :src="avatarUrl"
          :alt="avatarAlt || `Portrait of ${name}`"
          class="boodoo-profile-card__img"
          loading="lazy"
        />
      </div>
      <div class="boodoo-profile-card__body">
        <div class="boodoo-profile-card__header">
          <h2 class="boodoo-profile-card__name">{{ name }}</h2>
          <span
            v-if="verified"
            class="boodoo-profile-card__verified"
            aria-label="Verified account"
            title="Verified"
          >
            <i class="hi-check-circle" aria-hidden="true"></i>
          </span>
        </div>

        <p class="boodoo-profile-card__bio">
          <span>{{ bio }}</span>
        </p>

        <div class="boodoo-profile-card__footer">
          <div class="boodoo-profile-card__stats">
            <span class="boodoo-profile-card__stat" :aria-label="`${followers} followers`">
              <i class="hi-user" aria-hidden="true"></i>
              <span>{{ followers }}</span>
            </span>
            <span class="boodoo-profile-card__stat" :aria-label="`${projects} projects`">
              <i class="hi-checkbox" aria-hidden="true"></i>
              <span>{{ projects }}</span>
            </span>
          </div>

          <button
            type="button"
            class="boodoo-profile-card__follow"
            :aria-pressed="following"
            @click="handleFollow"
          >
            <span>{{ following ? 'Following' : 'Follow' }}</span>
            <i v-if="following" class="hi-check" aria-hidden="true"></i>
            <span v-else aria-hidden="true">+</span>
          </button>
        </div>
      </div>
    </template>
  </article>
</template>
