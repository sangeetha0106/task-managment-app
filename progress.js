const health = JSON.parse(localStorage.getItem("healthTasks")) || [];
const work = JSON.parse(localStorage.getItem("workTasks")) || [];
const study = JSON.parse(localStorage.getItem("studyTasks")) || [];

const healthCompleted =
health.filter(task=>task.completed).length;

const workCompleted =
work.filter(task=>task.completed).length;

const studyCompleted =
study.filter(task=>task.completed).length;

const ctx = document.getElementById("progressChart");

new Chart(ctx,{

  type:"bar",

  data:{

    labels:["Health","Work","Study"],

    datasets:[{

      label:"Completed Tasks",

      data:[
        healthCompleted,
        workCompleted,
        studyCompleted
      ],

      borderRadius:15

    }]

  },

  options:{

    responsive:true,

    scales:{

      y:{
        beginAtZero:true
      }

    }

  }

});