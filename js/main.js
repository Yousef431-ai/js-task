
function convertValue(){
    var dollar = document.getElementById("dollar").value;
    var result = document.getElementById("result");
   

    if(dollar==""){
        result.innerHTML="Enter value";
        return false;
    }else if (isNaN(dollar)){
        result.innerHTML="Enter number not text";
        return false;
    }else if (dollar<0){
        result.innerHTML="Enter positive number";
        return false;
    }else if (dollar=0){
        result.innerHTML="Enter number rather than zero";
        return false;
    }else {
        result.innerHTML= dollar *54 +"Egyptian pound";
        return false;
    }
}