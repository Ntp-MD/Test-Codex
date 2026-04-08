<script setup lang="ts">
import { ref, computed } from "vue";

interface MenuItem {
  name: string;
  category: string;
  price: string;
  description: string;
  tag: string | null;
  featured?: boolean;
}

const CATEGORIES = ["All", "Espresso", "Brewed", "Cold", "Specialty"];
const activeCategory = ref("All");

const MENU_ITEMS: MenuItem[] = [
  {
    name: "Pour Over",
    category: "Brewed",
    price: "$5.00",
    description:
      "Single-origin hand-poured coffee. Bright, clean, and aromatic. Our barista's daily ritual and the best way to taste the bean's true character.",
    tag: "Chef's Pick",
    featured: true,
  },
  { name: "Classic Espresso", category: "Espresso", price: "$3.50", description: "Rich, bold shot. Smooth with chocolate notes.", tag: "Popular" },
  { name: "Flat White", category: "Espresso", price: "$4.50", description: "Velvety micro-foam over a double ristretto.", tag: null },
  { name: "Cappuccino", category: "Espresso", price: "$4.00", description: "Equal parts espresso, steamed milk, and dense foam.", tag: null },
  { name: "Cold Brew", category: "Cold", price: "$4.50", description: "Steeped 18 hours. Low acidity, smooth, mellow.", tag: "Popular" },
  { name: "Iced Oat Latte", category: "Cold", price: "$5.00", description: "Double espresso, ice, oat milk, hint of vanilla.", tag: null },
  { name: "Matcha Latte", category: "Specialty", price: "$5.50", description: "Ceremonial-grade matcha whisked with oat milk.", tag: null },
  { name: "Affogato", category: "Specialty", price: "$6.00", description: "Vanilla gelato drowned in a hot espresso shot.", tag: "Seasonal" },
];

const featuredItem = computed(() => MENU_ITEMS.find((i) => i.featured));

const listItems = computed(() => {
  const items = MENU_ITEMS.filter((i) => !i.featured);
  if (activeCategory.value === "All") return items;
  return items.filter((i) => i.category === activeCategory.value);
});
</script>

<template>
  <section id="menu" class="section" aria-labelledby="menu-heading">
    <div class="container">
      <div class="menu__top">
        <div class="menu__intro">
          <span class="menu__label">The Menu</span>
          <h2 id="menu-heading" class="menu__heading">Our<br />Selections</h2>
        </div>

        <div v-if="featuredItem" class="menu__featured">
          <span class="menu__featured-badge">{{ featuredItem.tag }}</span>
          <h3 class="menu__featured-name">{{ featuredItem.name }}</h3>
          <p class="menu__featured-desc">{{ featuredItem.description }}</p>
          <div class="menu__featured-bottom">
            <span class="menu__featured-price">{{ featuredItem.price }}</span>
            <span class="menu__featured-cat">{{ featuredItem.category }}</span>
          </div>
        </div>
      </div>

      <div class="menu__body">
        <div class="menu__filters" role="tablist" aria-label="Menu categories">
          <button
            v-for="cat in CATEGORIES"
            :key="cat"
            class="menu__filter"
            :class="{ 'menu__filter--active': activeCategory === cat }"
            role="tab"
            :aria-selected="activeCategory === cat"
            @click="activeCategory = cat"
          >
            {{ cat }}
          </button>
        </div>

        <div class="menu__list" role="tabpanel">
          <div v-for="item in listItems" :key="item.name" class="menu__row">
            <div class="menu__row-left">
              <h3 class="menu__row-name">
                {{ item.name }}
                <span v-if="item.tag" class="menu__row-tag">{{ item.tag }}</span>
              </h3>
              <p class="menu__row-desc">{{ item.description }}</p>
            </div>
            <span class="menu__row-dots" aria-hidden="true"></span>
            <span class="menu__row-price">{{ item.price }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.menu__top {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-xl);
  margin-bottom: var(--spacing-scale);
}

.menu__intro {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.menu__label {
  font-size: var(--font-xs);
  font-weight: 600;
  color: var(--accent-secondary);
  text-transform: uppercase;
  letter-spacing: 3px;
}

.menu__heading {
  font-size: var(--font-4xl);
  color: var(--font-color-1);
  line-height: 1;
  letter-spacing: -1px;
}

/* Featured item — highlighted card */
.menu__featured {
  background: var(--main-color-1);
  color: var(--font-color-light);
  border-radius: var(--radius-lg);
  padding: var(--spacing-xl);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.menu__featured-badge {
  font-size: var(--font-xs);
  color: var(--accent-secondary);
  text-transform: uppercase;
  letter-spacing: 2px;
  font-weight: 600;
}

.menu__featured-name {
  font-size: var(--font-3xl);
  font-weight: 700;
  line-height: 1.1;
  color: var(--font-color-light);
}

.menu__featured-desc {
  font-size: var(--font-md);
  line-height: 1.7;
  color: var(--font-color-4);
  max-width: 40ch;
}

.menu__featured-bottom {
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
  margin-top: var(--spacing-sm);
}

.menu__featured-price {
  font-family: var(--font-display);
  font-size: var(--font-2xl);
  font-weight: 700;
  color: var(--accent-secondary);
}

.menu__featured-cat {
  font-size: var(--font-xs);
  color: var(--font-color-4);
  text-transform: uppercase;
  letter-spacing: 1px;
}

/* Filters */
.menu__body {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.menu__filters {
  display: flex;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
}

.menu__filter {
  padding: var(--spacing-xs) var(--spacing-md);
  background: transparent;
  color: var(--font-color-3);
  border-bottom: 2px solid transparent;
  font-size: var(--font-sm);
  font-weight: 500;
  transition:
    color var(--transition-fast),
    border-color var(--transition-fast);
}

.menu__filter:hover {
  color: var(--font-color-1);
}

.menu__filter--active {
  color: var(--font-color-1);
  border-color: var(--accent-primary);
}

/* Menu rows — dotted-line style like a printed menu */
.menu__list {
  display: flex;
  flex-direction: column;
}

.menu__row {
  display: flex;
  align-items: baseline;
  gap: var(--spacing-sm);
  padding: var(--spacing-md) 0;
  border-bottom: 1px solid var(--main-color-7);
  transition: background var(--transition-fast);
}

.menu__row:last-child {
  border-bottom: none;
}

.menu__row:hover {
  background: var(--accent-soft);
  margin: 0 calc(var(--spacing-md) * -1);
  padding-left: var(--spacing-md);
  padding-right: var(--spacing-md);
  border-radius: var(--radius-sm);
}

.menu__row-left {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex-shrink: 0;
  max-width: 60%;
}

.menu__row-name {
  font-size: var(--font-md);
  font-weight: 600;
  color: var(--font-color-1);
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.menu__row-tag {
  font-size: var(--font-xs);
  color: var(--accent-primary);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.menu__row-desc {
  font-size: var(--font-xs);
  color: var(--font-color-3);
  line-height: 1.5;
}

.menu__row-dots {
  flex: 1;
  border-bottom: 2px dotted var(--main-color-7);
  min-width: var(--spacing-lg);
  align-self: center;
  margin-bottom: 3px;
}

.menu__row-price {
  font-family: var(--font-display);
  font-size: var(--font-lg);
  font-weight: 700;
  color: var(--accent-secondary);
  flex-shrink: 0;
}

@media screen and (min-width: 960px) {
  .menu__top {
    grid-template-columns: 1fr 1.5fr;
    align-items: end;
  }

  .menu__intro {
    position: sticky;
    top: 100px;
  }
}
</style>
