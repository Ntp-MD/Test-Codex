<script setup lang="ts">
import { useSmoothScroll } from "~/composables/useSmoothScroll";
const { scrollToElement } = useSmoothScroll();
</script>

<template>
  <section id="visit" class="cta" aria-labelledby="cta-heading">
    <div class="container cta__split">
      <div class="cta__left">
        <h2 id="cta-heading" class="cta__title">
          Come<br />find<br />your<br />
          <span class="cta__title-accent">cup.</span>
        </h2>
      </div>
      <div class="cta__right">
        <div class="cta__detail">
          <span class="cta__detail-label">Location</span>
          <span class="cta__detail-value">42 Roast Lane, Downtown</span>
        </div>
        <div class="cta__detail">
          <span class="cta__detail-label">Hours</span>
          <span class="cta__detail-value">Mon–Sun, 7 AM – 7 PM</span>
        </div>
        <div class="cta__detail">
          <span class="cta__detail-label">Contact</span>
          <span class="cta__detail-value">hello@brewcraft.co</span>
        </div>
        <div class="cta__actions">
          <a href="#menu" class="btn btn--secondary" @click="scrollToElement($event, '#menu')">View Menu</a>
          <a href="#" class="btn btn--outline-light">Get Directions →</a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta {
  padding: var(--spacing-scale) 0;
  background: var(--main-color-1);
}

.cta__split {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
}

.cta__title {
  font-size: var(--font-hero);
  color: var(--font-color-light);
  line-height: 0.9;
  letter-spacing: -3px;
}

.cta__title-accent {
  color: var(--accent-secondary);
  font-style: italic;
}

.cta__right {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.cta__detail {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-bottom: var(--spacing-lg);
  border-bottom: 1px solid var(--main-color-3);
}

.cta__detail:last-of-type {
  border-bottom: none;
  padding-bottom: 0;
}

.cta__detail-label {
  font-size: var(--font-xs);
  color: var(--font-color-4);
  text-transform: uppercase;
  letter-spacing: 2px;
  font-weight: 500;
}

.cta__detail-value {
  font-size: var(--font-lg);
  color: var(--font-color-light);
  font-weight: 500;
}

.cta__actions {
  display: flex;
  gap: var(--spacing-md);
  flex-wrap: wrap;
  margin-top: var(--spacing-md);
}

@media screen and (min-width: 960px) {
  .cta__split {
    flex-direction: row;
    align-items: flex-start;
    gap: var(--spacing-scale);
  }

  .cta__left {
    flex: 1;
    position: sticky;
    top: 100px;
  }

  .cta__right {
    flex: 0 0 40%;
    padding-top: var(--spacing-lg);
  }
}
</style>
