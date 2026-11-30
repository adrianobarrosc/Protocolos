// Stickers dos protocolos — traço grosso azul-tinta, paleta manteiga/menta/coral/lilás.
// Primeiro estudo de estilo gerado no Figma (arquivo "Protocolos — App checklist").
const INK = '#1B2A4A';
const C = { sol: '#FFD84D', menta: '#3DDC97', coral: '#FF6B8B', lilas: '#B8A4FF', ceu: '#8FD3FF', branco: '#FFFFFF' };
const wrap = (inner) =>
  `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><g stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`;

export const ICONS = {
  acordar: wrap(`
    <circle cx="17" cy="15" r="7" fill="${C.coral}"/><circle cx="47" cy="15" r="7" fill="${C.coral}"/>
    <line x1="21" y1="52" x2="16" y2="58"/><line x1="43" y1="52" x2="48" y2="58"/>
    <circle cx="32" cy="35" r="20" fill="${C.sol}"/>
    <path d="M32 24v11l7 5" fill="none"/>
    <circle cx="32" cy="35" r="2" fill="${INK}"/>`),
  agua: wrap(`
    <path d="M18 12h28l-4 42H22z" fill="${C.branco}"/>
    <path d="M19.9 30h24.2l-2.2 24H22.1z" fill="${C.ceu}" stroke="none"/>
    <path d="M18 12h28l-4 42H22z" fill="none"/>
    <path d="M20 30h24" />
    <circle cx="29" cy="40" r="2.5" fill="${C.branco}"/><circle cx="36" cy="46" r="2" fill="${C.branco}"/>`),
  'luz-manha': wrap(`
    <g fill="none"><line x1="32" y1="8" x2="32" y2="15"/><line x1="12" y1="20" x2="17" y2="25"/><line x1="52" y1="20" x2="47" y2="25"/><line x1="5" y1="37" x2="11" y2="37"/><line x1="59" y1="37" x2="53" y2="37"/></g>
    <circle cx="32" cy="42" r="15" fill="${C.sol}"/>
    <rect x="5" y="43" width="54" height="14" rx="5" fill="${C.menta}"/>`),
  exercicio: wrap(`
    <rect x="18" y="29" width="28" height="6" rx="3" fill="${C.branco}"/>
    <rect x="7" y="18" width="9" height="28" rx="3.5" fill="${C.coral}"/>
    <rect x="48" y="18" width="9" height="28" rx="3.5" fill="${C.coral}"/>
    <rect x="14" y="23" width="6" height="18" rx="2.5" fill="${C.lilas}"/>
    <rect x="44" y="23" width="6" height="18" rx="2.5" fill="${C.lilas}"/>`),
  foco: wrap(`
    <path d="M13 38v-6a19 19 0 0 1 38 0v6" fill="none"/>
    <rect x="8" y="34" width="12" height="20" rx="5" fill="${C.lilas}"/>
    <rect x="44" y="34" width="12" height="20" rx="5" fill="${C.lilas}"/>
    <circle cx="32" cy="42" r="3.5" fill="${C.sol}"/>
    <path d="M26 33l-3-3M38 33l3-3M32 30v-4" fill="none"/>`),
  suspiro: `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><g fill="none" stroke-linecap="round">
    <g stroke="${INK}" stroke-width="8"><path d="M8 24h28a7 7 0 1 0-7-7"/><path d="M8 36h38a7 7 0 1 1-7 7"/><path d="M8 48h16"/></g>
    <g stroke="${C.ceu}" stroke-width="3.5"><path d="M8 24h28a7 7 0 1 0-7-7"/><path d="M8 36h38a7 7 0 1 1-7 7"/><path d="M8 48h16"/></g></g></svg>`,
  refeicao: wrap(`
    <circle cx="32" cy="34" r="23" fill="${C.branco}"/>
    <circle cx="32" cy="34" r="16" fill="none" stroke-dasharray="2 5"/>
    <path d="M22 30c0-6 5-9 10-8 6 1 9 5 7 10-2 6-9 8-13 6-3-1-4-4-4-8z" fill="${C.branco}"/>
    <circle cx="30" cy="31" r="5" fill="${C.sol}"/>
    <path d="M38 40c5-6 11-6 13-4-2 5-8 8-13 4zM38 40l7-3" fill="${C.menta}"/>`),
  caminhada: wrap(`
    <path d="M9 42c0-9 4-20 12-20l6 6c7 2 15 4 22 6 5 1 7 4 7 8v3H9z" fill="${C.coral}"/>
    <rect x="7" y="44" width="51" height="8" rx="4" fill="${C.branco}"/>
    <path d="M26 30l4-3M30 33l4-3M34 36l4-3" fill="none"/>`),
  'luz-tarde': wrap(`
    <circle cx="32" cy="38" r="16" fill="${C.coral}"/>
    <path d="M18 32h28M16 38h32" stroke="#FFD1DB" fill="none"/>
    <rect x="5" y="42" width="54" height="15" rx="5" fill="${C.lilas}"/>
    <path d="M14 49h10M34 51h14" fill="none"/>`),
  pausa: wrap(`
    <path d="M42 32h4a6 6 0 0 1 0 12h-4" fill="none"/>
    <rect x="12" y="26" width="30" height="28" rx="7" fill="${C.menta}"/>
    <path d="M20 19c-2-3 2-5 0-8M28 19c-2-3 2-5 0-8" fill="none"/>
    <path d="M46 8v14" fill="none"/><circle cx="42" cy="22" r="4" fill="${C.sol}"/><path d="M46 8l8 3" fill="none"/>`),
  gratidao: wrap(`
    <path d="M32 54C16 43 8 34 8 24a12 12 0 0 1 24-4 12 12 0 0 1 24 4c0 10-8 19-24 30z" fill="${C.coral}"/>
    <path d="M17 24a6 6 0 0 1 6-6" stroke="${C.branco}" fill="none"/>
    <path d="M52 6v8M48 10h8" fill="none"/>`),
  dormir: wrap(`
    <path d="M38 10a22 22 0 1 0 17 33A18 18 0 0 1 38 10z" fill="${C.sol}"/>
    <path d="M18 34c2 2 5 2 7 0" fill="none"/>
    <path d="M48 12l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5z" fill="${C.lilas}" stroke-width="2"/>
    <circle cx="56" cy="28" r="2" fill="${C.lilas}" stroke-width="2"/>`),
};
