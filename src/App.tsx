import { useEffect, useState } from 'react'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faUtensils, faHeart, faBolt, faSoap, faBaseball, faShower, faMoon
} from '@fortawesome/free-solid-svg-icons'
import normal from './img/normal.png'
import feliz from './img/feliz.png'
import triste from './img/triste.png'
import fome from './img/fome.png'
import comendo from './img/comendo.png'
import dormindo from './img/dormindo.png'
import banho from './img/banho.png'
import brincando from './img/brincando.png'
import cansado from './img/cansado.png'
import rabo1 from './img/rabo-1.png'
import rabo2 from './img/rabo-2.png'
import rabo3 from './img/rabo-3.png'
import pisca from './img/pisca.png'
import quartoDia from './img/quarto-dia.webp'
import quartoSol from './img/quarto-sol.webp'
import quartoNoite from './img/quarto-noite.webp'
import quartoMadrugada from './img/quarto-madrugada.webp'
import quartoBanheiro from './img/quarto-banheiro.webp'
import banheiraFrente from './img/banheira-frente.webp'

type Estado = { comida: number; feliz: number; energia: number; limpo: number }

const imagens = { normal, feliz, triste, fome, comendo, dormindo, banho, brincando, cansado }
type Pose = keyof typeof imagens

const quartos = { dia: quartoDia, sol: quartoSol, noite: quartoNoite, madrugada: quartoMadrugada }
type Cenario = keyof typeof quartos

const opcoes: { id: Cenario; nome: string;}[] = [
  { id: 'dia', nome: 'Dia'},
  { id: 'sol', nome: 'Pôr do sol'},
  { id: 'noite', nome: 'Noite'},
  { id: 'madrugada', nome: 'Madrugada'},
]

const rabos = [rabo1, rabo2, rabo3]
const balanco = [1, 0, 1, 2]
const posesComOlhosAbertos: Pose[] = ['normal', 'triste', 'fome', 'brincando']

const inicio: Estado = { comida: 70, feliz: 70, energia: 70, limpo: 70 }

const lim = (n: number) => Math.max(0, Math.min(100, n))

function cenarioAuto(): Cenario {
  const h = new Date().getHours()
  if (h >= 6 && h < 17) return 'dia'
  if (h >= 17 && h < 19) return 'sol'
  if (h >= 19) return 'noite'
  return 'madrugada'
}

const barras: { chave: keyof Estado; nome: string; icone: IconDefinition; cor: string }[] = [
  { chave: 'comida', nome: 'Alimentação', icone: faUtensils, cor: 'bg-orange-400' },
  { chave: 'feliz', nome: 'Felicidade', icone: faHeart, cor: 'bg-pink-400' },
  { chave: 'energia', nome: 'Energia', icone: faBolt, cor: 'bg-yellow-400' },
  { chave: 'limpo', nome: 'Limpeza', icone: faSoap, cor: 'bg-sky-400' },
]

function Barra({ nome, icone, cor, valor }: { nome: string; icone: IconDefinition; cor: string; valor: number }) {
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="flex items-center gap-2 font-medium text-slate-700">
          <FontAwesomeIcon icon={icone} className="w-4" />
          {nome}
        </span>
        <span className="text-slate-500">{valor}%</span>
      </div>
      <div className="mt-1 h-3 rounded-full bg-slate-200 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${valor < 25 ? 'bg-red-500' : cor}`}
          style={{ width: `${valor}%` }}
        />
      </div>
    </div>
  )
}

export default function App() {
  const [nome, setNome] = useState('Sombra')
  const [s, setS] = useState<Estado>(inicio)
  const [dormindo, setDormindo] = useState(false)
  const [reacao, setReacao] = useState('')
  const [pose, setPose] = useState<Pose | null>(null)
  const [passo, setPasso] = useState(0)
  const [piscando, setPiscando] = useState(false)
  const [cenario, setCenario] = useState<Cenario>('dia')

  useEffect(() => {
    if (dormindo) return
    const t = setInterval(() => {
      setS((a) => ({
        comida: lim(a.comida - 3),
        feliz: lim(a.feliz - 2),
        energia: lim(a.energia - 1),
        limpo: lim(a.limpo - 1),
      }))
    }, 3000)
    return () => clearInterval(t)
  }, [dormindo])

  useEffect(() => {
    const t = setInterval(() => setPasso((p) => p + 1), 350)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const t = setInterval(() => {
      setPiscando(true)
      setTimeout(() => setPiscando(false), 160)
    }, 3500)
    return () => clearInterval(t)
  }, [])

  function reagir(texto: string, nova: Pose, ms = 1800) {
    setReacao(texto)
    setPose(nova)
    setTimeout(() => {
      setReacao('')
      setPose(null)
    }, ms)
  }

  function alimentar() {
    setS((a) => ({ ...a, comida: lim(a.comida + 25), limpo: lim(a.limpo - 5) }))
    reagir('Nham nham!', 'comendo')
  }

  function brincar() {
    setS((a) => ({
      ...a,
      feliz: lim(a.feliz + 20),
      energia: lim(a.energia - 15),
      comida: lim(a.comida - 10),
    }))
    reagir('Que divertido!', 'brincando')
  }

  function darBanho() {
    setS((a) => ({ ...a, limpo: lim(a.limpo + 30), feliz: lim(a.feliz - 5) }))
    reagir('Brrr...', 'banho', 3500)
  }

  function dormir() {
    setDormindo(true)
    setTimeout(() => {
      setS((a) => ({ ...a, energia: lim(a.energia + 40) }))
      setDormindo(false)
      reagir('Acordei!', 'feliz')
    }, 4000)
  }

  function fala() {
    if (dormindo) return 'Zzz...'
    if (reacao) return reacao
    if (s.comida < 25) return 'Estou com fome!'
    if (s.limpo < 25) return 'Preciso de um banho!'
    if (s.energia < 25) return 'Estou cansado...'
    if (s.feliz < 25) return 'Quero brincar!'
    if (Object.values(s).every((v) => v >= 60)) return 'Miau! Estou feliz'
    return 'Miau!'
  }

  function poseAtual(): Pose {
    if (dormindo) return 'dormindo'
    if (pose) return pose
    if (s.comida < 25) return 'fome'
    if (s.energia < 25) return 'cansado'
    if (s.limpo < 25 || s.feliz < 25) return 'triste'
    if (Object.values(s).every((v) => v >= 60)) return 'feliz'
    return 'normal'
  }

  const atual = poseAtual()
  const noBanho = atual === 'banho'
  const rabo = dormindo ? rabo2 : rabos[balanco[passo % balanco.length]]
  const mostraPisca = piscando && posesComOlhosAbertos.includes(atual)
  const fundo = noBanho
    ? quartoBanheiro
    : dormindo
      ? quartos.noite
      : quartos[cenario]
  const camada = 'absolute inset-0 w-full h-full'
  const pixel = { imageRendering: 'pixelated' as const }

  const botao =
    'flex flex-col items-center gap-1 p-4 rounded-2xl bg-white border-2 border-slate-200 font-semibold text-slate-700 hover:border-amber-400 hover:-translate-y-1 active:scale-95 disabled:opacity-40 disabled:hover:translate-y-0 transition'

  return (
    <div className="min-h-screen bg-amber-50 text-slate-600 font-sans">
      <main>
        <section id="inicio" className="px-6 py-12">
          <div className="max-w-5xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900">
              Cuide do seu <span className="text-amber-500">gatinho</span>
            </h1>
            <p className="mt-3">Dê comida, brinque, dê banho e deixe ele descansar.</p>

            <div className="mt-8 grid gap-6 md:grid-cols-[1fr_320px] items-stretch text-left">
              <div>
                <div className="relative aspect-video overflow-hidden rounded-3xl border-4 border-white shadow-xl">
                  <img src={fundo} alt="Quarto do gatinho" style={pixel} className={`${camada} object-cover`} />

                  <div
                    className={`absolute -translate-x-1/2 ${
                      noBanho ? 'bottom-[16%] left-[46%] w-[36%]' : 'bottom-[1.5%] left-1/2 w-[34%]'
                    }`}
                  >
                    <div className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 px-3 py-1 rounded-2xl bg-white shadow text-xs md:text-sm font-semibold text-slate-700 whitespace-nowrap">
                      {fala()}
                    </div>
                    <div className="relative origin-bottom animate-respirar">
                      <img src={imagens[atual]} alt={`${nome}, o gato preto`} style={pixel} className="block w-full" />
                      {!noBanho && <img src={rabo} alt="" style={pixel} className={camada} />}
                      {mostraPisca && <img src={pisca} alt="" style={pixel} className={camada} />}
                    </div>
                  </div>

                  {noBanho && (
                    <img
                      src={banheiraFrente}
                      alt=""
                      style={{ ...pixel, left: '28.71%', top: '67.59%', width: '43.06%', height: '26.99%' }}
                      className="absolute z-20"
                    />
                  )}
                </div>
              </div>

              <div className="flex flex-col justify-between gap-4 rounded-3xl border border-amber-100 bg-white p-5 shadow">
                <label className="block text-sm font-medium text-slate-700">
                  Nome do gatinho
                  <input
                    type="text"
                    value={nome}
                    maxLength={14}
                    onChange={(e) => setNome(e.target.value)}
                    className="mt-1 w-full rounded-full border border-slate-200 px-4 py-2 outline-none focus:border-amber-400"
                  />
                </label>

                <div className="space-y-3">
                  {barras.map((b) => (
                    <Barra key={b.chave} nome={b.nome} icone={b.icone} cor={b.cor} valor={s[b.chave]} />
                  ))}
                </div>

                <div>
                  <p className="text-sm font-medium text-slate-700">
                    Cenário: <span className="font-normal text-slate-500">{opcoes.find((o) => o.id === cenario)?.nome}</span>
                  </p>
                  <div className="mt-2 grid grid-cols-4 gap-2">
                    {opcoes.map((o) => (
                      <button
                        key={o.id}
                        onClick={() => setCenario(o.id)}
                        aria-label={`Cenário: ${o.nome}`}
                        title={o.nome}
                        className={`relative overflow-hidden rounded-lg border-2 transition ${
                          cenario === o.id
                            ? 'border-amber-400 ring-2 ring-amber-300'
                            : 'border-white opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={quartos[o.id]} alt="" style={pixel} className="aspect-video w-full object-cover" />
                        <span className="absolute inset-0 flex items-center justify-center bg-black/30 text-sm text-white">
                        </span>
                      </button>
                    ))}
                  </div>
                  </div>
                </div>
              </div>

            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
              <button onClick={alimentar} disabled={dormindo} className={botao}>
                <FontAwesomeIcon icon={faUtensils} className="text-xl text-orange-500" />
                Alimentar
              </button>
              <button onClick={brincar} disabled={dormindo} className={botao}>
                <FontAwesomeIcon icon={faBaseball} className="text-xl text-pink-500" />
                Brincar
              </button>
              <button onClick={darBanho} disabled={dormindo} className={botao}>
                <FontAwesomeIcon icon={faShower} className="text-xl text-sky-500" />
                Dar banho
              </button>
              <button onClick={dormir} disabled={dormindo} className={botao}>
                <FontAwesomeIcon icon={faMoon} className="text-xl text-indigo-500" />
                Dormir
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-6 text-center text-sm text-slate-400">
        © 2026 Casa do {nome || 'Gatinho'} · Feito com Renata da G&amp;P | Todos os direitos reservados 🐾
      </footer>
    </div>
  )
}                                                                                                                                                               