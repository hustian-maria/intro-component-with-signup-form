const form = document.querySelector("#signup_form");

// listen to the submit event onthe form

form.addEventListener('submit', function(event){
    event.preventDefault();

    // prevent from submitting
    const firstNameField = document.querySelector("#firstName");
    const firstNameError = document.querySelector("#firstNameError");
    const firstNameErrorIcon = document.querySelector("#firstNameError + .error-icon");

    const fields = [
        {
            name: "firstname",
            field: document.querySelector("#firstName"),
            error_area:document.querySelector("#firstNameError"),
            error_icon: document.querySelector("#firstNameError + .error-icon"),
        },

        {
            name: "lastname",
            field: document.querySelector("#lastName"),
            error_area:document.querySelector("#lastNameError"),
            error_icon: document.querySelector("#lastNameError + .error-icon"),
        },

        {
            name: "email",
            field: document.querySelector("#email"),
            error_area:document.querySelector("#emailError"),
            error_icon: document.querySelector("#emailError + .error-icon"),
        },

        {
            name: "password",
            field: document.querySelector("#password"),
            error_area:document.querySelector("#passwordError"),
            error_icon: document.querySelector("#passwordError + .error-icon"),
        },
    ]

    fields.forEach(function(input){
         // if the field is empty
    if(input["field"].value === "") {

        input["field"].classList.add('invalid');
        // unhide the error message area for all fields
        input["error_area"].classList.remove('hidden');
        // unhide the error icon for all fields
        input["error_icon"].classList.remove('hidden');

        // show error message
        if(input["name"] === "firstname"){
            input["error_area"].innerText =  "First name can not be empty ";  
        }

        if(input["name"] === "lastname"){
            input["error_area"].innerText =  "Last name can not be empty ";  
        }

        if(input["name"] === "email"){
            input["error_area"].innerText =  "Email can not be empty ";  
        }

        if(input["name"] === "password"){
            input["error_area"].innerText =  "Password can not be empty ";  
        }
       
    }
    })
});