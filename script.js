var input=document.getElementById("todo_input")
var container=document.getElementById("To Do Container")

function add(){
    var text=input.value
    container.innerHTML= text
    if(text.length <= 0){
        window.alert('Please add something first')
    }else{
        container.innerHTML += ''
    }
}