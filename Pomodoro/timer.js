let clock=document.querySelector("#clock-content");
let play=document.querySelector("#play")
let pause=document.querySelector("#pause")
let reset=document.querySelector("#reset")
let pomodoro=document.querySelector("#pomodoro")
let shortBreak=document.querySelector("#short-break")
let longBreak=document.querySelector("#long-break")
let clockContent=document.querySelector("#clock-content")

let interval,mode="pomodoro",breakmode="short"; //mode=>current whats gng and breakmode=>type of break
let resettime=1;
let busyminutes=1;
let busyseconds=0;
let timeleft;
let shortbreaktime,longbreaktime;

const playTimer=()=>{
   if (interval) return; 
   interval=setInterval(()=>{
      if(busyminutes===0 && busyseconds===0){
         pauseTimer();
         workDone();
         return;
      }
   if(busyseconds===0){
      busyseconds=59;
      busyminutes--;
   }else{
      busyseconds--;
   }
   clockUpdate(busyminutes,busyseconds);
   },1000)
}

const workDone=()=>{
   alert("Break Starts")
   if(breakmode==="short"){
      document.body.style.backgroundColor = "purple";
      shortBreakTimer();
   }else if(breakmode==="long"){
      document.body.style.backgroundColor = "yellow";
      longBreakTimer();
   }
   
}
const pauseTimer=()=>{
   clearInterval(interval);
   interval=null;
}

const resetTimer = () => {
  pauseTimer();
  busyminutes = resettime;
  busyseconds = 0;
  clockUpdate(busyminutes,busyseconds);
}

const shortBreakTimer=()=>{ 
   resettime=5; //reset time and then call resetTimer()
   mode="short"
   resetTimer();
   playTimer();
   // busyminutes = 5;
   // busyseconds = 0;
   // clockUpdate(busyminutes,busyseconds);
}
const longBreakTimer=()=>{
   resettime=15;
   mode="long"
   resetTimer();
   playTimer();
   // busyminutes = 15;
   // busyseconds = 0;
   // clockUpdate(busyminutes,busyseconds);
}
const pomodoroTimer=()=>{
   resettime=1;
   mode="pomodoro"
   resetTimer();
   // busyminutes = 25;
   // busyseconds = 0;
   // clockUpdate(busyminutes,busyseconds);
}

const clockUpdate=(minutes,seconds)=>{
   let m=minutes.toString().padStart(2, "0");
   let s=seconds.toString().padStart(2, "0");
   clockContent.innerText = `${m}:${s}`;
}
play.addEventListener("click",playTimer);

pause.addEventListener("click",pauseTimer);

reset.addEventListener("click",resetTimer);

pomodoro.addEventListener("click",() => {
   longBreak.classList.remove("active");
   shortBreak.classList.remove("active");
   pomodoro.classList.add("active")
   mode = "pomodoro"; 
   pomodoroTimer();
   });

shortBreak.addEventListener("click",() => {
   longBreak.classList.remove("active");
   pomodoro.classList.remove("active")
   shortBreak.classList.add("active");
   breakmode = "short"; 
   });

longBreak.addEventListener("click",() => {
   shortBreak.classList.remove("active");
   pomodoro.classList.remove("active")
   longBreak.classList.add("active");
   breakmode = "long"; 
});  