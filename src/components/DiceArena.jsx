import { useEffect, useRef, useState } from 'react'
import DiceBox from '@3d-dice/dice-box'

/* ============================================================
   Настоящий 3D-бросок: BabylonJS-рендер + физика AmmoJS (WASM)
   в воркере. Кости кувыркаются, бьются о стенки и ложатся
   выпавшей гранью вверх — результат читается с физики.
   ============================================================ */

const HOST_ID = 'dice-arena-3d'

let box = null
let initPromise = null
let canvasEl = null

function ensureBox() {
  if (!initPromise) {
    box = new DiceBox({
      container: `#${HOST_ID}`,
      assetPath: '/assets/dice-box/',
      theme: 'default',
      themeColor: '#a03a16',
      scale: 6,
      lightIntensity: 0.9,
      shadowTransparency: 0.85,
      // рендер в основном потоке: стабильнее между браузерами, для одной сцены хватает
      offscreen: false,
    })
    initPromise = box.init().then(() => {
      canvasEl = document.querySelector(`#${HOST_ID} canvas`)
      if (import.meta.env.DEV) window.__diceBox = box
      return box
    })
  }
  return initPromise
}

/* Бросить кости в текущую арену. notation — '2d20', '3d8' и т.п. */
export async function throwDice(notation) {
  const b = await ensureBox()
  b.roll(notation)
}

export async function clearDice() {
  if (initPromise) (await initPromise).clear()
}

/*
  onResult получает { rolls: [числа], total: сумма, groups } —
  значения сняты с покоящихся костей физическим движком.
*/
export default function DiceArena({ onResult, onThrow, height = 440, children }) {
  const hostRef = useRef(null)
  const cbRef = useRef(onResult)
  const [ready, setReady] = useState(!!canvasEl)
  cbRef.current = onResult

  useEffect(() => {
    let alive = true
    // canvas создан прошлым визитом на страницу — возвращаем его в новую арену
    if (canvasEl && canvasEl.parentElement !== hostRef.current) {
      hostRef.current.appendChild(canvasEl)
    }
    ensureBox().then((b) => {
      if (!alive) return
      setReady(true)
      b.onRollComplete = (groups) => {
        const rolls = groups.flatMap((g) => g.rolls.map((r) => r.value))
        const total = groups.reduce((s, g) => s + g.value, 0)
        cbRef.current?.({ rolls, total, groups })
      }
    })
    return () => {
      alive = false
      if (box) box.onRollComplete = undefined
    }
  }, [])

  return (
    <div
      className="dice-arena"
      style={{ height }}
      onClick={onThrow}
      role="button"
      aria-label="Бросить кости"
      title="Щёлкните, чтобы бросить"
    >
      <div id={HOST_ID} ref={hostRef} className="dice-arena-host" />
      {!ready && (
        <div className="dice-arena-loading mono">Печь прогревается — физика загружается…</div>
      )}
      {children}
    </div>
  )
}
