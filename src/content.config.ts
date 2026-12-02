import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// Todo o texto do site mora em src/content/. Cada trabalho é um arquivo .md
// em src/content/trabalhos/; os textos fixos ficam em perfil.yaml e ideias.yaml.
// Os esquemas abaixo conferem os campos na hora do build e avisam se algo faltar.

export const FORMATOS = [
  'site',
  'landing-page',
  'email',
  'newsletter',
  'blog',
  'redes-sociais',
  'central-de-ajuda',
] as const;

const trabalhos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/trabalhos' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      cliente: z.string(),
      formato: z.enum(FORMATOS),
      ano: z.number().int(),
      // Menor aparece primeiro.
      ordem: z.number().default(100),
      // Aparece na home, em "Trabalhos em destaque".
      destaque: z.boolean().default(false),
      // Largura na grade da página de trabalhos.
      tamanho: z.enum(['grande', 'medio', 'pequeno']).default('medio'),
      pedido: z.string(),
      entrega: z.string(),
      resultado: z.string().optional(),
      // Uma imagem real do trabalho (print, foto). Sem imagem, o site desenha a amostra abaixo.
      imagem: image().optional(),
      imagemDescricao: z.string().optional(),
      amostra: z
        .object({
          endereco: z.string(),
          titulo: z.string(),
          subtitulo: z.string(),
          texto: z.string(),
          botao: z.string(),
        })
        .partial()
        .default({}),
      // Trechos de antes e depois, mostrados no case.
      revisoes: z
        .array(
          z.object({
            trecho: z.string(),
            antes: z.string(),
            depois: z.string(),
            motivo: z.string(),
          }),
        )
        .default([]),
    }),
});

const ideias = defineCollection({
  loader: file('./src/content/ideias.yaml'),
  schema: z.object({
    // Menor aparece primeiro; a primeira já vem selecionada.
    ordem: z.number().default(100),
    rotulo: z.string(),
    app: z.string(),
    ideia: z.string(),
    assunto: z.string(),
    preheader: z.string(),
    blog: z.string(),
    post: z.string(),
    notificacao: z.string(),
    botao: z.string(),
  }),
});

const perfil = defineCollection({
  loader: file('./src/content/perfil.yaml'),
  schema: ({ image }) =>
    z.object({
      nome: z.string(),
      sobrenome: z.string(),
      cargo: z.string(),
      cidade: z.string(),
      email: z.string(),
      linkedin: z.string(),
      curriculo: z.string(),
      foto: image().optional(),
      home: z.object({
        intro: z.string(),
        chamada: z.string(),
        titulo: z.string(),
        ideiasLegenda: z.string(),
        sobreResumo: z.string(),
      }),
      trabalhos: z.object({
        intro: z.string(),
      }),
      sobre: z.object({
        titulo: z.string(),
        intro: z.string(),
        historia: z.array(z.string()),
        servicos: z.array(z.object({ nome: z.string(), descricao: z.string() })),
        trajetoria: z.array(z.object({ periodo: z.string(), cargo: z.string(), lugar: z.string() })),
        ferramentas: z.array(z.string()),
      }),
      briefing: z.object({
        titulo: z.string(),
        texto: z.string(),
      }),
    }),
});

export const collections = { trabalhos, ideias, perfil };
