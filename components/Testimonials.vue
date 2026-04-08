<script setup lang="ts">
import { ref } from "vue";

interface Review {
  quote: string;
  name: string;
  role: string;
}

const REVIEWS: Review[] = [
  {
    quote:
      "Brew & Craft changed my mornings. The pour-over is unbelievable — clean, bright, and full of character. I've never tasted anything this good.",
    name: "Sarah Chen",
    role: "Graphic Designer",
  },
  {
    quote: "The atmosphere alone is worth the visit, but the coffee keeps me coming back. Their cold brew is hands-down the smoothest I've ever had.",
    name: "Marco Rivera",
    role: "Photographer",
  },
  {
    quote: "I buy their house blend every week. The quality is consistent and the team genuinely cares about what they serve. It's become my ritual.",
    name: "Aiko Tanaka",
    role: "Software Engineer",
  },
];

const active = ref(0);

const goTo = (index: number) => {
  active.value = index;
};
</script>

<template>
  <section id="testimonials" class="section section--cream" aria-labelledby="testimonials-heading">
    <div class="container reviews__layout">
      <div class="reviews__side">
        <span class="reviews__label">Reviews</span>
        <h2 id="testimonials-heading" class="reviews__heading">Don't take<br />our word<br />for it.</h2>
      </div>

      <div class="reviews__main">
        <span class="reviews__mark" aria-hidden="true">"</span>
        <blockquote class="reviews__quote">{{ REVIEWS[active].quote }}</blockquote>
        <div class="reviews__credit">
          <span class="reviews__credit-name">{{ REVIEWS[active].name }}</span>
          <span class="reviews__credit-role">{{ REVIEWS[active].role }}</span>
        </div>
        <div class="reviews__dots" role="tablist" aria-label="Select review">
          <button
            v-for="(_, i) in REVIEWS"
            :key="i"
            class="reviews__dot"
            :class="{ 'reviews__dot--active': active === i }"
            role="tab"
            :aria-selected="active === i"
            :aria-label="`Review ${i + 1}`"
            @click="goTo(i)"
          ></button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.reviews__layout {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
}

.reviews__side {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.reviews__label {
  font-size: var(--font-xs);
  font-weight: 600;
  color: var(--accent-secondary);
  text-transform: uppercase;
  letter-spacing: 3px;
}

.reviews__heading {
  font-size: var(--font-4xl);
  color: var(--font-color-1);
  line-height: 1.05;
  letter-spacing: -1px;
}

.reviews__main {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.reviews__mark {
  font-family: var(--font-display);
  font-size: clamp(80px, 12vw, 160px);
  line-height: 0.6;
  color: var(--main-color-7);
  user-select: none;
}

.reviews__quote {
  font-family: var(--font-display);
  font-size: var(--font-2xl);
  font-style: italic;
  line-height: 1.4;
  color: var(--font-color-2);
  max-width: 40ch;
}

.reviews__credit {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.reviews__credit-name {
  font-size: var(--font-md);
  font-weight: 600;
  color: var(--font-color-1);
}

.reviews__credit-role {
  font-size: var(--font-xs);
  color: var(--font-color-3);
}

.reviews__dots {
  display: flex;
  gap: var(--spacing-sm);
  margin-top: var(--spacing-sm);
}

.reviews__dot {
  width: 32px;
  height: 3px;
  border-radius: var(--radius-xs);
  background: var(--main-color-7);
  transition: background var(--transition-fast);
}

.reviews__dot--active {
  background: var(--accent-primary);
  width: 48px;
}

@media screen and (min-width: 960px) {
  .reviews__layout {
    flex-direction: row;
    align-items: flex-start;
    gap: var(--spacing-scale);
  }

  .reviews__side {
    flex: 0 0 35%;
    position: sticky;
    top: 100px;
  }

  .reviews__main {
    flex: 1;
    padding-top: var(--spacing-md);
  }
}
</style>
