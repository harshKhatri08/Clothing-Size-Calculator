let widthBox = document.querySelector("#width");
let heightBox = document.querySelector("#height");
let button = document.querySelector("button");
let sizeTxt  = document.querySelector("h3");

 
button.addEventListener("click",()=>{
    let userWidth = Number(widthBox.value);
    console.log(userWidth);

    let userHeight = Number(heightBox.value);
    console.log(userHeight);


    if(userWidth == "" || userHeight == ""){
        alert("Please enter the valid number...");
    }

    if(userWidth >=81 && userWidth<=86 && userHeight>=160 && userHeight<167){
        sizeTxt.textContent = "Size is : XS";
    }else if(userWidth >=87 && userWidth<=92 && userHeight>=167 && userHeight<173){
        sizeTxt.textContent = "Size is : S";
    }else if(userWidth >=93 && userWidth<=100 && userHeight>=173 && userHeight<178){
        sizeTxt.textContent = "Size is : M";
    }else if(userWidth >=101 && userWidth<=108 && userHeight>=178 && userHeight<185){
        sizeTxt.textContent = "Size is : L";
    }else if(userWidth >=109 && userWidth<=116 && userHeight>=185 && userHeight<=190){
        sizeTxt.textContent = "Size is : XL";
    }else if(userWidth >=117 && userWidth<=124 && userHeight>=190){
        sizeTxt.textContent = "Size is : XXL";
    }else{
        sizeTxt.textContent = "Size not found . Please check values...";
    }


});


 