let button_input = document.querySelector('#btn')
let Name_input = document.querySelector('#username')
let Email_input = document.querySelector('#Email')
let password_input = document.querySelector('#password')
let Reset_input = document.querySelector('#reset_pass')
let pTag = document.querySelector('#p')
let input = document.querySelector('input')
let error_tag = document.querySelector('#errortag')
let pass_msg = document.querySelector('#pas')
let reset_message = document.querySelector('#re')

button_input.addEventListener('click', (e) => {

    e.preventDefault()

    let user = Name_input.value
    let user_emial = Email_input.value
    let user_password = password_input.value
    let user_reset = Reset_input.value

    // Username Validation
    if (user === "" || user == null) {

        console.log('Empty input')

        Name_input.style.border = '2px solid red'

    } else {

        console.log('valid name')

        Name_input.style.border = '2px solid green'

    }

    // Email Validation
    if (user_emial.includes('@') && user_emial.includes('.com')) {

        console.log('Valid Email')

        Email_input.style.border = '2px solid green'

    } else {

        console.log('Invalid Email')

        Email_input.style.border = '2px solid red'

        error_tag.innerHTML = 'not valid email'

        error_tag.style.color = 'red'

    }

    // Password Validation
    if (
        user_password.length >= 10 &&
        (
            user_password.includes('#') ||
            user_password.includes('$') ||
            user_password.includes('&')
        )
    ) {

        console.log('valid password')

        password_input.style.border = '2px solid green'

        pass_msg.innerHTML = 'Strong Password ✅'

        pass_msg.style.color = 'green'

    } else {

        password_input.style.border = '2px solid red'

        // pass_msg.innerHTML = 'weak password ❌'

        pass_msg.style.color = 'red'

    }
    if (user_reset === user_password) {
        console.log('password match ✅')
        Reset_input.style.border = '2px solid green'
        reset_message.innerHTML = ` password  match`
        reset_message.style.color = 'green'



    } else {
        Reset_input.style.border = '2px solid red'
        reset_message.innerHTML = ` password didn't match`
        reset_message.style.color = 'red'
    }
    if (
        user !== "" &&
        user_emial.includes('@') &&
        user_emial.includes('.com') &&
        user_password.length >= 10 &&
        (
            user_password.includes('@') ||
            user_password.includes('$') ||
            user_password.includes('#')
        ) &&
        user_reset === user_password


    ) {
        alert('Form Submitted Successfully ✅')
    }

})