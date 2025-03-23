let running = false;
//util para rodar em brackground sem atrapalhar a interface e reiniciar o estado ao sair da tela
self.onmessage = function (event) {
  if (running) return;

  running = true;

  const state  = event.data;
  const {activeTask, secondsRemaining} = state;

  const endDate = activeTask.startDate + secondsRemaining * 1000;
 
  function tick(){
    const now = Date.now();
    countDownSeconds = Math.ceil((endDate - now)/1000);

    self.postMessage(countDownSeconds);
  
    setTimeout(tick,1000);
  }
 
  tick();
}