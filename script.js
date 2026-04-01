// variável que armazena o estado atual do jogador, que pode ser "idle", "jump", "fall", "run", etc. Este estado é usado para determinar qual animação do sprite deve ser exibida no canvas. O valor inicial é "run", mas ele pode ser alterado pelo usuário através de um dropdown (select) no HTML, que dispara um evento de mudança (change) para atualizar o estado do jogador.
let playerState = "run";

// Obtém o elemento dropdown (select) do HTML usando seu ID "animations" e adiciona um ouvinte de evento para detectar quando o valor selecionado muda. Quando o usuário seleciona uma nova opção no dropdown, a função de callback é executada, atualizando a variável playerState com o novo valor selecionado, o que por sua vez altera a animação do sprite exibida no canvas.
const dropdown = document.getElementById("animations");

// Adiciona um ouvinte de evento para o evento "change" no dropdown. Quando o usuário seleciona uma nova opção, a função de callback é executada, atualizando a variável playerState com o valor selecionado (e.target.value), que corresponde ao nome da animação do sprite que deve ser exibida.
dropdown.addEventListener("change", function (e) {
  playerState = e.target.value;
});

// Obtém o elemento canvas do HTML usando seu ID "canvas1" e armazena a referência em uma variável chamada canvas. Em seguida, obtém o contexto de renderização 2D do canvas usando o método getContext("2d") e armazena essa referência em uma variável chamada ctx. O contexto 2D é usado para desenhar gráficos, imagens e animações no canvas.
const canvas = document.getElementById("canvas1");

// O método getContext("2d") é usado para obter o contexto de renderização 2D do canvas, que é um objeto que fornece métodos e propriedades para desenhar gráficos, imagens e animações no canvas. O contexto 2D é essencial para manipular o conteúdo do canvas e criar as animações desejadas.
const ctx = canvas.getContext("2d");

// Define as constantes CANVAS_WIDTH e CANVAS_HEIGHT para armazenar as dimensões do canvas. O valor de CANVAS_WIDTH é definido como 600 pixels, e o valor de CANVAS_HEIGHT também é definido como 600 pixels. Além disso, o código atribui essas dimensões ao canvas usando a sintaxe de atribuição encadeada, onde canvas.width é definido como 600 e canvas.height é definido como 600. Isso garante que o canvas tenha as dimensões corretas para exibir as animações dos sprites.
const CANVAS_WIDTH = (canvas.width = 600);
const CANVAS_HEIGHT = (canvas.height = 600);

// Cria um novo objeto Image e armazena a referência em uma variável chamada playerImage. Em seguida, define a propriedade src do playerImage para "shadow_dog.png", que é o caminho para a imagem do sprite que será usada na animação. Isso carrega a imagem do sprite para que ela possa ser desenhada no canvas durante a animação.
const playerImage = new Image();
playerImage.src = "shadow_dog.png";

// sprite tem 6876px de largura com 12 colunas = 573px
const spriteWidth = 575; 

// sprite tem 5230px de altura com 10 linhas = 523px
const spriteHeight = 523;

// gameFrame é uma variável que pode ser usada para controlar a velocidade da animação. Por exemplo, você pode incrementar gameFrame a cada frame e só atualizar frameX e frameY quando gameFrame atingir um certo valor, criando assim uma animação mais lenta ou mais rápida dependendo do valor escolhido.
let gameFrame = 0;

// Este valor determina quantos frames do jogo devem passar antes de atualizar a animação do sprite. Quanto maior o valor, mais lenta será a animação, pois o sprite só mudará de frame a cada 'staggerFrames' frames do jogo.
const staggerFrames = 5;

//
const spriteAnimations = [];

// Mapa de estados de animação, onde cada estado tem um nome e um número de frames. Isso pode ser usado para organizar diferentes animações (como "idle", "jump", "run", etc.) e facilitar a troca entre elas.
const animationsStates = [
  {
    name: "idle",
    frames: 7,
  },
  {
    name: "jump",
    frames: 7,
  },
  {
    name: "fall",
    frames: 7,
  },
  {
    name: "run",
    frames: 9,
  },
  {
    name: "dizzy",
    frames: 11,
  },
  {
    name: "sit",
    frames: 5,
  },
  {
    name: "roll",
    frames: 7,
  },
  {
    name: "bite",
    frames: 7,
  },
  {
    name: "ko",
    frames: 12,
  },
  {
    name: "getHit",
    frames: 4,
  },
];

// Cria um mapa de animações para cada estado
animationsStates.forEach((state, index) => {
  let frames = {
    loc: [],
  };

  // Calcula a posição de cada frame da animação para o estado atual e armazena essas posições em um array dentro do objeto frames. A posição de cada frame é calculada com base na largura e altura do sprite, bem como no índice do estado atual. O loop interno percorre o número de frames para o estado atual e calcula a posição x e y de cada frame, armazenando essas posições em um array chamado loc dentro do objeto frames.
  for (let j = 0; j < state.frames; j++) {
    let positionX = j * spriteWidth;
    let positionY = index * spriteHeight;
    frames.loc.push({ x: positionX, y: positionY });
  }

  spriteAnimations[state.name] = frames;
});

function animate() {
  // Limpa o canvas a cada frame para evitar que as imagens se sobreponham e criem um efeito de "rastro" ou "ghosting". Isso é feito usando o método clearRect, que limpa uma área retangular do canvas. Neste caso, estamos limpando toda a área do canvas, começando do ponto (0, 0) até a largura e altura total do canvas.
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // Calcula a posição do frame atual da animação com base no gameFrame e no staggerFrames. A expressão Math.floor(gameFrame / staggerFrames) divide o número total de frames do jogo pelo número de frames que queremos esperar antes de atualizar a animação, resultando em um número inteiro que representa o frame atual da animação. O operador módulo (%) é usado para garantir que a posição do frame volte ao início da animação após atingir o último frame, criando um loop contínuo.
  let position =
    Math.floor(gameFrame / staggerFrames) % spriteAnimations[playerState].loc.length;

  // Calcula a posição horizontal do frame atual da animação multiplicando a largura do sprite pelo número do frame atual. Isso nos dá a coordenada x da parte da imagem que queremos desenhar no canvas.
  let frameX = spriteWidth * position;
  let frameY = spriteAnimations[playerState].loc[position].y;
  /*
  Desenhar a imagem no canvas usando o método drawImage, que tem várias sobrecargas. A sobrecarga que estamos usando aqui é a que permite desenhar uma parte específica da imagem (definida por sx, sy, sw, sh) em uma posição específica no canvas (definida por dx, dy) com um tamanho específico (definido por dw, dh).

  ARGUMENTOS:
    image source, source x, source y, source width, source height, destination x, destination y, destination width, destination height

  FUNÇÃO:
    ctx.drawImage(image, sx, sy, sw, sh, dx, dy, dw, dh);
  */
  ctx.drawImage(
    playerImage,
    frameX,
    frameY,
    spriteWidth,
    spriteHeight,
    0,
    0,
    spriteWidth,
    spriteHeight,
  );

  gameFrame++;

  // requestAnimationFrame é um método que informa ao navegador que você deseja realizar uma animação e solicita que o navegador chame uma função específica para atualizar a animação antes da próxima repintura. Ele é mais eficiente do que usar setTimeout ou setInterval para criar animações, pois é otimizado para funcionar com a taxa de atualização do navegador, resultando em animações mais suaves e melhor desempenho.
  requestAnimationFrame(animate);
}

animate();
