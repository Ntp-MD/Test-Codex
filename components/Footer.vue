<script setup lang="ts">
const YEAR = new Date().getFullYear();
</script>

<template>
  <footer class="footer" role="contentinfo">
    <div class="container">
      <div class="footer__brand" aria-hidden="true">Brew&Craft</div>
      <div class="footer__row">
        <p class="footer__copy">&copy; {{ YEAR }} Brew & Craft</p>
        <nav class="footer__links" aria-label="Footer links">
          <a href="#about" class="footer__link">About</a>
          <a href="#menu" class="footer__link">Menu</a>
          <a href="#process" class="footer__link">Process</a>
          <a href="#" class="footer__link">Privacy</a>
          <a href="#" class="footer__link">Terms</a>
        </nav>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--main-color-2);
  padding: var(--spacing-xl) 0 var(--spacing-lg);
  border-top: 1px solid var(--main-color-3);
}

.footer__brand {
  font-family: var(--font-display);
  font-size: clamp(60px, 10vw, 140px);
  font-weight: 700;
  color: var(--main-color-3);
  line-height: 0.85;
  letter-spacing: -3px;
  margin-bottom: var(--spacing-xl);
  user-select: none;
}

.footer__row {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.footer__copy {
  font-size: var(--font-xs);
  color: var(--font-color-4);
}

.footer__links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-md) var(--spacing-lg);
}

.footer__link {
  font-size: var(--font-xs);
  color: var(--font-color-4);
  transition: color var(--transition-fast);
}

.footer__link:hover {
  color: var(--font-color-light);
}

@media screen and (min-width: 768px) {
  .footer__row {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
