const cl=console.log;
const formtodo=document.getElementById('formtodo');
const todoidcontrol=document.getElementById('todoid');
const submitbtn=document.getElementById('submitbtn');
const updatebtn=document.getElementById('updatebtn')
const todoList=document.getElementById('todoList');


let todoArr = [
    {
        id: 1,
        todoItems: "Learn HTML"
    },
    {
        id: 2,
        todoItems: "Learn CSS"
    },
    {
        id: 3,
        todoItems: "Learn Bootstrap"
    },
    {
        id: 4,
        todoItems: "Learn JavaScript"
    },
    {
        id: 5,
        todoItems: "Learn TypeScript"
    }
];
function createtodo(Arr){
    let result="";
    Arr.forEach((tod)=>{
        result +=`<li class="list-group-item d-flex justify-content-between">
                    <strong>${tod.todoItems}</strong>
                    <div>
                    <button class="btn btn-primary btn-sm" data-id="${tod.id}" onclick="onEdit(this)"><i class="fa-solid fa-pen-to-square"></i></button>
                    <button class="btn btn-danger btn-sm" data-id="${tod.id}" onclick="onRemove(this)"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </li>`
    })
    todoList.innerHTML=result;
}
createtodo(todoArr);

function addonhanbtn(eve){
eve.preventDefault()
let todoobj={
    id : Date.now(),
    todoItems : todoidcontrol.value,
}

todoArr.unshift(todoobj);
createtodo(todoArr);
formtodo.reset();

}

function onEdit(td){
    let edit_ID=td.getAttribute('data-id');
    let edit_OBJ=todoArr.find(d=>d.id == edit_ID)
    if( ! edit_OBJ) return
    todoidcontrol.value = edit_OBJ.todoItems;


    formtodo.setAttribute('edit-id',edit_ID);
    submitbtn.classList.add('d-none');
    updatebtn.classList.remove('d-none');

}


function updateonhanbtn(){
    let update_ID=formtodo.getAttribute('edit-id')
    let update_OBJ={
        id : update_ID,
        todoItems : todoidcontrol.value,
    }
    let getindex=todoArr.findIndex(a=> a.id == update_ID)
    todoArr[getindex]=update_OBJ;
    createtodo(todoArr);
    formtodo.reset();

    formtodo.removeAttribute('edit-id');
    submitbtn.classList.remove('d-none');
    updatebtn.classList.add('d-none');

}

function onRemove(eds){
    let getconfirm=confirm(`Are You Sure you want to delete ?`)
    if(getconfirm){
        let remove_ID=eds.getAttribute('data-id')
        let removeindex=todoArr.findIndex(v=>v.id == remove_ID);
        todoArr.splice(removeindex,1);
        createtodo(todoArr);
    }

}

formtodo.addEventListener('submit',addonhanbtn)
updatebtn.addEventListener('click',updateonhanbtn)