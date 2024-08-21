let lang = "EN";

const MIN_SCORE_THRESHOLD = 0.3;

function onSubmit(token, form_lang) {
	submitForm();
/*
	if (form_lang == "FR") {
		lang = "FR";
	}

	disableBtn();

    const formData = new FormData();
    formData.append('token', token);

    fetch(radar_recaptcha_endpoint, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(handleRecaptchaResponse)
    .catch(handleError)
    .finally(enableBtn);
*/
}

function handleRecaptchaResponse(result) {
    if (result.success) {
        console.log("reCAPTCHA verification successful");
		console.log(result.score);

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
	if (lang == "EN") {
		alert("Online submission failed. We are experiencing technical difficulties at the moment, please try again later.");
	} else {
		alert("La soumission en ligne a échoué. Nous éprouvons des difficultés techniques pour le moment, veuillez ré-essayer plus tard.");
	}
}

function handleError(error) {
    console.error("Fetch error:", error);
    if (lang == "EN") {
		alert("Online submission failed. We are experiencing technical difficulties at the moment, please try again later.");
	} else {
		alert("La soumission en ligne a échoué. Nous éprouvons des difficultés techniques pour le moment, veuillez ré-essayer plus tard.");
	}
}

function disableBtn() {
    var btn = document.getElementById("submitRecaptcha");

	if (lang == "EN") {
		btn.innerHTML = 'Please Wait';
	} else {
		btn.innerHTML = 'Veuillez attendre';
	}
	btn.disabled = true;
}

function enableBtn() {
    var btn = document.getElementById("submitRecaptcha");

	if (lang == "EN") {
		btn.innerHTML = 'Proceed to submit';
	} else {
		btn.innerHTML = 'Procéder à la soumission';
	}
	btn.disabled = false;

}

