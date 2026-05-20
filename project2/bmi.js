const form=document.querySelector("form")
form.addEventListener("submit",function(e){
    e.preventDefault();

   const heightvalue= document.querySelector("#height").value;
   const weightvalue= document.querySelector("#Weight").value;
   const result = document.querySelector("#results");
   const height = parseFloat(heightvalue);
   const weight=parseFloat(weightvalue);

   if(!heightvalue|| height<0 || isNaN(height)){
    result.innerHTML =`Please give a valid height ${height}`;
   }

   else if(!weightvalue|| weight<0 || isNaN(weight)){
    result.innerHTML =`Please give a valid weight ${weight}`;
   }
   else{
    const BMI=(weight/((height*height)/10000)).toFixed(2);
    result.innerHTML=`Your BMI is ${BMI}`
   }
});