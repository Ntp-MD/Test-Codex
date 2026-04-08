<script setup lang="ts">
import { useSmoothScroll } from "~/composables/useSmoothScroll";
const { scrollToElement } = useSmoothScroll();
</script>

<template>
  <section class="hero" aria-label="Welcome to Brew & Craft">
    <div class="container hero__split">
      <div class="hero__left">
        <span class="hero__label">Single-Origin Specialty</span>
        <h1 class="hero__title">
          We don't<br />
          just brew<br />
          <span class="hero__title-highlight">coffee.</span>
        </h1>
        <p class="hero__subtitle">
          We obsess over every detail — from the altitude of the farm to the temperature of the water. This is coffee with intention.
        </p>
        <div class="hero__actions">
          <a href="#menu" class="btn btn--secondary" @click="scrollToElement($event, '#menu')">Explore Menu</a>
          <a href="#about" class="btn btn--outline-light" @click="scrollToElement($event, '#about')">Our Story →</a>
        </div>
        <div class="hero__micro">
          <span class="hero__micro-item">12+ Origins</span>
          <span class="hero__micro-dot" aria-hidden="true"></span>
          <span class="hero__micro-item">Est. 2019</span>
          <span class="hero__micro-dot" aria-hidden="true"></span>
          <span class="hero__micro-item">Open Daily</span>
        </div>
      </div>
      <div class="hero__right" aria-hidden="true">
        <div class="hero__art">
          <div class="hero__ring hero__ring--1"></div>
          <div class="hero__ring hero__ring--2"></div>
          <div class="hero__ring hero__ring--3"></div>
          <span class="hero__art-text">B&C</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  min-height: 90vh;
  display: flex;
  align-items: center;
  background: var(--main-color-1);
  overflow: hidden;
  position: relative;
}

.hero::before {
  content: "";
  position: absolute;
  top: -30%;
  right: -10%;
  width: 60%;
  height: 160%;
  background: radial-gradient(ellipse, var(--main-color-2) 0%, transparent 70%);
  pointer-events: none;
}

.hero__split {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-2xl);
  padding-top: var(--spacing-2xl);
  padding-bottom: var(--spacing-2xl);
  position: relative;
  z-index: 1;
}

.hero__left {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
  justify-content: center;
}

.hero__label {
  font-size: var(--font-xs);
  font-weight: 600;
  color: var(--accent-secondary);
  text-transform: uppercase;
  letter-spacing: 3px;
}

.hero__title {
  font-size: var(--font-hero);
  color: var(--font-color-light);
  line-height: 0.95;
  letter-spacing: -2px;
}

.hero__title-highlight {
  color: var(--accent-secondary);
  font-style: italic;
}

.hero__subtitle {
  font-size: var(--font-lg);
  color: var(--font-color-4);
  line-height: 1.7;
  max-width: 40ch;
}

.hero__actions {
  display: flex;
  gap: var(--spacing-md);
  flex-wrap: wrap;
}

.hero__micro {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  margin-top: var(--spacing-md);
}

.hero__micro-item {
  font-size: var(--font-xs);
  color: var(--font-color-4);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.hero__micro-dot {
  width: 4px;
  height: 4px;
  border-radius: var(--radius-circle);
  background: var(--main-color-3);
}

/* Right side — decorative concentric rings */
.hero__right {
  display: none;
  align-items: center;
  justify-content: center;
}

.hero__art {
  position: relative;
  width: 400px;
  height: 400px;
  display: grid;
  place-items: center;
}

.hero__ring {
  position: absolute;
  border-radius: var(--radius-circle);
  border: 1px solid rgba(194, 141, 91, 0.15);
}

.hero__ring--1 {
  width: 100%;
  height: 100%;
  animation: spin-slow 40s linear infinite;
}

.hero__ring--2 {
  width: 70%;
  height: 70%;
  border-color: rgba(194, 141, 91, 0.25);
  animation: spin-slow 30s linear infinite reverse;
}

.hero__ring--3 {
  width: 40%;
  height: 40%;
  border-color: rgba(194, 141, 91, 0.4);
  background: rgba(194, 141, 91, 0.03);
  animation: spin-slow 20s linear infinite;
}

.hero__art-text {
  font-family: var(--font-display);
  font-size: var(--font-4xl);
  font-weight: 700;
  color: rgba(194, 141, 91, 0.12);
  letter-spacing: 8px;
  z-index: 1;
}

@keyframes spin-slow {
  to {
    transform: rotate(360deg);
  }
}

@media screen and (min-width: 960px) {
  .hero__split {
    grid-template-columns: 1.2fr 1fr;
  }

  .hero__right {
    display: flex;
  }
}
</style>
