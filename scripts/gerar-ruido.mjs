// Gera as texturas de ruído em src/assets/:
//   ruido.png         pontinhos claros e escuros bem sutis, para o fundo
//   ruido-letras.png  mais marcado, para o grão que se mexe dentro dos títulos
// Rodar de novo só se quiser mudar as texturas: node scripts/gerar-ruido.mjs
import { deflateSync } from 'node:zlib';
import { writeFileSync, mkdirSync } from 'node:fs';

const tabela = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = tabela[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
const bloco = (tipo, dados) => {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(dados.length);
  const td = Buffer.concat([Buffer.from(tipo), dados]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
};

// densidade: fração dos pixels que recebem um pontinho (1 = todos, 0.2 = um em cada cinco).
function gerar(arquivo, { tamanho, alfaClaro, alfaEscuro, densidade = 1 }) {
  const raw = Buffer.alloc((tamanho * 4 + 1) * tamanho);
  for (let y = 0; y < tamanho; y++) {
    const linha = y * (tamanho * 4 + 1);
    for (let x = 0; x < tamanho; x++) {
      const i = linha + 1 + x * 4;
      if (Math.random() >= densidade) continue; // pixel sem pontinho: fica transparente
      const v = Math.random();
      const claro = v > 0.5;
      raw[i] = raw[i + 1] = raw[i + 2] = claro ? 255 : 0;
      raw[i + 3] = Math.floor(Math.abs(v - 0.5) * 2 * (claro ? alfaClaro : alfaEscuro));
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(tamanho, 0);
  ihdr.writeUInt32BE(tamanho, 4);
  ihdr[8] = 8; // profundidade
  ihdr[9] = 6; // RGBA
  const png = Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    bloco('IHDR', ihdr),
    bloco('IDAT', deflateSync(raw, { level: 9 })),
    bloco('IEND', Buffer.alloc(0)),
  ]);
  mkdirSync(new URL('../src/assets/', import.meta.url), { recursive: true });
  writeFileSync(new URL(`../src/assets/${arquivo}`, import.meta.url), png);
  console.log(`${arquivo} gerado (${png.length} bytes)`);
}

gerar('ruido.png', { tamanho: 220, alfaClaro: 34, alfaEscuro: 46 });
gerar('ruido-letras.png', { tamanho: 160, alfaClaro: 0, alfaEscuro: 150, densidade: 0.2 });
