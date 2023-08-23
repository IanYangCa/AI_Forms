// const RECAPTCHA_URL = 'http://localhost:20131/external/services/rest/verifyRecaptcha';
const RECAPTCHA_URL = 'http://10.224.4.20:20131/external/services/rest/verifyRecaptcha';


const MIN_SCORE_THRESHOLD = 0.3;

function onSubmit(token) {
    const formData = new FormData();
    formData.append('token', token);

    fetch(RECAPTCHA_URL, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(handleRecaptchaResponse)
    .catch(handleError)
    .finally(enableBtn);
}

function handleRecaptchaResponse(result) {
    if (result.success) {
        console.log("reCAPTCHA verification successful");

        if (result.score >= MIN_SCORE_THRESHOLD) {
            submitForm();
        } else {
            handleVerificationError();
        }
    } else {
        handleVerificationError();
    }
}

function submitForm() {
    document.getElementById("submitButton").click();
}

function handleVerificationError() {
    console.log("Verification Error: Score < 0.3");
    alert("Online submission failed. We are experiencing technical difficulties at the moment, please try again later.");
}

function handleError(error) {
    console.error("Fetch error:", error);
    alert("Online submission failed. We are experiencing technical difficulties at the moment, please try again later.");
}

function disableBtn() {
    var btn = document.getElementById("submitRecaptcha");
    btn.innerHTML = 'Please Wait';
    btn.disabled = true;
}

function enableBtn() {
    var btn = document.getElementById("submitRecaptcha");
    btn.innerHTML = 'Proceed to submit';
    btn.disabled = false;
}

