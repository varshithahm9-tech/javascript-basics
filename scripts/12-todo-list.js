const todoList = [{
    name:'make dinner',
    dueDate:'2022-12-22'
}, 
{
    name:'wash dishes',
    dueDate:'2022-12-08'
}
];
// hoisting
renderTodoList();
function renderTodoList() {
    let todoListHTML = '';
    todoList.forEach((todoObject,i) => {
        const {name , dueDate} = todoObject;

        const html = `
        <div>${name}</div>
        <div>${dueDate}</div>
        <button class="todo-delete-btn js-todo-delete-btn">Delete</button>
       `;
        todoListHTML += html;
    })

    document.querySelector('.js-todo-list')
    .innerHTML = todoListHTML;

    // event listener for delete
    document.querySelectorAll('.js-todo-delete-btn')
        .forEach((deleteButton, index)=>{
            deleteButton.addEventListener('click',()=>{
                // closure
                console.log(index);          
                todoList.splice(index,1);
                renderTodoList();
            })

    });


}

// event listener
    document.querySelector('.js-add-todo-button')
        .addEventListener('click',()=>{
            addTodo();
    })

function addTodo() {
    const inputElement = document.querySelector('.js-name-input');
    const name = inputElement.value;

    const dateInputElement = document.querySelector('.js-due-date-input');
    const dueDate = dateInputElement.value;

    todoList.push({
            name,
            dueDate
        });
    console.log(todoList);

    inputElement.value = ''
    renderTodoList();
}
