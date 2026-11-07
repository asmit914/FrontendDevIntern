let form = document.querySelector("form");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let age = document.getElementById("Age").value;
    let course = document.getElementById("course").value;
    let password = document.getElementById("password").value;
    let terms = document.getElementById("terms").checked;

    
    if (name == "" || email == "" || age == "" ||
        course == "" || password == "") {

        alert("Please fill all the fields!");

    }
   
    else if (!email.includes("@") || !email.includes(".")) {

        alert("Please enter a valid email!");

    }

    else if (Age<1 || Age>100) {

        alert("Enter the valid Age!");

    }

    else if (password.length < 8) {

        alert("Password must be at least 8 characters!");

    }

    else if (terms == false) {

        alert("Please accept Terms and Conditions!");

    }

    else {

        alert("Registration Successful!");

        form.reset();

    }

});