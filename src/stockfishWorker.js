import stockfishFactory from 'stockfish/src/stockfish-nnue-16-single.js';

let stockfish = null;

const initStockfish = async () => {
  stockfish = await stockfishFactory();

  stockfish.addMessageListener((line) => {
    postMessage(line);
  });
};

onmessage = function (event) {
  if (!stockfish) {
    initStockfish();
    return;
  }
  stockfish.postMessage(event.data);
};
