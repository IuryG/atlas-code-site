# Atlas Code — Página de Vendas

Landing page de vendas para um curso de criação de sites com IA. **Peça conceitual de portfólio.**

**No ar:** https://atlas-code-indol.vercel.app

![Atlas Code](docs/captura.jpg)

> ### ⚠️ Os dados desta página são fictícios
>
> Depoimentos, nomes, cidades, nota de avaliação (4,9), número de alunos, quantidade de vagas, mentores e valores do stack foram **criados para a demonstração**. Nada aqui é resultado real de aluno, e o curso não existe como produto.
>
> O CNPJ está mascarado (`00.000.000/0001-00`) de propósito — um número inventado poderia colidir com uma empresa real.
>
> Se esta página for usada como base para uma LP de verdade, **todo dado concreto precisa ser substituído por informação verificável.**

---

## O que é

Um canvas de design com dois artboards da mesma página — a versão desktop (1440) e a mobile (390). É o **mesmo arquivo** em larguras diferentes: a responsividade é o que separa os dois, não um layout paralelo.

| Arquivo | O que é |
|---|---|
| `Main.dc.html` | A página. Artboard de 1440. |
| `Mobile.dc.html` | A mesma página, artboard de 390. |
| `canvas.json` | Posição dos quadros, notas e vista de abertura. |
| `direcoes/` | As duas direções visuais descartadas, preservadas. |
| `build-site.mjs` | Gera `dist/` a partir do `Main.dc.html`. |
| `dist/` | O site publicável. É ele que vai pro ar. |

Cada `.dc.html` é autocontido: HTML, CSS e JS num arquivo só, sem dependência externa além das fontes do Google. Roda dentro de um iframe sem saída de rede, então nada de CDN.

## Direção visual

Paleta escura, ardósia com laranja-sinal.

| Papel | Cor |
|---|---|
| Fundo | `#0E1116` |
| Faixa alternada | `#141820` |
| Painel elevado | `#1B2029` |
| Rodapé | `#090B0E` |
| Texto | `#E8ECF2` / `#B4BDC9` / `#8590A0` |
| Fios | `#242B35` / `#333C48` |
| Acento | `#FF7A3D` |

Tipografia: **Archivo** 800 nos títulos, **Newsreader** no corpo, **IBM Plex Mono** só nos valores em R$.

Duas decisões que não são óbvias:

- **O botão de acento leva texto escuro.** Laranja vivo com texto claro dá 2,4:1 — ilegível.
- **No escuro, o degrau entre fundos praticamente some** (1,16:1). Quem separa os blocos pesados é o fio de cabelo, não o preenchimento.

Contraste conferido no render, não no papel: **184 elementos de texto, zero abaixo do mínimo WCAG AA**, menor razão 5,05:1.

## Movimento

Uma ideia material: **linhas sendo traçadas.**

- **Hero** — o título chega como ruído de glifos monoespaçados e se resolve caractere a caractere em ~1,15s. O `<h1>` real nunca sai do DOM; o canvas é decorativo e some ao terminar.
- **A mente** — uma esfera de ~250 nós ligados por cordas finas gira devagar atrás do título, e acompanha o cursor com amortecimento. De tempos em tempos um sinal laranja percorre uma corda. Para de girar quando sai da tela ou a aba fica oculta.
- **Entrada** — 64 elementos revelados conforme a página desce, em 5 gramáticas: títulos por máscara, itens de dor por varredura lateral, listas escalonadas, marcas de seção traçadas, o visto da garantia desenhado.
- **Contadores** — as métricas contam do zero ao entrar na tela.
- **A pilha da oferta** imprime como recibo, linha a linha, fechando em régua dupla.

Tudo por `IntersectionObserver`, **não** por `animation-timeline` — funciona mesmo sem scrollport. Há uma rede de segurança: se o observador nunca disparar, tudo é revelado à força em 3,5s. Nenhum elemento pode ficar invisível.

Sem JS ou com `prefers-reduced-motion`, nada se esconde: a página nasce inteira.

## Como abrir

Os `.dc.html` são artboards de um canvas de design e esperam o runtime do editor.

**A animação depende de rolagem.** Num quadro renderizado inteiro, sem rolar, a página congela no primeiro instante.

## O site

O `Main.dc.html` é a fonte da verdade; o site que vai pro ar é **gerado** a
partir dele. Editou o artboard, rode:

```bash
node build-site.mjs
```

O que o build resolve, que o canvas resolvia sozinho:

- **Desembrulho** — o `<helmet>` vira `<head>`, o `support.js` sai, e
  `{{accent}}` recebe o `#FF7A3D` que era o default do prop de tema.
- **A lógica de movimento** — dentro do canvas ela é uma `class Component
  extends DCLogic`, instanciada pelo editor. Desta classe a página só usa
  `this.props`; o resto é DOM puro. Então o build a acompanha de um `DCLogic`
  mínimo e chama `componentDidMount()` quando o documento está pronto.
- **`<meta name="viewport">`**, que o artboard não tinha por não precisar.
- **Título, descrição e Open Graph.**
- **A faixa de aviso no topo**, dizendo que o curso não existe e que os números
  são fictícios. Dentro do canvas isso estava claro pelo contexto e por este
  README; num link público, não estava em lugar nenhum.

Conferido em 1440, 1100, 768 e 375 — sem rolagem lateral, e os 64 elementos de
entrada chegam visíveis em todas.

## No ar

<https://atlas-code-visual-atlas.vercel.app> — deploy a cada push na `main`.

## Licença

Peça de portfólio. Sem licença de uso definida.
