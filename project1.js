const buttons = document.querySelectorAll(".button");
const body = document.querySelector("body");
buttons.forEach((button)=>{
    button.addEventListener("click",(Event)=>{
        //using if else
        // if(Event.target.id==="grey"){
        //     body.style.backgroundColor=Event.target.id
        // }
        // if(Event.target.id==="white"){
        //     body.style.backgroundColor=Event.target.id
        // }
        // if(Event.target.id==="blue"){
        //     body.style.backgroundColor=Event.target.id
        // }
        // if(Event.target.id==="yellow"){
        //     body.style.backgroundColor=Event.target.id
        // }
        // if(Event.target.id==="red"){
        //     body.style.backgroundColor=Event.target.id
        // }
        // if(Event.target.id==="aqua"){
        //     body.style.backgroundColor=Event.target.id
        // }

        // Using switch case
        switch(Event.target.id)
        {
            case "grey":
            case "white":
            case "blue":
            case "yellow":
                case "red":
                case "aqua":
            body.style.backgroundColor=Event.target.id
             break;                   
        }
    })
})