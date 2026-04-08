<script setup lang="ts">
interface Value {
  num: string;
  title: string;
  text: string;
}

const VALUES: Value[] = [
  {
    num: "01",
    title: "Ethically Sourced",
    text: "Direct trade with farmers in Ethiopia, Colombia, and Guatemala. We know every hand that touches your beans.",
  },
  { num: "02", title: "Small-Batch Roasted", text: "Roasted weekly — never stockpiled. Peak freshness is non-negotiable." },
  { num: "03", title: "Community First", text: "More than a café. A gathering place for people who care about how things are made." },
];
</script>

<template>
  <section id="about" class="section" aria-labelledby="about-heading">
    <div class="container about__layout">
      <div class="about__editorial">
        <span class="about__label">Our Story</span>
        <h2 id="about-heading" class="about__heading">We believe coffee<br />is a craft, not a<br />commodity.</h2>
      </div>

      <div class="about__pull-quote">
        <blockquote class="about__quote">
          "Great coffee starts with great relationships — with farmers, with community, with the ritual of slowing down."
        </blockquote>
        <span class="about__quote-credit">— Founders, Brew & Craft</span>
      </div>

      <div class="about__values">
        <div v-for="item in VALUES" :key="item.num" class="about__value">
          <span class="about__value-num">{{ item.num }}</span>
          <div class="about__value-body">
            <h3 class="about__value-title">{{ item.title }}</h3>
            <p class="about__value-text">{{ item.text }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about__layout {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-scale);
}

.about__editorial {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.about__label {
  font-size: var(--font-xs);
  font-weight: 600;
  color: var(--accent-secondary);
  text-transform: uppercase;
  letter-spacing: 3px;
}

.about__heading {
  font-size: var(--font-4xl);
  color: var(--font-color-1);
  line-height: 1.05;
  letter-spacing: -1px;
  max-width: 16ch;
}

.about__pull-quote {
  padding-left: var(--spacing-xl);
  border-left: 3px solid var(--accent-secondary);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.about__quote {
  font-family: var(--font-display);
  font-size: var(--font-xl);
  font-style: italic;
  line-height: 1.5;
  color: var(--font-color-2);
  max-width: 50ch;
}

.about__quote-credit {
  font-size: var(--font-xs);
  color: var(--font-color-4);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.about__values {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
}

.about__value {
  display: flex;
  gap: var(--spacing-lg);
  align-items: flex-start;
}

.about__value-num {
  font-family: var(--font-display);
  font-size: var(--font-3xl);
  font-weight: 700;
  color: var(--main-color-7);
  line-height: 1;
  flex-shrink: 0;
  min-width: 56px;
}

.about__value-body {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  padding-top: var(--spacing-xs);
}

.about__value-title {
  font-size: var(--font-lg);
  color: var(--font-color-1);
}

.about__value-text {
  font-size: var(--font-sm);
  line-height: 1.7;
  color: var(--font-color-3);
  max-width: 50ch;
}

@media screen and (min-width: 960px) {
  .about__layout {
    display: grid;
    grid-template-columns: 1.3fr 1fr;
    grid-template-rows: auto auto;
    gap: var(--spacing-2xl) var(--spacing-scale);
  }

  .about__editorial {
    grid-column: 1;
    grid-row: 1;
  }

  .about__pull-quote {
    grid-column: 2;
    grid-row: 1;
    align-self: end;
  }

  .about__values {
    grid-column: 1 / -1;
    grid-row: 2;
    flex-direction: row;
  }

  .about__value {
    flex: 1;
    flex-direction: column;
    gap: var(--spacing-md);
  }

  .about__value-num {
    min-width: unset;
  }
}
</style>
