<script setup lang="ts">
import { useRoute } from "#app";

const route = useRoute();
</script>

<template>
  <div>
    <div>{{ route.path }}</div>
    <button>click</button>
  </div>
</template>
