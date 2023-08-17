
  	function onSubmit(token) {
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
						result.token = token;
  	                    console.log("Server response:", result);
  	                    
  	                	if (result.score > 0.3) {
  	                		// proceed with submission if score is greater than 0.3
							document.getElementById("submitButton").click(); // Click on the invisible submit button
  	                			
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
  	}
