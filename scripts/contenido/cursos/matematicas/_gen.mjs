/**
 * Generadores de actividades de matemáticas. Cada generador recibe el azar determinista `r` y devuelve UNA actividad;
 * la respuesta se calcula (no se escribe a mano), así que siempre es correcta.
 * `serie(g1, g2, …)` arma una función (r, n) => n actividades distintas alternando los generadores.
 */
import { cerca, fmt, mc, num, ord, sc, tf } from '../../dsl.mjs'

export function serie(...gens) {
  return (r, n) => {
    const out = []
    const vistos = new Set()
    let intentos = 0
    let turno = 0
    while (out.length < n && intentos < n * 60) {
      const it = gens[turno % gens.length](r)
      intentos++
      // Dos actividades son la misma si coinciden el enunciado y la figura (las de gráficas comparten enunciado).
      const firma = it.stem + JSON.stringify(it.widget ?? '') + JSON.stringify(it.opts ?? '')
      if (vistos.has(firma)) continue
      vistos.add(firma)
      out.push(it)
      turno++
    }
    if (out.length < n) throw new Error(`no se pudieron generar ${n} actividades distintas con ${gens.map((g) => g.name || 'generador').join(', ')}`)
    return out
  }
}

/** Mezcla actividades escritas a mano (`fijas`, al final) con generadas hasta completar n. */
export function con(fijas, ...gens) {
  return (r, n) => [...serie(...gens)(r, n - fijas.length), ...fijas]
}

const NOMBRES = ['Sofía', 'Mateo', 'Valentina', 'Samuel', 'Mariana', 'Juan José', 'Isabella', 'Santiago', 'Luciana', 'Emmanuel', 'Salomé', 'Jerónimo', 'Daniela', 'Thiago', 'Antonella', 'Martín']
const COSAS = ['mangos', 'colores', 'cuadernos', 'lápices', 'buñuelos', 'bananos', 'marcadores', 'borradores', 'dulces', 'libros']
const nombre = (r) => r.pick(NOMBRES)
const cosa = (r) => r.pick(COSAS)
const opcionesNum = (r, x, deltas) => [fmt(x), ...cerca(r, x, deltas).map((v) => fmt(v))]
const mcd = (a, b) => (b ? mcd(b, a % b) : a)
const mcm = (a, b) => (a / mcd(a, b)) * b
const frac = (n, d) => {
  const k = mcd(Math.abs(n), Math.abs(d))
  return d / k === 1 ? `${n / k}` : `${n / k}/${d / k}`
}
const redondear = (x, d = 2) => Math.round(x * 10 ** d) / 10 ** d

/* ───────────── 1.º y 2.º ───────────── */

export const contarDecenas = (max = 9) => (r) => {
  const d = r.int(1, max)
  const u = r.int(0, 9)
  return num(`${nombre(r)} tiene ${d} bolsas de 10 ${cosa(r)} y ${u} sueltos. ¿Cuántos tiene en total?`, d * 10 + u, `${d} decenas = ${d * 10} y ${u} unidades: **${d * 10 + u}**.`, { c: 'MAT-1' })
}

export const valorPosicional = (cifras) => (r) => {
  const n = r.int(10 ** (cifras - 1), 10 ** cifras - 1)
  const s = String(n)
  const pos = r.int(0, s.length - 1)
  const nombres = ['unidades', 'decenas', 'centenas', 'unidades de mil', 'decenas de mil', 'centenas de mil']
  const lugar = s.length - 1 - pos
  const valor = Number(s[pos]) * 10 ** lugar
  return num(`¿Cuánto vale la cifra ${s[pos]} en el número ${fmt(n)}? (está en las ${nombres[lugar]})`, valor, `En ${fmt(n)}, el ${s[pos]} está en las ${nombres[lugar]}: vale **${fmt(valor)}**.`, { c: 'MAT-1' })
}

export const comparar = (max) => (r) => {
  const a = r.int(1, max)
  let b = r.int(1, max)
  if (r.next() < 0.15) b = a
  const s = a > b ? '>' : a < b ? '<' : '='
  return sc(`¿Qué símbolo va en el espacio?  ${fmt(a)} __ ${fmt(b)}`, [s, ...['>', '<', '='].filter((x) => x !== s)], `${fmt(a)} ${s} ${fmt(b)}. Compara primero la cantidad de cifras y luego cifra por cifra desde la izquierda.`, { c: 'MAT-1' })
}

export const ordenarNumeros = (max) => (r) => {
  const set = new Set()
  while (set.size < 4) set.add(r.int(1, max))
  const nums = [...set].sort((a, b) => a - b)
  return ord('Ordena de **menor a mayor**:', nums.map((x) => fmt(x)), `De menor a mayor: ${nums.map((x) => fmt(x)).join(' < ')}.`, { c: 'MAT-1' })
}

export const suma = (max, llevar = true) => (r) => {
  let a, b
  do {
    a = r.int(1, max)
    b = r.int(1, max)
  } while (!llevar && ((a % 10) + (b % 10) >= 10 || a + b > max * 1.5))
  const ctx = r.next() < 0.5
  const stem = ctx ? `${nombre(r)} tenía ${fmt(a)} ${cosa(r)} y le regalaron ${fmt(b)} más. ¿Cuántos tiene ahora?` : `Resuelve: ${fmt(a)} + ${fmt(b)}`
  return num(stem, a + b, `${fmt(a)} + ${fmt(b)} = **${fmt(a + b)}**. Suma primero las unidades${llevar ? '; si pasan de 9, lleva una decena' : ''}.`, { c: 'MAT-2' })
}

export const resta = (max, prestar = true) => (r) => {
  let a, b
  do {
    a = r.int(2, max)
    b = r.int(1, a - 1)
  } while (!prestar && a % 10 < b % 10)
  const ctx = r.next() < 0.5
  const stem = ctx ? `En la tienda había ${fmt(a)} ${cosa(r)} y se vendieron ${fmt(b)}. ¿Cuántos quedan?` : `Resuelve: ${fmt(a)} − ${fmt(b)}`
  return num(stem, a - b, `${fmt(a)} − ${fmt(b)} = **${fmt(a - b)}**. Comprueba: ${fmt(a - b)} + ${fmt(b)} = ${fmt(a)}.`, { c: 'MAT-2' })
}

export const secuencia = (pasos) => (r) => {
  const p = r.pick(pasos)
  const ini = r.int(0, 20) * (p > 5 ? 1 : 1)
  const s = [0, 1, 2, 3].map((i) => ini + i * p)
  return num(`¿Qué número sigue? ${s.map((x) => fmt(x)).join(', ')}, __`, ini + 4 * p, `La secuencia aumenta de ${p} en ${p}: ${fmt(s[3])} + ${p} = **${fmt(ini + 4 * p)}**.`, { c: 'MAT-3' })
}

export const sumaRepetida = (tablas) => (r) => {
  const t = r.pick(tablas)
  const veces = r.int(2, 6)
  const sumandos = Array(veces).fill(t).join(' + ')
  return sc(`¿Qué multiplicación representa ${sumandos}?`, [`${veces} × ${t}`, `${veces} + ${t}`, `${t} × ${t}`, `${veces + 1} × ${t}`].filter((v, i, a) => a.indexOf(v) === i), `Sumar ${veces} veces el ${t} es lo mismo que **${veces} × ${t}** = ${veces * t}.`, { c: 'MAT-1' })
}

export const grupos = (tablas) => (r) => {
  const t = r.pick(tablas)
  const g = r.int(2, 9)
  const c = cosa(r)
  return num(`En la fiesta hay ${g} platos y en cada plato hay ${t} ${c}. ¿Cuántos ${c} hay en total?`, g * t, `${g} grupos de ${t}: ${g} × ${t} = **${g * t}**.`, { c: 'MAT-2' })
}

export const tabla = (tablas, maxFactor = 10) => (r) => {
  const t = r.pick(tablas)
  const f = r.int(1, maxFactor)
  return num(`Resuelve: ${f} × ${t}`, f * t, `${f} × ${t} = **${f * t}**. Puedes contar de ${t} en ${t}, ${f} veces.`, { c: 'MAT-2' })
}

export const reparto = (tablas) => (r) => {
  const t = r.pick(tablas)
  const q = r.int(2, 9)
  const c = cosa(r)
  return num(`${nombre(r)} reparte ${t * q} ${c} en partes iguales entre ${t} amigos. ¿Cuántos le tocan a cada uno?`, q, `${t * q} ÷ ${t} = **${q}**, porque ${q} × ${t} = ${t * q}. Dividir es repartir en partes iguales.`, { c: 'MAT-2' })
}

export const division = (tablas, maxQ = 10) => (r) => {
  const t = r.pick(tablas)
  const q = r.int(1, maxQ)
  return num(`Resuelve: ${t * q} ÷ ${t}`, q, `${t * q} ÷ ${t} = **${q}**, porque ${t} × ${q} = ${t * q}.`, { c: 'MAT-2' })
}

export const relacionMultDiv = (tablas) => (r) => {
  const t = r.pick(tablas)
  const q = r.int(2, 9)
  return sc(`Si ${q} × ${t} = ${q * t}, ¿cuál de estas divisiones también es correcta?`, [`${q * t} ÷ ${t} = ${q}`, `${q * t} ÷ ${t} = ${q + 1}`, `${q} ÷ ${t} = ${q * t}`, `${q * t} ÷ ${q} = ${t + 1}`], `La división es la operación inversa de la multiplicación: ${q * t} ÷ ${t} = **${q}**.`, { c: 'MAT-3' })
}

export const dinero = (r) => {
  const billetes = [1000, 2000, 5000, 10000]
  const b = r.pick(billetes)
  const precio = r.int(1, Math.floor(b / 100) - 1) * 100
  return num(`${nombre(r)} paga con un billete de $${fmt(b)} algo que cuesta $${fmt(precio)}. ¿Cuántos pesos le devuelven?`, b - precio, `$${fmt(b)} − $${fmt(precio)} = **$${fmt(b - precio)}**.`, { c: 'MAT-2', unit: 'pesos' })
}

export const hora = (r) => {
  const h = r.int(1, 11)
  const media = r.next() < 0.5
  const tras = r.int(1, 3)
  const fin = h + tras
  return sc(`Una clase empieza a las ${h}${media ? ':30' : ':00'} y dura ${tras} hora${tras > 1 ? 's' : ''}. ¿A qué hora termina?`, [`${fin}${media ? ':30' : ':00'}`, `${fin + 1}${media ? ':30' : ':00'}`, `${h}${media ? ':00' : ':30'}`, `${fin}${media ? ':00' : ':30'}`].filter((v, i, a) => a.indexOf(v) === i), `${h}${media ? ':30' : ':00'} + ${tras} h = **${fin}${media ? ':30' : ':00'}**.`, { c: 'MAT-2' })
}

export const medirCm = (r) => {
  const a = r.int(5, 40)
  const b = r.int(5, 40)
  return num(`Una cinta mide ${a} cm y otra ${b} cm. Si las pones una detrás de la otra, ¿cuántos centímetros miden juntas?`, a + b, `${a} cm + ${b} cm = **${a + b} cm**.`, { c: 'MAT-2', unit: 'cm' })
}

/* ───────────── 3.º a 5.º ───────────── */

export const multiplicarCifras = (cifrasA, cifrasB) => (r) => {
  const a = r.int(10 ** (cifrasA - 1), 10 ** cifrasA - 1)
  const b = r.int(Math.max(2, 10 ** (cifrasB - 1)), 10 ** cifrasB - 1)
  const ctx = r.next() < 0.5
  const stem = ctx ? `Una caja trae ${fmt(a)} ${cosa(r)}. ¿Cuántos hay en ${b} cajas?` : `Resuelve: ${fmt(a)} × ${b}`
  return num(stem, a * b, `${fmt(a)} × ${b} = **${fmt(a * b)}**. Multiplica por partes: unidades, decenas… y suma los resultados.`, { c: 'MAT-2' })
}

export const dividirExacta = (cifrasDiv, maxDivisor = 9) => (r) => {
  const d = r.int(2, maxDivisor)
  const q = r.int(Math.ceil(10 ** (cifrasDiv - 1) / d), Math.floor((10 ** cifrasDiv - 1) / d))
  return num(`Resuelve: ${fmt(d * q)} ÷ ${d}`, q, `${fmt(d * q)} ÷ ${d} = **${fmt(q)}**. Comprueba: ${fmt(q)} × ${d} = ${fmt(d * q)}.`, { c: 'MAT-2' })
}

export const dividirResiduo = (maxDividendo = 999, maxDivisor = 9) => (r) => {
  const d = r.int(3, maxDivisor)
  let n
  do n = r.int(d * 3, maxDividendo)
  while (n % d === 0)
  const q = Math.floor(n / d)
  const res = n % d
  const pideResiduo = r.next() < 0.5
  return num(
    `Se empacan ${fmt(n)} ${cosa(r)} en bolsas de ${d}. ${pideResiduo ? '¿Cuántos sobran?' : '¿Cuántas bolsas se llenan completas?'}`,
    pideResiduo ? res : q,
    `${fmt(n)} ÷ ${d} = ${fmt(q)} y sobran ${res}, porque ${fmt(q)} × ${d} + ${res} = ${fmt(n)}. Respuesta: **${pideResiduo ? res : fmt(q)}**.`,
    { c: 'MAT-2' },
  )
}

export const fraccionDeCantidad = (dens) => (r) => {
  const d = r.pick(dens)
  const n = r.int(1, d - 1)
  const total = d * r.int(2, 8)
  return num(`¿Cuánto es ${n}/${d} de ${total}?`, (total / d) * n, `${total} ÷ ${d} = ${total / d} (una parte); ${n} partes: ${total / d} × ${n} = **${(total / d) * n}**.`, { c: 'MAT-2' })
}

export const fraccionSombreada = (r) => {
  const parts = r.pick([2, 3, 4, 5, 6, 8])
  const shaded = r.int(1, parts - 1)
  return sc(`¿Qué fracción de la figura está sombreada?`, [`${shaded}/${parts}`, `${parts}/${shaded}`, `${shaded}/${parts + 1}`, `${parts - shaded}/${parts}`].filter((v, i, a) => a.indexOf(v) === i && v !== `${shaded}/${parts}` || i === 0), `Hay ${parts} partes iguales y ${shaded} sombreadas: **${shaded}/${parts}**.`, { c: 'MAT-1' })
}

export const fraccionSombreadaWidget = (r) => {
  const it = fraccionSombreada(r)
  const [s, p] = it.opts[0].split('/').map(Number)
  return { ...it, widget: { kind: 'fraction', shape: r.pick(['circle', 'bar', 'grid']), parts: p, shaded: s } }
}

export const equivalentes = (r) => {
  const d = r.pick([2, 3, 4, 5])
  const n = r.int(1, d - 1)
  const k = r.int(2, 4)
  return num(`Completa la fracción equivalente: ${n}/${d} = ?/${d * k}`, n * k, `Se multiplica numerador y denominador por ${k}: ${n}/${d} = **${n * k}**/${d * k}.`, { c: 'MAT-1' })
}

export const compararFracciones = (r) => {
  let a, b, c, d
  do {
    b = r.pick([2, 3, 4, 5, 6, 8])
    d = r.pick([2, 3, 4, 5, 6, 8])
    a = r.int(1, b - 1)
    c = r.int(1, d - 1)
  } while (a * d === c * b)
  const mayor = a / b > c / d ? `${a}/${b}` : `${c}/${d}`
  return sc(`¿Cuál fracción es mayor: ${a}/${b} o ${c}/${d}?`, [mayor, mayor === `${a}/${b}` ? `${c}/${d}` : `${a}/${b}`, 'Son iguales'], `Con denominador común ${b * d}: ${a}/${b} = ${a * d}/${b * d} y ${c}/${d} = ${c * b}/${b * d}. Mayor: **${mayor}**.`, { c: 'MAT-3' })
}

export const sumaFraccionesIgual = (r) => {
  const d = r.pick([5, 6, 7, 8, 9, 10, 12])
  const a = r.int(1, d - 2)
  const b = r.int(1, d - a - 1)
  return sc(`Resuelve: ${a}/${d} + ${b}/${d}`, [`${a + b}/${d}`, `${a + b}/${2 * d}`, `${a * b}/${d}`, `${Math.abs(a - b) || a + b + 1}/${d}`].filter((v, i, x) => x.indexOf(v) === i), `Con igual denominador se suman los numeradores: **${a + b}/${d}**${frac(a + b, d) !== `${a + b}/${d}` ? ` (= ${frac(a + b, d)})` : ''}.`, { c: 'MAT-2' })
}

export const perimetroRect = (r) => {
  const a = r.int(2, 30)
  const b = r.int(2, 30)
  return num(`Un rectángulo mide ${a} cm de largo y ${b} cm de ancho. ¿Cuál es su perímetro?`, 2 * (a + b), `Perímetro = suma de todos los lados: ${a} + ${b} + ${a} + ${b} = **${2 * (a + b)} cm**.`, { c: 'MAT-2', unit: 'cm' })
}

export const areaRect = (r) => {
  const a = r.int(2, 25)
  const b = r.int(2, 25)
  return num(`Un patio rectangular mide ${a} m por ${b} m. ¿Cuál es su área?`, a * b, `Área = largo × ancho = ${a} × ${b} = **${a * b} m²**.`, { c: 'MAT-2', unit: 'm²' })
}

export const leerBarras = (r) => {
  const frutas = r.shuffle(['Mango', 'Banano', 'Fresa', 'Mora', 'Lulo', 'Guayaba']).slice(0, 4)
  const vals = frutas.map(() => r.int(1, 9))
  const i = vals.indexOf(Math.max(...vals))
  const empate = vals.filter((v) => v === vals[i]).length > 1
  if (empate) vals[i] += 1
  return {
    ...sc('La gráfica muestra la fruta favorita de un curso. ¿Cuál fue la más votada?', [frutas[i], ...frutas.filter((_, j) => j !== i)], `La barra más alta es la de **${frutas[i]}**, con ${vals[i]} votos.`, { c: 'MAT-1' }),
    widget: { kind: 'bar_chart', title: 'Fruta favorita', unit: 'votos', max: 10, step: 1, bars: frutas.map((label, j) => ({ label, value: vals[j] })) },
  }
}

export const construirBarra = (r) => {
  const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves']
  const vals = dias.map(() => r.int(1, 9))
  const ask = r.int(0, 3)
  return {
    ...num(`La biblioteca prestó ${vals[ask]} libros el ${dias[ask].toLowerCase()}. Construye esa barra en la gráfica.`, vals[ask], `La barra del ${dias[ask].toLowerCase()} debe llegar hasta **${vals[ask]}**.`, { c: 'MAT-1' }),
    widget: { kind: 'bar_chart', title: 'Libros prestados', unit: 'libros', max: 10, step: 1, bars: dias.map((label, j) => (j === ask ? { label } : { label, value: vals[j] })), ask },
  }
}

export const sombrear = (r) => {
  const parts = r.pick([2, 3, 4, 5, 6, 8])
  const n = r.int(1, parts - 1)
  return {
    ...num(`Sombrea ${n}/${parts} de la figura.`, n, `El denominador (${parts}) dice en cuántas partes iguales se divide; el numerador dice cuántas se sombrean: **${n}**.`, { c: 'MAT-1' }),
    widget: { kind: 'fraction', shape: r.pick(['circle', 'bar', 'grid']), parts },
  }
}

export const ubicarRecta = (r) => {
  const den = r.pick([2, 4, 5, 10])
  const n = r.int(1, den * 2 - 1)
  return {
    ...num(`Ubica ${frac(n, den)} en la recta numérica.`, n / den, `${frac(n, den)} = ${fmt(n / den, den === 10 ? 1 : 2)}: cuenta ${n} saltos de 1/${den} desde el 0.`, { c: 'MAT-1', tol: 0.0001 }),
    widget: { kind: 'number_line', min: 0, max: 2, step: 1 / den, labelEvery: den, fractions: true },
  }
}

export const promedio = (n = 4, max = 20) => (r) => {
  let vals
  do vals = Array.from({ length: n }, () => r.int(1, max))
  while (vals.reduce((a, b) => a + b, 0) % n !== 0)
  const m = vals.reduce((a, b) => a + b, 0) / n
  return num(`Los puntajes de ${nombre(r)} en ${n} pruebas fueron ${vals.join(', ')}. ¿Cuál es el promedio?`, m, `Suma: ${vals.reduce((a, b) => a + b, 0)}; dividido entre ${n}: **${m}**.`, { c: 'MAT-2' })
}

export const moda = (r) => {
  const base = r.int(1, 9)
  const vals = r.shuffle([base, base, base, ...Array.from({ length: 4 }, () => r.int(1, 9)).filter((v) => v !== base)])
  return num(`¿Cuál es la moda de estos datos? ${vals.join(', ')}`, base, `La moda es el dato que más se repite: **${base}** (aparece 3 veces).`, { c: 'MAT-1' })
}

export const angulo = (r) => {
  const a = r.pick([30, 45, 60, 75, 90, 90, 110, 120, 135, 150, 180])
  const tipo = a < 90 ? 'Agudo' : a === 90 ? 'Recto' : a < 180 ? 'Obtuso' : 'Llano'
  return sc(`Un ángulo mide ${a}°. ¿De qué tipo es?`, [tipo, ...['Agudo', 'Recto', 'Obtuso', 'Llano'].filter((t) => t !== tipo)], `Agudo < 90°, recto = 90°, obtuso entre 90° y 180°, llano = 180°. Este es **${tipo.toLowerCase()}**.`, { c: 'MAT-1' })
}

export const decimalesSuma = (r) => {
  const a = r.int(11, 999) / 10
  const b = r.int(11, 999) / 100
  const s = redondear(a + b)
  return num(`Resuelve: ${fmt(a, 1)} + ${fmt(b, 2)}`, s, `Alinea las comas: ${fmt(a, 2)} + ${fmt(b, 2)} = **${fmt(s, 2)}**.`, { c: 'MAT-2', tol: 0.001 })
}

export const decimalesResta = (r) => {
  const a = r.int(200, 999) / 10
  const b = r.int(11, 199) / 10
  const s = redondear(a - b, 1)
  return num(`${nombre(r)} tenía $${fmt(a * 1000)} y gastó $${fmt(b * 1000)}. ¿Cuántos miles de pesos le quedan? (ej.: 12,5)`, s, `${fmt(a, 1)} − ${fmt(b, 1)} = **${fmt(s, 1)}** miles de pesos.`, { c: 'MAT-2', tol: 0.001 })
}

export const compararDecimales = (r) => {
  const a = r.int(100, 999) / 100
  let b
  do b = r.int(10, 99) / 10
  while (b === a)
  const mayor = a > b ? fmt(a, 2) : fmt(b, 1)
  return sc(`¿Cuál número es mayor: ${fmt(a, 2)} o ${fmt(b, 1)}?`, [mayor, mayor === fmt(a, 2) ? fmt(b, 1) : fmt(a, 2), 'Son iguales'], `Compara cifra a cifra: ${fmt(a, 2)} y ${fmt(b, 2)}. Mayor: **${mayor}**.`, { c: 'MAT-1' })
}

export const porcentajeSimple = (r) => {
  const p = r.pick([10, 20, 25, 50, 75])
  const total = r.pick([20, 40, 60, 80, 100, 120, 200, 400])
  return num(`¿Cuánto es el ${p} % de ${total}?`, (p / 100) * total, `${p} % = ${p}/100. ${total} × ${p} ÷ 100 = **${(p / 100) * total}**.`, { c: 'MAT-2' })
}

export const volumenCubos = (r) => {
  const a = r.int(2, 6)
  const b = r.int(2, 6)
  const c = r.int(2, 6)
  return num(`Una caja se llena con cubitos de 1 cm: ${a} de largo, ${b} de ancho y ${c} de alto. ¿Cuál es su volumen?`, a * b * c, `Volumen = ${a} × ${b} × ${c} = **${a * b * c} cm³**.`, { c: 'MAT-2', unit: 'cm³' })
}

export const coordenadas = (r) => {
  const x = r.int(0, 9)
  const y = r.int(0, 9)
  return sc(`En el plano cartesiano, un punto está ${x} unidades a la derecha del origen y ${y} hacia arriba. ¿Cuáles son sus coordenadas?`, [`(${x}, ${y})`, `(${y}, ${x})`, `(${x + 1}, ${y})`, `(${x}, ${y + 1})`].filter((v, i, a) => a.indexOf(v) === i), `Primero va x (horizontal) y luego y (vertical): **(${x}, ${y})**.`, { c: 'MAT-1' })
}

export const probabilidadSimple = (r) => {
  const rojas = r.int(1, 6)
  const azules = r.int(1, 6)
  const total = rojas + azules
  return sc(`En una bolsa hay ${rojas} bolas rojas y ${azules} azules. Si sacas una sin mirar, ¿cuál es la probabilidad de que sea roja?`, [`${rojas}/${total}`, `${azules}/${total}`, `${rojas}/${azules}`, `1/${total}`].filter((v, i, a) => a.indexOf(v) === i), `Casos favorables / casos posibles = **${rojas}/${total}**.`, { c: 'MAT-3' })
}

export const multiplos = (r) => {
  const n = r.pick([3, 4, 6, 7, 8, 9, 12])
  const ok = [n * r.int(2, 5), n * r.int(6, 9)]
  const bad = [n * r.int(2, 9) + 1, n * r.int(2, 9) + 2].filter((v) => !ok.includes(v))
  return mc(`¿Cuáles de estos números son múltiplos de ${n}? (marca todos)`, ok.map(String), bad.map(String), `Un múltiplo de ${n} se obtiene multiplicando ${n} por un natural: ${ok.join(' y ')} lo son.`, { c: 'MAT-3' })
}

/* ───────────── 6.º a 8.º ───────────── */

export const mcdGen = (r) => {
  const k = r.pick([2, 3, 4, 5, 6, 8])
  const a = k * r.int(2, 9)
  let b
  do b = k * r.int(2, 9)
  while (b === a)
  return num(`Halla el máximo común divisor de ${a} y ${b}.`, mcd(a, b), `Descompón en factores primos y toma los comunes con el menor exponente: m.c.d.(${a}, ${b}) = **${mcd(a, b)}**.`, { c: 'MAT-2' })
}

export const mcmGen = (r) => {
  const a = r.int(2, 15)
  let b
  do b = r.int(2, 15)
  while (b === a)
  return num(`Un bus pasa cada ${a} minutos y otro cada ${b}. Si salen juntos, ¿en cuántos minutos vuelven a coincidir?`, mcm(a, b), `Se busca el mínimo común múltiplo: m.c.m.(${a}, ${b}) = **${mcm(a, b)}** minutos.`, { c: 'MAT-2', unit: 'min' })
}

export const potencias = (r) => {
  const b = r.int(2, 10)
  const e = b <= 3 ? r.int(2, 5) : r.int(2, 3)
  return num(`Calcula ${b}^${e} (${b} elevado a la ${e}).`, b ** e, `${Array(e).fill(b).join(' × ')} = **${fmt(b ** e)}**.`, { c: 'MAT-2' })
}

export const raices = (r) => {
  const b = r.int(2, 15)
  return num(`Calcula √${b * b}.`, b, `√${b * b} = **${b}**, porque ${b}² = ${b * b}.`, { c: 'MAT-2' })
}

export const primos = (r) => {
  const ps = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]
  const cs = [4, 6, 9, 15, 21, 25, 27, 33, 35, 39, 49, 51]
  const p = r.pick(ps)
  return sc('¿Cuál de estos números es primo?', [String(p), ...r.shuffle(cs).slice(0, 3).map(String)], `Un primo solo tiene dos divisores (1 y él mismo). **${p}** es primo; los demás tienen otros divisores.`, { c: 'MAT-1' })
}

export const multFracciones = (r) => {
  const a = r.int(1, 5), b = r.int(2, 7), c = r.int(1, 5), d = r.int(2, 7)
  const res = frac(a * c, b * d)
  return sc(`Resuelve: ${a}/${b} × ${c}/${d} (simplificado)`, [res, frac(a + c, b + d), frac(a * d, b * c), frac(a * c + 1, b * d)].filter((v, i, x) => x.indexOf(v) === i), `Se multiplican numeradores y denominadores: ${a * c}/${b * d} = **${res}**.`, { c: 'MAT-2' })
}

export const divFracciones = (r) => {
  const a = r.int(1, 5), b = r.int(2, 7), c = r.int(1, 5), d = r.int(2, 7)
  const res = frac(a * d, b * c)
  return sc(`Resuelve: ${a}/${b} ÷ ${c}/${d} (simplificado)`, [res, frac(a * c, b * d), frac(b * c, a * d), frac(a * d + 1, b * c)].filter((v, i, x) => x.indexOf(v) === i), `Dividir es multiplicar por el inverso: ${a}/${b} × ${d}/${c} = ${a * d}/${b * c} = **${res}**.`, { c: 'MAT-2' })
}

export const razones = (r) => {
  const a = r.int(2, 9)
  const b = r.int(2, 9)
  const k = r.int(2, 6)
  return num(`En una receta, por cada ${a} tazas de harina van ${b} huevos. ¿Cuántos huevos se necesitan para ${a * k} tazas de harina?`, b * k, `La razón se conserva: ${a * k} es ${k} veces ${a}, así que se usan ${b} × ${k} = **${b * k}** huevos.`, { c: 'MAT-2' })
}

export const anguloTriangulo = (r) => {
  const a = r.int(20, 80)
  const b = r.int(20, 160 - a)
  return num(`Dos ángulos de un triángulo miden ${a}° y ${b}°. ¿Cuánto mide el tercero?`, 180 - a - b, `Los ángulos de un triángulo suman 180°: 180 − ${a} − ${b} = **${180 - a - b}°**.`, { c: 'MAT-2', unit: '°' })
}

export const frecuenciaRelativa = (r) => {
  const total = r.pick([20, 25, 40, 50])
  const f = r.int(1, total - 1)
  return num(`En una encuesta a ${total} estudiantes, ${f} prefieren el fútbol. ¿Qué porcentaje es?`, (f / total) * 100, `Frecuencia relativa = ${f}/${total} = ${fmt(f / total, 2)} → **${fmt((f / total) * 100)} %**.`, { c: 'MAT-1', tol: 0.01, unit: '%' })
}

export const enterosSuma = (r) => {
  const a = r.int(-20, 20) || 5
  const b = r.int(-20, 20) || -3
  const s = (x) => (x < 0 ? `(${fmt(x)})` : fmt(x))
  return num(`Resuelve: ${s(a)} + ${s(b)}`, a + b, `${a < 0 === b < 0 ? 'Signos iguales: se suman y se deja el signo' : 'Signos distintos: se restan y queda el signo del de mayor valor absoluto'}: **${fmt(a + b)}**.`, { c: 'MAT-2' })
}

export const enterosResta = (r) => {
  const a = r.int(-15, 15)
  const b = r.int(-15, 15)
  const s = (x) => (x < 0 ? `(${fmt(x)})` : fmt(x))
  return num(`Resuelve: ${s(a)} − ${s(b)}`, a - b, `Restar es sumar el opuesto: ${s(a)} + ${s(-b)} = **${fmt(a - b)}**.`, { c: 'MAT-2' })
}

export const enterosMult = (r) => {
  const a = r.int(-12, 12) || 4
  const b = r.int(-12, 12) || -2
  const s = (x) => (x < 0 ? `(${fmt(x)})` : fmt(x))
  return num(`Resuelve: ${s(a)} × ${s(b)}`, a * b, `Ley de signos: ${(a < 0) === (b < 0) ? 'iguales dan +' : 'distintos dan −'}. Resultado: **${fmt(a * b)}**.`, { c: 'MAT-2' })
}

export const temperatura = (r) => {
  const t = r.int(-8, 10)
  const c = r.int(3, 15)
  const sube = r.next() < 0.5
  return num(`En el páramo la temperatura era ${fmt(t)} °C y ${sube ? 'subió' : 'bajó'} ${c} °C. ¿Cuál es la nueva temperatura?`, sube ? t + c : t - c, `${fmt(t)} ${sube ? '+' : '−'} ${c} = **${fmt(sube ? t + c : t - c)} °C**.`, { c: 'MAT-2', unit: '°C' })
}

export const proporcionDirecta = (r) => {
  const p = r.int(2, 9) * 500
  const n = r.int(2, 6)
  const m = r.int(7, 12)
  return num(`Si ${n} cuadernos cuestan $${fmt(p * n)}, ¿cuánto cuestan ${m} cuadernos?`, p * m, `Cada cuaderno cuesta $${fmt(p * n)} ÷ ${n} = $${fmt(p)}; ${m} cuestan **$${fmt(p * m)}**.`, { c: 'MAT-2', unit: 'pesos' })
}

export const proporcionInversa = (r) => {
  const t = r.pick([2, 3, 4, 6])
  const d = r.pick([6, 12, 24])
  const t2 = r.pick([2, 3, 4, 6, 8, 12].filter((x) => x !== t && (t * d) % x === 0))
  return num(`${t} pintores tardan ${d} días en pintar un colegio. ¿Cuántos días tardarían ${t2} pintores trabajando al mismo ritmo?`, (t * d) / t2, `Es proporcionalidad inversa: ${t} × ${d} = ${t * d} días-pintor; ${t * d} ÷ ${t2} = **${(t * d) / t2} días**.`, { c: 'MAT-2', unit: 'días' })
}

export const descuento = (r) => {
  const p = r.pick([10, 15, 20, 25, 30, 40])
  const precio = r.int(2, 20) * 10000
  return num(`Unos tenis cuestan $${fmt(precio)} y tienen ${p} % de descuento. ¿Cuánto se paga?`, precio * (1 - p / 100), `Descuento: $${fmt(precio * p / 100)}. Se paga $${fmt(precio)} − $${fmt(precio * p / 100)} = **$${fmt(precio * (1 - p / 100))}**.`, { c: 'MAT-2', unit: 'pesos' })
}

export const aumento = (r) => {
  const p = r.pick([5, 10, 12, 20])
  const v = r.int(1, 20) * 50000
  return num(`Un arriendo de $${fmt(v)} sube ${p} %. ¿Cuál es el nuevo valor?`, v * (1 + p / 100), `$${fmt(v)} × ${fmt(1 + p / 100, 2)} = **$${fmt(v * (1 + p / 100))}**.`, { c: 'MAT-2', unit: 'pesos' })
}

export const ecuacion1 = (r) => {
  const x = r.int(-9, 12)
  const a = r.int(2, 9)
  const b = r.int(-15, 15)
  const c = a * x + b
  const sb = b < 0 ? `− ${-b}` : `+ ${b}`
  return num(`Resuelve: ${a}x ${sb} = ${fmt(c)}`, x, `${a}x = ${fmt(c)} ${b < 0 ? '+' : '−'} ${Math.abs(b)} = ${fmt(a * x)} → x = ${fmt(a * x)} ÷ ${a} = **${fmt(x)}**.`, { c: 'MAT-2' })
}

export const ecuacionParentesis = (r) => {
  const x = r.int(-6, 9)
  const a = r.int(2, 5)
  const b = r.int(1, 6)
  const c = r.int(1, 9)
  const d = a * (x + b) - c
  return num(`Resuelve: ${a}(x + ${b}) − ${c} = ${fmt(d)}`, x, `${a}x + ${a * b} − ${c} = ${fmt(d)} → ${a}x = ${fmt(d - a * b + c)} → x = **${fmt(x)}**.`, { c: 'MAT-2' })
}

export const areaCirculo = (r) => {
  const rad = r.int(1, 12)
  return num(`¿Cuál es el área de un círculo de radio ${rad} cm? Usa π ≈ 3,14 y redondea a dos decimales.`, redondear(3.14 * rad * rad), `A = π·r² = 3,14 × ${rad}² = **${fmt(redondear(3.14 * rad * rad), 2)} cm²**.`, { c: 'MAT-2', unit: 'cm²', tol: 0.01 })
}

export const mediana = (r) => {
  const n = r.pick([5, 7])
  const vals = Array.from({ length: n }, () => r.int(1, 30))
  const ord_ = [...vals].sort((a, b) => a - b)
  return num(`Halla la mediana de: ${vals.join(', ')}`, ord_[(n - 1) / 2], `Ordenados: ${ord_.join(', ')}. El dato central es **${ord_[(n - 1) / 2]}**.`, { c: 'MAT-1' })
}

export const evaluarExpresion = (r) => {
  const a = r.int(2, 6), b = r.int(1, 9), x = r.int(-4, 6)
  return num(`Si x = ${fmt(x)}, ¿cuánto vale ${a}x² − ${b}x?`, a * x * x - b * x, `${a}(${fmt(x)})² − ${b}(${fmt(x)}) = ${a * x * x} − (${fmt(b * x)}) = **${fmt(a * x * x - b * x)}**.`, { c: 'MAT-2' })
}

export const terminosSemejantes = (r) => {
  const a = r.int(2, 9), b = r.int(-8, 8) || 3, c = r.int(1, 9), d = r.int(-8, 8) || -2
  const x = a + b, y = c + d
  const t = (k, v) => (k === 0 ? '' : `${k === 1 ? '' : k === -1 ? '−' : fmt(k)}${v}`)
  const res = [t(x, 'x'), y === 0 ? '' : (y > 0 && x !== 0 ? '+ ' : '') + t(y, 'y')].filter(Boolean).join(' ') || '0'
  return sc(`Reduce: ${a}x + ${c}y ${b < 0 ? '−' : '+'} ${Math.abs(b)}x ${d < 0 ? '−' : '+'} ${Math.abs(d)}y`, [res, `${a + c}x ${b + d >= 0 ? '+' : '−'} ${Math.abs(b + d)}y`, `${x + y}xy`, `${x}x ${y + 1 >= 0 ? '+' : '−'} ${Math.abs(y + 1)}y`].filter((v, i, z) => z.indexOf(v) === i), `Se suman los coeficientes de cada letra: x: ${a} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${x}; y: ${c} ${d < 0 ? '−' : '+'} ${Math.abs(d)} = ${y}. Resultado: **${res}**.`, { c: 'MAT-2' })
}

export const productoNotable = (r) => {
  const a = r.int(1, 9)
  const tipo = r.pick(['+', '−'])
  const res = `x² ${tipo} ${2 * a}x + ${a * a}`
  return sc(`Desarrolla (x ${tipo} ${a})²`, [res, `x² + ${a * a}`, `x² ${tipo} ${a}x + ${a * a}`, `x² ${tipo === '+' ? '−' : '+'} ${2 * a}x + ${a * a}`], `(a ${tipo} b)² = a² ${tipo} 2ab + b²: **${res}**.`, { c: 'MAT-2' })
}

export const diferenciaCuadrados = (r) => {
  const a = r.int(1, 12)
  return sc(`Factoriza: x² − ${a * a}`, [`(x + ${a})(x − ${a})`, `(x − ${a})²`, `(x + ${a})²`, `x(x − ${a * a})`], `Diferencia de cuadrados: a² − b² = (a + b)(a − b). Aquí: **(x + ${a})(x − ${a})**.`, { c: 'MAT-2' })
}

export const factorComun = (r) => {
  const k = r.int(2, 9), a = r.int(1, 9), b = r.int(1, 9)
  return sc(`Factoriza: ${k * a}x² + ${k * b}x`, [`${k}x(${a}x + ${b})`, `${k}(${a}x² + ${b})`, `x(${k * a}x + ${k * b}x)`, `${k * a}x(x + ${b})`].filter((v, i, z) => z.indexOf(v) === i), `El factor común es ${k}x: **${k}x(${a}x + ${b})**.`, { c: 'MAT-2' })
}

export const pitagoras = (r) => {
  const [a, b, c] = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [12, 16, 20]])
  const pideHip = r.next() < 0.6
  return pideHip
    ? num(`Los catetos de un triángulo rectángulo miden ${a} y ${b} cm. ¿Cuánto mide la hipotenusa?`, c, `c² = ${a}² + ${b}² = ${a * a + b * b} → c = **${c} cm**.`, { c: 'MAT-2', unit: 'cm' })
    : num(`Una escalera de ${c} m se apoya en una pared con la base a ${a} m. ¿A qué altura llega?`, b, `h² = ${c}² − ${a}² = ${c * c - a * a} → h = **${b} m**.`, { c: 'MAT-2', unit: 'm' })
}

export const volumenPrisma = (r) => {
  const a = r.int(2, 12), b = r.int(2, 12), h = r.int(2, 20)
  return num(`Un tanque tiene forma de prisma rectangular de ${a} m × ${b} m de base y ${h} m de alto. ¿Cuál es su volumen?`, a * b * h, `V = área de la base × altura = ${a * b} × ${h} = **${a * b * h} m³**.`, { c: 'MAT-2', unit: 'm³' })
}

export const volumenCilindro = (r) => {
  const rad = r.int(1, 6), h = r.int(2, 15)
  return num(`¿Cuál es el volumen de un cilindro de radio ${rad} cm y altura ${h} cm? Usa π ≈ 3,14 y redondea a dos decimales.`, redondear(3.14 * rad * rad * h), `V = π·r²·h = 3,14 × ${rad * rad} × ${h} = **${fmt(redondear(3.14 * rad * rad * h), 2)} cm³**.`, { c: 'MAT-2', unit: 'cm³', tol: 0.01 })
}

export const probabilidadDado = (r) => {
  const casos = [
    ['un número par', 3],
    ['un número mayor que 4', 2],
    ['un 6', 1],
    ['un número menor que 3', 2],
    ['un múltiplo de 3', 2],
    ['un número primo', 3],
  ]
  const [txt, fav] = r.pick(casos)
  return sc(`Al lanzar un dado de 6 caras, ¿cuál es la probabilidad de obtener ${txt}?`, [frac(fav, 6), frac(fav + 1, 6), frac(6 - fav, 6) === frac(fav, 6) ? '1/6' : frac(6 - fav, 6), '1/2' === frac(fav, 6) ? '2/3' : '1/2'].filter((v, i, z) => z.indexOf(v) === i), `Casos favorables: ${fav} de 6. P = ${fav}/6 = **${frac(fav, 6)}**.`, { c: 'MAT-3' })
}

/* ───────────── 9.º a 11.º ───────────── */

export const pendiente = (r) => {
  const x1 = r.int(-5, 5), y1 = r.int(-5, 5), m = r.pick([-3, -2, -1, 1, 2, 3, 4]), dx = r.int(1, 4)
  const x2 = x1 + dx, y2 = y1 + m * dx
  return num(`¿Cuál es la pendiente de la recta que pasa por (${fmt(x1)}, ${fmt(y1)}) y (${fmt(x2)}, ${fmt(y2)})?`, m, `m = (y₂ − y₁)/(x₂ − x₁) = (${y2} − ${y1})/(${x2} − ${x1}) = **${m}**.`, { c: 'MAT-1' })
}

export const evaluarLineal = (r) => {
  const m = r.int(-5, 6) || 2, b = r.int(-10, 10), x = r.int(-5, 8)
  return num(`Si f(x) = ${m}x ${b < 0 ? '−' : '+'} ${Math.abs(b)}, ¿cuánto es f(${x})?`, m * x + b, `f(${x}) = ${m}(${x}) ${b < 0 ? '−' : '+'} ${Math.abs(b)} = **${m * x + b}**.`, { c: 'MAT-2' })
}

export const tarifaLineal = (r) => {
  const fijo = r.int(3, 9) * 1000, km = r.int(8, 20) * 100, d = r.int(3, 25)
  return num(`Un taxi cobra $${fmt(fijo)} de arranque más $${fmt(km)} por kilómetro. ¿Cuánto cuesta un viaje de ${d} km?`, fijo + km * d, `C(d) = ${fmt(fijo)} + ${fmt(km)}·d → C(${d}) = **$${fmt(fijo + km * d)}**.`, { c: 'MAT-2', unit: 'pesos' })
}

export const sistema2x2 = (r) => {
  const x = r.int(-5, 8), y = r.int(-5, 8)
  const a = r.int(1, 4), b = r.int(1, 4), c = r.int(1, 4), d = -r.int(1, 4)
  const pide = r.next() < 0.5 ? 'x' : 'y'
  const t = (k, v) => `${k < 0 ? '− ' : '+ '}${Math.abs(k) === 1 ? '' : Math.abs(k)}${v}`
  return num(`Resuelve el sistema y da el valor de ${pide}:\n\n${a === 1 ? '' : a}x ${t(b, 'y')} = ${a * x + b * y}\n\n${c === 1 ? '' : c}x ${t(d, 'y')} = ${c * x + d * y}`, pide === 'x' ? x : y, `Por sustitución o eliminación: x = ${x}, y = ${y}. Respuesta: **${pide === 'x' ? x : y}**.`, { c: 'MAT-2' })
}

export const cuadratica = (r) => {
  const p = r.int(-8, 8), q = r.int(-8, 8)
  const s = -(p + q), t = p * q
  const mayor = Math.max(p, q)
  const term = (k, v) => (k === 0 ? '' : ` ${k < 0 ? '−' : '+'} ${Math.abs(k) === 1 && v ? '' : Math.abs(k)}${v}`)
  return num(`Resuelve x²${term(s, 'x')}${term(t, '')} = 0 y escribe la solución **mayor**.`, mayor, `Factorizando: (x ${p < 0 ? '+' : '−'} ${Math.abs(p)})(x ${q < 0 ? '+' : '−'} ${Math.abs(q)}) = 0 → x = ${p} o x = ${q}. Mayor: **${mayor}**.`, { c: 'MAT-2' })
}

export const sucesionAritmetica = (r) => {
  const a1 = r.int(-10, 20), d = r.int(-6, 9) || 4, n = r.int(10, 40)
  return num(`En la sucesión ${a1}, ${a1 + d}, ${a1 + 2 * d}, ${a1 + 3 * d}, … ¿cuál es el término ${n}?`, a1 + (n - 1) * d, `aₙ = a₁ + (n − 1)d = ${a1} + ${n - 1}·(${d}) = **${a1 + (n - 1) * d}**.`, { c: 'MAT-2' })
}

export const sucesionGeometrica = (r) => {
  const a1 = r.int(1, 5), q = r.pick([2, 3]), n = r.int(5, 8)
  return num(`En la sucesión ${a1}, ${a1 * q}, ${a1 * q * q}, … ¿cuál es el término ${n}?`, a1 * q ** (n - 1), `aₙ = a₁·rⁿ⁻¹ = ${a1}·${q}^${n - 1} = **${fmt(a1 * q ** (n - 1))}**.`, { c: 'MAT-2' })
}

export const semejanza = (r) => {
  const sombra = r.int(2, 6), alto = r.int(1, 2), sombraEd = sombra * r.int(3, 8)
  return num(`Un poste de ${alto} m proyecta una sombra de ${sombra} m. A la misma hora, un edificio proyecta una sombra de ${sombraEd} m. ¿Cuánto mide el edificio?`, (alto * sombraEd) / sombra, `Triángulos semejantes: ${alto}/${sombra} = h/${sombraEd} → h = **${fmt((alto * sombraEd) / sombra)} m**.`, { c: 'MAT-2', unit: 'm', tol: 0.01 })
}

export const exponentes = (r) => {
  const b = r.pick([2, 3, 5, 10]), m = r.int(2, 6), n = r.int(1, 4)
  return sc(`Simplifica: ${b}^${m} · ${b}^${n} ÷ ${b}^${n + 1}`, [`${b}^${m - 1}`, `${b}^${m + 2 * n + 1}`, `${b}^${m * n}`, `${b}^${m + 1}`].filter((v, i, z) => z.indexOf(v) === i), `Producto: se suman exponentes (${m}+${n}); cociente: se restan (−${n + 1}). Resultado: **${b}^${m - 1}**.`, { c: 'MAT-2' })
}

export const trigRazon = (r) => {
  const [a, b, c] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [7, 24, 25]])
  const raz = r.pick(['seno', 'coseno', 'tangente'])
  const val = raz === 'seno' ? a / c : raz === 'coseno' ? b / c : a / b
  return num(`En un triángulo rectángulo, el cateto opuesto al ángulo α mide ${a}, el adyacente ${b} y la hipotenusa ${c}. ¿Cuánto es ${raz === "tangente" ? "la" : "el"} ${raz} de α? (redondea a dos decimales)`, redondear(val), `${raz} α = ${raz === 'seno' ? 'opuesto/hipotenusa' : raz === 'coseno' ? 'adyacente/hipotenusa' : 'opuesto/adyacente'} = ${raz === 'tangente' ? `${a}/${b}` : raz === 'seno' ? `${a}/${c}` : `${b}/${c}`} ≈ **${fmt(redondear(val), 2)}**.`, { c: 'MAT-2', tol: 0.01 })
}

export const gradosRadianes = (r) => {
  const g = r.pick([30, 45, 60, 90, 120, 135, 150, 180, 270, 360])
  const k = mcd(g, 180)
  const res = `${g / k === 1 ? '' : g / k}π/${180 / k}`.replace('/1', '')
  return sc(`¿Cuántos radianes son ${g}°?`, [res, `${180 / k}π/${g / k}`.replace('/1', ''), `${g}π`, `π/${g}`].filter((v, i, z) => z.indexOf(v) === i), `rad = grados × π/180 = ${g}π/180 = **${res}**.`, { c: 'MAT-1' })
}

export const alturaTrig = (r) => {
  const ang = r.pick([30, 45, 60])
  const d = r.int(5, 40)
  const tan = { 30: 0.577, 45: 1, 60: 1.732 }[ang]
  return num(`Desde un punto a ${d} m de la base de un árbol, se ve la copa con un ángulo de elevación de ${ang}°. ¿Cuánto mide el árbol? (tan ${ang}° ≈ ${fmt(tan, 3)}; redondea a una cifra decimal)`, redondear(d * tan, 1), `h = d · tan ${ang}° = ${d} × ${fmt(tan, 3)} ≈ **${fmt(redondear(d * tan, 1), 1)} m**.`, { c: 'MAT-2', unit: 'm', tol: 0.1 })
}

export const circunferencia = (r) => {
  const h = r.int(-6, 6), k = r.int(-6, 6), rad = r.int(1, 9)
  const s = (v, l) => (v === 0 ? `${l}²` : `(${l} ${v > 0 ? '−' : '+'} ${Math.abs(v)})²`)
  return num(`¿Cuál es el radio de la circunferencia ${s(h, 'x')} + ${s(k, 'y')} = ${rad * rad}?`, rad, `La ecuación (x − h)² + (y − k)² = r² tiene r² = ${rad * rad}, así que **r = ${rad}** y el centro es (${h}, ${k}).`, { c: 'MAT-1' })
}

export const rango = (r) => {
  const vals = Array.from({ length: 6 }, () => r.int(10, 99))
  return num(`¿Cuál es el rango de estos puntajes? ${vals.join(', ')}`, Math.max(...vals) - Math.min(...vals), `Rango = mayor − menor = ${Math.max(...vals)} − ${Math.min(...vals)} = **${Math.max(...vals) - Math.min(...vals)}**.`, { c: 'MAT-1' })
}

export const desviacion = (r) => {
  const m = r.int(5, 15), d = r.int(1, 4)
  const vals = r.shuffle([m - d, m + d, m - d, m + d])
  return num(`Halla la desviación estándar (poblacional) de: ${vals.join(', ')}`, d, `Media = ${m}. Cada dato se aleja ${d} de la media: varianza = ${d * d}, desviación = **${d}**.`, { c: 'MAT-2' })
}

const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1))
export const permutaciones = (r) => {
  const n = r.int(3, 7)
  return num(`¿De cuántas maneras se pueden ordenar ${n} estudiantes en una fila?`, fact(n), `Son permutaciones de ${n}: ${n}! = **${fmt(fact(n))}**.`, { c: 'MAT-2' })
}

export const combinaciones = (r) => {
  const n = r.int(5, 10), k = r.int(2, 3)
  const c = fact(n) / (fact(k) * fact(n - k))
  return num(`¿Cuántos comités de ${k} personas se pueden formar con ${n} candidatos (el orden no importa)?`, c, `C(${n}, ${k}) = ${n}! / (${k}!·${n - k}!) = **${c}**.`, { c: 'MAT-2' })
}

export const logaritmo = (r) => {
  const b = r.pick([2, 3, 5, 10]), e = r.int(1, b === 10 ? 5 : 5)
  return num(`Calcula log_${b}(${fmt(b ** e)}).`, e, `log_${b}(${fmt(b ** e)}) = ${e}, porque ${b}^${e} = ${fmt(b ** e)}.`, { c: 'MAT-2' })
}

export const exponencialCrecimiento = (r) => {
  const p0 = r.int(1, 9) * 100, t = r.int(2, 5)
  return num(`Una población de ${fmt(p0)} bacterias se duplica cada hora. ¿Cuántas habrá en ${t} horas?`, p0 * 2 ** t, `P(t) = ${p0}·2^t → P(${t}) = ${p0} × ${2 ** t} = **${fmt(p0 * 2 ** t)}**.`, { c: 'MAT-2' })
}

export const interesSimple = (r) => {
  const c = r.int(1, 20) * 100000, i = r.pick([2, 3, 5, 6, 8]), t = r.int(1, 5)
  return num(`Se prestan $${fmt(c)} al ${i} % anual de interés simple durante ${t} años. ¿Cuánto interés se paga?`, (c * i * t) / 100, `I = C·i·t = ${fmt(c)} × ${i}/100 × ${t} = **$${fmt((c * i * t) / 100)}**.`, { c: 'MAT-2', unit: 'pesos' })
}

export const interesCompuesto = (r) => {
  const c = r.int(1, 10) * 100000, i = r.pick([5, 10]), t = r.int(2, 3)
  const m = Math.round(c * (1 + i / 100) ** t)
  return num(`Se ahorran $${fmt(c)} al ${i} % anual compuesto. ¿Cuánto habrá al cabo de ${t} años? (redondea al peso)`, m, `M = C(1 + i)^t = ${fmt(c)} × ${fmt(1 + i / 100, 2)}^${t} ≈ **$${fmt(m)}**.`, { c: 'MAT-2', unit: 'pesos', tol: 1 })
}

export const limite = (r) => {
  const a = r.int(-5, 6), b = r.int(1, 5), x = r.int(-3, 4)
  return num(`Calcula el límite cuando x → ${x} de (${b}x² ${a < 0 ? '−' : '+'} ${Math.abs(a)}).`, b * x * x + a, `Es un polinomio: basta reemplazar. ${b}(${x})² ${a < 0 ? '−' : '+'} ${Math.abs(a)} = **${b * x * x + a}**.`, { c: 'MAT-2' })
}

export const limiteFactorizar = (r) => {
  const a = r.int(1, 7)
  return num(`Calcula el límite cuando x → ${a} de (x² − ${a * a}) / (x − ${a}).`, 2 * a, `Factoriza: (x + ${a})(x − ${a})/(x − ${a}) = x + ${a} → ${a} + ${a} = **${2 * a}**.`, { c: 'MAT-3' })
}

export const derivada = (r) => {
  const a = r.int(1, 5), b = r.int(-6, 6), c = r.int(-9, 9), x = r.int(-3, 4)
  return num(`Si f(x) = ${a}x² ${b < 0 ? '−' : '+'} ${Math.abs(b)}x ${c < 0 ? '−' : '+'} ${Math.abs(c)}, ¿cuánto vale f′(${x}) (la pendiente de la recta tangente en x = ${x})?`, 2 * a * x + b, `f′(x) = ${2 * a}x ${b < 0 ? '−' : '+'} ${Math.abs(b)} → f′(${x}) = **${2 * a * x + b}**.`, { c: 'MAT-2' })
}

export const condicional = (r) => {
  const a = r.int(5, 20), b = r.int(5, 20), c = r.int(5, 20), d = r.int(5, 20)
  return sc(
    `En un colegio: hombres que practican deporte ${a}, hombres que no ${b}, mujeres que practican deporte ${c}, mujeres que no ${d}. Si se elige una persona que practica deporte, ¿cuál es la probabilidad de que sea mujer?`,
    [frac(c, a + c), frac(c, a + b + c + d), frac(c, c + d), frac(a, a + c)].filter((v, i, z) => z.indexOf(v) === i),
    `P(mujer | deporte) = mujeres que practican / total que practican = ${c}/${a + c} = **${frac(c, a + c)}**.`,
    { c: 'MAT-3' },
  )
}

export const composicion = (r) => {
  const a = r.int(2, 5), b = r.int(-5, 5), x = r.int(-3, 4)
  const g = x * x
  return num(`Si f(x) = ${a}x ${b < 0 ? '−' : '+'} ${Math.abs(b)} y g(x) = x², ¿cuánto es f(g(${x}))?`, a * g + b, `g(${x}) = ${g}; f(${g}) = ${a}·${g} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = **${a * g + b}**.`, { c: 'MAT-2' })
}

export const inversa = (r) => {
  const a = r.int(2, 6), b = r.int(1, 9)
  return sc(`¿Cuál es la función inversa de f(x) = ${a}x + ${b}?`, [`f⁻¹(x) = (x − ${b})/${a}`, `f⁻¹(x) = ${a}x − ${b}`, `f⁻¹(x) = (x + ${b})/${a}`, `f⁻¹(x) = 1/(${a}x + ${b})`], `Despeja x de y = ${a}x + ${b}: x = (y − ${b})/${a}. Entonces **f⁻¹(x) = (x − ${b})/${a}**.`, { c: 'MAT-2' })
}

export const percentil = (r) => {
  const p = r.pick([25, 50, 75, 90])
  const pt = r.int(40, 95)
  return tf(`Si un estudiante está en el percentil ${p} con ${pt} puntos, significa que aproximadamente el ${p} % de los evaluados obtuvo ${pt} puntos o menos.`, true, `El percentil ${p} es el valor por debajo del cual está cerca del ${p} % de los datos. **Verdadero**.`, { c: 'MAT-3' })
}

export const muestra = (r) => {
  const total = r.pick([600, 800, 1200, 2000]), m = r.pick([50, 80, 100, 200]), si = r.int(10, m - 10)
  return num(`En una encuesta a ${m} estudiantes elegidos al azar de un colegio de ${fmt(total)}, ${si} dicen que leen cada semana. ¿Cuántos estudiantes del colegio se estima que leen cada semana?`, Math.round((si / m) * total), `Proporción en la muestra: ${si}/${m}. Estimación: ${si}/${m} × ${fmt(total)} = **${fmt(Math.round((si / m) * total))}**.`, { c: 'MAT-3', tol: 1 })
}

export { mcd, mcm, frac, redondear, opcionesNum }
