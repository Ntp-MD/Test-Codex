<script setup lang="ts">
import { ref, nextTick } from "vue";
import { useSmoothScroll } from "~/composables/useSmoothScroll";

const isOpen = ref(false);
const { scrollToElement } = useSmoothScroll();

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Process", href: "#process" },
  { label: "Reviews", href: "#testimonials" },
];

const toggle = () => {
  isOpen.value = !isOpen.value;
};

const navigate = async (e: Event, href: string) => {
  e.preventDefault();
  isOpen.value = false;
  await nextTick();
  scrollToElement(e, href);
};
</script>

<template>
  <header class="header" role="banner">
    <a href="/" class="header__logo" aria-label="Brew & Craft Home">
      <span class="header__logo-mark" aria-hidden="true">B</span>
      <span class="header__logo-text">Brew<span class="header__logo-accent">&Craft</span></span>
    </a>

    <nav class="header__nav" :class="{ 'header__nav--open': isOpen }" aria-label="Main navigation">
      <a v-for="link in NAV_LINKS" :key="link.label" :href="link.href" class="header__nav-link" @click="navigate($event, link.href)">
        {{ link.label }}
      </a>
    </nav>

    <div class="header__end">
      <a href="#visit" class="btn btn--primary header__cta hover-glow" @click="navigate($event, '#visit')">Visit Us</a>
      <button class="header__toggle" :aria-expanded="isOpen" aria-label="Toggle menu" @click="toggle">
        <span class="header__toggle-icon" :class="{ 'header__toggle-icon--open': isOpen }" aria-hidden="true">
          <span class="header__toggle-line"></span>
          <span class="header__toggle-line"></span>
          <span class="header__toggle-line"></span>
        </span>
      </button>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-sm) var(--spacing-lg);
  background: var(--main-color-8);
  border-bottom: 1px solid var(--main-color-7);
  transition: box-shadow var(--transition-normal);
}

.header__logo {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  flex-shrink: 0;
}

.header__logo-mark {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  background: var(--accent-primary);
  border-radius: var(--radius-circle);
  color: var(--font-color-light);
  font-family: var(--font-display);
  font-size: var(--font-md);
  font-weight: 700;
  transition: transform var(--transition-fast);
}

.header__logo:hover .header__logo-mark {
  transform: scale(1.08);
}

.header__logo-text {
  font-family: var(--font-display);
  font-size: var(--font-lg);
  font-weight: 700;
  color: var(--font-color-1);
}

.header__logo-accent {
  color: var(--accent-secondary);
  font-weight: 500;
}

/* Navigation — hidden on mobile, visible on desktop */
.header__nav {
  display: none;
  gap: var(--spacing-xs);
}

.header__nav--open {
  display: flex;
  flex-direction: column;
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: var(--main-color-8);
  border-bottom: 1px solid var(--main-color-7);
  padding: var(--spacing-sm) var(--spacing-lg);
  box-shadow: var(--shadow-md);
}

.header__nav-link {
  display: flex;
  align-items: center;
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: var(--font-sm);
  font-weight: 500;
  color: var(--font-color-2);
  border-radius: var(--radius-sm);
  transition:
    color var(--transition-fast),
    background var(--transition-fast);
}

.header__nav-link:hover {
  color: var(--font-color-1);
  background: var(--accent-soft);
}

.header__end {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.header__cta {
  display: none;
}

.header__toggle {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--main-color-7);
  transition: background var(--transition-fast);
}

.header__toggle:hover {
  background: var(--accent-soft);
}

.header__toggle-icon {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.header__toggle-line {
  display: block;
  width: 20px;
  height: 2px;
  background: var(--font-color-1);
  border-radius: 1px;
  transition:
    transform var(--transition-normal),
    opacity var(--transition-normal);
  transform-origin: center;
}

.header__toggle-icon--open .header__toggle-line:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}

.header__toggle-icon--open .header__toggle-line:nth-child(2) {
  opacity: 0;
}

.header__toggle-icon--open .header__toggle-line:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

@media screen and (min-width: 768px) {
  .header__cta {
    display: inline-flex;
  }
}

@media screen and (min-width: 960px) {
  .header__nav {
    display: flex;
    flex-direction: row;
    position: static;
    background: none;
    border: none;
    padding: 0;
    box-shadow: none;
  }

  .header__nav-link {
    position: relative;
    padding: var(--spacing-xs) var(--spacing-sm);
  }

  .header__nav-link::after {
    content: "";
    position: absolute;
    bottom: 2px;
    left: var(--spacing-sm);
    right: var(--spacing-sm);
    height: 2px;
    background: var(--accent-primary);
    transform: scaleX(0);
    transition: transform var(--transition-fast);
  }

  .header__nav-link:hover::after {
    transform: scaleX(1);
  }

  .header__nav-link:hover {
    background: transparent;
  }

  .header__toggle {
    display: none;
  }
}
</style>
