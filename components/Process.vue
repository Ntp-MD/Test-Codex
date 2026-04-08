<script setup lang="ts">
interface Step {
  num: string;
  word: string;
  text: string;
}

const STEPS: Step[] = [
  { num: "01", word: "Source", text: "Direct trade. We know the farmer, the altitude, the soil." },
  { num: "02", word: "Roast", text: "Small-batch, weekly. Never stockpiled, never stale." },
  { num: "03", word: "Brew", text: "Six methods. One goal — extract the bean's true voice." },
  { num: "04", word: "Enjoy", text: "In our café or yours. Great coffee deserves a moment." },
];
</script>

<template>
  <section id="process" class="section section--dark" aria-labelledby="process-heading">
    <div class="container">
      <div class="process__header">
        <span class="process__label">From Farm to Cup</span>
        <h2 id="process-heading" class="process__heading">Four steps.<br />Zero shortcuts.</h2>
      </div>

      <div class="process__track">
        <div class="process__line" aria-hidden="true"></div>
        <div v-for="(step, i) in STEPS" :key="step.num" class="process__node" :class="{ 'process__node--offset': i % 2 === 1 }">
          <span class="process__node-dot" aria-hidden="true"></span>
          <span class="process__node-num">{{ step.num }}</span>
          <h3 class="process__node-word">{{ step.word }}</h3>
          <p class="process__node-text">{{ step.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.process__header {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
  margin-bottom: var(--spacing-scale);
}

.process__label {
  font-size: var(--font-xs);
  font-weight: 600;
  color: var(--accent-secondary);
  text-transform: uppercase;
  letter-spacing: 3px;
}

.process__heading {
  font-size: var(--font-4xl);
  color: var(--font-color-light);
  line-height: 1.05;
  letter-spacing: -1px;
}

/* Horizontal track */
.process__track {
  position: relative;
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-xl);
}

.process__line {
  display: none;
}

.process__node {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  padding-left: var(--spacing-xl);
  position: relative;
}

.process__node-dot {
  position: absolute;
  left: 0;
  top: var(--spacing-xs);
  width: 12px;
  height: 12px;
  border-radius: var(--radius-circle);
  background: var(--accent-secondary);
}

.process__node-dot::after {
  content: "";
  position: absolute;
  top: 12px;
  left: 5px;
  width: 2px;
  height: calc(100% + var(--spacing-xl));
  background: var(--main-color-3);
}

.process__node:last-child .process__node-dot::after {
  display: none;
}

.process__node-num {
  font-family: var(--font-display);
  font-size: var(--font-xs);
  color: var(--font-color-4);
  letter-spacing: 2px;
}

.process__node-word {
  font-size: var(--font-2xl);
  color: var(--font-color-light);
  line-height: 1;
}

.process__node-text {
  font-size: var(--font-sm);
  line-height: 1.6;
  color: var(--font-color-4);
  max-width: 28ch;
}

/* Desktop — horizontal with alternating offset */
@media screen and (min-width: 960px) {
  .process__track {
    grid-template-columns: repeat(4, 1fr);
    gap: 0;
    padding-top: var(--spacing-2xl);
  }

  .process__line {
    display: block;
    position: absolute;
    top: calc(var(--spacing-2xl) + 5px);
    left: var(--spacing-lg);
    right: var(--spacing-lg);
    height: 2px;
    background: var(--main-color-3);
  }

  .process__node {
    padding-left: 0;
    padding: 0 var(--spacing-md);
    text-align: center;
    align-items: center;
    position: relative;
  }

  .process__node--offset {
    margin-top: var(--spacing-2xl);
  }

  .process__node-dot {
    position: absolute;
    top: calc(var(--spacing-sm) * -1 - 6px);
    left: 50%;
    transform: translateX(-50%);
  }

  .process__node-dot::after {
    display: none;
  }

  .process__node-text {
    max-width: none;
  }
}
</style>
