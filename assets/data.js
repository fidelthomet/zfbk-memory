export default {
  images: '.'.repeat(41).split('').map((d, i) => `img/img-${i}.jpg`),
  layout: {
    width: 8,
    height: 4
  },
  players: [{
    name: 'Lila',
    color: '#8335C2'
  }, {
    name: 'Grün',
    color: '#39C88A'
  }]
}
