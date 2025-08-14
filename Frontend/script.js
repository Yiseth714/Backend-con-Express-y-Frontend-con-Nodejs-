const formElement = document.getElementById("crearPost");

formElement.addEventListener("submit", (event) => {
    event.preventDefault();
    let title = document.getElementById("title").value;
    let content = document.getElementById("content").value;
    let post = {title : title, content : content};
    let postJson= JSON.stringify(post);
    
//MANDAR LOS DATOS AL BACKEND   
})