import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type Trabalho = CollectionEntry<'trabalhos'>;
export type Formato = Trabalho['data']['formato'];

/** Monta um link respeitando a pasta do site no GitHub Pages (BASE_PATH). */
export function url(caminho = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const limpo = caminho.replace(/^\//, '');
  return `${base}/${limpo}`.replace(/\/$/, '') || '/';
}

export const ROTULO_FORMATO: Record<Formato, string> = {
  site: 'Site',
  'landing-page': 'Landing page',
  email: 'E-mail',
  newsletter: 'Newsletter',
  blog: 'Blog',
  'redes-sociais': 'Redes sociais',
  'central-de-ajuda': 'Central de ajuda',
};

/** Grupos usados nos filtros da página de trabalhos. */
export const GRUPOS = ['Sites', 'Blog', 'E-mail', 'Redes sociais', 'Central de ajuda'] as const;
export type Grupo = (typeof GRUPOS)[number];

export function grupoDe(formato: Formato): Grupo {
  switch (formato) {
    case 'site':
    case 'landing-page':
      return 'Sites';
    case 'email':
    case 'newsletter':
      return 'E-mail';
    case 'blog':
      return 'Blog';
    case 'redes-sociais':
      return 'Redes sociais';
    case 'central-de-ajuda':
      return 'Central de ajuda';
  }
}

/** Tipo de amostra desenhada quando o trabalho não tem imagem. */
export function tipoAmostra(formato: Formato): 'pagina' | 'email' | 'artigo' | 'post' | 'ajuda' {
  switch (formato) {
    case 'site':
    case 'landing-page':
      return 'pagina';
    case 'email':
    case 'newsletter':
      return 'email';
    case 'blog':
      return 'artigo';
    case 'redes-sociais':
      return 'post';
    case 'central-de-ajuda':
      return 'ajuda';
  }
}

export async function getTrabalhos(): Promise<Trabalho[]> {
  const todos = await getCollection('trabalhos');
  return todos.sort((a, b) => a.data.ordem - b.data.ordem || b.data.ano - a.data.ano);
}

export async function getPerfil() {
  const entrada = await getEntry('perfil', 'gabriella');
  if (!entrada) throw new Error('src/content/perfil.yaml precisa ter a chave "gabriella".');
  return entrada.data;
}
