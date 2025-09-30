
let button = document.getElementById("btoPage");

button.addEventListener("click", (e) => {
    e.preventDefault();
    
    const userName = document.getElementById("userName").value.trim();
    const email = document.getElementById("email").value.trim();
    const date = document.getElementById("number").value.trim();
    const city = document.getElementById("city").value;

    const maleChecked = document.getElementById("male").checked;
    const femaleChecked = document.getElementById("female").checked;
    const checkboxChecked = document.getElementById("checkbox").checked;

    
    if(userName === "" || email === "" || date === "" || city === "" || 
       (!maleChecked && !femaleChecked) || !checkboxChecked) {
        alert("Please fill in all the information and agree to the terms.");
        return;
    }
    
 
    window.location.href = "./insta.html";
});

