async function verifyRecaptcha(recaptchaToken) {
    const secretKey = '6LdTYHonAAAAAD6uP1UI3lsglc0J8RH1RQ2RcS8z';
    const url = 'https://www.google.com/recaptcha/api/siteverify';

    const requestBody = {
        secret: secretKey,
        response: recaptchaToken
    };

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestBody)
        });

        const result = await response.json();

        if (result.success) {
            // reCAPTCHA verification successful
            alert('Successfully verified reCAPTCHA');
        } else {
            // reCAPTCHA verification failed
            alert('An error occurred during verification.');
        }
    } catch (error) {
        alert('Error verifying reCAPTCHA:', error);
        return false;
    }
}