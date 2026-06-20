const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
localStorage.setItem("tasks",JSON.stringify(tasks));
}

function renderTasks(filter="all"){

taskList.innerHTML="";

let filteredTasks=tasks;

if(filter==="active"){
filteredTasks=tasks.filter(task=>!task.completed);
}

if(filter==="completed"){
filteredTasks=tasks.filter(task=>task.completed);
}

filteredTasks.forEach(task=>{

const li=document.createElement("li");

li.innerHTML=`
<span class="${task.completed ? 'completed' : ''}">
${task.text}
</span>

<div class="actions">

<button class="done" data-id="${task.id}">
✓
</button>

<button class="edit" data-id="${task.id}">
Edit
</button>

<button class="delete" data-id="${task.id}">
Delete
</button>

</div>
`;

taskList.appendChild(li);

});
}

addBtn.addEventListener("click",()=>{

const text=taskInput.value.trim();

if(!text) return;

tasks.push({
id:Date.now(),
text:text,
completed:false
});

saveTasks();
renderTasks();

taskInput.value="";
});

taskList.addEventListener("click",(e)=>{

const id=Number(e.target.dataset.id);

if(e.target.classList.contains("delete")){

tasks=tasks.filter(task=>task.id!==id);

}

if(e.target.classList.contains("done")){

tasks=tasks.map(task=>{

if(task.id===id){
task.completed=!task.completed;
}

return task;
});

}

if(e.target.classList.contains("edit")){

const task=tasks.find(t=>t.id===id);

const updated=prompt("Edit Task",task.text);

if(updated){

task.text=updated;

}
}

saveTasks();
renderTasks(document.querySelector(".filter.active").dataset.filter);

});

document.querySelectorAll(".filter").forEach(btn=>{

btn.addEventListener("click",()=>{

document.querySelectorAll(".filter")
.forEach(b=>b.classList.remove("active"));

btn.classList.add("active");

renderTasks(btn.dataset.filter);

});

});

renderTasks();