<script setup>
import { ref } from 'vue';

const count = ref(0);

function increment() {
  count.value++;
}

const items = [
  { id: 1, title: 'Vue' },
  { id: 2, title: 'React' }
];
</script>

<template>
  <button @click="increment">
    Счётчик: {{ count }}
  </button>

  <ul>
    <li v-for="item in items" :key="item.id">
      {{ item.title }}
    </li>
  </ul>
</template>
