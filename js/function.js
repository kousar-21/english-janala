

document.getElementById("getStarted-btn").addEventListener("click", () => {

    const nameInput = document.getElementById("input-name");

    const PasswordInput = document.getElementById("input-password");
    
    const numberPassword = parseInt(PasswordInput.value)
       
    // nested if else
    if(nameInput.value != ""){
       
        if(numberPassword === 123456){
            
            document.getElementById("header-part-id").classList.remove('hidden');

            document.getElementById('banner-part').classList.add('hidden')

            document.getElementById('Vocabularies-section').classList.remove('hidden')

            document.getElementById("question-answer").classList.remove('hidden');


            swal("অভিনন্দন!", "চলুন আজ নতুন কিছু শেখা যাক", "success", {button: "OK",})


        }
        else{
            alert("Wrong Password. Please Fill Up the Correct Password")
        }

    }
    else{
        alert("Please Tell Us Your Name First")
    }


})




document.getElementById("logOut-btn").addEventListener("click", ()=> {

    // console.log("log out okay")

    document.getElementById("header-part-id").classList.add('hidden');

    document.getElementById('banner-part').classList.remove('hidden')

    document.getElementById('Vocabularies-section').classList.add('hidden')

    document.getElementById("question-answer").classList.add('hidden');


})