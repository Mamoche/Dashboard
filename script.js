const accountDisplay = document.getElementById("Account");
const enterName = document.getElementById("enterName");
const appDisplay = document.getElementById("theApp");
const nameInput = document.getElementById("name");
const genderInput = document.getElementById("genderInput");
const greetings = document.getElementById("Greetings");
const clock = document.getElementById("clock");
const addTask = document.getElementById("addTask");
const todo = document.getElementById("todo");
const list = document.getElementById("list");
const resetBtn = document.getElementById("resetBtn");
const hideThings = document.getElementById("hideThings");
const resetWindow = document.getElementById("resetWindow");
const acceptReset = document.getElementById("acceptReset");
const cancelReset = document.getElementById("cancelReset");
//stored value
const storedUsername = localStorage.getItem("username");
const storedGender = localStorage.getItem("gender");
const storedListToDo = loadArray("listTodo");
let username;
let gender;
let time = new Date();
let listTodo = [];
loadDashBoard();
enterName.addEventListener("click", () => {
  username = nameInput.value.trim();
  gender = genderInput.value;
  if (username === "" || gender === "") {
    alert("You didn't enter the name or the gender");
    return;
  }
  accountDisplay.style.display = "none";
  appDisplay.style.display = "flex";
  displayTime();
  saveData();
  if (gender == "Male") {
    greetings.textContent = "Hello, Mr. " + username;
  } else if (gender == "Female") {
    greetings.textContent = "Hello, Misses " + username;
  } else {
    greetings.textContent = "Greetings my dear " + username;
  }
});

function displayTime() {
  setTimeout(function () {
    clock.textContent = `It's ${time.toLocaleTimeString()}`;
    time = new Date();
    displayTime();
  }, 1000);
}
addTask.addEventListener("click", () => {
  const task = todo.value.trim();
  if (task == "") {
    alert("The task is empty!");
    return;
  }
  listTodo.push(task);
   saveData();
  updateList();
});

function updateList() {
  list.innerHTML = "";
  listTodo.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
                    ${task}
                    <button class="delete-btn" data-index="${index}">x</button>
                `;
    list.appendChild(li);
  });
}
list.addEventListener("click", function (e) {
  if (e.target.classList.contains("delete-btn")) {
    const index = parseInt(e.target.getAttribute("data-index"));
    listTodo.splice(index, 1);
    saveData();
    updateList();
  }
});
//save things/ handle memory
function saveData() {
  localStorage.setItem("username", username);
  localStorage.setItem("gender", gender);
  localStorage.setItem("listTodo", JSON.stringify(listTodo));
}
function loadDashBoard() {
  const valid = (v) => v != null && v !== "" && v !== "undefined";
  if (valid(storedGender) && valid(storedUsername)) {   
    accountDisplay.style.display = "none";
    appDisplay.style.display = "flex";
    displayTime();
    listTodo = storedListToDo;
    updateList();
    username = storedUsername;
    gender = storedGender;
    if (storedGender === "Male") {
      greetings.textContent = "Hello, Mr. " + storedUsername;
    } else if (storedGender === "Female") {
      greetings.textContent = "Hello, Misses " + storedUsername;
    } else {
      greetings.textContent = "Greetings my dear " + storedUsername;
    }
  } else {
    accountDisplay.style.display = "flex";
    appDisplay.style.display = "none";
  }
}
function loadArray(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
//reset
resetBtn.addEventListener("click", ()=>{
  hideThings.style.display = "flex";
  resetWindow.style.display = "block";
  cancelReset.addEventListener("click", ()=>{
    hideThings.style.display = "none";
    resetWindow.style.display = "none";
  });
  acceptReset.addEventListener("click", ()=>{
    resetData();
  });
});
function resetData(){
  localStorage.clear();
  appDisplay.style.display = "none";
  hideThings.style.display = "none";
  resetWindow.style.display = "none";
  accountDisplay.style.display = "flex"
}
/*TODO:
1- system of name = true
2- clock = true
3- weather(API)
4- todo list = true
5- theme (custome)
6- Way of openning(custome)
7-memory
*/
/*
--All the bugs 
1- When you delete one element from the todo list all the element after it are also deleted = it's solved
2- It reset everything after a refresh = it was solved
 */
