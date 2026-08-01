// Server-side catalog. Prices here are authoritative; never trust a client-supplied amount.
export const catalog = {
  chatgpt_go_1d: { product: 'ChatGPT Go', variant: '1 hari', amount: 8000 },
  chatgpt_go_3d: { product: 'ChatGPT Go', variant: '3 hari', amount: 16000 },
  chatgpt_go_7d: { product: 'ChatGPT Go', variant: '7 hari', amount: 20000 },
  chatgpt_go_14d: { product: 'ChatGPT Go', variant: '2 minggu', amount: 25000 },
  chatgpt_go_1m: { product: 'ChatGPT Go', variant: '1 bulan', amount: 30000 },
  chatgpt_plus_sharing_1d: { product: 'Plus Sharing', variant: '1 hari', amount: 8000 },
  chatgpt_plus_sharing_3d: { product: 'Plus Sharing', variant: '3 hari', amount: 16000 },
  chatgpt_plus_sharing_7d: { product: 'Plus Sharing', variant: '7 hari', amount: 20000 },
  chatgpt_plus_sharing_14d: { product: 'Plus Sharing', variant: '2 minggu', amount: 25000 },
  chatgpt_plus_sharing_1m: { product: 'Plus Sharing', variant: '1 bulan', amount: 30000 },
  chatgpt_plus_private_1m: { product: 'Plus Private', variant: '1 bulan', amount: 120000 },
  spotify_1m: { product: 'Spotify', variant: '1 bulan', amount: 20000 },
  netflix_1m: { product: 'Netflix', variant: '1 bulan', amount: 35000 },
  gemini_18m: { product: 'Gemini', variant: '18 bulan', amount: 50000 },
  capcut_1d: { product: 'CapCut Pro', variant: '1 hari', amount: 5000 },
  capcut_3d: { product: 'CapCut Pro', variant: '3 hari', amount: 10000 },
  capcut_7d: { product: 'CapCut Pro', variant: '7 hari', amount: 15000 },
  capcut_1m: { product: 'CapCut Pro', variant: '1 bulan', amount: 50000 },
  canva_1d: { product: 'Canva Pro', variant: '1 hari', amount: 1000 },
  canva_3d: { product: 'Canva Pro', variant: '3 hari', amount: 2000 },
  canva_7d: { product: 'Canva Pro', variant: '7 hari', amount: 3000 },
  canva_1m: { product: 'Canva Pro', variant: '1 bulan', amount: 5000 },
}

export function getSku(sku) {
  return typeof sku === 'string' ? catalog[sku] : undefined
}
