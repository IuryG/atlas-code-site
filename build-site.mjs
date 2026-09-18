// Gera o site publicável a partir do artboard do canvas.
// O Main.dc.html continua sendo a fonte da verdade; isto aqui é só a saída
// para o navegador — e para a Vercel.
// Rodar:  node build-site.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const SRC = new URL('./', import.meta.url);
const OUT = new URL('./dist/', import.meta.url);
mkdirSync(OUT, { recursive: true });

const ACCENT = '#FF7A3D'; // o default do prop de tema do artboard

const TITULO = 'Atlas Code — Do zero ao seu primeiro site no ar em 7 dias';
const DESCRICAO =
  'Landing page de vendas para um curso de criação de sites com IA. ' +
  'Peça conceitual de portfólio — o curso não existe e os dados são fictícios.';

/* --------------------------------------------------------------------------
   Desembrulho do artboard.
   No canvas, o runtime do editor injeta o <helmet> no <head>, resolve os
   valores de template ({{accent}}) e instancia a classe Component. Fora do
   canvas nada disso existe: a página vira HTML comum e a classe ganha um
   DCLogic mínimo, com os dois métodos de ciclo de vida que ela usa.
   -------------------------------------------------------------------------- */
function unwrap(file) {
  const raw = readFileSync(new URL(file, SRC), 'utf8');
  const helmet = raw.match(/<helmet>([\s\S]*?)<\/helmet>/)[1];
  const body = raw.split('</helmet>')[1].split('</x-dc>')[0];
  const logic = raw.match(/<script data-dc-script[^>]*>([\s\S]*?)<\/script>/);
  return {
    helmet: helmet.trim(),
    body: body.trim().split('{{accent}}').join(ACCENT),
    logic: logic ? logic[1].trim() : ''
  };
}

/* O DCLogic do canvas é grande; desta classe a lógica da página só usa
   `this.props`. O resto é DOM puro, então o arremedo abaixo basta. */
const RUNTIME = (logic) => `<script>
(function () {
  class DCLogic {
    constructor(props) { this.props = props || {}; }
  }

${logic.split('\n').map((l) => (l ? '  ' + l : l)).join('\n')}

  var pagina = new Component({ accent: ${JSON.stringify(ACCENT)} });
  var montar = function () { pagina.componentDidMount(); };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', montar);
  } else {
    montar();
  }
  // A página inteira é um componente só: quando ela sai, o navegador sai junto.
  // O desmonte existe para o caso de bfcache, que devolve a aba sem recarregar.
  addEventListener('pagehide', function () { pagina.componentWillUnmount(); });
})();
</script>`;

/* --------------------------------------------------------------------------
   Aviso de peça conceitual.
   Depoimentos, nota de avaliação, número de alunos, vagas e valores da página
   foram inventados para a demonstração, e o curso não existe como produto.
   Dentro do canvas isso estava claro pelo contexto e pelo README; num link
   público, não está. O aviso entra antes da primeira dobra.
   -------------------------------------------------------------------------- */
const AVISO_CSS = `
  .demo-flag { position: relative; z-index: 90; display: flex; align-items: center;
    justify-content: center; gap: 10px; flex-wrap: wrap; padding: 10px 20px;
    background: #141820; border-bottom: 1px solid #242B35;
    font-family: 'Archivo', system-ui, sans-serif; font-size: 12.5px;
    line-height: 1.5; color: #8590A0; text-align: center; }
  .demo-flag strong { color: ${ACCENT}; font-weight: 700; font-size: 11px;
    letter-spacing: 0.12em; text-transform: uppercase; }
`;

const AVISO_HTML = `<div class="demo-flag" role="note">
  <strong>Pe&ccedil;a de portf&oacute;lio</strong>
  <span>O curso Atlas Code n&atilde;o existe. Depoimentos, nota, n&uacute;mero de alunos, vagas e valores s&atilde;o fict&iacute;cios &mdash; esta p&aacute;gina demonstra o trabalho de design, n&atilde;o uma oferta.</span>
</div>`;

const { helmet, body, logic } = unwrap('Main.dc.html');

const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${TITULO}</title>
<meta name="description" content="${DESCRICAO}">
<meta property="og:title" content="${TITULO}">
<meta property="og:description" content="${DESCRICAO}">
<meta property="og:type" content="website">
${helmet}
<style>${AVISO_CSS}</style>
</head>
<body>
${AVISO_HTML}
${body}
${RUNTIME(logic)}
</body>
</html>
`;

writeFileSync(new URL('index.html', OUT), html);
console.log('dist/ gerado: index.html');
