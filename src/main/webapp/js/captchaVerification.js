const secretKey = '6LdTYHonAAAAAD6uP1UI3lsglc0J8RH1RQ2RcS8z';

const url = 'https://www.google.com/recaptcha/api/siteverify';

async function verifyRecaptcha(recaptchaToken) {
    const params = {
        secret: secretKey,
        response: recaptchaToken
    };

    const options = {
        method: 'POST',
        body: JSON.stringify(params)
    };

    try {
        const response = await fetch(url, options);
        const result = await response.json();

		console.log(result);

        if (result.score) {
            // reCAPTCHA verification successful
            alert(result);
        } else {
            // reCAPTCHA verification failed
            alert('reCAPTCHA verification failed');
        }
    } catch (error) {
        console.error('Error verifying reCAPTCHA:', error);
        return "Error";
    }
}
	
