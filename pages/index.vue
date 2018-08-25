<template>
  <section class="container">
    <div :class="{p1: data.turn === 1, opaque: winner !== null}" class="background"/>
    <div v-if="data.idle > 0" class="idle" @click="setIdle(2)"/>
    <transition name="fade" mode="out-in">
      <header v-if="winner === null">
        <div class="player p0" @click="cheat()"/>
        <transition name="fade" mode="out-in">
          <span v-if="data.idle === 1" key="p0" class="text p0">Berühre den Bildschirm zum Spielen</span>
          <span v-if="data.idle === 0 && data.turn === 0" key="p0" class="text p0">←&nbsp;{{ data.players[0].name }} {{ text }}&nbsp;&nbsp;</span>
          <span v-if="data.idle === 0 && data.turn === 1" key="p1" class="text p1">&nbsp;&nbsp;{{ data.players[1].name }} {{ text }}&nbsp;→</span>
        </transition>
        <div class="player p1"/>
      </header>
    </transition>
    <transition name="fade" mode="out-in">
      <Grid v-if="winner === null"/>
    </transition>
    <transition name="fade" mode="out-in">
      <div class="winner" v-if="winner !== null">{{ winner }}</div>
    </transition>
  </section>
</template>

<script>
import { mapState, mapActions } from 'vuex'
import Grid from '~/components/Grid.vue'

export default {
  components: {
    Grid
  },
  computed: {
    ...mapState([
      'data'
    ]),
    winner () {
      const { players, layout } = this.data
      const { width, height } = layout
      const p0 = players[0].pairs.length
      const p1 = players[1].pairs.length
      const collected = p0 + p1
      if (collected < width * height / 2) return null
      this.gameOver()
      if (p0 === p1) return 'Unentschieden!'
      if (p0 > p1) return `${players[0].name} gewinnt!`
      if (p0 < p1) return `${players[1].name} gewinnt!`
    },
    text () {
      return this.data.firstTurn ? 'fängt an' : 'ist dran'
    }
  },
  methods: {
    ...mapActions([
      'selectCard', 'reset', 'setIdle'
    ]),
    gameOver () {
      setTimeout(() => {
        this.reset()
      }, 5000)
    },
    cheat () {
      const {debug, card1, cards, players} = this.data
      if (!debug) return
      if (card1 === null) {
        this.selectCard(cards.find(card => players[0].pairs.indexOf(card.image) === -1 && players[1].pairs.indexOf(card.image) === -1))
      } else {
        this.selectCard(cards.find(card => card.image === card1.image && card.key !== card1.key))
      }
    }
  }
}
</script>

<style lang="scss">
.container {
  position: relative;
  overflow: hidden;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  /* text-align: center; */

  .fade-enter-active, .fade-leave-active {
    transition: opacity .4s;
  }
  .fade-enter, .fade-leave-to {
    opacity: 0;
  }

  .idle {
    position: absolute;
    width: 100vw;
    height: 100vh;
    top: 0;
    left: 0;
    z-index: 1000;
  }

  .background {
    position: absolute;
    width: 170vw;
    height: 100vh;
    opacity: 0.25;
    left: 0;
    transition: transform .4s, opacity 1s;
    background-image: linear-gradient(270deg, #39C88A 0%, #8335C2 100%);
    z-index: -1;

    &.p1 {
      transform: translateX(-70vw)
    }

    &.opaque {
      opacity: 1;
      transform: translateX(-35vw)
    }
  }

  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    text-align: center;
    font-size: 1.4vw;
    font-family: 'IBM Plex Mono';
    font-weight: bold;
    width: 100vw;
    box-sizing: border-box;
    padding: 0 1vw;

    .player {
      width: 2vw;
      height: 2vw;
      border-radius: 50%;

      &.p0 {
        background: #8335C2;
      }
      &.p1 {
        background: #39C88A;
      }
    }

    .text {
      &.p0 {
        color: #8335C2;
      }
      &.p1 {
        color: #39C88A;
      }
    }
  }

  .winner {
    position: absolute;
    font-size: 2.8vw;
    font-family: 'IBM Plex Mono';
    font-weight: bold;
    color: white;
  }
}
</style>
