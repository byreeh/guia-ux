const express = require('express')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

const TICK_MS = 3000
const lim = (n) => Math.max(0, Math.min(100, n))

let gato = {
  nome: 'Sombra',
  comida: 70,
  feliz: 70,
  energia: 70,
  limpo: 70,
  atualizadoEm: Date.now(),
}

function atualizar() {
  const agora = Date.now()
  const ticks = Math.min(Math.floor((agora - gato.atualizadoEm) / TICK_MS), 60)
  if (ticks > 0) {
    gato.comida = lim(gato.comida - ticks)
    gato.feliz = lim(gato.feliz - ticks)
    gato.energia = lim(gato.energia - ticks)
    gato.limpo = lim(gato.limpo - ticks)
  }
  gato.atualizadoEm = agora
}

function publico() {
  const { nome, comida, feliz, energia, limpo } = gato
  return { nome, comida, feliz, energia, limpo }
}

const acoes = {
  alimentar: () => {
    gato.comida = lim(gato.comida + 25)
    gato.limpo = lim(gato.limpo - 5)
  },
  brincar: () => {
    gato.feliz = lim(gato.feliz + 20)
    gato.energia = lim(gato.energia - 15)
    gato.comida = lim(gato.comida - 10)
  },
  banho: () => {
    gato.limpo = lim(gato.limpo + 30)
    gato.feliz = lim(gato.feliz - 5)
  },
  dormir: () => {
    gato.energia = lim(gato.energia + 40)
  },
}

app.get('/', (req, res) => {
  res.send('API do gato no ar 🐈‍⬛')
})

app.get('/api/gato', (req, res) => {
  atualizar()
  res.json(publico())
})

app.patch('/api/gato', (req, res) => {
  const { nome } = req.body
  if (typeof nome !== 'string' || nome.trim() === '' || nome.length > 14) {
    return res.status(400).json({ erro: 'O nome precisa ter de 1 a 14 letras.' })
  }
  atualizar()
  gato.nome = nome.trim()
  res.json(publico())
})

app.post('/api/gato/:acao', (req, res) => {
  const acao = acoes[req.params.acao]
  if (!acao) {
    return res.status(404).json({ erro: 'Ação não existe. Use: alimentar, brincar, banho ou dormir.' })
  }
  atualizar()
  acao()
  res.json(publico())
})

const PORT = process.env.PORT || 3333
app.listen(PORT, () => console.log(`API rodando na porta ${PORT}`))