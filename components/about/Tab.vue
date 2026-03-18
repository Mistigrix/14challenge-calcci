<template>
  <!-- Onglet À propos — infos projet, crew, stack, raccourcis -->
  <div class="about">
    <!-- Description -->
    <div class="about__card" :class="{ 'about__card--light': !isDark }">
      <div class="about__flag">
        <span class="flag-bar flag-bar--orange" />
        <span class="flag-bar flag-bar--white" />
        <span class="flag-bar flag-bar--green" />
      </div>
      <h3 class="about__title">CalcCI</h3>
      <p class="about__text">
        Jour 6 du Challenge 14-14-14. Dernier projet simple ! CalcCI est une
        calculatrice retro-futuriste inspirée des montres Casio vintage, avec
        un mode standard et scientifique.
      </p>
      <p class="about__text">
        Le design mêle esthétique rétro-futuriste (fond sombre, typo monospace,
        effet scanline, glow néon) avec les couleurs de la Côte d'Ivoire en
        accents lumineux.
      </p>
    </div>

    <!-- Crew & Stack -->
    <div class="about__grid">
      <div class="about__panel" :class="{ 'about__panel--light': !isDark }">
        <p class="about__label">CREW</p>
        <div v-for="(m, i) in crew" :key="i" class="about__member">
          <div class="about__avatar">{{ m.initials }}</div>
          <div>
            <p class="about__name" :class="{ 'about__name--light': !isDark }">{{ m.name }}</p>
            <p class="about__role">{{ m.role }}</p>
          </div>
        </div>
      </div>
      <div class="about__panel" :class="{ 'about__panel--light': !isDark }">
        <p class="about__label">STACK</p>
        <div v-for="(t, i) in stack" :key="i" class="about__tag" :class="{ 'about__tag--light': !isDark }">
          {{ t }}
        </div>
      </div>
    </div>

    <!-- Raccourcis clavier -->
    <div class="about__panel about__shortcuts" :class="{ 'about__panel--light': !isDark }">
      <p class="about__label">RACCOURCIS CLAVIER</p>
      <div v-for="s in shortcuts" :key="s.key" class="shortcut">
        <kbd class="shortcut__key" :class="{ 'shortcut__key--light': !isDark }">{{ s.key }}</kbd>
        <span class="shortcut__desc">{{ s.desc }}</span>
      </div>
    </div>

    <!-- Footer -->
    <div class="about__footer" :class="{ 'about__footer--light': !isDark }">
      <p>
        Open Source sur <span class="link--orange">225os.com</span>
        &amp; <span class="link--green">GitHub</span>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ isDark: boolean }>()

const crew = [
  { name: 'Bath Dorgeles', role: 'Lead & Front', initials: 'BD' },
  { name: 'Oclin Marcel C.', role: 'Front-end', initials: 'OM' },
  { name: 'Rayane Irie', role: 'Back-end', initials: 'RI' },
]

const stack = ['Nuxt.js', 'TypeScript', 'Server-side calc']

const shortcuts = [
  { key: '0-9', desc: 'Chiffres' },
  { key: '+ - * /', desc: 'Opérateurs' },
  { key: 'Enter', desc: 'Égal' },
  { key: '⌫', desc: 'Supprimer' },
  { key: 'Esc', desc: 'Effacer tout' },
]
</script>

<style scoped>
.about { padding: 8px 0; }

.about__card {
  background: var(--dark-panel);
  border-radius: 12px;
  border: 1px solid var(--dark-border);
  padding: 24px;
  margin-bottom: 16px;
  transition: background 0.3s, border-color 0.3s;
}

.about__card--light { background: #fff; border-color: var(--light-border); }

.about__flag {
  display: flex;
  width: 40px;
  height: 6px;
  border-radius: 3px;
  overflow: hidden;
  margin-bottom: 16px;
}

.flag-bar { flex: 1; }
.flag-bar--orange { background: var(--color-orange); }
.flag-bar--white { background: #fff; }
.flag-bar--green { background: var(--color-green); }

.about__title {
  font-size: 20px;
  font-weight: 700;
  color: var(--color-orange);
  margin: 0 0 12px;
  font-family: var(--font-mono);
}

.about__text {
  font-size: 13px;
  line-height: 1.8;
  color: #888;
  margin: 0 0 12px;
  font-family: var(--font-sans);
}

.about__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 16px;
}

.about__panel {
  background: var(--dark-panel);
  border-radius: 10px;
  border: 1px solid var(--dark-border);
  padding: 16px;
  transition: background 0.3s, border-color 0.3s;
}

.about__panel--light { background: #fff; border-color: var(--light-border); }

.about__shortcuts { margin-bottom: 16px; }

.about__label {
  font-size: 10px;
  color: var(--dark-text-dim);
  margin: 0 0 10px;
  font-family: var(--font-mono);
  text-transform: uppercase;
  letter-spacing: 1.5px;
}

.about__member {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.about__member:last-child { margin-bottom: 0; }

.about__avatar {
  width: 26px;
  height: 26px;
  border-radius: 6px;
  background: linear-gradient(135deg, var(--color-orange), var(--color-green));
  display: flex;
  align-items: center;
  justify-content: center;
  color: #000;
  font-size: 10px;
  font-weight: 700;
  font-family: var(--font-mono);
}

.about__name {
  font-size: 12px;
  font-weight: 600;
  color: #ccc;
  margin: 0;
  font-family: var(--font-sans);
}

.about__name--light { color: #333; }

.about__role {
  font-size: 10px;
  color: var(--dark-text-dim);
  margin: 0;
  font-family: var(--font-sans);
}

.about__tag {
  padding: 6px 10px;
  border-radius: 6px;
  background: #1a1a1e;
  margin-bottom: 4px;
  border: 1px solid #222;
  font-size: 11px;
  font-weight: 500;
  color: var(--color-green);
  font-family: var(--font-mono);
}

.about__tag--light {
  background: var(--light-display);
  border-color: var(--light-border);
  color: #0e8a7e;
}

.about__tag:last-child { margin-bottom: 0; }

.about__footer {
  text-align: center;
  padding: 12px;
  border-radius: 8px;
  background: var(--dark-panel);
  border: 1px solid var(--dark-border);
  transition: background 0.3s, border-color 0.3s;
}

.about__footer--light { background: #fff; border-color: var(--light-border); }

.about__footer p {
  font-size: 11px;
  color: var(--dark-text-dim);
  margin: 0;
  font-family: var(--font-sans);
}

.link--orange { color: var(--color-orange); font-weight: 600; }
.link--green { color: var(--color-green); font-weight: 600; }

.shortcut {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
}

.shortcut:last-child { margin-bottom: 0; }

.shortcut__key {
  font-size: 10px;
  font-family: var(--font-mono);
  padding: 3px 8px;
  border-radius: 4px;
  background: #1a1a1e;
  border: 1px solid var(--dark-key-hover);
  color: var(--color-orange);
  min-width: 50px;
  text-align: center;
}

.shortcut__key--light {
  background: var(--light-display);
  border-color: var(--light-border);
}

.shortcut__desc {
  font-size: 11px;
  color: #777;
  font-family: var(--font-sans);
}

@media (max-width: 420px) {
  .about__grid { grid-template-columns: 1fr; }
}
</style>
