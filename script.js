let todoitemscontainer=document.querySelector("#todoItemsContainer");

function ontodostatuschanged(checkboxid, labelid, todoid) {
    let labelelement = document.getElementById(labelid);
    labelelement.classList.toggle("checked");
    let todoitemindex = todolist.findIndex(function (eachtodo) {
        return "todo" + eachtodo.uniqueno === todoid;
    });
    let todoobject = todolist[todoitemindex];
    todoobject.ischecked = !todoobject.ischecked;
    localStorage.setItem("todolist", JSON.stringify(todolist));
}

function ondeletetodo(todoid){
    let todoelement = document.getElementById(todoid);
    todoitemscontainer.removeChild(todoelement);
    let uniqueno = parseInt(todoid.replace("todo", ""));
    let deleteelementindex = todolist.findIndex(function(eachtodo) {
        return eachtodo.uniqueno === uniqueno;
    });
    if (deleteelementindex !== -1) {
        todolist.splice(deleteelementindex, 1);
        localStorage.setItem("todolist", JSON.stringify(todolist));
    }
}

let savetodobutton=document.getElementById("savetodobutton");
savetodobutton.onclick=function(){
    localStorage.setItem("todolist",JSON.stringify(todolist));
};

function gettodofromlocalstorage(){
    let stringifiedtodolist=localStorage.getItem("todolist");
    let parsedtodolist=JSON.parse(stringifiedtodolist);
    if (parsedtodolist===null){
        return [];
    }
    else{
        return parsedtodolist;
    }
}
let todolist=gettodofromlocalstorage();
function getNextUniqueNo() {
    if (todolist.length === 0) {
        return 1;
    }

    let maxUniqueNo = todolist[0].uniqueno;

    for (let todo of todolist) {
        if (todo.uniqueno > maxUniqueNo) {
            maxUniqueNo = todo.uniqueno;
        }
    }

    return maxUniqueNo + 1;
}

function createandappendtodo(todo){
    let checkboxid = "checkbox" + todo.uniqueno;
    let labelid = "label" + todo.uniqueno;
    let todoid = "todo" + todo.uniqueno;

    let todoelement = document.createElement("li");
    todoelement.classList.add("todo-item-container");
    todoelement.id = todoid;
    todoitemscontainer.appendChild(todoelement);

    let inputlement = document.createElement("input");
    inputlement.type = "checkbox";
    inputlement.id = checkboxid;
    inputlement.classList.add("checkbox-input");
    inputlement.checked = todo.ischecked;
    todoelement.appendChild(inputlement);

    let labelcontainer = document.createElement("div");
    labelcontainer.classList.add("label-container");
    todoelement.appendChild(labelcontainer);

    let labelelement = document.createElement("label");
    labelelement.setAttribute("for", checkboxid);
    labelelement.classList.add("checkbox-label");
    labelelement.textContent = todo.text;
    labelelement.id = labelid;
    labelcontainer.appendChild(labelelement);

    if (todo.ischecked === true) {
        labelelement.classList.add("checked");
    }

    inputlement.onclick = function(){
        ontodostatuschanged(checkboxid, labelid, todoid);
    };

    let deleteiconcontainer = document.createElement("div");
    deleteiconcontainer.classList.add("delete-icon-container");
    labelcontainer.appendChild(deleteiconcontainer);

    let deleteicon = document.createElement("i");
    deleteicon.classList.add("delete-icon", "ri-delete-bin-line");
    deleteiconcontainer.appendChild(deleteicon);

    deleteicon.onclick = function(){
        ondeletetodo(todoid);
    };
}


for (let todo of todolist){
    createandappendtodo(todo);
}


function onaddtodo(){
    let userinputelement=document.getElementById("userinput");
    let userinputvalue=userinputelement.value;
    if(userinputvalue === ""){
        alert("Enter Valid Text");
        return;
    }
    let newtodo = {
    text: userinputvalue,
    uniqueno: getNextUniqueNo(),
    ischecked:false
    };
    todolist.push(newtodo);
    createandappendtodo(newtodo);
    userinputelement.value = "";
    localStorage.setItem("todolist", JSON.stringify(todolist));
}


let addtodobutton=document.getElementById("addtodobutton");
addtodobutton.onclick=function(){
    onaddtodo();
}


