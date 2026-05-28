const button = document.getElementById("btn-p");
const target = document.getElementById("form");

button.addEventListener('click', ()=>{
    target.scrollIntoView({
        behavior: 'smooth',
        block : 'start'
    });
});