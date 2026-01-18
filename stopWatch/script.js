const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");
let secs  = 0;
let timer = null;
const timerElement = document.getElementById("timer");
renderTimer();
timerElement.textContent = `00:00:00`;
startBtn.addEventListener("click",()=>{

  timer =  setInterval(()=>{
secs++;
renderTimer();
    },1000);

});

stopBtn.addEventListener("click",()=>{
    clearInterval(timer);
    renderTimer();
});

resetBtn.addEventListener("click",()=>{
    clearInterval(timer);
    secs = 0;
    renderTimer();
});

function renderTimer(){
const hour = Math.floor(secs/3600);

const min = Math.floor((secs%3600)/60);

const sec= secs%60; 
timerElement.textContent = String(hour).padStart(2,`0`) +":"+
String(min).padStart(2,`0`) +":"+String(sec).padStart(2,`0`);
}


