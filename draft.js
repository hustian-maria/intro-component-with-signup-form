 // if the field is empty
 if(firstNameField.value === "") {

    firstNameField.classList.add('invalid');
    // unhide the error message area
    firstNameError.classList.remove('hidden');
    // unhide the error icon
    firstNameErrorIcon.classList.remove('hidden');
    firstNameError.innerText = "First name can not be empty "
}