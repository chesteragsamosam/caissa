/** Keyword retrieval shared by the demos that answer from a document set
 * (help center, plan documents). BM25 over a small in-memory index: no
 * embedding model, deterministic, and it runs anywhere (Worker or Node). */

export type DocChunk = { id: string, section: string, title: string, text: string }

const STOP = new Set([
  ...'a an and are as at be by can do does for from how i if in is it me my of on or so that the this to we what when where which who why will with you your'.split(' '),
  // Common Filipino function words, so Tagalog/Taglish questions search on their content words.
  ...'ang ng nang sa na mga po ko mo ba paano ano kung pwede puwede ako kami namin natin nila siya yung iyong lang din rin at para may mag nag pag kapag naman kayo nyo ninyo ito iyan yan dito gamit gusto kailangan saan bakit kailan magkano ilan'.split(' '),
])

/** Filipino words customers use, mapped to the English terms in the documents. */
const FIL_TERMS: Record<string, string> = {
  bayad: 'payment', nagbayad: 'payment', magbayad: 'pay', binayaran: 'paid', bayaran: 'pay',
  singil: 'invoice', sisingilin: 'invoice', resibo: 'invoice', invoys: 'invoice',
  buwan: 'monthly', buwanan: 'monthly', kada: 'recurring', paulit: 'recurring', ulit: 'repeat',
  presyo: 'plan', plano: 'plan', subscription: 'plan', ikansela: 'cancel', kanselahin: 'cancel', icancel: 'cancel',
  burahin: 'delete', tanggalin: 'delete', idelete: 'delete',
  buwis: 'tax', pera: 'currency', dolyar: 'currency',
  kasama: 'team', miyembro: 'member', empleyado: 'team', tungkulin: 'role',
  irefund: 'refund', ibalik: 'refund', ligtas: 'security', seguridad: 'security',
  ipadala: 'send', magpadala: 'send', ipinadala: 'send', paalala: 'reminder',
  numero: 'numbering', logo: 'logo', negosyo: 'business',
  // Health plan words, for the HMO demo.
  ospital: 'hospital', pagamutan: 'hospital', doktor: 'doctor', dentista: 'dental',
  sakit: 'illness', karamdaman: 'illness', opera: 'surgery', operasyon: 'surgery',
  gamot: 'medicine', reseta: 'prescription', konsulta: 'consultation',
  checkup: 'checkup', buntis: 'maternity', panganganak: 'maternity',
  benepisyo: 'benefit', saklaw: 'coverage', sakop: 'coverage', kard: 'card',
  dependent: 'dependents', anak: 'dependents', asawa: 'dependents',
  reimburse: 'reimbursement', bayarin: 'claim', klaim: 'claim', emergency: 'emergency',
  mata: 'optical', ngipin: 'dental', salamin: 'optical',
}

function tokens(text: string) {
  return text.toLowerCase().normalize('NFKD').replace(/[^a-z0-9\s]/g, ' ').split(/\s+/)
    .filter(t => t.length > 1 && !STOP.has(t))
    .map(t => FIL_TERMS[t] || t)
    // Light plural folding: "invoices" -> "invoice", but keep "class".
    .map(t => (t.length > 3 ? t.replace(/([^s])s$/, '$1') : t))
}

/** Builds a retriever over one document set. The title is weighted twice. */
export function createRetriever(docs: DocChunk[]) {
  const indexed = docs.map((doc) => {
    const terms = [...tokens(doc.title), ...tokens(doc.title), ...tokens(doc.section), ...tokens(doc.text)]
    const tf = new Map<string, number>()
    for (const t of terms) tf.set(t, (tf.get(t) || 0) + 1)
    return { doc, tf, length: terms.length }
  })
  const avgLength = indexed.reduce((sum, d) => sum + d.length, 0) / indexed.length
  const df = new Map<string, number>()
  for (const d of indexed) for (const t of d.tf.keys()) df.set(t, (df.get(t) || 0) + 1)

  return function retrieve(query: string, limit = 4): DocChunk[] {
    const q = [...new Set(tokens(query))]
    if (!q.length) return []
    const k1 = 1.4
    const b = 0.75
    return indexed
      .map(({ doc, tf, length }) => {
        let score = 0
        for (const t of q) {
          const f = tf.get(t)
          if (!f) continue
          const n = df.get(t) || 0
          const idf = Math.log(1 + (indexed.length - n + 0.5) / (n + 0.5))
          score += idf * (f * (k1 + 1)) / (f + k1 * (1 - b + b * length / avgLength))
        }
        return { doc, score }
      })
      .filter(r => r.score > 0.5)
      .sort((a, b) => b.score - a.score)
      // Drop weak tail matches (e.g. "tax rates" for "rate limits").
      .filter((r, _i, all) => r.score >= all[0]!.score * 0.4)
      .slice(0, limit)
      .map(r => r.doc)
  }
}
