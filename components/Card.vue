<template>
  <div
    :style="cardStyle"
    class="Card"
    @click="selectCard(card)">
    <div
      :class="{ flipped }"
      class="side back"/>
    <div
      :class="{ flipped }"
      :style="frontStyle"
      class="side front"/>
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex'
export default {
  props: {
    card: {
      type: Object,
      default () { return {} }
    }
  },
  computed: {
    ...mapState([
      'data'
    ]),
    cardStyle () {
      const { card, data, isCollected } = this
      const { players } = data
      const { width, height } = data.layout

      const size = 99 / width
      let translate = `translate(${size * card.x}vw, ${size * card.y}vw)`
      const scale = `scale(${isCollected ? 0.17 : 1})`
      let index = players[0].pairs.indexOf(card.image)
      const rotate = `rotate(${isCollected ? (width * height) / 2 - card.key : 0}deg)`

      if (index > -1) {
        translate = `translate(${size * 0.2 * index - 1.5}vw, ${-size / 2 - 1.5}vw)`
      } else {
        index = players[1].pairs.indexOf(card.image)
        if (index > -1) {
          translate = `translate(${100 - size * 0.2 * index - 12}vw, ${-size / 2 - 1.5}vw)`
        }
      }

      return {
        width: `${size}vw`,
        height: `${size}vw`,
        transform: `${translate} ${scale} ${rotate}`,
        'z-index': isCollected ? 100 + index : 0
      }
    },
    frontStyle () {
      const { data, card } = this
      const { players } = data
      let borderColor = data.idle ? '#fff' : players[data.turn].color
      if (players[0].pairs.indexOf(card.image) > -1) borderColor = players[0].color
      if (players[1].pairs.indexOf(card.image) > -1) borderColor = players[1].color
      return {
        'background-image': `url(${this.card.image})`,
        'border': `6px solid ${borderColor}`
      }
    },
    isCollected () {
      const { data, card } = this
      const { players } = data
      return (players[0].pairs.indexOf(card.image) > -1) || (players[1].pairs.indexOf(card.image) > -1)
    },
    flipped () {
      const { data, card, isCollected } = this
      const { card1, card2 } = data
      const selected = (card1 && card1.key === card.key) || (card2 && card2.key === card.key)
      return data.idle === 1 || selected || isCollected
    }
  },
  methods: {
    ...mapActions([
      'selectCard'
    ])
  }
}
</script>

<style lang="scss">
.Card {
  box-sizing: border-box;
  width: 12.5vw;
  height: 12.5vw;
  padding: 0.5vw;
  display: inline-block;
  // background: #f00;
  // position: relative;
  perspective: 600px;
  position: absolute;
  transition: transform .6s;

  .side {
    width: calc(100% - 1vw);
    height: calc(100% - 1vw);
    position: absolute;
    transform-style: preserve-3d;
    backface-visibility: hidden;
    transition: transform .6s, border 0s .4s;
    border-radius: 3px;
    background-size: cover;

    &.front {
      transform: rotateY(180deg);
      box-shadow: 1px 1px 3px 0 rgba(0,0,0,0.50);

      &.flipped {
        transform: rotateY(0deg);
      }
    }

    &.back {
      background-image: url('~/assets/back.jpg');
      box-shadow: 1px 1px 3px 0 rgba(0,0,0,0.50);
      &.flipped {
        transform: rotateY(180deg);
      }
    }
  }
}
</style>
