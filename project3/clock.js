const clock=document.getElementById("clock");
const date=document.getElementById("date");


setInterval(function(){
let date= new Date()
//console.log(date.toLocaleTimeString());
clock.innerHTML=date.toLocaleTimeString();

},1000)
setInterval(()=>{
    let time=new Date()
    date.innerHTML=time.toLocaleDateString();
},1000)