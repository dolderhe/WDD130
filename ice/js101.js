// javascript syntax

// javascript variables
let name = "Herman Dolder";

console.log(name);

// the whole html page is in an
// object called document

console.log(document);

document.querySelector("h1").style.color = "blue";

document.querySelector("button").addEventListener("click", (e) =>{
    let color = document.querySelector("h1").style.color;
    if (color === "red") {
    document.querySelector("h1").style.color = "blue"    
    } else {
    document.querySelector("h1").style.color = "red"        
    }

})