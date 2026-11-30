function showMore() {

    let info = document.getElementById("moreInfo");

    if (info.style.display === "none") {
        info.style.display = "block";
    }
    else {
        info.style.display = "none";
    }

}


// Validate contact form

function validateForm() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {

        alert("Please fill all the fields.");
        return false;

    }

    document.getElementById("confirmation").innerText =
        "Your message has been submitted successfully!";

    document.getElementById("contactForm").reset();

    return false;

}