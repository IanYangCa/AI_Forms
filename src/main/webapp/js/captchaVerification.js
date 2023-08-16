
  	function onSubmit(token) {
  	    grecaptcha.ready(function() {
  	        grecaptcha.execute('6LdTYHonAAAAAAB9igenOw8ooWHrck-o3OgB9eIy', { action: 'submit' }).then(function(token) {
  	            const formData = new FormData();
  	            formData.append('token', token);

  	            fetch('http://10.224.4.20:20131/external/services/rest/verifyRecaptcha', {
  	                method: 'POST',
  	                body: formData
  	            })
  	            .then(response => response.json())
  	            .then(result => {
  	                if (result.success) {
  	                	// success handling code
  	                	console.log("reCAPTCHA verification successful");
  	                    console.log("Server response:", result);
  	                    
  	                	if (result.score > 0.3) {
  	                		// proceed with submission if score is greater than 0.3
							submit();
  	                			
  	                	} else {
  	                		// block submission
  	                		alert("An issue occurred during form verification. Please try again later.")
  	                	}
  	                	                    
  	                } else {
  	               		// failure handling code
  	                    console.log("reCAPTCHA verification failed");
  	                    console.log("Server response:", result);
  	                	alert("Your verification failed to process. Please try again later.")
  	                }
  	            })
  	            .catch(error => {
  	                console.error("Fetch error:", error);
  	              	alert("An error occured during verification. Please try again later.")
  	            });
  	        });
  	    });
  	}

	function submit() {
  		document.getElementById("submitButton").click(); // Click on the checkbox
	}