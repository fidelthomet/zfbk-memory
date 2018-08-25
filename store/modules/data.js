import data from '~/assets/data'
const { images, players, layout } = data

const state = () => ({
  cards: initCards(),
  layout,
  players: initPlayers(),
  freeze: false,
  card1: null,
  card2: null,
  firstTurn: true,
  turn: Math.round(Math.random()),
  debug: true,
  idle: 1
})

const actions = {
  reset ({ commit }) {
    commit('SET_IDLE', 1)
    commit('RESET')
  },
  setIdle ({ commit }, idle) {
    commit('SET_IDLE', idle)
    if (idle === 2) {
      setTimeout(() => {
        commit('SHUFFLE_CARDS')
        setTimeout(() => {
          commit('SHUFFLE_CARDS')
          setTimeout(() => {
            commit('SHUFFLE_CARDS')
            commit('SET_IDLE', 0)
          }, 400)
        }, 400)
      }, 400)
    }
  },
  selectCard ({ commit, state }, card) {
    if (state.card1 === null) {
      commit('SET_CARD_1', card)
    } else if (state.card2 === null && state.card1.key !== card.key) {
      commit('SET_CARD_2', card)
      if (state.card1.image === state.card2.image) {
        setTimeout(() => {
          commit('ADD_PAIR', state.card1.image)
          commit('SET_CARD_1', null)
          commit('SET_CARD_2', null)
        }, 2000)
      } else {
        setTimeout(() => {
          commit('SET_CARD_1', null)
          commit('SET_CARD_2', null)
          commit('NEXT_TURN')
        }, 2000)
      }
    } else {

    }
  }
}

const mutations = {
  RESET (state) {
    state.cards = initCards()
    state.players = initPlayers()
    state.turn = (state.turn + 1) % 2
    state.firstTurn = true
  },
  SHUFFLE_CARDS (state) {
    state.cards = shuffleCards(state.cards)
  },
  SET_CARD_1 (state, card) {
    state.card1 = card
  },
  SET_CARD_2 (state, card) {
    state.card2 = card
  },
  SET_IDLE (state, idle) {
    console.log('idle ', idle)
    state.idle = idle
  },
  NEXT_TURN (state) {
    state.firstTurn = false
    state.turn = (state.turn + 1) % 2
  },
  ADD_PAIR (state, image) {
    state.players[state.turn].pairs.push(image)
  }
}

export default { state, actions, mutations }

function initCards () {
  const pairs = (layout.width * layout.height) / 2
  const selection = shuffle(images).filter((d, i) => i < pairs)
  const cards = shuffle([...selection, ...selection]).map((image, i) => {
    return {
      image,
      key: i,
      x: i % layout.width,
      y: Math.floor(i / layout.width)
    }
  })
  return cards
}

function shuffleCards (cards) {
  const positions = shuffle(cards.map(({x, y}) => ({x, y})))
  return cards.map((card, i) => ({
    image: card.image,
    key: card.key,
    ...positions[i]
  }))
  // const pairs = (layout.width * layout.height) / 2
  // const selection = shuffle(images).filter((d, i) => i < pairs)
  // const cards = shuffle([...selection, ...selection]).map((image, i) => {
  //   return {
  //     image,
  //     key: i,
  //     x: i % layout.width,
  //     y: Math.floor(i / layout.width)
  //   }
  // })
  // return cards
}

function initPlayers () {
  return players.map(({ name, color }) => {
    return {
      name,
      color,
      pairs: []
    }
  })
}

function shuffle (arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const x = arr[i]
    arr[i] = arr[j]
    arr[j] = x
    // [arr[i], arr[j]] = [arr[j], arr[i]] // eslint-disable-line
  }
  return arr
}
