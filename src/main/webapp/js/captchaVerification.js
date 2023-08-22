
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
							document.getElementById("submitButton").click(); // Click on the invisible submit 
  	                			
  	                	} else {
  	                		// block submission
							console.log("Verrification Error: Score < 0.3");
							alert("Online submission failed. We are experiencing technical difficulties at the moment, please try again later.");
  	                	}
  	                	                    
  	                } else {
  	               		// failure handling code
  	                    console.log("reCAPTCHA verification failed: ", result);
						alert("Online submission failed. We are experiencing technical difficulties at the moment, please try again later.");
  	                }
  	            })
  	            .catch(error => {
  	                console.error("Fetch error:", error);
					alert("Online submission failed. We are experiencing technical difficulties at the moment, please try again later.");
  	            });
  	}
