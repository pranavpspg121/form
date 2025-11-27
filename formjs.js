
const form = document.getElementById('myform');
const feedback = document.getElementById('feedback');

function setFeedback(text, success = true) {
    feedback.textContent = text;
    feedback.className = success ? 'msg succ' : 'msg err';
}

form.addEventListener('submit', function(e){
    e.preventDefault();
    setFeedback('Sending...', true);

    emailjs.sendForm('service_3ir13ys', 'template_wc4dwqq', this)
        .then(function(response) {
            console.log('SUCCESS!', response.status, response.text);
            setFeedback('Message sent — thank you!', true);
            form.reset();
        }, function(error) {
            console.error('FAILED...', error);
            setFeedback('Send failed. Check console for details.', false);
        });
});



        document.getElementById("myform").addEventListener("submit", function(sample){
            sample.preventDefault();    //stop form submission
            let isValid=true;  

            document.querySelectorAll(".error").forEach(err=>err.innerHTML="");

            //name validatio

            const name = document.getElementById("name").value.trim();

            
            if (name===""||name.length <3){
                document.getElementById("nameError").textContent="This column must be filled and atleast 3 character";
                isValid=false;
            } 

              const name1 = document.getElementById("lname").value.trim();

            
            if (name1===""||name1.length <2){
                document.getElementById("lnameError").textContent="This column must be filled and atleast 1 character";
                isValid=false;
            } 

            // email validation 

            const email = document.getElementById("email").value.trim();
            const emailpattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailpattern.test(email)){
                document.getElementById("emailError").innerHTML=" enter a valid email address..";
                isValid=false;
            }

            // phone validation
            const phone =document.getElementById("phone").value.trim();
            const phonepattern=/^[0-9]{10}$/;
            if(!phonepattern.test(phone)){
                document.getElementById("phoneError").innerHTML="phone number must be 10 digits..";
                isValid=false;
            }

            // age validation 
            const age =document.getElementById("age").value;
            
            if(age<18||age>60){
                document.getElementById("ageError").innerHTML="age  must be  between 18-60";
                isValid=false;
            }

            // genter validation 
            const gender = document.querySelector("input[name=gender]:checked");
            if(!gender){
                document.getElementById("genderError").innerHTML="please select your gender..";
                isValid=false;
            }

            //address validtion

            const address= document.getElementById("address").value.trim();
            if(address.length<10){
                document.getElementById("addressError").innerHTML="address must condain at least 10 letter";
                isValid=false;
            }


            // interests validation
            const interests = document.querySelectorAll("input[name='wylike']:checked");
            if(interests.length===0){
                document.getElementById("wylikeError").innerHTML="select at least one interest";
                isValid=false;
            }

            // pass validation

            const password = document.getElementById("passw").value;
            if(password.length<6){
                document.getElementById("passerror").innerHTML="password must be at least 6 digits ..";
                isValid=false;
            }

            const confirmPassword= document.getElementById("confirmPassword").value;
            if(password!==confirmPassword){
                document.getElementById("confirmPasswordError").innerHTML="passwod must be same ..";
                isValid=false;
            }

            if (isValid){
                alert("form submitted successfully");
            }

        });
    

