let alltaskdata= {};

//main and section selector//
let todo = document.querySelector("#todo");
let progress = document.querySelector("#progress");
let done = document.querySelector("#done");
let draginfo = null;

//tast button selector//
let deletebutton = document.querySelector(".deletebutton");
let addtaskbutton = document.querySelector(".addtaskbutton");
let addbutton = document.querySelector(".addbutton");
let bg = document.querySelector(".bg");
let cancelbutton = document.querySelector(".cancelbutton");
let threecolumns = [todo,progress,done];




if (localStorage.getItem("task")) {
    let data = JSON.parse(localStorage.getItem("task"));

    for (const col in data) {
        let singlecolumn = document.querySelector(`#${col}`);

        data[col].forEach(taskObj => {

            let div = document.createElement("div");
            div.classList.add("task");
            div.setAttribute("draggable", "true");

            div.innerHTML = `
                <h2 class="h2">${taskObj.title}</h2>
                <p class="p">${taskObj.discription}</p>
                <button class="deleteBtn">Delete</button>
            `;

            singlecolumn.appendChild(div);

            // Drag event
            div.addEventListener("dragstart", function () {
                draginfo = div;
            });
        });
    }

    // Update counts for all columns
    threecolumns.forEach(col => {
        let count = col.querySelector(".count");
        count.textContent = col.querySelectorAll(".task").length;
    });
}


function addHover(cln){
    cln.addEventListener("dragover",function(e){
        e.preventDefault();
        cln.classList.add("column-hover");
    });

    cln.addEventListener("dragleave",function(e){
        e.preventDefault();
        cln.classList.remove("column-hover");
    });

    cln.addEventListener("drop", function(e){
        cln.classList.remove("column-hover");
        cln.appendChild(draginfo);

        threecolumns.forEach(col =>{
            let alltasks= col.querySelectorAll(".task");
            let count = col.querySelector(".count");

            alltaskdata[col.id] = Array.from(alltasks).map(t =>{
                return{
                    title: t.querySelector(".h2").innerHTML,
                    discription : t.querySelector(".p").innerHTML
                }
            })
            localStorage.setItem("task",JSON.stringify(alltaskdata));
            count.textContent= alltasks.length;
        });
    });
}
addHover(todo);
addHover(progress);
addHover(done);


deletebutton.addEventListener("click",function(){
    addtaskbutton.classList.add("magic");
});



bg.addEventListener("click",function(){
    addtaskbutton.classList.remove("magic")
});

cancelbutton.addEventListener("click",function(){
    addtaskbutton.classList.remove("magic")
});

addbutton.addEventListener("click",function(){
    
    let title = document.querySelector(".title-input");
    let discription = document.querySelector(".desc-input");

    let div = document.createElement("div");
    div.classList.add("task");
    div.setAttribute("draggable","true")

    div.innerHTML=`<h2 class="h2">${title.value}</h2>
                    <p class="p">${discription.value}</p>
                    <button class="deleteBtn">Delete</button>`

    todo.appendChild(div);
    title.value="";
    discription.value="";

    threecolumns.forEach(col =>{
            let alltasks= col.querySelectorAll(".task");
            let count = col.querySelector(".count");

            alltaskdata[col.id] = Array.from(alltasks).map(t => {

                return {
                    title: t.querySelector(".h2").innerHTML,
                    discription: t.querySelector(".p").innerHTML
                }
    });
    localStorage.setItem("task", JSON.stringify(alltaskdata));
    count.textContent= alltasks.length;
            count.textContent= alltasks.length;
    });

    div.addEventListener("dragstart",function(e){
        draginfo=div;
    });

    addtaskbutton.classList.remove("magic")
});

// Event Delegation - Sabhi delete buttons ke liye
document.addEventListener("click", function(e) {
    if (e.target.classList.contains("deleteBtn")) {
        let taskDiv = e.target.closest(".task");
        taskDiv.remove();
        
        // Update counts aur localStorage
        threecolumns.forEach(col => {
            let alltasks = col.querySelectorAll(".task");
            let count = col.querySelector(".count");
            
            alltaskdata[col.id] = Array.from(alltasks).map(t => {
                return {
                    title: t.querySelector(".h2").innerHTML,
                    discription: t.querySelector(".p").innerHTML
                }
            });
            localStorage.setItem("task", JSON.stringify(alltaskdata));
            count.textContent = alltasks.length;
        });
    }
});