document.getElementById('greet').addEventListener('click', function(event){
   const inputBox= document.getElementById('name');
   const name = inputBox.value.trim()
   const nav = document.getElementById('nav')
   if (name == null) {
    nav.innerText = `Hello`
   } 
   else {
    nav.innerText = `Hello, ${name}`
   }
   
   
    // name ? nav.innerText = `Hello, ${name}` : nav.innerText = `Hello`
    
    inputBox.value='';

})


const boxes =document.querySelectorAll('.box')


boxes.forEach(box =>{
    box.addEventListener('click', ()=>{
        const color=box.getAttribute("data-color")
        box.style.backgroundColor = color;
        color=="yellow" ? box.style.color="black" : box.style.color="white"
    })

})








// .innerText = `Hello, ${name}`;
