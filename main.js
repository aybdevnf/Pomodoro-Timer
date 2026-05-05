const startBtn = document.querySelector('.start-btn');
const stopBtn = document.querySelector('.stop-btn');
const resetBtn = document.querySelector('.reset-btn');
const container = document.querySelector('.container');
const workOption = document.querySelector('.work-option');
const relaxOption = document.querySelector('.relax-option');
const minutesDisplay = document.querySelector('.minutes-display');
const secondsDisplay = document.querySelector('.seconds-display');
let currentMode = 'work';
let minutes = 25;
let seconds = 0;
let timer;
function startTimer(){
  timer = setInterval(() => {
    document.title = `Pomodoro - 
    ${minutes > 9 ? minutes : '0'+ minutes}:${seconds > 9 ? seconds : '0'+ seconds}`;
    if(seconds <= 0){
      seconds = 59;
      minutes--;
    } else {
      seconds--;
    }
    minutesDisplay.innerHTML = ( minutes > 9 ? minutes : '0'+ minutes);
    secondsDisplay.innerHTML = ( seconds > 9 ? seconds : '0'+ seconds);
    if(seconds === 0 && minutes === 0){
      if(currentMode == 'work'){
        container.classList.add('relax');
        minutes = 5;
        seconds = 0;
        currentMode = 'relax';
        updateDisplay();
      } else if(currentMode == 'relax'){
        container.classList.remove('relax');
        minutes = 25;
        seconds = 0;
        currentMode = 'work';
        updateDisplay();
      }
    }
  }, 1000);
  startBtn.disabled = true;
  stopBtn.disabled = false;
}
function stopTimer(){
  clearInterval(timer);
  startBtn.disabled = false;
  stopBtn.disabled = true;
}
startBtn.addEventListener('click',startTimer);
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click',resetTimer);

function updateDisplay(){
  minutesDisplay.innerHTML = ( minutes > 9 ? minutes : '0'+ minutes);
  secondsDisplay.innerHTML = ( seconds > 9 ? seconds : '0'+ seconds);
}
function resetTimer(){
  if(currentMode == 'work'){
    minutes = 25;
    seconds = 0;
  } else if(currentMode == 'relax'){
    minutes = 5;
    seconds = 0;
  }
  updateDisplay();
}
function changeChoice(choice){
  document.querySelectorAll('.option').forEach(option => {
    if(option.classList.contains('choiced')){
      option.classList.remove('choiced');
    }
  });
  currentMode = choice;
  updateDisplay();
}

workOption.addEventListener('click',(e)=>{
  changeChoice('work'); 
  resetTimer();
  e.target.classList.add('choiced');
  container.classList.remove('relax');
});
relaxOption.addEventListener('click',(e)=>{
  changeChoice('relax');
  resetTimer();
  e.target.classList.add('choiced');
  container.classList.add('relax');
})