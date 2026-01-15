<script setup lang="ts">
import {useTendersStore} from "@/store/tenders.ts";

const store = useTendersStore();
</script>

<template lang="pug">
div.contentWrapper
  div.filtersComponent
    div.searchInputWrapper
      input(placeholder="Искать по названию..." v-model="store.inputSearchValue")
      button(@click="store.setFilterTitles(store.inputSearchValue)") Искать
    div.filterButtons
      button(@click="store.setFilterSort('asc')") По возрастанию
      button(@click="store.setFilterSort('desc')") По убыванию
      button(@click="store.setFilterStatus('open')") Открыт
      button(@click="store.setFilterStatus('close')") Закрыт
      button(@click="store.setFilterStatus('inProgress')") В процессе
    button(@click="store.resetFilters()") Сбросить
  div.tendersList
    div.tendersItems(v-for="tender in store.filteredTenders" :key="tender.id")
      div.title {{tender.title}}
      div.amount {{tender.amount}}
      div.client {{tender.client}}
</template>

<style scoped lang="scss">
.contentWrapper {
  display: flex;
  flex-direction: column;
  gap: 30px;
  padding: 10px;
  border-radius: 10px;
  border: 1px solid var(--black);
}

.filtersComponent{
  display: flex;
  justify-content: space-between;
}

.searchInputWrapper {
  display: flex;
  align-items: center;
  gap: 10px;
}

.filterButtons {
  display: flex;
  gap: 10px;
}

.tendersList {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: center;

  .tendersItems {
    width: 24%;
    display: flex;
    flex-direction: column;
    background: var(--gray);
    padding: 10px;
    border-radius: 10px;

    .title {
      font-size: 14px;
      font-weight: bold;
      margin-bottom: 5px;
      text-decoration: underline;
    }

    .amount {
      font-size: 14px;
    }

    .client {
      font-size: 14px;
    }
  }
}
</style>