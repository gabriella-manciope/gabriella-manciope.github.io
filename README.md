# Portfolio da Gabriella

Site estático feito com [Astro](https://astro.build), publicado no GitHub Pages.

## Rodar no computador

```
npm install
npm run dev
```

O site abre em http://localhost:4321.

## Onde fica o conteúdo

Todo o texto está em `src/content/`. Não é preciso mexer em código para trocar o conteúdo.

- `perfil.yaml`: nome, contatos, textos da home, da página Sobre mim e do briefing.
- `ideias.yaml`: os exemplos da seção "Escolha uma ideia" da home.
- `trabalhos/`: um arquivo `.md` por trabalho. Para adicionar um trabalho, copie um arquivo existente, troque o nome e edite os campos.

Campos de cada trabalho (entre os `---` no topo do arquivo):

| Campo | O que é |
|---|---|
| `titulo`, `cliente`, `ano` | O básico. |
| `formato` | `site`, `landing-page`, `email`, `newsletter`, `blog`, `redes-sociais` ou `central-de-ajuda`. |
| `ordem` | Posição na lista. Menor aparece primeiro. |
| `destaque` | `true` para aparecer na home. |
| `tamanho` | `grande`, `medio` ou `pequeno`, a largura na grade de trabalhos. |
| `pedido`, `entrega`, `resultado` | O resumo do case. `resultado` é opcional. |
| `imagem` | Opcional. Caminho de uma imagem na mesma pasta (ex.: `./print-site.png`). Sem imagem, o site desenha a amostra. |
| `amostra` | Textos usados para desenhar a amostra: `endereco`, `titulo`, `subtitulo`, `texto`, `botao`. |
| `revisoes` | Opcional. Lista de trechos com `antes`, `depois` e `motivo`. |

Abaixo do segundo `---` vem o texto do case, em Markdown.

Se faltar um campo obrigatório ou um valor estiver errado, o build avisa qual arquivo e qual campo.

## Publicar

O workflow em `.github/workflows/deploy.yml` publica a cada push na branch `main`. No GitHub, ative em Settings > Pages > Source: GitHub Actions.

## Textura de ruído

`src/assets/ruido.png` é gerado por `node scripts/gerar-ruido.mjs`.
