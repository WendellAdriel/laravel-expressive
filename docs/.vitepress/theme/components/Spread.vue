<script setup lang="ts">
const pages = [
  {
    folio: 'Eloquent model',
    code: `$model = User::query()->findOrFail(1);

$model->name;      // mixed
$model->posts;     // lazy loads on access
$model->delete();  // and every model method`,
  },
  {
    folio: 'Expressive object',
    code: `$user = $model->expressive(
    relationships: ['posts'],
);

$user->name;   // string
$user->posts;  // ?Collection<int, Post>`,
  },
]
</script>

<template>
  <section class="ts-spread" aria-label="An Eloquent model and its Expressive object">
    <p class="ts-spread-label">The same record, set two ways</p>
    <div class="ts-spread-book">
      <figure v-for="(page, index) in pages" :key="page.folio" class="ts-spread-page">
        <figcaption>
          <span class="ts-spread-folio">{{ index === 0 ? 'i' : 'ii' }}</span>
          {{ page.folio }}
        </figcaption>
        <pre><code>{{ page.code }}</code></pre>
      </figure>
    </div>
  </section>
</template>
