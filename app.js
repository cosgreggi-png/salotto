{
const $ = s => document.querySelector(s), feed = $('#feed'), corpo = document.body;
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// ---------- testi dell'interfaccia ----------
const CATS = ['arte', 'filosofia', 'finanza', 'musica', 'letteratura', 'vivere'];
const T = {
  it: {
    titolo: 'Il mio salotto', nomi: { oggi: 'Oggi', arte: 'Arte', filosofia: 'Filosofia', finanza: 'Finanza', musica: 'Musica', letteratura: 'Letteratura', vivere: 'Bel vivere', citazioni: 'Citazioni', salvati: 'Salvati' },
    sotto: { arte: 'Storie dietro i quadri', filosofia: 'Pensieri con cui convivere', finanza: 'Il denaro e le sue storie', musica: 'Che cosa c\'è dietro le note', letteratura: 'Libri, manie e segreti', vivere: 'Tavola, viaggi e buone maniere', citazioni: 'Frasi da portare con sé', salvati: 'Quello che ti è piaciuto' },
    base: 'Le basi', mia: 'Finanza personale', orienta: 'Per orientarti', semplice: 'In parole semplici', ny: 'Se ti trovi a New York', nota: 'Informazione generale, non un consiglio personalizzato. Le regole fiscali cambiano: verifica prima di decidere.',
    menu: 'Categorie', salva: 'Salva', appr: 'Approfondisci', ancora: 'Leggi ancora', testo: 'Testo da Wikipedia', img: 'immagine', guarda: 'Solo da guardare', museo: 'Al Metropolitan Museum', gioco: 'Per gioco',
    adomani: 'A domani', finito: 'Per oggi è tutto. Puoi chiudere qui, oppure restare ancora un po\'.', altro: 'Ancora un po\'', altre: 'Altre storie', passati: 'Rileggi', vuoto: 'Ancora niente', vuoto2: 'Tocca il cuore sotto una storia e la ritroverai qui.',
    offline: 'Questa storia ha bisogno della connessione.', niente: 'Non riesco a trovare altre storie. Controlla la connessione.', cerco: 'Cerco qualcosa di bello…', lingua: 'Switch to English', torna: 'Torna a oggi'
  },
  en: {
    titolo: 'My salon', nomi: { oggi: 'Today', arte: 'Art', filosofia: 'Philosophy', finanza: 'Finance', musica: 'Music', letteratura: 'Literature', vivere: 'Fine living', citazioni: 'Quotes', salvati: 'Saved' },
    sotto: { arte: 'The stories behind the paintings', filosofia: 'Thoughts to live with', finanza: 'Money and its stories', musica: 'What lies behind the notes', letteratura: 'Books, manias and secrets', vivere: 'Tables, travels and manners', citazioni: 'Lines to carry with you', salvati: 'The ones you loved' },
    base: 'The basics', mia: 'Personal finance', orienta: 'To find your bearings', semplice: 'In plain words', ny: 'If you find yourself in New York', nota: 'General information, not personal advice. Tax rules change: check before you decide.',
    menu: 'Categories', salva: 'Save', appr: 'Read more about it', ancora: 'Keep reading', testo: 'Text from Wikipedia', img: 'image', guarda: 'Just to look at', museo: 'At the Metropolitan Museum', gioco: 'Just for fun',
    adomani: 'Until tomorrow', finito: 'That is all for today. You can stop here, or stay a little longer.', altro: 'A little longer', altre: 'More stories', passati: 'Read again', vuoto: 'Nothing yet', vuoto2: 'Tap the heart under a story and you will find it here.',
    offline: 'This story needs a connection.', niente: 'I can\'t find more stories. Check your connection.', cerco: 'Looking for something lovely…', lingua: 'Passa all\'italiano', torna: 'Back to today'
  }
};

// ---------- memoria (resta su questo dispositivo) ----------
// visti: storie già passate; amate: {id: quando}; ed: {giorno: [id]}; voci: titoli italiani trovati in rete
const CHIAVE = 'salotto-2';
const S = { lang: 'it', visti: [], amate: {}, ed: {}, voci: {}, cat: {} };
const leggi = () => { try { return JSON.parse(localStorage.getItem(CHIAVE)) || {}; } catch { return {}; } };
Object.assign(S, leggi());
const visto = new Set(S.visti);
// I Salvati non si perdono mai: in amate ogni id ha l'ora del cuore (negativa se il cuore è stato tolto) e vince la scelta più recente.
// Prima di scrivere si unisce sempre ciò che è già su disco, così due finestre aperte non si cancellano a vicenda.
const amata = id => S.amate[id] > 0;
function unisci(d) {
  let nuovi = false;
  for (const [id, q] of Object.entries(d?.amate || {})) if (Math.abs(q) > Math.abs(S.amate[id] || 0)) { S.amate[id] = q; nuovi = true; }
  for (const k of ['ed', 'voci', 'cat']) S[k] = { ...d?.[k], ...S[k] };
  for (const k of Object.keys(S.ed).sort().slice(0, -30)) delete S.ed[k];
  for (const id of d?.visti || []) if (!visto.has(id)) { visto.add(id); S.visti.push(id); }
  return nuovi;
}
const salva = () => { unisci(leggi()); try { localStorage.setItem(CHIAVE, JSON.stringify(S)); } catch {} };
// seconda copia dei Salvati, in un altro archivio del telefono
const archivio = new Promise((ok, no) => {
  const r = indexedDB.open('salotto', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('copia');
  r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
});
archivio.catch(() => {});
async function copia() {
  const o = (await archivio).transaction('copia', 'readwrite').objectStore('copia');
  await new Promise((ok, no) => {
    const r = o.get('amate');
    r.onerror = no;
    r.onsuccess = () => { unisci(r.result); const { amate, voci, cat } = S; o.put({ amate, voci, cat }, 'amate').onsuccess = ok; };
  });
}
const segna = id => { if (!visto.has(id)) { visto.add(id); S.visti.push(id); salva(); } };
const t = () => T[S.lang];
const giorno = (d = new Date()) => [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');

// ---------- archivio ----------
// id: "s:chiave" storia scritta, "w:Voce" da Wikipedia, "m:numero" quadro del Met, "g:chiave" gioco, "c:chiave" citazione
const spunti = SPUNTI.trim().split('\n').map(r => { const [c, w, it, en] = r.split('|'); return { c, w, it, en }; });
const storia = k => STORIE.find(x => x.k === k), gioco = k => GIOCHI.find(x => x.k === k), citazione = k => CITAZIONI.find(x => x.k === k), spunto = w => spunti.find(x => x.w === w);
const mescola = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const catDi = id => { const k = id.slice(2); return id[0] === 's' ? storia(k)?.c : id[0] === 'g' ? gioco(k)?.c : id[0] === 'c' ? citazione(k)?.c : id[0] === 'm' ? 'arte' : spunto(k)?.c || S.cat[k]; };
const voceIt = w => VOCI[w] || S.voci[w];

const api = async (l, p) => {
  const r = await fetch(`https://${l}.wikipedia.org/w/api.php?` + new URLSearchParams({ action: 'query', format: 'json', formatversion: 2, redirects: 1, origin: '*', ...p }));
  if (!r.ok) throw Error(r.status);
  return r.json();
};
const memo = {};
const una = (k, f) => memo[k] ||= f().catch(e => { delete memo[k]; throw e; });
const voce = (l, w) => una(l + w, async () => {
  const p = (await api(l, { titles: w, prop: 'extracts|pageimages', exintro: 1, explaintext: 1, piprop: 'thumbnail|name', pithumbsize: 960 })).query.pages[0];
  return { titolo: p.title, testo: pulisci(p.extract || ''), img: p.thumbnail, file: p.pageimage, url: `https://${l}.wikipedia.org/wiki/${encodeURIComponent(p.title.replace(/ /g, '_'))}` };
});
const quadro = n => una('m' + n, async () => {
  const r = await fetch('https://collectionapi.metmuseum.org/public/collection/v1/objects/' + n);
  if (!r.ok) throw Error(r.status);
  const o = await r.json();
  if (!o.isPublicDomain || !o.primaryImageSmall) throw Error('no');
  return o;
});
// toglie pronunce e parentesi vuote dai testi di Wikipedia
const pulisci = x => x.replace(/\s*\([^()]*(?:[ˈˌːɑɛɪɔʊəθðʃʒŋɲʎ\u0370-\u05ff\u0600-\u06ff\u3040-\u9fff\uac00-\ud7af]|pronuncia|pronounced|listen)[^()]*\)/g, '').replace(/\s*\(\s*[;,]?\s*\)/g, '').replace(/ +([,.;])/g, '$1').trim();
// divide il testo in un inizio breve e un seguito, senza spezzare le frasi
function dividi(x) {
  const frasi = x.replace(/\n+/g, ' ').split(/(?<=[a-zà-ü0-9)»"”]{2}[.!?]["”»]?) (?=[A-ZÀ-Ü«"“])/);
  let a = '';
  while (frasi.length && (!a || (a + frasi[0]).length < 520)) a += (a ? ' ' : '') + frasi.shift();
  return [a, frasi.join(' ')];
}

// Quando le storie scelte finiscono, pesca da raccolte curiose di Wikipedia (e, se non basta, da voci simili).
// Tiene solo le voci che esistono in entrambe le lingue, né troppo brevi né troppo generiche.
const RACCOLTE = {
  arte: ['Stolen works of art', 'Art forgers', 'Vandalized works of art', 'Paintings about death', 'Lost paintings', 'Pigments', 'Women in art', 'Artistic techniques', 'Paintings in the Louvre by Italian artists', 'Iconography'],
  filosofia: ['Thought experiments', 'Philosophical paradoxes', 'Paradoxes', 'Thought experiments in ethics', 'Philosophical analogies', 'Philosophical phrases', 'Philosophical problems', 'Thought experiments in philosophy of mind', 'Existentialist concepts', 'Concepts in ethics'],
  finanza: ['Economic bubbles', 'Behavioral finance', 'Confidence tricksters', 'Cognitive biases', 'Game theory', 'Paradoxes in economics', 'Stock market crashes', 'Pyramid and Ponzi schemes'],
  musica: ['Unfinished musical compositions', 'Musical hoaxes', 'Castrati', 'Ballets by Igor Stravinsky', 'Opera world premieres at La Scala', 'Opera terminology', 'Italian opera terminology', 'Child classical musicians', 'Musical techniques'],
  letteratura: ['Literary forgeries', 'Constrained writing', 'Undeciphered writing systems', 'Unfinished novels', 'Epistolary novels', 'Literary hoaxes', 'Novels published posthumously', 'Book censorship'],
  vivere: ['Etiquette', 'Haute couture', 'Perfumes', 'Tea culture', 'Jewellery', 'Court titles', 'Socialites', 'Individual diamonds', 'French salon-holders', 'Balls in Austria']
};
async function simili(c, n, gia) {
  const out = [], base = { prop: 'langlinks|pageimages|info', lllang: 'it', lllimit: 500, piprop: 'name', pilimit: 50 };
  const prove = [
    ...mescola(RACCOLTE[c]).slice(0, 5).map(k => [2, { generator: 'categorymembers', gcmtitle: 'Category:' + k, gcmnamespace: 0, gcmlimit: 100, gcmsort: 'timestamp', gcmdir: Math.random() < .5 ? 'asc' : 'desc' }]),
    ...mescola([...spunti, ...STORIE].filter(x => x.c === c)).slice(0, 3).map(x => [n, { generator: 'search', gsrsearch: 'morelike:' + x.w, gsrlimit: 50 }])
  ];
  for (const [quante, p] of prove) {
    let prese = 0;
    const pagine = (await api('en', { ...base, ...p }).catch(() => ({}))).query?.pages || [];
    for (const v of mescola(pagine)) {
      const id = 'w:' + v.title;
      if (!v.langlinks || v.length < 6000 || v.length > 70000 || /^(List of|Outline of|\d|.*(philosophy|economics|theory|History of))/i.test(v.title) || visto.has(id) || gia.has(id) || out.includes(id)) continue;
      S.voci[v.title] = v.langlinks[0].title; S.cat[v.title] = c; out.push(id);
      if (out.length >= n) { salva(); return out; }
      if (++prese >= quante) break;
    }
  }
  salva();
  return out;
}
const intreccia = (a, b) => { const r = []; while (a.length || b.length) { if (b.length) r.push(b.pop()); if (a.length) r.push(a.pop()); } return r.reverse(); };
// citazioni: prima quelle mai viste, poi ricomincia il giro
function frasi(n, gia, c) {
  const l = CITAZIONI.filter(x => !c || x.c === c).map(x => 'c:' + x.k).filter(i => !gia.has(i));
  return [...mescola(l.filter(i => !visto.has(i))), ...(c ? [] : mescola(l.filter(i => visto.has(i))))].slice(0, n);
}
async function pesca(c, n, gia = new Set()) {
  const libero = id => !visto.has(id) && !gia.has(id);
  const sc = f => mescola(STORIE.filter(x => x.c === c && f(x)).map(x => 's:' + x.k).filter(libero));
  // le basi e la finanza personale si alternano alle altre, partendo da loro
  const mie = intreccia(sc(x => !x.base && !x.mia), sc(x => x.base || x.mia)), wiki = mescola(spunti.filter(x => x.c === c).map(x => 'w:' + x.w).filter(libero));
  const out = [];
  for (let tocca = Math.random() < .6; out.length < n && (mie.length || wiki.length); tocca = !tocca) { const l = (tocca && mie.length) || !wiki.length ? mie : wiki; out.push(l.pop()); }
  if (out.length < n) try { out.push(...await simili(c, n - out.length, new Set([...gia, ...out]))); } catch {}
  return out;
}
const unQuadro = gia => { const l = QUADRI.map(n => 'm:' + n).filter(i => !visto.has(i) && !gia.has(i)); return l.length ? l[Math.random() * l.length | 0] : 'm:' + QUADRI[Math.random() * QUADRI.length | 0]; };

// Un'edizione al giorno: una storia per categoria, due citazioni, un quadro e, a giorni alterni, un gioco.
async function edizione() {
  const g = giorno();
  if (S.ed[g]) return S.ed[g];
  const n = Math.round(Date.parse(g + 'T12:00Z') / 864e5), ids = [];
  for (const c of CATS.map((_, i) => CATS[(i + n) % 6])) ids.push(...await pesca(c, 1, new Set(ids)));
  ids.splice(3, 0, unQuadro(new Set()));
  if (n % 2 === 0) { const l = GIOCHI.map(x => 'g:' + x.k), nuovi = l.filter(x => !visto.has(x)); if (nuovi.length) ids.splice(5, 0, mescola(nuovi)[0]); }
  const [q1, q2] = frasi(2, new Set());
  ids.splice(1, 0, q1); ids.push(q2);
  if (ids.length < 7) return ids;
  S.ed[g] = ids;
  ids.forEach(segna); salva();
  return ids;
}

// ---------- disegni ----------
const CUORE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.500C5 15.500 2.500 12 2.500 8.300 2.500 5.600 4.600 3.700 7 3.700c2.200 0 3.900 1.200 5 3.300 1.100-2.100 2.800-3.300 5-3.300 2.400 0 4.500 1.900 4.500 4.600 0 3.700-2.500 7.200-9.500 12.200z"/></svg>';
const ORN = '<svg class="orn" viewBox="0 0 170 24" fill="none" stroke="currentColor" stroke-width="1.300" aria-hidden="true"><path d="M85 4l6 8-6 8-6-8z" fill="currentColor"/><path d="M96 12c12-12 24-8 24 0s-10 6-9 0c4-10 24-6 56 0M74 12C62 0 50 4 50 12s10 6 9 0C55 2 35 6 3 12"/></svg>';
function cartiglio(verde) {
  const quarto = 'M0 -74C32 -74 50 -66 68 -58 100 -56 122 -38 126 0M0 -86C14 -96 32 -90 27 -79 23 -71 11 -74 15 -81M34 -68C44 -90 66 -84 62 -72 59 -64 48 -67 52 -73M68 -58C80 -86 114 -82 111 -62 108 -48 90 -52 95 -62M126 0C130 -30 152 -40 166 -26 176 -16 164 -4 156 -12 152 -18 158 -23 161 -19';
  const foglie = 'M110 -62C130 -72 150 -61 152 -42 138 -40 122 -46 110 -62zM166 -26C180 -31 189 -15 193 0 181 -4 172 -10 166 -26zM0 -98C7 -92 8 -86 0 -78zM76 -70C82 -84 92 -90 104 -88 98 -78 90 -72 76 -70z';
  const [a, b, c] = verde ? ['#7d5a1c', '#d9b45c', '#f7e6b4'] : ['#a77a62', '#dcb79c', '#fbead9'], lati = ['1 1', '-1 1', '1 -1', '-1 -1'];
  const giri = (d, x) => lati.map(s => `<path transform="scale(${s})" d="${d}" ${x}/>`).join('');
  const L = 'fill="none" stroke-linecap="round" ';
  return `<svg viewBox="-200 -100 400 200" aria-hidden="true">${giri('M0 0V-74C32 -74 50 -66 68 -58 100 -56 122 -38 126 0z', `fill="${verde ? '#edf3df' : '#fdf3e2'}" stroke="${verde ? '#edf3df' : '#fdf3e2'}"`)}${giri(quarto, L + `stroke="${a}" stroke-width="7"`)}${giri(foglie, `fill="${b}" stroke="${a}" stroke-width="1.500"`)}${giri(quarto, L + `stroke="${b}" stroke-width="4.500"`)}${giri(quarto, L + `stroke="${c}" stroke-width="1.500"`)}</svg>`;
}
// Il disegno a spirografo delle banconote, per la finanza.
function guilloche() {
  const riga = (cx, cy, R, k, amp, f) => { let d = ''; for (let i = 0; i <= 720; i++) { const a = i / 720 * 2 * Math.PI, r = R * (1 + amp * Math.sin(k * a + f)); d += (i ? 'L' : 'M') + (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1); } return d; };
  const rosa = (cx, cy, R, k, col) => Array.from({ length: 9 }, (_, i) => `<path d="${riga(cx, cy, R * (1 - i * .075), k, .17, i * .5)}" stroke="${col}"/>`).join('');
  const onde = Array.from({ length: 16 }, (_, j) => { let d = ''; for (let x = 0; x <= 1200; x += 10) d += (x ? 'L' : 'M') + x + ' ' + (215 + 95 * Math.sin(x / 95 + j * .2) * Math.cos(x / 310 + j * .11)).toFixed(1); return `<path d="${d}" stroke="#5f9a72"/>`; }).join('');
  return `<svg class="gui" viewBox="0 0 1200 430" preserveAspectRatio="xMidYMid slice" fill="none" stroke-width=".9" aria-hidden="true"><rect width="1200" height="430" fill="#124a36"/>${onde}${rosa(600, 215, 285, 16, '#d8b767')}${rosa(150, 215, 170, 12, '#8fc39a')}${rosa(1050, 215, 170, 12, '#8fc39a')}</svg>`;
}

// ---------- schede ----------
const cornice = (src, alt) => `<div class="cor"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async"></div>`;
const pie = (id, link) => `<div class="pie">${link || '<span></span>'}<button type="button" class="cuore" data-id="${esc(id)}" aria-pressed="${amata(id)}" aria-label="${t().salva}">${CUORE}</button></div>`;
const link = (u, x) => `<a href="${esc(u)}" target="_blank" rel="noopener">${x}</a>`;
const testa = (c, tipo) => `<p class="cat${c === 'finanza' ? '' : ' script'}">${t().nomi[c]}${tipo ? `<span class="tipo">${tipo}</span>` : ''}</p>`;
const riquadro = (tit, x) => `<p class="riq"><strong>${tit}.</strong> ${x}</p>`;
const fileUrl = f => 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(f);

function monta(el, img, dentro) {
  el.className = img ? 'largo' : '';
  el.innerHTML = `<div class="den">${img || ''}<div>${img ? '' : ORN}${dentro}</div></div>`;
  const i = el.querySelector('.cor img');
  if (i) i.onerror = () => { i.parentNode.remove(); el.className = ''; };
}
async function riempi(el, id) {
  const l = S.lang, k = id.slice(2), c = catDi(id) || 'arte', x = t();
  el.dataset.c = c;
  const ok = () => el.isConnected && S.lang === l;
  if (id[0] === 'g') {
    const [q, o, e] = gioco(k)[l];
    el.className = '';
    el.innerHTML = `<div class="den"><p class="cat script">${x.gioco}</p><h2>${q}</h2><div class="opz">${mescola(o.map((v, i) => [v, i])).map(([v, i]) => `<button type="button" data-i="${i}">${v}</button>`).join('')}</div><p class="tes" role="status" hidden>${e}</p></div>`;
    el.querySelector('.opz').onclick = ev => {
      if (!ev.target.closest('button')) return;
      for (const b of el.querySelectorAll('.opz button')) { b.disabled = true; if (b.dataset.i === '0') b.className = 'si'; }
      el.querySelector('[role=status]').hidden = false;
    };
    return;
  }
  if (id[0] === 'c') {
    const [frase, chi, opera, nota] = citazione(k)[l];
    el.className = 'solo motto';
    el.innerHTML = `<div class="den">${ORN}<blockquote>${frase}</blockquote><p class="chi${c === 'finanza' ? '' : ' script'}">${chi}</p><p class="fonti">${opera}</p><p class="tes">${nota}</p>${pie(id)}</div>`;
    return;
  }
  if (id[0] === 'm') {
    const o = await quadro(k); if (!ok()) return;
    el.className = 'solo';
    el.innerHTML = `<div class="den"><p class="cat script" style="margin-bottom:14px">${x.guarda}</p>${cornice(o.primaryImageSmall, o.title)}<h2 lang="en">${esc(o.title)}</h2><p>${esc([o.artistDisplayName, o.objectDate].filter(Boolean).join(', '))}</p>${pie(id, link(o.objectURL, x.museo))}</div>`;
    return;
  }
  if (id[0] === 's') {
    const s = storia(k), [tit, tes] = s[l], vIt = voceIt(s.w), lw = l === 'it' && vIt ? 'it' : 'en', titolo = lw === 'it' ? vIt : s.w;
    const url = `https://${lw}.wikipedia.org/wiki/${encodeURIComponent(titolo.replace(/ /g, '_'))}`;
    const corpoS = f => testa(c, s.base ? x.base : s.mia ? x.mia : '') + `<h2>${tit}</h2><p class="tes">${tes}</p>` + (CONTESTO[k] ? riquadro(x.orienta, CONTESTO[k][l]) : '') + (s.ny ? riquadro(x.ny, s.ny[l]) : '') + (s.mia ? `<p class="fonti" style="margin-top:12px">${x.nota}</p>` : '') + pie(id, link(url, x.appr)) + (f ? `<p class="fonti">${link(fileUrl(f), 'Wikimedia Commons, ' + x.img)}</p>` : '');
    monta(el, '', corpoS());
    if (s.mia) return;
    const v = await voce('en', s.w).catch(() => null);
    if (v?.img && ok()) monta(el, cornice(v.img.source, v.titolo), corpoS(v.file));
    return;
  }
  // voce di Wikipedia
  const titIt = voceIt(k), lw = l === 'it' && titIt ? 'it' : 'en', v = await voce(lw, lw === 'it' ? titIt : k);
  let im = v; if (!v.img && lw === 'it') im = await voce('en', k).catch(() => v);
  if (!ok()) return;
  if (!v.testo) throw Error('vuota');
  const [a, b] = dividi(v.testo), sp = spunto(k);
  monta(el, im.img ? cornice(im.img.source, v.titolo) : '', testa(c) + `<h2>${sp ? sp[l] : esc(v.titolo)}</h2>${SEMPLICE[k] ? riquadro(x.semplice, SEMPLICE[k][l === 'it' ? 0 : 1]) : ''}<p class="tes">${esc(a)}</p>${b ? `<button type="button" class="lnk ancora">${x.ancora}</button><p class="tes" hidden>${esc(b)}</p>` : ''}` + pie(id, link(v.url, x.appr)) + `<p class="fonti">${link(v.url, x.testo)}, CC BY-SA${im.file ? `; ${link(fileUrl(im.file), x.img)}` : ''}</p>`);
  const bt = el.querySelector('.ancora');
  if (bt) bt.onclick = () => { bt.nextElementSibling.hidden = false; bt.remove(); };
}
// Carica una scheda solo quando si avvicina allo schermo.
const vicino = new IntersectionObserver(es => es.forEach(async e => {
  if (!e.isIntersecting) return;
  const el = e.target; vicino.unobserve(el);
  try { await riempi(el, el.dataset.id); }
  catch {
    if (!el.isConnected) return;
    if (navigator.onLine && !amata(el.dataset.id) && el.dataset.id[0] === 'm' && (el.prove = (el.prove || 0) + 1) < 4) { el.dataset.id = scambia(el.dataset.id); vicino.observe(el); return; }
    const sp = spunto(el.dataset.id.slice(2));
    el.innerHTML = `<div class="den">${ORN}${sp ? `<h2>${sp[S.lang]}</h2>` : ''}<p class="tes">${t().offline}</p></div>`;
  }
}), { rootMargin: '700px' });
// quadro non disponibile: ne prende un altro, anche nell'edizione salvata
function scambia(id) {
  const nuovo = unQuadro(new Set([id])); segna(id);
  for (const l of [...Object.values(S.ed), ...Object.values(liste)]) { const i = l.indexOf(id); if (i >= 0) l[i] = nuovo; }
  salva(); return nuovo;
}
const passa = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { segna(e.target.dataset.id); passa.unobserve(e.target); } }), { rootMargin: '-35% 0px' });
function scheda(id) {
  const el = document.createElement('article');
  el.dataset.id = id; el.dataset.c = catDi(id) || 'arte';
  el.innerHTML = `<div class="den" style="min-height:340px">${ORN}</div>`;
  return el;
}
function aggiungi(ids, prima) {
  for (const id of ids) { const el = scheda(id); feed.insertBefore(el, prima || null); vicino.observe(el); passa.observe(el); }
}

// ---------- viste ----------
const liste = {}; // storie già mostrate in questa visita, per categoria
const vista = () => { const v = location.hash.slice(1); return T.it.nomi[v] || S.ed[v] ? v : 'oggi'; };
const data = (g, o = { weekday: 'long', day: 'numeric', month: 'long' }) => new Date(g + 'T12:00').toLocaleDateString(S.lang === 'it' ? 'it-IT' : 'en-GB', o);
function cornicePagina(v) {
  const x = t(), c = CATS.includes(v) || v === 'citazioni' ? v : 'oggi', titolo = x.sotto[v] ? x.nomi[v] : x.titolo;
  document.documentElement.lang = S.lang; document.title = x.titolo; corpo.dataset.c = c;
  $('#nav').setAttribute('aria-label', x.menu);
  $('#nav').innerHTML = ['oggi', ...CATS, 'citazioni', 'salvati'].map(k => `<a href="#${k}"${k === v ? ' aria-current="page"' : ''}>${x.nomi[k]}</a>`).join('');
  const at = $('#nav [aria-current]'); if (at) $('#nav').scrollLeft = at.offsetLeft - ($('#nav').clientWidth - at.offsetWidth) / 2;
  $('#lingua').innerHTML = S.lang === 'it' ? '<b>IT</b> <span>EN</span>' : '<span>IT</span> <b>EN</b>';
  $('#lingua').setAttribute('aria-label', x.lingua);
  $('#eroe').innerHTML = (c === 'finanza' ? guilloche() : `<img src="img/${c}.jpg" alt="">`) + `<div class="cart">${cartiglio(c === 'finanza')}<h1 class="${c === 'finanza' ? '' : 'script'}">${titolo}</h1><p>${x.sotto[v] || data(S.ed[v] ? v : giorno())}</p></div>`;
}
let turno = 0;
async function mostra(su = true) {
  const v = vista(), mio = ++turno, x = t();
  cornicePagina(v); vicino.disconnect(); passa.disconnect(); feed.innerHTML = '';
  if (su) scrollTo(0, 0);
  if (v === 'salvati') {
    const ids = Object.keys(S.amate).filter(amata).sort((a, b) => S.amate[b] - S.amate[a]);
    if (ids.length) return aggiungi(ids);
    feed.innerHTML = `<div class="fine"><p class="script">${x.vuoto}</p><p>${x.vuoto2}</p></div>`; return;
  }
  const fine = document.createElement('div'); fine.className = 'fine'; feed.append(fine);
  if (CATS.includes(v) || v === 'citazioni') {
    liste[v] ||= [];
    aggiungi(liste[v], fine);
    fine.innerHTML = `<button type="button" class="bot">${x.altre}</button>`;
    const piu = async () => {
      const b = fine.querySelector('.bot'); b.disabled = true; b.textContent = x.cerco;
      const gia = new Set(liste[v]), n = v === 'citazioni' ? frasi(8, gia) : await pesca(v, 6, gia);
      if (v !== 'citazioni') { const [q1, q2] = frasi(2, gia, v); if (q1) n.splice(2, 0, q1); if (q2) n.push(q2); }
      if (v === 'arte' && n.length > 2) n.splice(3, 0, unQuadro(gia));
      liste[v].push(...n);
      if (mio !== turno) return;
      aggiungi(n, fine); b.disabled = false; b.textContent = x.altre;
      if (v === 'citazioni' && liste[v].length >= CITAZIONI.length) b.remove(); else if (!n.length) avvisa(x.niente);
    };
    fine.onclick = e => { if (e.target.closest('.bot')) piu(); };
    if (!liste[v].length) await piu();
    return;
  }
  // l'edizione di oggi, o quella di un giorno passato
  const vecchia = S.ed[v] && v !== giorno(), ids = vecchia ? S.ed[v] : await edizione();
  if (mio !== turno) return;
  aggiungi(ids, fine);
  if (vecchia) { fine.innerHTML = `<a class="bot" style="text-decoration:none" href="#oggi">${x.torna}</a>`; return; }
  liste.extra ||= [];
  aggiungi(liste.extra, fine);
  const prec = Object.keys(S.ed).filter(g => g < giorno()).sort().reverse().slice(0, 7);
  fine.innerHTML = `<p class="script">${x.adomani}</p><p>${x.finito}</p><button type="button" class="bot">${x.altro}</button>${prec.length ? `<div class="gio"><span class="lnk" style="text-decoration:none">${x.passati}:</span>${prec.map(g => `<a class="lnk" href="#${g}">${data(g, { weekday: 'short', day: 'numeric', month: 'short' })}</a>`).join('')}</div>` : ''}`;
  fine.querySelector('.bot').onclick = async e => {
    const b = e.currentTarget; b.disabled = true; b.textContent = x.cerco;
    const gia = new Set([...ids, ...liste.extra]), n = [];
    for (const c of mescola(CATS).slice(0, 4)) n.push(...await pesca(c, 1, new Set([...gia, ...n])));
    n.splice(2, 0, ...frasi(1, gia)); n.push(unQuadro(gia)); liste.extra.push(...n);
    if (mio !== turno) return;
    aggiungi(n, fine); b.disabled = false; b.textContent = x.altro;
  };
}
let tempo;
function avvisa(m) { $('#avviso').textContent = m; clearTimeout(tempo); tempo = setTimeout(() => { $('#avviso').textContent = ''; }, 3500); }

feed.addEventListener('click', e => {
  const b = e.target.closest('.cuore'); if (!b) return;
  const id = b.dataset.id;
  unisci(leggi());
  S.amate[id] = amata(id) ? -Date.now() : Date.now();
  b.setAttribute('aria-pressed', amata(id)); salva(); copia().catch(() => {});
  navigator.storage?.persist?.().catch(() => {}); // chiede al telefono di non cancellare i dati
});
$('#lingua').onclick = () => {
  // cambia lingua restando sulla stessa scheda
  const qui = [...feed.querySelectorAll('article')].findIndex(a => a.getBoundingClientRect().bottom > 120), y = scrollY;
  S.lang = S.lang === 'it' ? 'en' : 'it'; salva();
  mostra(false).then(() => { const a = feed.querySelectorAll('article')[qui]; if (a && y > 250) setTimeout(() => scrollTo(0, a.offsetTop - 70), 350); else scrollTo(0, y); });
};
addEventListener('hashchange', () => mostra());
// l'app sull'iPhone resta aperta per giorni: al ritorno controlla se è un nuovo giorno
let ultimo = giorno();
// se i Salvati sono cambiati in un'altra finestra, o si recuperano dalla seconda copia, aggiorna la pagina
const rilegge = () => { if (unisci(leggi()) && vista() === 'salvati') mostra(false); };
addEventListener('storage', rilegge);
addEventListener('pageshow', e => { if (e.persisted) rilegge(); });
addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  rilegge();
  if (giorno() === ultimo) return;
  ultimo = giorno();
  if (navigator.onLine) location.reload(); // prende anche gli eventuali aggiornamenti dell'app
  else { liste.extra = []; if (vista() === 'oggi') mostra(); }
});
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
mostra();
{
  const prima = JSON.stringify(S.amate);
  copia().then(() => { if (JSON.stringify(S.amate) !== prima) { salva(); if (vista() === 'salvati') mostra(false); } }).catch(() => {});
}
}
