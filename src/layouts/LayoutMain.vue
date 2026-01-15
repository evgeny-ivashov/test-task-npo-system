<script setup lang="ts">
import Header from "@/components/Header/Header.vue";
import {useTendersStore} from "../store/tenders.ts";
import {onMounted} from "vue";
import Footer from "@/components/Footer/Footer.vue";

const store = useTendersStore();

onMounted(() => {
  store.fetchTenders();
})
</script>

<template lang="pug">
  Header
  main
    div.container
      slot
  Footer
</template>

<style scoped lang="scss">
.container {
  margin: 0 auto;
  max-width: 1000px;
}
</style>