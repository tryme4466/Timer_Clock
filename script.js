const textArea = document.querySelector("#text-area")
const start = document.querySelector("#start")
const pause = document.querySelector("#pause")
const reset = document.querySelector("#reset")


let msec = 0;
let sec = 0;
let min = 0;
let intervalId = null;


start.addEventListener("click",()=>{
   if(intervalId !== null){
      clearInterval(intervalId);
   }
   intervalId =  setInterval(startTimer, 10);
})


pause.addEventListener("click",()=>{
      clearInterval(intervalId);

})


reset.addEventListener("click",()=>{
      clearInterval(intervalId);
      textArea.innerHTML = `00 : 00 : 00`

})
function startTimer(){
   msec++;
   if(msec == 100){
      msec = 0;
      sec++;
      if(sec == 60){
         sec = 0;
         min++;
         }
         }

         let msecString = msec < 10 ? `0${msec}` : msec;
         let secString = sec < 10 ? `0${sec}` : sec;
         let mintString = min < 10 ? `0${min}` : min;
         textArea.innerHTML = `${mintString} : ${secString} : ${msecString}`
}

