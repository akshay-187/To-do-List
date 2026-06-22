const addBtn= document.getElementById("add-btn");
const addTask= document.getElementById("add-task");
const addList= document.getElementById("list");


function check(){
  if(addTask.value === ""){
    alert("please enter a value");
  }
  else{
    renderTask();
  }
}

function renderTask(){

  let newDiv= document.createElement('div');
  let taskCompleted= document.createElement('input');
  let li= document.createElement('li');
  let saveBtn= document.createElement('button');
  let editBtn= document.createElement('button');
  let delBtn= document.createElement('button');

  newDiv.className= "task-added";
  taskCompleted.type= "checkbox";
  li.textContent= `${addTask.value}`;
  li.contentEditable= "false";
  saveBtn.className= "save-btn";
  saveBtn.textContent= "SAVE";
  editBtn.className= "edit-btn";
  editBtn.textContent= "EDIT";
  delBtn.className= "delete-btn";
  delBtn.textContent= "DELETE";

  taskCompleted.addEventListener("change", () => {
    if(taskCompleted.checked){
      li.style.textDecoration = "line-through";
      li.contentEditable = "false";
    }
    else{
      li.style.textDecoration = "none";
    }
  });

  saveBtn.addEventListener("click" , () => {
    li.contentEditable= "false";
  })

  editBtn.addEventListener("click" , () => {
    li.contentEditable= "true";
  })

  delBtn.addEventListener("click" ,() => {
    newDiv.remove();
  })

  newDiv.appendChild(taskCompleted);
  newDiv.appendChild(li);
  newDiv.appendChild(saveBtn);
  newDiv.appendChild(editBtn);
  newDiv.appendChild(delBtn);
  addList.appendChild(newDiv);
  addTask.value= "";
}

addBtn.addEventListener("click" , () => {
  check();
})



