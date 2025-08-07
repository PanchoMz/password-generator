const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];


function generateSinglePassword(length){
    let result = ""
    for(let i=0;i<length;i++){
        let index = Math.floor(Math.random()*characters.length)
        result += characters[index]
    }
    return result
}

function generatePassword(){
    let lengthEl = document.getElementById("length-input")
    let password1El = document.getElementById("password1");
    let password2El = document.getElementById("password2"); 
    
     const length = parseInt(lengthEl.value, 10);
    
    if (!length || length < 4 || length > 30) {
        alert("Please enter a length between 4 and 30.");
        return;
  }

  let password1 = generateSinglePassword(length);
  let password2 = generateSinglePassword(length);

  password1El.value = password1;
  password2El.value = password2;
}

document.getElementById("generate-btn").addEventListener("click", generatePassword);

function copyToClipboard(id){
    let input = document.getElementById(id)
    if(input){
        navigator.clipboard.writeText(input.value)
      .then(() => alert("Copied to clipboard!"))
      .catch(err => console.error("Failed to copy:", err));
  }
}
