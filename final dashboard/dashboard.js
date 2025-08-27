let taskList = document.querySelector(".task-list");
let addTaskBtn = document.getElementById("task-btn");


let studyGoal = 0;   
let studyDone = 0;  


function progress(circleId, done, goal) {
  let percent = goal > 0 ? Math.min((done / goal) * 100, 100) : 0;

  let circle = document.getElementById(circleId);
  circle.style.background = `conic-gradient(
    #4caf50 ${percent}%,
    #e0e0e0 ${percent}% 100%
  )`;

  document.getElementById("study-update").innerText = `${percent.toFixed(0)}% work done`;
}

//Total Goal
function calculateTotalGoal() {
  let totalHours = document.querySelectorAll(".task-list input[type='number']");
  let total = 0;
  totalHours.forEach(input => {      
    total += Number(input.value) || 0; //to ensure that hours entered is a number and if not it will be added as 0 (NaN || 0 =>0)
  });
  studyGoal = total;
  progress("study-circle", studyDone, studyGoal);
}

//Done
function attachDoneEvent(done) {
  done.addEventListener("click", (e) => {
    let parent = e.target.parentElement; //parent is input-field
    let taskName = parent.querySelector("input[type='text']").value;
    let hoursInput = parent.querySelector("input[type='number']");
    let hours = Number(hoursInput.value);
    
    let setGoal=Number(document.querySelector("#study-goal").value) || 1; //if not entered its always 1 so to avoid further division error by 0

    if (taskName.trim() !== "" && hours > 0) {
      studyDone += hours;
      calculateTotalGoal();  //recalculate hours when new task added

      let today = new Date().getDay();
      if (!(document.querySelector("#study-goal").value) || Number(document.querySelector("#study-goal").value) <= 0) {
      alert("Please set a valid study goal first!");
      return;
      }
      let percent = (hours / setGoal) * 100;
      weeklyData[today] = Math.min(weeklyData[today] + percent, 100);  //not exceed 100% and +percent to add new progress in existing value
      weeklyChart.update();
      document.querySelector("#motivation").innerText="You can do it !!"

      parent.querySelector("input[type='text']").disabled = true; //work done then disable
      hoursInput.disabled = true;
      e.target.disabled = true;
    }
  });}

//Adding task box to list when add task is clicked
addTaskBtn.addEventListener("click", () => {
  let newTask = document.createElement("div"); //create new div for task box
  newTask.classList.add("input-field"); 
  newTask.innerHTML = `
    <input type="text" placeholder="Task Name">
    <input type="number" placeholder="Hours">
    <button class="done bg-color">Done</button>
  `;

  // to make sure task box is added above Add Task button
  taskList.insertBefore(newTask, addTaskBtn);

  let hoursInput = newTask.querySelector("input[type='number']");
  hoursInput.addEventListener("input", calculateTotalGoal); // calculate goal as soon as hours is input in box

  attachDoneEvent(newTask.querySelector("button")); // add logic of done button to newly added button
});



document.querySelectorAll(".task-list .input-field").forEach(task => {
  let btn = task.querySelector("button");
  let hoursInput = task.querySelector("input[type='number']");

  if (btn) attachDoneEvent(btn);
  if (hoursInput) hoursInput.addEventListener("input", calculateTotalGoal);
});

// Initialize pie-chart as empty
progress("study-circle", studyDone, studyGoal);

let resetTasksBtn = document.getElementById("reset-tasks");
resetTasksBtn.addEventListener("click", () => {
    if(confirm("Are you sure you want to reset all tasks?")) {
        document.querySelectorAll(".task-list .input-field").forEach(task => task.remove());
        studyGoal = 0;
        studyDone = 0;
        document.querySelector("#study-goal").value = "";
        progress("study-circle", studyDone, studyGoal); //Reset pie-chart
    }
});

const sleepGoalInput = document.getElementById("sleep-goal");

function updateSleep(hours) {
  let today = new Date().getDay();
  sleepData[today] = hours; 
  sleepChart.update();
}

sleepGoalInput.addEventListener("input", () => {
  let hours = Number(sleepGoalInput.value);
  if (hours > 0) {
    updateSleep(hours);
  }
});

let weeklyData = [0, 0, 0, 0, 0, 0, 0]; // store study hours per day, Sunday->Saturday


const ctx = document.getElementById('weekly-chart');

  var weeklyChart=new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday','Saturday'],
      datasets: [{
        label: '% Progress',
        data: weeklyData,
        borderWidth: 1,
        backgroundColor:"#78c8bc",
      }]
    },
    options: {
    scales: {
    y: {
      beginAtZero: true,
      max: 100,   
      ticks: {
        callback: function(value) {
          return value + "%"; // Show % symbol
        }
    }
  },
    x:{
      ticks:{
        font:{
          size:10,
          weight: 'bold'
        }
      }
    }
  },
  plugins: {
    tooltip: {
      enabled: true,              
      backgroundColor: "#b4eee5ff",
      titleColor: "#000000ff",       
      bodyColor: "#000000ff",   
      callbacks: {
          label: function(context) {
            return context.parsed.y + "%"; // tooltip also shows %
          }
        }       
    }
  },
  animation:{
    duration:1000,
    easing:"easeInOut",
  }
}

  });

// Sleep Line Chart

let sleepData = [0, 0, 0, 0, 0, 0, 0];

const sleepTarget = 7;
let sleepTargetData = new Array(7).fill(sleepTarget);

const sleepCtx = document.getElementById("sleep-chart");

let sleepChart = new Chart(sleepCtx, {
  type: "line",
  data: {
    labels: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    datasets: [
      {
        label: "Sleep Hours",
        data: sleepData,
        borderColor: "#4a90e2",
        backgroundColor: "rgba(74, 144, 226, 0.2)",
        tension: 0.4, 
        fill: true,
      },
      {
        label: "Target Sleep (7 hrs)",
        data: sleepTargetData,
        borderColor: "#ff5c5c",
        borderDash: [5, 5], // dashed line
        pointRadius: 0,     // no dots
        fill: false,
      }
    ],
  },
  options: {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
        suggestedMax: 10,
        ticks: {
          callback: function(value) {
            return value + " hrs"; 
          }
        }
      }
    },
    plugins: {
      tooltip: {
        callbacks: {
          label: function(context) {
            return context.parsed.y + " hrs"; 
          }
        }
      }
    }
  }
});

