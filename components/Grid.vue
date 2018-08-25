<template>
  <div class="Grid">
    <Card
      v-for="card in data.cards"
      :key="card.key"
      :card="card"/>
  </div>
</template>

<script>
import Card from '~/components/Card.vue'
import { mapState } from 'vuex'
export default {
  data () {
    return {
      cards: '.'.repeat(32).split('').map((d, i) => i)
    }
  },
  components: {
    Card
  },
  computed: {
    ...mapState([
      'data'
    ])
  }
}
</script>

<style>
.Grid {
  width: 100vw;
  height: 50vw;
  /* background: #00f; */
  box-sizing: border-box;
  padding: 0.5vw;
}
</style>
