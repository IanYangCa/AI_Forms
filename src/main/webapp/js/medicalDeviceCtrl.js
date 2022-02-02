var formApp = angular.module('hcFormApp', ['angularFileUpload','commonCtrl']);

//Method to replace label tag with text from the reportPurpose array properly formatted to process html code for <abbr>
formApp.directive('formatTxtToHtmlReportPurpose', function () {
    return {
    	restrict: 'A',
    	link: function (scope, element, attr) {
    				element.append(scope.reportPurpose.text);
    		
    	}
    }
});

formApp.directive('onFinishRenderAffectedPersons', function ($timeout) {
    return {
    	restrict: 'A',
    	link: function (scope, element, attr) {
    		if (scope.$last === true) {
    			$timeout(function () {
    				scope.$emit('ngRepeatFinishedAffectedPersons');
    			});
    		}
    	}
    }
});

formApp.directive('onFinishRenderOrganizations', function ($timeout) {
    return {
    	restrict: 'A',
    	link: function (scope, element, attr) {
    		if (scope.$last === true) {
    			$timeout(function () {
    				scope.$emit('ngRepeatFinishedOrganizations', [scope.$parent.$index, scope.$index]);
    			});
    		}
    	}
    }
});

formApp.directive('onFinishRenderDevices', function ($timeout) {
    return {
    	restrict: 'A',
    	link: function (scope, element, attr) {
    		if (scope.$last === true) {
    			$timeout(function () {
    				scope.$emit('ngRepeatFinishedDevices', [scope.$index]);
    			});
    		}
    	}
    }
});

//Set the default value for required status property 
formApp.directive('setRequiredStatus', [
     function() {
      return {
             link: function(scope, element, attr) {
            	 //field defaults to mandatory
            	 angular.element("#investigation_investigativeActionsTimeline").prop("required", false); 
            	 //fields default to not mandatory for manufacturer
            	 angular.element("#manufacturer_lkpContactContextId").prop("required", false);
            	 angular.element("#manufacturer_organizationName").prop("required", false);
            	 angular.element("#manufacturer_organizationIdentifier").prop("required", false);
            	 angular.element("#manufacturer_personName").prop("required", false);
            	 angular.element("#manufacturer_telephoneNumber").prop("required", false);
            	 angular.element("#incident_otherCountry").prop("required",false);
				 angular.element("#investigation_predictedFinalDate").prop("required", false);
				 angular.element("#investigation_investigativeActionsTimeline").prop("required", false);
				 
             }
           };
        }
    ]);

formApp.directive('checkAssignCaseNo', function() {
	return {
		require: 'ngModel',
		link: function(scope, ele, attrs) {
			scope.$watch(attrs.ngModel, function() {
				var assignCaseNoValue = ele.val();
				
				if (assignCaseNoValue != null && assignCaseNoValue.trim() != "") {
					var deviceArrayLength = scope.devices.device.length;
					var caseNumbers = assignCaseNoValue.split(",");
					var caseNoArrayLength = caseNumbers.length;
					
					if (deviceArrayLength === caseNoArrayLength) {
						for (var i = 0; i < caseNoArrayLength; i++) {
							scope.devices.device[i].assignCaseNo = caseNumbers[i];
						}
					}
				}
			});
		}
	}
});

//watch for changes in the incident country drop down menu.  
//If selection is 'other' make the 'other country" field mandatory
formApp.directive('checkCountry', function(){
	 return {
		    require: 'ngModel',
		    link: function(scope, ele, attrs, c) {
		      scope.$watch(attrs.ngModel, function() {
			    	  var countryValue = ele.val();
		    	   var language = $("html").attr("lang");
			      	var lstCountriesObject;  
			      	var requiredMessage;
			      	if (language == "en") 
					{
			      		lstCountriesObject = scope.lstCountries;
			      		requiredMessage=scope.requiredMessageE;
			   	 	} 
					else 
					{	   	 		
						lstCountriesObject = scope.lstCountriesF;
						requiredMessage=scope.requiredMessageF;
			   	 	}
			   	 	angular.forEach(lstCountriesObject,function(val,key)
			 			{
			 				if(val.id==countryValue)
			 				{
								angular.element("#incident_otherCountry").prop("required",true);
								angular.element("label[for='incident_otherCountry'] strong").html(requiredMessage);
								if(!angular.element("label[for='incident_otherCountry']").hasClass("required"))
								{
									angular.element("label[for='incident_otherCountry']").addClass("required");
								}
			 				}
			 			});
		      });
		    }
		  }
		});
		
//Watch for changes in the drop down menu for who is reporting on medical form
//Hide, show or empty section information based on reporter type drop menu selection
formApp.directive('checkReporterType', function() {
	return {
	    require: 'ngModel',
	    link: function(scope, ele, attrs, c) {
	    	scope.$watch(attrs.ngModel, function() {
	    		var thisElementVal = ele.val();
	    		
	    		//Watch for changes in the drop down menu for who is reporting on medical form
	    		//Hide, show or empty section information based on reporter type drop menu selection
		        var language = $("html").attr("lang");
		        var requiredMessage;
			    if (language == "en") 
				{
			    	requiredMessage=scope.requiredMessageE;
			   	} 
				else 
				{
					requiredMessage=scope.requiredMessageF;
			   	} 	
			    //Do not run this directive if the form is autofill.
			    //This logic of using isAutoFillReporterType only works if the directive is used for only one field.
				if(!scope.isAutoFillForReporterType)
				{
				    // agent
				    if(thisElementVal == 538276)
				    {
				    	$(scope.devices.device).each(function() {
				    		this.manufacturer = {};
				    	});
				    }			        
				    // health care provider
			        else if (thisElementVal == 538274)
			        {
//						scope.investigation = {};
//						scope.
						scope.submitter.organizationIdentifier = "";
//						scope.investigation.investigativeActionsTimeline = "";
						$(scope.devices.device).each(function() {
			        		this.manufacturer = {};
			   			});	
						//do not show predicted final date
						scope.showHideSection.showSection=0;
						 if(scope.investigation!=undefined || scope.investigation!=null)
						 {
							 scope.investigation.predictedFinalDate =null;
						 }
			        }				    
				    // importer or importer on behalf of the manufacturer
		            else if(thisElementVal == 51749 || thisElementVal == 545597)
		    	    {
		            	
		            	$(scope.devices.device).each(function() {
		            		this.manufacturer = {};
		            		this.manufacturer.lkpContactContextId = '51751';
		            	});
		    	    }				    
				    // manufacturer
		            else if(thisElementVal == 51751)
		            { 
		            	$(scope.devices.device).each(function() {
		            		this.manufacturer = {};
		            	});
		            }
				    
				}
				else
				{
					//Change the value for autofill back to be false so that normal checking for reporter type can be completed
					//after autofill process is complete.

					scope.isAutoFillForReporterType = false;
				}
				
	    	});
	    }
	}
});

//Watch for changes in the drop down menu value for report type 
//Disable or enable report purpose checkboxes based on checkbox selection combination and report type
formApp.directive('checkReportType', function() {
	return {
	    require: 'ngModel',
	    link: function(scope, ele, attrs, c) {
	    	scope.$watch(attrs.ngModel, function() {
	    		var language = $("html").attr("lang");
	    		var arrayIdsMap = [];
	    		var reportPurposeObject;  
	    		var isShowFinalDateField = false;
		      	if (language == "en") {
		      		reportPurposeObject = scope.reportPurposes;
		   	 	} else {	   	 		
		   	 		reportPurposeObject = scope.reportPurposesF;
		   	 	} 	
		      	
		      	var reportTypeId= scope.report.lkpReportTypeId;
		      	if (reportTypeId == "52386" || reportTypeId == "52387") {
		      		// Add all selected checkbox ids into the array
		      		angular.forEach(reportPurposeObject, function(val,key) {
		      			if (val.isSelected)
		      			{
		      				arrayIdsMap.push(val.id);
		      			}
		      		});
		      		
		      		if (arrayIdsMap.length == 0) {
		      			angular.element("input[id='report_purpose_0']").prop("disabled", false);
		      			angular.element("input[id='report_purpose_1']").prop("disabled", false);
		      			angular.element("input[id='report_purpose_2']").prop("disabled", false);
		      			angular.element("input[id='report_purpose_4']").prop("disabled", false);
		      			angular.element("input[id='report_purpose_5']").prop("disabled", false);
		      			angular.element("input[id='report_purpose_6']").prop("disabled", false);
		      			angular.element("input[id='report_purpose_7']").prop("disabled", false);
		      			
		      			if (reportTypeId == "52386") {
		      				// report type is "new", final report is NOT valid on its own.
		      				angular.element("input[id='report_purpose_3']").prop("disabled", true);
		      			} else {
		      				// report type is "update", final report is valid on its own.
		      				angular.element("input[id='report_purpose_3']").prop("disabled", false);
		      			}
		      		} else if (arrayIdsMap.length == 1 && arrayIdsMap[0] == "545637") {
		      				// final report
		      				if (reportTypeId == "52387") {
		      					// report type is "update", final report is valid on its own.
		      					angular.element("input[id='report_purpose_0']").prop("disabled", true);
		      					angular.element("input[id='report_purpose_1']").prop("disabled", true);
		      					angular.element("input[id='report_purpose_2']").prop("disabled", true);
		      					angular.element("input[id='report_purpose_3']").prop("disabled", false);
		      					angular.element("input[id='report_purpose_4']").prop("disabled", true);
		      					angular.element("input[id='report_purpose_5']").prop("disabled", true);
		      					angular.element("input[id='report_purpose_6']").prop("disabled", true);
		      					
		      				} else {
		      					// report type is "new", final report is NOT valid on its own.
		      					reportPurposeObject[3].isSelected = false;
		      					angular.element("input[id='report_purpose_0']").prop("disabled", false);
		      					angular.element("input[id='report_purpose_1']").prop("disabled", false);
		      					angular.element("input[id='report_purpose_2']").prop("disabled", false);
		      					angular.element("input[id='report_purpose_3']").prop("disabled", true);
		      					angular.element("input[id='report_purpose_4']").prop("disabled", true);
		      					angular.element("input[id='report_purpose_5']").prop("disabled", true);
		      					angular.element("input[id='report_purpose_6']").prop("disabled", true);
		      				}	
		      				isShowFinalDateField = false;
		      		} else {
		      			if (arrayIdsMap.indexOf("545640") > -1) {
			      			// incident report 
							angular.element("input[id='report_purpose_0']").prop("disabled", true);
							angular.element("input[id='report_purpose_1']").prop("disabled", true);
							angular.element("input[id='report_purpose_2']").prop("disabled", true);
							angular.element("input[id='report_purpose_3']").prop("disabled", true);
							angular.element("input[id='report_purpose_5']").prop("disabled", true);
						 	angular.element("input[id='report_purpose_6']").prop("disabled", true);
						 	isShowFinalDateField = false;
		      			} else if(arrayIdsMap.indexOf("545629") > -1) {
			      			// voluntary report
							angular.element("input[id='report_purpose_0']").prop("disabled", true);
							angular.element("input[id='report_purpose_1']").prop("disabled", true);
							angular.element("input[id='report_purpose_2']").prop("disabled", true);
							angular.element("input[id='report_purpose_3']").prop("disabled", true);
							angular.element("input[id='report_purpose_4']").prop("disabled", true);
							angular.element("input[id='report_purpose_6']").prop("disabled", true);	
							isShowFinalDateField = false;
		      			} else if (arrayIdsMap.indexOf("546558") > -1) {
		      				// CMDSNet
		      				angular.element("input[id='report_purpose_0']").prop("disabled", true);
		      				angular.element("input[id='report_purpose_1']").prop("disabled", true);
		      				angular.element("input[id='report_purpose_2']").prop("disabled", true);
		      				angular.element("input[id='report_purpose_3']").prop("disabled", true);
		      				angular.element("input[id='report_purpose_4']").prop("disabled", true);
		      				angular.element("input[id='report_purpose_5']").prop("disabled", true);
		      				isShowFinalDateField = false;
		      			} else if (arrayIdsMap.indexOf("545634") > -1) {
		      				// prelim 10-day
							angular.element("input[id='report_purpose_4']").prop("disabled", true);
							angular.element("input[id='report_purpose_5']").prop("disabled", true);
							angular.element("input[id='report_purpose_6']").prop("disabled", true);
							angular.element("input[id='report_purpose_0']").prop("disabled", false);
							angular.element("input[id='report_purpose_1']").prop("disabled", true);
						 	angular.element("input[id='report_purpose_2']").prop("disabled", true);
						 	angular.element("input[id='report_purpose_3']").prop("disabled", false);
							isShowFinalDateField = true;
		      			} else if (arrayIdsMap.indexOf("545635") > -1) {
		      				// prelim 30-day
		      				angular.element("input[id='report_purpose_4']").prop("disabled", true);
		      				angular.element("input[id='report_purpose_5']").prop("disabled", true);
		      				angular.element("input[id='report_purpose_6']").prop("disabled", true);					 
		      				angular.element("input[id='report_purpose_0']").prop("disabled", true);
		      				angular.element("input[id='report_purpose_1']").prop("disabled", false);
		      				angular.element("input[id='report_purpose_2']").prop("disabled", true);
		      				angular.element("input[id='report_purpose_3']").prop("disabled", false);
		      				isShowFinalDateField = true;
		      			} else if (arrayIdsMap.indexOf("545636") > -1) {
		      				// outside Canada
		      				angular.element("input[id='report_purpose_4']").prop("disabled", true);
		      				angular.element("input[id='report_purpose_5']").prop("disabled", true);
		      				angular.element("input[id='report_purpose_6']").prop("disabled", true);
		      				angular.element("input[id='report_purpose_0']").prop("disabled", true);
		      				angular.element("input[id='report_purpose_1']").prop("disabled", true);
		      				angular.element("input[id='report_purpose_2']").prop("disabled", false);
		      				angular.element("input[id='report_purpose_3']").prop("disabled", false);
		      				isShowFinalDateField = true;
		      			} 
		      			
		      			if (arrayIdsMap.indexOf("545637") > -1) {
	      					isShowFinalDateField = false;
	      				}
		      		}
		      		// Display the investigation final date field if checkbox 545637 (final) has not been selected
		      		if (isShowFinalDateField) {
		      			scope.showHideSection.showSection=1;
		      		} else {
		      			scope.showHideSection.showSection=0;
		      		//In all cases selecting a report purpose checkbox will empty the predicted final date	 
		      		//Exception exists when updating	
		      			if(!scope.isAutoFillForReporterType)
						{
		      				 if(scope.investigation!=undefined || scope.investigation!=null)
							 {
								 scope.investigation.predictedFinalDate =null;
							 }
						}
						
		      		}
		      	}
	    	});
	    }
	}
});


	
//Watch for changes in the report purpose checkboxes 
//if the report purpose checkbox of voluntary is selected then fields investigationActionsTimeLine and investigationPredictedFinalDate are not required 
//The investigationPredictedFinalDate is shown if the report purpose checkbox of final is not selected.
formApp.directive('checkBoxList', function() {
	  return {
	    require: 'ngModel',
	    link: function(scope, elem, attrs) {
	    		scope.$watch(attrs.ngModel, function() {
	    		     var isMatch=false;	  
	    		     var language = $("html").attr("lang");
	 		      	var reportPurposeObject;
	 		      	var requiredMessage;
	 		      	if (language == "en") 
	 				{
	 		   		 	reportPurposeObject = scope.reportPurposes;
	 		   		 	requiredMessage=scope.requiredMessageE;
	 		   	 	} 
	 				else 
	 				{	   	 		
	 		   	 		reportPurposeObject = scope.reportPurposesF;
	 		   	 		requiredMessage=scope.requiredMessageF;
	 		   	 	} 
	 		      	var reporterTypeId='';
	 		      	if(scope.submitter!=undefined)
	 		      	{
	 		      	  reporterTypeId=scope.submitter.lkpContactContextId;
	 		      	}
	 		     
	 		     var isMatch6=false;
	 		     var isMatch7=false;
	 		     var isMatch8=false;
				
	    		     angular.forEach(reportPurposeObject,function(val,key)
	    		 			{								
								//If the checkbox selected is voluntary report then the investigationActionsTimeline is not required
	    	    				if(val.isSelected && (val.id=='545629' || val.isSelected && val.id=='546558'))
	    	    				{
									isMatch6=true;
	    	    				}

	    	    				//If the checkbox selected is not 545634(10 days) and 545635(30 days) and 545636(outside)
	    	    				else if(val.isSelected && (val.id=='545634' || val.id=='545635' || val.id=='545636'))
	    	    					{
	    	    					isMatch8=true;
	    	    					}
	    	    				//If the checkbox selected is final
	    	    				else if(val.isSelected && val.id=='545637')
	    	    					{
	    	    					isMatch7=true;
	    	    					}
							});	
	    		     			//If the selected report purpose checkbox is voluntary then the investigativeActionsTimeline not mandatory
								if(isMatch6)
								{
									angular.element("#investigation_investigativeActionsTimeline").prop("required", false);	
									angular.element("label[for='investigation_investigativeActionsTimeline'] strong").html("");
									if(angular.element("label[for='investigation_investigativeActionsTimeline']").hasClass("required"))
									{
										angular.element("label[for='investigation_investigativeActionsTimeline']").removeClass("required");
									}
									angular.element("label[for='investigation_investigativeActionsTimeline'] strong").addClass("required");
								}
								else
								{
									//If the selected report purpose is not voluntary then the investigativeActionsTimeline is mandatory
									angular.element("#investigation_investigativeActionsTimeline").prop("required", true);
									 angular.element("label[for='investigation_investigativeActionsTimeline'] strong").html(requiredMessage);
										 if(!angular.element("label[for='investigation_investigativeActionsTimeline']").hasClass("required"))
										 {
											 angular.element("label[for='investigation_investigativeActionsTimeline']").addClass("required");
										 }
								}
								//If the reporter type is a health care provider then the investigation_predictedFinalDate is mandatory
								if(reporterTypeId=='538274')
		    		 			{
									 angular.element("#investigation_predictedFinalDate").prop("required", false);
									 angular.element("label[for='investigation_predictedFinalDate'] strong").html("");
									 if(angular.element("label[for='investigation_predictedFinalDate']").hasClass("required"))
									 {
										 angular.element("label[for='investigation_predictedFinalDate']").removeClass("required");
									 }					
									 angular.element("label[for='investigation_predictedFinalDate'] strong").addClass("required");
										//do not show predicted final date
										scope.showHideSection.showSection=0;
		    		 			}
								else
								{
									//If the report type is not health care provider then the investigation_predictedFinalDate is not mandatory
									 angular.element("#investigation_predictedFinalDate").prop("required", true);
									 angular.element("label[for='investigation_predictedFinalDate'] strong").html(requiredMessage);
											 if(!angular.element("label[for='investigation_predictedFinalDate']").hasClass("required"))
											 {
												 angular.element("label[for='investigation_predictedFinalDate']").addClass("required");
											 }
											 //Show when the reporter type is not health care provider
											 if(reporterTypeId!=null && reporterTypeId!="" && !isMatch7 && isMatch8)
												 {
												 scope.showHideSection.showSection=1;
												 }
											 else
												 {
												 scope.showHideSection.showSection=0;
												 }
											 
								}
	           });
	    }
	  };
	});

formApp.controller('hcFormCtrl', ['$scope', '$upload', '$filter', '$http', '$timeout', 'commonCtrlMethods', 
	                     function ($scope, $upload, $filter, $http, $timeout, commonCtrlMethods) {
	$scope.isAutoFill=false;
	$scope.isSubmitProcessing = false;
	$scope.isAutoFillForReporterType=false;
	$scope.isAutoFillForReportPurpose=false;
	var tempMap =commonCtrlMethods.retrieveUuid();
    $scope.uuidTemp=tempMap["uuid"];
	$scope.formIdTemp=tempMap["formId"];
	$scope.trackIdTemp=tempMap["trackId"];

	//new
	if(angular.element('#uuid').length) {
		commonCtrlMethods.retrieveDataAjaxXml($scope.uuidTemp,$scope.formIdTemp,$scope.trackIdTemp).then(function(data){
			var newDate
	     		var jsonDoc = JSON.parse(JSON.stringify(data), function(key, value) {
	    			 if(value!=null && key.indexOf("Date") != -1 && value!=null) {
	    				  newDate = new Date(value);
  	                    var convertedDate = new Date(newDate.getUTCFullYear(), newDate.getUTCMonth(), newDate.getUTCDate());
                     	value=convertedDate;
	    			  }
	    			  else if(value!=null && (key.indexOf("lkp")!=-1 || key.indexOf("ageRange")!=-1))
				     {

	    				  if(value==0 || value=="0")
	    				  	    				  {
	    				  	    					  value=null;
	    				  	    				  }
	    				  	    				  else
	    				  	    				  {
				       	value=value.toString();
				     }
	    				  
				     }
	    			  else if(value!=null && (key.indexOf("singleUse")!=-1 || key.indexOf("reprocessedFlg")!=-1 || key.indexOf("availableForEvaluationFlg")!=-1 || key.indexOf("emittingRadiation")!=-1))
					  {
					  value=value.toString();
				     }
	    			 return value;
	    		});//end of parse
	    		for (var name in jsonDoc) {
	    		     if(jsonDoc.hasOwnProperty(name)) {
	    		    	$scope[name] = jsonDoc[name];
	    		     }    		     
	    		}//end of for
	    		}).then(function(){ 	
	    			var language = $( "html" ).attr("lang");
	    			if(language=="en")
	    			{
	    			$scope.loadReportPurposeChkbx($scope["report"].reportPurposes,$scope.reportPurposes);
	    			}
	    			else if(language="fr")
	    			{
		    			$scope.loadReportPurposeChkbx($scope["report"].reportPurposes,$scope.reportPurposesF);
	    			}

	    			//new
	    			angular.element('#uuid').remove();
	    			$scope.isAutoFill=false;
	    			$scope.isAutoFillForReporterType=true;
	    			$scope.isAutoFillForReportPurpose=true;
	    			angular.element('#report_lkpReportTypeId').focus();
	    		});
	}
	
	//valuesArray contains the selected product forms, areas or functions retrieved from the case
    //productArray contains the values for the checkboxes on the form for product forms, areas and functions
	$scope.loadReportPurposeChkbx=function(valuesArray,productArray)
	{
	   JSON.parse(JSON.stringify(valuesArray), function(key, value) {			    			
			  var lkpPurposeId=value.toString();
			  var arrayLst=lkpPurposeId.split(",");
			  angular.forEach(arrayLst,function(value2,key2)
			  {
				  angular.forEach(productArray, function(value1, key1) 
							{
							   	if(value1.id==value2.toString())
							 	{	
							   	   	value1.isSelected=true;
							 	}
							 });
			  });
	
		});
    }
	//These two variables are used on the UI to add and remove the "(required)" and "(obligatoire)" fields when a field is dynamically set to be mandatory
	$scope.requiredMessageE="(required)";
	$scope.requiredMessageF="(obligatoire)";
	//----------------------------START OF REPORTER TYPE AND REPORT TYPE FUNCTIONS---------------------------------------------------------------------------
	$scope.showHideSection={'showSection':0};
	
	//----------------------------END OF REPORTER TYPE AND REPORT TYPE FUNCTIONS---------------------------------------------------------------------------
	
	//----------------------------START OF CASE NUMBER FUNCTIONS---------------------------------------------------------------------------
	
	// Populate the case number field with the value in the "assignCaseNo" field (if there is any) 
	// when the report type is "Update".
	// Reset it when the report type is "New".
	$scope.populateCaseNumber = function (value) {
		if ($scope.devices != undefined) {
			var deviceArrayLength = $scope.devices.device.length;
			
			if ((value != null) && (value == 52387)) {
	    		// Report type: "Update".
				
	    		var assignCaseNoValue = $scope.form.assignCaseNo;
				
				if (assignCaseNoValue != null && assignCaseNoValue.trim() != "") {
					var caseNumbers = assignCaseNoValue.split(",");
					var caseNoArrayLength = caseNumbers.length;
					
					if (deviceArrayLength === caseNoArrayLength) {
						for (var i = 0; i < caseNoArrayLength; i++) {
							$scope.devices.device[i].caseNo = caseNumbers[i];
						}
					}
				}
				//This else statement will be active when importing an hcxs file with case no's already existing
				//Please note that the $scope.form.assignCaseNo will not be filled when a form is imported
				else
				{
					for (var i = 0; i < deviceArrayLength; i++) {
						if($scope.devices.device[i].assignCaseNo!="" && $scope.devices.device[i].assignCaseNo!=undefined && $scope.devices.device[i].assignCaseNo!=null)
							{
								$scope.devices.device[i].caseNo = $scope.devices.device[i].assignCaseNo;
							}						
					}
				}
	    	} else {
	    		// Report type: "New".
	    		
	    		// Do nothing now.
	    	}
		}	    	
	};
	
	//----------------------------END OF CASE NUMBER FUNCTIONS---------------------------------------------------------------------------

	//----------------------------START OF DOCUMENTS---------------------------------------------------------------------------
	//Note: the scope messages were passed in as parameters and not just commonCtrlMessages from commonCtrl.js because currently,
	//the messages are properly set based on language.  
	$scope.storeDocument = function (files) {commonCtrlMethods.storeDocument(files,$scope.filesRejected,$scope.fileSuccessMessage,
	$scope.fileCheckingError,$scope.duplicationMsg,$scope.fileExtensionList,$scope.mimeTypeNotAcceptMsg,$scope.totalFileSize,
	$scope.singleFileSizeMaxExceedMsg,$scope.totalFileSizeMaxExceedMsg,$scope.fileUploadSuccessMsg,$scope.fileNameLengthExceedMsg,$scope.documents.document,commonCtrlMethods,$scope);};
	
	// Start: handle adding/removing documents  
	$scope.fileCheckingError=[{'errorMessage':''}];
	$scope.fileSuccessMessage={'successMessage':''};
	$scope.totalFileSize={'size':0};
	$scope.filesRejected=[{'filename':''}];
	$scope.documents={};
	$scope.documents.document=[];
	$scope.deleteDocument = function(index,selectedfileSize){commonCtrlMethods.deleteDocument(index,$scope,$timeout,
            						  														  $scope.fileCheckingError,$scope.filesRejected,$scope.fileSuccessMessage,
            						  														  $scope.totalFileSize,$scope.documents.document,
            						  														  selectedfileSize,$scope.totalFileSizeMaxExceedMsg,
            						  														  'form_formIdentifierDisplay');}
	$scope.deleteAllDocuments = function(){commonCtrlMethods.deleteAllDocuments($scope.documents.document,$scope.totalFileSize,
                              			   										$scope.fileCheckingError,$scope.filesRejected,$scope.fileSuccessMessage,
										   										'form_formIdentifierDisplay');}
    $scope.$on('ngRepeatFinishedDocuments', function() {
  		
    	// Set focus on the first element of the newly added document block.
    	var indexOfLastElement = $scope.documents.document.length-1;
    	
    	// Note if there is only one element, don't set focus 
    	// because it is not added by the "Add" button.
    	if (indexOfLastElement != 0) {
    		angular.element("#document_documentType_" + indexOfLastElement).focus();
    	}
    });
	// End: handle adding/removing documents.
	
	//----------------------------END OF DOCUMENTS---------------------------------------------------------------------------
  
	//----------------------------START OF AFFECTED PERSON---------------------------------------------------------------------------
	$scope.incident = {};
	$scope.incident.affectedPersons = {};
    $scope.incident.affectedPersons.affectedPerson = [{}];
    $scope.incident.totalAffectedPersons = {size: 1};
    
    $scope.addAffectedPerson = function () {    	
    	var currentIndex = $scope.incident.affectedPersons.affectedPerson.length;    	
    	$scope.incident.affectedPersons.affectedPerson.push({});
        $scope.incident.totalAffectedPersons.size = currentIndex + 1;
    };
    
    $scope.deleteAffectedPerson = function (index) {
        $scope.incident.affectedPersons.affectedPerson.splice(index, 1);
        var currentSize = $scope.incident.affectedPersons.affectedPerson.length;
        $scope.incident.totalAffectedPersons.size = currentSize;
        
        // Set focus to the first element of the next affected person block.
        // If there is no next block, set focus on the "Add a Person" button.
        if (index == currentSize) {
        	angular.element("#affectedPerson_addPerson").focus();
        } else {
        	$timeout(function () {
        		angular.element("#affectedPerson_lkpReltnshipToIncidentId_" + index).focus();
			});
        }
    };
    
    $scope.resetAgeInMonthsAndYears = function (index) {
    	$scope.incident.affectedPersons.affectedPerson[index].ageYrs = '';
    	$scope.incident.affectedPersons.affectedPerson[index].ageMths = '';
    	$scope.incident.affectedPersons.affectedPerson[index].ageMths_temp = '';
    };
    
    $scope.populateAgeInMonths = function (type, value, index) {    	
    	if (type == 'year') {
    		$scope.incident.affectedPersons.affectedPerson[index].ageMths = value * 12;
    	} else if (type == 'month') {
    		$scope.incident.affectedPersons.affectedPerson[index].ageMths = value;
    	}
	};
	
	$scope.resetWeightKgsLbs = function (index) {
    	$scope.incident.affectedPersons.affectedPerson[index].weightKgs = '';
    	$scope.incident.affectedPersons.affectedPerson[index].weightLbs = '';
    };
    
    $scope.populateWeightKgs = function (weightLbsValue, index) {
    	//If the value includes an accepted value that contains commas for english and spaces for french we need to remove these characters before
    	//the calculation to months can be performed.
    	var language = $( "html" ).attr("lang");
    	if(language=="en")
		{
    		weightLbsValue=weightLbsValue.replace(/\,/g,"").replace(/\s+/g, '');
		}
		else if(language=="fr")
		{	
			weightLbsValue=weightLbsValue.replace(/\,/g,".").replace(/\s+/g, '')
		}
		$scope.incident.affectedPersons.affectedPerson[index].weightKgs = Number((weightLbsValue * 0.453592).toFixed(2));
	}
    
    $scope.resetAffectedPersonLkpIncidentTypeId = function (index) {
    	if($scope.incident.affectedPersons.affectedPerson[index].lkpReltnshipToIncidentId==null)
    		{
    		$scope.incident.affectedPersons.affectedPerson[index].lkpReltnshipToIncidentId="";
    		}
    	$scope.incident.affectedPersons.affectedPerson[index].lkpIncidentTypeId = "";
    };
    
    $scope.$on('ngRepeatFinishedAffectedPersons', function() {
    	// No need to apply "wb-init.wb-date" because there are no date types.
    	
    	// Set focus on the first element of the newly added affected person block.
    	var indexOfLastElement =null;
    	if($scope.incident.totalAffectedPersons!=null)
    	{
    		indexOfLastElement = $scope.incident.totalAffectedPersons.size - 1;
    	}
    	
    	// Note if there is only one contact block, don't set focus on its first element
    	// because this block is not added by the "Add" button.
    	if (indexOfLastElement != 0) {
    		angular.element("#affectedPerson_lkpReltnshipToIncidentId_" + indexOfLastElement).focus();
    	}
    	//Apply the validation again after an affected person is added.  Do not re-validate on first initial load because that is already
    	//covered by $(".wb-frmvld").on("wb-ready.wb-frmvld", function (event) { in html form
    	if($scope.incident.affectedPersons.affectedPerson.length>1 && !$scope.isAutoFill)
		{
    	   var language = $( "html" ).attr("lang");
    	    validateNumberYearMD('age_validation_year_MD',language);
    	    validateNumberMonth('age_validation_month_MD',language);
    	    validateNumberTwoDecimalsPounds('weight_validation_weight_LBS_MD',language);
    	    validateNumberTwoDecimalsKG('weight_validation_weight_KG_MD',language);
		}
    });
    //----------------------------END OF AFFECTED PERSON---------------------------------------------------------------------------
    
    //----------------------------START OF DEVICES---------------------------------------------------------------------------    
    // Start: handle adding/removing devices. 
    $scope.devices = {};    
    $scope.devices.device = [{'organizations':{'organization':[{}]},'manufacturer':{}}];
	$scope.devices.device.organizations = {};
	$scope.devices.device.organizations.organization = [{}];
    
	$scope.addDevice = function () {
	    $scope.devices.device.push({'organizations':{'organization':[{}]},'manufacturer':{}});
	    
	    // 51749: Importer; 545597: Importer on behalf of the manufacturer
	    if ($scope.submitter.lkpContactContextId != null && $scope.submitter.lkpContactContextId != '' && 
            ($scope.submitter.lkpContactContextId == '51749'  || $scope.submitter.lkpContactContextId == '545597'))
	    {
	    	var currentSize = $scope.devices.device.length;
	    	
	    	$scope.devices.device[currentSize - 1].manufacturer = {};
	    	$scope.devices.device[currentSize - 1].manufacturer.lkpContactContextId = '51751';	    	
	    }
    };
    
    $scope.deleteDevice = function (index) {
    	$scope.devices.device.splice(index, 1);
    	
       	var currentSize = $scope.devices.device.length;
       	
       	// Set focus to the first element of the next device block.
       	// If there is no next block, set focus on the "Add a Person" button.
       	if (index == currentSize) {
       		angular.element("#device_addDevice").focus();
       	} else {
       		$timeout(function () {
       			var reportTypeId= $scope.report.lkpReportTypeId;
    	      	if (reportTypeId == "52386") {
    	      		angular.element("#device_assignCaseNo_" + index).focus();
    	      	} else if (reportTypeId == "52387") {
        			angular.element("#device_caseNo_" + index).focus();
        		}
			});
       	}
    };
    
    $scope.$on('ngRepeatFinishedDevices', function(event, args) {
    	$("input[type=date]").trigger("wb-init.wb-date");
    	
    	var language = $("html").attr("lang");
    	var errorMessage;
    	if (language == "fr") {
    		errorMessage = "Ce champ est obligatoire si d'autre champs de cette section sont remplis.";
    		errorMessage2 = "Mauvais format pour ce champ. Utilisez ce format: ex. 2014-000001.";
		}
		else {
			errorMessage = "This field is required if some fields in this section are filled.";
			errorMessage2 = "Wrong format for this field. Use this format: ex. 2014-000001.";
		}
    	
    	// Set focus on the first element of the newly added device block.
    	// Note: args[0] is the current index ng repeat (device).
    	
    	// Note if there is only one contact block, don't set focus on its first element
    	// because this block is not added by the "Add" button.
    	if (args[0] != 0) {
    		var reportTypeId= $scope.report.lkpReportTypeId;
	      	if (reportTypeId == "52386") {
	      		angular.element("#device_assignCaseNo_" + args[0]).focus();
	      	} else if (reportTypeId == "52387") {
    			angular.element("#device_caseNo_" + args[0]).focus();
    		}
	      	
	      	validateOrganizationContactContext(args[0], "0", errorMessage);
	      	validateDeviceCaseNumber(args[0], errorMessage2);
	   		if(!$scope.isAutoFill)
    		{
    			var language = $( "html" ).attr("lang");
    			validateEmail('emailValidation', language);
    		}
    	}
    });
    
    //----------------------------START ORGANIZATIONS---------------------------------------------------------------------------     
    $scope.addOrganization = function (index) {    	 
    	$scope.devices.device[index].organizations.organization.push({});
    };
    
    $scope.deleteOrganization = function (index, parentIndex) {
        $scope.devices.device[parentIndex].organizations.organization.splice(index, 1);
        
        var currentSize = $scope.devices.device[parentIndex].organizations.organization.length;
        
        // Set focus to the first element of the next organization block.
        // If there is no next block, set focus on the "Add a Person" button.
        if (index == currentSize) {
        	angular.element("#organization_addOrganization_" + parentIndex).focus();
        } else {
        	$timeout(function () {
        		angular.element("#organization_lkpContactContextId_" + parentIndex + index).focus();
			});
        }
    };
    
    $scope.$on('ngRepeatFinishedOrganizations', function(event, args) {
    	$("input[type=date]").trigger("wb-init.wb-date");
    	
    	var language = $("html").attr("lang");
    	var errorMessage;
    	if (language == "fr") {
    		errorMessage = "Obligatoire si d'autre champs de cette section sont remplis.";
		}
		else {
			errorMessage = "Required if some fields in this section are filled.";
		}
    	
    	// Set focus on the first element of the newly added affected person block.
    	// Note: args[0] is the parent index of ng repeat (device), 
    	// args[1] is the current index ng repeat (organization).
    	
    	// Note if there is only one contact block, don't set focus on its first element
    	// because this block is not added by the "Add" button.
    	if (args[1] != 0) {
    		angular.element("#organization_lkpContactContextId_" + args[0] + args[1]).focus();
    		validateOrganizationContactContext(args[0], args[1], errorMessage);
       		if(!$scope.isAutoFill)
    		{
    			var language = $( "html" ).attr("lang");
    			validateEmail('emailValidation', language);
    		}
    	}
    });
    //----------------------------END OF ORGANIZATIONS-----------------------------------------------------------------------
     
    //----------------------------START MANUFACTURER---------------------------------------------------------------------------
    $scope.devices.device.manufacturer={};
    //----------------------------END OF MANUFACTURERS-----------------------------------------------------------------------
     
    //----------------------------END OF DEVICES---------------------------------------------------------------------------
    
	//START OF SUBMISSION AND FORM
	$scope.submission={};
	$scope.form={};
	//END OF SUBMISSION AND FORM
    
    //----------------------------START OF CALLING COMMON FUNCTIONS---------------------------------------------------------------------------
    $scope.populateObjectPropertyByValue= function (valueFrom, valueTo) {
     	commonCtrlMethods.populateObjectPropertyByValue(valueFrom, valueTo, $scope);
    };    
    $scope.populateObjectProperty= function (valueFrom, valueTo) {
     	commonCtrlMethods.populateObjectProperty(valueFrom, valueTo, $scope);
    };    
    $scope.populateCounty= function (lstCountry, otherCountry, hiddenCountry) {
     	commonCtrlMethods.populateCounty(lstCountry, otherCountry, hiddenCountry, $scope);
    };    
    $scope.resetCountryRelatedFields= function (otherCountry, lstProvince, lstState, region, hiddenProvinceRegion) {
     	commonCtrlMethods.resetCountryRelatedFields(otherCountry, lstProvince, lstState, region, hiddenProvinceRegion, $scope);
    };	
 	$scope.resetCountryRelatedFieldsNgRepeatSection= function (sectionLst,index,parentIndex, fieldsToEmpty) {
 		commonCtrlMethods.resetCountryRelatedFieldsNgRepeatSection(sectionLst,$scope,index,parentIndex,fieldsToEmpty);
    };
    $scope.populateObjectPropertyNgRepeatSection = function (sectionLst,index,parentIndex,fieldsToPopulate,fieldValueToAdd) { 
     	commonCtrlMethods.populateObjectPropertyNgRepeatSection(sectionLst,$scope,index,parentIndex,fieldsToPopulate,fieldValueToAdd);
    };    
    $scope.copyText = function (val, nm) {
    	commonCtrlMethods.copyText(val, nm);    	
    };
 	//----------------------------END OF CALLING COMMON FUNCTIONS---------------------------------------------------------------------------
     
    //----------------------------START OF CASE SUBTYPE FUNCTIONS---------------------------------------------------------------------------
     
    // If the report type is voluntary then the subtype is voluntary
	// if the report type is not just voluntary but a list of values then subtype is mandatory
	 $scope.setCaseSubType = function(objectArray) {

			 angular.forEach($scope.reportPurposes, function(val, key) 
			 {
				 
				 if(objectArray.length==1)
				 {
					//voluntary 
					 if(objectArray[0]=="545629")
					 {
						 $scope.submission.lkpCaseSubtypeId="545596";
					 }
					 //CMDSNet
					 else if(objectArray[0]=="546558")
					 {
						 $scope.submission.lkpCaseSubtypeId="545591";
					 }
					 else 
					 {
						 //Mandatory
						 $scope.submission.lkpCaseSubtypeId="545595";
					 }					
				 }				 
				 else 
				 {
					 //Mandatory
					 $scope.submission.lkpCaseSubtypeId="545595";
				 }
		 });		
    };

    //----------------------------END OF CASE SUBTYPE FUNCTIONS---------------------------------------------------------------------------
 
    //----------------------------START OF LIST------------------------------------------------------------------------------
    $scope.lstReportTypes = [                           
        {"id": "52386", "name": "New"},
        {"id": "52387", "name": "Update"}
    ];  
                      
    $scope.lstReportTypesF = [                           
        {"id": "52386", "name": "Nouveau"},
        {"id": "52387", "name": "Mise à jour"}
    ];
   
    $scope.report = {};
 	// Set the default value to the report type.
 	$scope.report.lkpReportTypeId = $scope.lstReportTypes[0].id;
 	
 	// Need to do this to manually save the ids of the checkboxes to the model.
 	$scope.report.reportPurposes = {};
 	$scope.report.reportPurposes.lkpPurposeId = [];
 	
 	$scope.addCategoryForXml = function(object, objectCat) {
		$scope.addCategory(object, objectCat);
	}
		
	$scope.addCategory = function(object, objectCat) {
		angular.forEach(object, function(value, key) {
			if (value.isSelected) {
				objectCat.push(value.id);
			}
    	});	
    }
	
	// Note the values in this array are stored in a alphabetical order based on english values
    $scope.reportPurposes = [
 	    {"id":"545634","text":"Preliminary report for incident IN Canada (10-day). <abbr title='Medical Device Regulations'>MDR</abbr> 60.(1)(a)(i) ",  "isSelected":false},
        {"id":"545635","text":"Preliminary report for incident IN Canada (30-day). <abbr title='Medical Device Regulations'>MDR</abbr> 60.(1)(a)(ii) ", "isSelected":false},
        {"id":"545636","text":"Preliminary report for incident OUTSIDE of Canada. <abbr title='Medical Device Regulations'>MDR</abbr> 60.(1)(b)", "isSelected":false},
        {"id":"545637","text":"Final report. <abbr title='Medical Device Regulations'>MDR</abbr> 61.(1)", "isSelected":false},
        {"id":"545640","text":"Incident report for devices authorized under Special Access. <abbr title='Medical Device Regulations'>MDR</abbr> 77", "isSelected":false},
        {"id":"545629","text":"Voluntary report", "isSelected":false},
        {"id":"546558","text":"CMDSNet", "isSelected":false}
    ];
 	
    // Note the values in this array are stored in a alphabetical order based on french values
 	$scope.reportPurposesF = [
		{"id":"545634","text":"Rapport préliminaire pour un incident qui s'est produit AU Canada conformément au paragraphe 60.(1)(a)(i) (10-jours)",  "isSelected":false},
		{"id":"545635","text":"Rapport préliminaire pour un incident qui s'est produit AU Canada conformément au paragraphe 60.(1)(a)(ii) (30-jours)", "isSelected":false},
		{"id":"545636","text":"Rapport préliminaire pour un incident qui s'est produit à l’étranger conformément au paragraphe 60.(1)(b)", "isSelected":false},
		{"id":"545637","text":"Rapport final conformément au paragraphe 61.(1)", "isSelected":false},
		{"id":"545640","text":"Rapport pour un incident conformément au paragraphe 77 (pour instruments médicaux autorisés sous Accès Spécial)", "isSelected":false},
		{"id":"545629","text":"Rapport volontaire d'un incident", "isSelected":false},
		{"id":"546558","text":"Rapport du réseau Sentinel canadien pour les matériels médicaux", "isSelected":false}
	];
     
	// CONFIRM BOX MESSAGES
	$scope.deleteAffectedPersonMsg="Affected Person";
	$scope.deleteOrganizationMsg="Organization ";
	//Please note the the semi-colon ";" is used to indicate the subsections within the section
	//This is only used for messages. 	
	$scope.deleteDeviceMsg="Device ";
	$scope.deleteDeviceMultiSubSectionMsg="Device ;Organization(s) ";
	
	$scope.deleteAffectedPersonMsgF="la personne affectée";
	$scope.deleteOrganizationMsgF="l'entreprise";
	$scope.deleteDeviceMultiSubSectionMsgF="l'instrument; entreprise(s)";
	$scope.deleteDeviceMsgF="l'instrument";
	//END OF CONFIRM BOX MESSAGES
     
     $scope.lstReporterType= [
        {"id": "538276", "name": "Agent"},       
        {"id": "538274", "name": "Health Care Provider"},
        {"id": "51749", "name": "Importer"},
        {"id": "545597", "name": "Importer on behalf of the manufacturer"}, 
        {"id": "51751", "name": "Manufacturer"}
     ];
                              
     $scope.lstReporterTypeF= [
        {"id": "538276", "name": "Agent"},           
        {"id": "51751", "name": "Fabricant"},
        {"id": "538274", "name": "Fournisseur de soins de santé"},
        {"id": "51749", "name": "Importateur"},
        {"id": "545597", "name": "Importateur au nom du fabricant"}
     ];
       
     $scope.lstComplainantType= [
        {"id": "51746", "name": "Consumer"},       
        {"id": "538274", "name": "Health Care Provider"},
        {"id": "51769", "name": "Other"}
     ];
                                                  
     $scope.lstComplainantTypeF= [
        {"id": "51746", "name": "Consommateur"},       
        {"id": "538274", "name": "Fournisseur de soins de santé"},
        {"id": "51769", "name": "Autre"}
     ];
   
     $scope.lstOrganizationType= [
        {"id": "51749", "name": "Importer"},       
        {"id": "51751", "name": "Manufacturer"},
        {"id": "51769", "name": "Other"}
     ];
                                                                          
     $scope.lstOrganizationTypeF= [
        {"id": "51751", "name": "Fabricant"},       
        {"id": "51749", "name": "Importateur"},
        {"id": "51769", "name": "Autre"}
     ];  
   
     $scope.lstWasReportedTo= [
        {"id": "1501", "name": "Yes"},       
        {"id": "1502", "name": "No"},
        {"id": "1503", "name": "Unknown"}
     ];
                                                                                                   
     $scope.lstWasReportedToF= [
        {"id": "1501", "name": "Oui"},       
        {"id": "1502", "name": "Non"},
        {"id": "1503", "name": "Inconnu"}
     ]; 
   
     $scope.lstIncidentEnvironment= [
        {"id": "545502", "name": "Home"},
        {"id": "545503", "name": "Hospital"},
        {"id": "545504", "name": "Nursing Home / Long Term Care Facility"},
        {"id": "545505", "name": "Outpatient"},        
        {"id": "545506", "name": "Unknown"},
        {"id": "548752", "name": "Other"} 
     ];
                                                                                                                         
     $scope.lstIncidentEnvironmentF= [
        {"id": "545502", "name": "Domicile"},
        {"id": "545504", "name": "Foyer de soins infirmiers ou centre de soins de longue durée"},                              
        {"id": "545503", "name": "Hôpital"},
        {"id": "545505", "name": "Soins en clinique externe"},        
        {"id": "545506", "name": "Inconnu"},
        {"id": "548752", "name": "Autre"} 
     ];   
   
     $scope.lstRelationshipToAffectedPrsn= [
        {"id": "545642", "name": "Health Care Provider"},                                  
        {"id": "546604", "name": "Patient"}, 
        {"id": "545648", "name": "Other"}
     ];  
                                                  
     $scope.lstRelationshipToAffectedPrsnF= [
        {"id": "545642", "name": "Fournisseur de soins de santé"},                                  
        {"id": "546604", "name": "Patient"}, 
        {"id": "545648", "name": "Autre"}
     ];
  
     $scope.lstGender = [
        {"id": "52392", "name": "Female"},                
        {"id": "52393", "name": "Male"},
        {"id": "545671", "name": "Unknown"},
        {"id": "616902", "name": "Other"}         
     ];
    
     $scope.lstGenderF= [
        {"id": "52392", "name": "Femme"},                
        {"id": "52393", "name": "Homme"},
        {"id": "545671", "name": "Inconnu"},
		{"id": "616902", "name": "Autre"}
     ];
    
     $scope.lstLevelHarmHCP= [
        {"id": "545643", "name": "Death"},                
        {"id": "545646", "name": "Serious Injury"},
        {"id": "545644", "name": "Injury"},
        {"id": "545645", "name": "Potential for Death or Serious Injury"},
        {"id": "551621", "name": "Potential for Harm (non serious)"},
        {"id": "545647", "name": "Unknown"}
     ];

     $scope.lstLevelHarmHCPF= [
        {"id": "545643", "name": "Décès"},                
        {"id": "545646", "name": "Blessure grave"},
        {"id": "545644", "name": "Blessure"},
        {"id": "545645", "name": "Possibilité de décès ou de blessure grave"},
        {"id": "551621", "name": "Possibilité d'un préjudice (non grave)"},
        {"id": "545647", "name": "Inconnu"}
     ];	
     
     $scope.lstLevelHarmPatient= [
        {"id": "546605", "name": "Death"},                
        {"id": "546608", "name": "Serious Injury"},
        {"id": "546606", "name": "Injury"},
        {"id": "546607", "name": "Potential for Death or Serious Injury"},
        {"id": "551622", "name": "Potential for Harm (non serious)"},
        {"id": "546609", "name": "Unknown"}
     ];

     $scope.lstLevelHarmPatientF= [
        {"id": "546605", "name": "Décès"},                
        {"id": "546608", "name": "Blessure grave"},
        {"id": "546606", "name": "Blessure"},
        {"id": "546607", "name": "Possibilité de décès ou de blessure grave"},
        {"id": "551622", "name": "Possibilité d'un préjudice (non grave)"},
        {"id": "546609", "name": "Inconnu"}
     ];
     
     $scope.lstLevelHarmOther= [
        {"id": "545649", "name": "Death"},                
        {"id": "546602", "name": "Serious Injury"},
        {"id": "546600", "name": "Injury"},
        {"id": "546601", "name": "Potential for Death or Serious Injury"},
        {"id": "551623", "name": "Potential for Harm (non serious)"}, 
        {"id": "546603", "name": "Unknown"}
     ];

     $scope.lstLevelHarmOtherF= [
        {"id": "545649", "name": "Décès"},                
        {"id": "546602", "name": "Blessure grave"},
        {"id": "546600", "name": "Blessure"},
        {"id": "546601", "name": "Possibilité de décès ou de blessure grave"},
        {"id": "551623", "name": "Possibilité d'un préjudice (non grave)"},
        {"id": "546603", "name": "Inconnu"}
     ];
     
     $scope.lstWeightOptions= [
        {"id": "1", "name": "Kg"},                
        {"id": "2", "name": "Lbs"}
     ];
  
     $scope.lstWeightOptionsF= [
        {"id": "1", "name": "Kilogrammes"},              
        {"id": "2", "name": "Livres"}
     ];


     $scope.lstDocumentTypes= [
        {"id": "52023", "name": "Correspondence"},
        {"id": "538291", "name": "Image"},
        {"id": "538292", "name": "Letter"},
        {"id": "52087", "name": "Test data"},        
        {"id": "52089", "name": "Other Documents"}
     ];
   
     $scope.lstDocumentTypesF= [
   	    {"id": "52023", "name": "Correspondance"},       
        {"id": "52087", "name": "Données d'essai"},
        {"id": "538291", "name": "Image"},
        {"id": "538292", "name": "Lettre"},        
        {"id": "52089", "name": "Autres documents"}
     ];     
    
     $scope.lstReleaseInfo= [
        {"id": "1501", "name": "Yes"},
        {"id": "1502", "name": "No"}
     ]; 
                        
     $scope.lstReleaseInfoF= [
        {"id": "1501", "name": "Oui"},
        {"id": "1502", "name": "Non"}
     ];   
  
     $scope.lstDeviceClassifications= [
        {"id": "545609", "name": "I"},
        {"id": "545610", "name": "II"},
        {"id": "545611", "name": "III"},
        {"id": "545612", "name": "IV"}
     ];
     $scope.lstDeviceClassificationsF= [
      {"id": "545609", "name": "I"},
      {"id": "545610", "name": "II"},
      {"id": "545611", "name": "III"},
      {"id": "545612", "name": "IV"}
      ];
     
     $scope.lstEmittingRadiation= [
      {"id": "1501", "name": "Yes"},
      {"id": "1502", "name": "No"},
      {"id": "1503", "name": "Unknown"}
      ]; 
                                            
     $scope.lstEmittingRadiationF= [
      {"id": "1501", "name": "Oui"},
       {"id": "1502", "name": "Non"},
       {"id": "1503", "name": "Inconnu"}
      ]; 
    
     $scope.lstSingleUse= [
        {"id": "1501", "name": "Yes"},
        {"id": "1502", "name": "No"},
        {"id": "1503", "name": "Unknown"}        
      ]; 
                                                                      
     $scope.lstSingleUseF= [
        {"id": "1501", "name": "Oui"},
        {"id": "1502", "name": "Non"},
        {"id": "1503", "name": "Inconnu"}
      ];
     
      $scope.lstReprocessed= [
      {"id": "1501", "name": "Yes"},
      {"id": "1502", "name": "No"},
      {"id": "1503", "name": "Unknown"}
      ]; 
                                                                                                                                                      
      $scope.lstReprocessedF= [
      {"id": "1501", "name": "Oui"},
      {"id": "1502", "name": "Non"},
      {"id": "1503", "name": "Inconnu"}
      ];
    
     $scope.lstAvailableEvaluation= [
       {"id": "1501", "name": "Yes"},
       {"id": "1502", "name": "No"},
       {"id": "1503", "name": "Unknown"}
     ]; 
                                                                                        
     $scope.lstAvailableEvaluationF= [
       {"id": "1501", "name": "Oui"},
       {"id": "1502", "name": "Non"},
       {"id": "1503", "name": "Inconnu"}
     ];
    
     $scope.lstDeviceStatus= [
      {"id": "545613", "name": "Class I Medical Device"},
      {"id": "545614", "name": "Investigation Testing"},
      {"id": "543877", "name": "Licensed"},       
      {"id": "543878", "name": "Not Licensed"},
      {"id": "538227", "name": "Special Access"},
      {"id": "545615", "name": "Unknown"}
     ]; 
    
     $scope.lstDeviceStatusF= [
      {"id": "538227", "name": "Accès spécial"},
      {"id": "545614", "name": "Essais expérimentaux"},       
      {"id": "545613", "name": "Instrument médical de classe I"},
      {"id": "543878", "name": "Non visé par la licence"},
      {"id": "543877", "name": "Visé par la licence"},
      {"id": "545615", "name": "Inconnu"}
     ]; 
    
     //----------------------------END OF LIST------------------------------------------------------------------------------
 	$scope.isAutoFill=false;
 	$scope.isAutoFillForReporterType=false;
 	$scope.isAutoFillForReportPurpose=false;
     //----------------------------START OF IMPORT/EXPORT FUNCTIONS---------------------------------------------------------------------------
     $scope.exportSections = ['form',
                     	     'report',
                    	     'submission',
                    	     'submitter',
                    	     'complainant',
                    	     'incident', 
                    	     'devices',
                    	     'investigation',
                    	     'documents'];

     $scope.exportExclusions = [{'section': 'submitter', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name':'lstState'},{'name': 'region'}]},
                               {'section': 'incident.affectedPersons.affectedPerson','fields': [{'name': 'ageRange'}, {'name': 'ageYrs'}, {'name': 'ageMths_temp'}, {'name': 'weightOption'}, {'name': 'weightLbs'}]},
                               {'section': 'incident', 'fields': [{'name': 'totalAffectedPersons'},{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name':'lstState'},{'name': 'region'}]}, 
                               {'section': 'complainant', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name':'lstState'},{'name': 'region'}]}, 
                               {'section': 'devices.device', 'fields': [{'name': 'assignCaseNo'}]},
                               {'section': 'devices.device.organizations.organization', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name': 'lstState'}, {'name': 'region'}]}, 
                               {'section': 'devices.device.manufacturer', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name': 'lstState'}, {'name': 'region'}]}, 
                               {'section': 'form', 'fields': [{'name': 'instructions'}, {'name': 'assignCaseNo'}, {'name': 'submissionNo'},{'name':'formEnvironment'}]},
                               {'section': 'documents.document', 'fields': [{'name': 'fileDataUrl'},{'name':'fileSize'}]}];
     
     $scope.nameSpace="http://www.hc-sc.gc.ca/schema/MD-IM-0001.08";

     $scope.formDataChange = function() {
     	var language = $("html").attr("lang");    
    	var reportPurposeObject;
    	
    	if (language == "en") { 		 	
 		 	reportPurposeObject = $scope.reportPurposes;
 	 	} else { 	 		
 	 		reportPurposeObject = $scope.reportPurposesF;
 	 	}
  	
    	 	// Empty previous values from array in order to store the new values.
 	 	$scope.report.reportPurposes.lkpPurposeId = [];
 	    $scope.addCategoryForXml(reportPurposeObject, $scope.report.reportPurposes.lkpPurposeId);
 	    $scope.setCaseSubType($scope.report.reportPurposes.lkpPurposeId);
 	    $scope.saveHiddenFieldValues();
 	    commonCtrlMethods.updateFormSaveUrlNOTIEBrowser($scope.exportSections,
 	    									$scope.exportExclusions,
 	    									$scope.nameSpace, $scope)
     };
     $scope.formDataChangeIEBrowserOnly = function() {
     	var language = $( "html" ).attr("lang");
     	var reportPurposeObject;  
     	
    	if (language == "en") { 		 	
 		 	reportPurposeObject = $scope.reportPurposes;
 	 	} else { 	 		
 	 		reportPurposeObject = $scope.reportPurposesF;
 	 	}  	
    	 	// Empty previous values from array in order to store the new values.
 	 	$scope.report.reportPurposes.lkpPurposeId = [];
 	    $scope.addCategoryForXml(reportPurposeObject, $scope.report.reportPurposes.lkpPurposeId);
 	    $scope.setCaseSubType($scope.report.reportPurposes.lkpPurposeId);
     	$scope.saveHiddenFieldValues();
 	    commonCtrlMethods.updateFormSaveUrlIEBrowserOnly($scope.exportSections,
 	    									$scope.exportExclusions,
 	    									$scope.nameSpace, $scope)
     };
     $scope.saveAndOrShowDoc=function(href,filename)
     {
     	return commonCtrlMethods.saveAndOrShowDocumentFireFoxChrome(href);
     };
           
      $scope.saveAndOrShowDocIEBrowser=function(href,filename,isShow)
      {
      	return commonCtrlMethods.saveAndOrShowDocument(href,filename,isShow);
      }
     $scope.saveHiddenFieldValues = function()
     {
    	var formIdentifier=""; 
    	var instructions="";
    	var language = $("html").attr("lang");
      	var languageId;     	 	
      	if (language == "en")
      	{ 
      		languageId = 512051;
      		formIdentifier="MD-IM-0001.08";
      		instructions = "To View this form please visit https://healthycanadians.gc.ca/apps/radar/MD-IM-0001.08.html and go to the final section to load the form.";
   	 	} 
      	else
      	{  
      		languageId = 512052;
      		formIdentifier="MD-IM-0002.08";
      		instructions = "Pour consulter ce formulaire, veuillez visiter https://canadiensensante.gc.ca/apps/radar/MD-IM-0002.08.html et allez à la dernière section pour charger le formulaire.";
   	 	} 
      	$scope.form.instructions=instructions;
      	$scope.form.formIdentifier=formIdentifier;
    	 $scope.form.formLang=languageId;
    	 $scope.submission.prgrmId=3;
    	 $scope.submission.lkpCaseTypeId=545590;
    	 $scope.submission.subjectDefId=1;
    	 $scope.submission.lkpSubmissionTypeId=1537;
     }
     
     $scope.importFormData = function() {
    	 //set isAutoFillForReporterType to true to ensure that reporter type checking is disabled because the information is being prefilled.  No need to evaluate the report type
    	 $scope.isAutoFillForReporterType=true;
    	 $scope.isAutoFillForReportPurpose=true;
     	var checkBoxArrays = [{'section': 'report.reportPurposes', 'fields': {'name': 'lkpPurposeId'},'scopeArrayE': 'reportPurposes', 'scopeArrayF': 'reportPurposesF'}];
     	
         commonCtrlMethods.formDataImport($scope,checkBoxArrays);
     };
     
     $scope.exportModel = function () {
    	var language = $("html").attr("lang");
 
     	var reportPurposeObject;     	 	
     	if (language == "en") {
  		 	reportPurposeObject = $scope.reportPurposes;
  	 	} else {

  	 		reportPurposeObject = $scope.reportPurposesF;
  	 	}   	
     	// Empty previous values from array in order to store the new values.
  	 	$scope.report.reportPurposes.lkpPurposeId = [];
  	    $scope.addCategoryForXml(reportPurposeObject, $scope.report.reportPurposes.lkpPurposeId);
		//Method to set case subtype based on report type
		$scope.setCaseSubType($scope.report.reportPurposes.lkpPurposeId);
		$scope.saveHiddenFieldValues();
        var xmlDoc = commonCtrlMethods.submitFormData($scope.exportSections, $scope.exportExclusions, $scope.nameSpace, $scope, $http);
     };
     
     $scope.submitForm = function() {
    	 $("#hcform").data("validator").settings.submitHandler = function () {
    		 $scope.exportModel();
    	 };
     };
     //----------------------------END OF IMPORT/EXPORT FUNCTIONS---------------------------------------------------------------------------
}]);
	
// JQuery validation function.
// Validate the case number: must be mandatory if the report type is "Update", and must be in the format of 
// YYYY-xxxxxx, ex. 2014-000001.
function validateDeviceCaseNumber(index, errorMessage) {
	$.validator.addMethod("caseNoRegex", function(value, element, regexpr) {
	    return this.optional(element) || regexpr.test(value);
	}, errorMessage);
	
	$("#device_caseNo_" + index).each(function () {
		$(this).rules('add', {
			required: true,
			caseNoRegex: /^(19|20)\d{2}-\d{6}$/
		});
	});
}

function validateComplainantTypeContactContext(errorMessage) {
	$("#complainant_lkpContactContextId").each(function () {
		$(this).rules('add', {
			required: function(element) {
				return $("#complainant_personName").val().length !== 0 ||
				       $("#complainant_telephoneNumber").val().length !== 0 ||
				       $("#complainant_email").val().length !== 0 ||
				       $("#complainant_address").val().length !== 0 ||
				       $("#complainant_city").val().length !== 0 ||
				       $("#complainant_postalCode").val().length !== 0 ||
				       $("#complainant_lstCountry").val().length !== 0;
			},
		    messages: {
		    	required: errorMessage
		    }
		});
	});
}

function validateOrganizationContactContext(parentIndex, index, errorMessage) {
	var contactContextId 	= "#organization_lkpContactContextId_" + parentIndex + index;
	var organizationName 	= "#organization_organizationName_" + parentIndex + index;
	var identifier 			= "#organization_organizationIdentifier_" + parentIndex + index;
	var address 			= "#organization_address_" + parentIndex + index;
	var city 				= "#organization_city_" + parentIndex + index;
	var postalCode 			= "#organization_postalCode_" + parentIndex + index;
	var lstCountry 			= "#organization_lstCountry_" + parentIndex + index;	
	var personName 			= "#organization_personName_" + parentIndex + index;
	var titleWithinOrg		= "#organization_titleWithinOrganization_" + parentIndex + index;
	var email 				= "#organization_email_" + parentIndex + index;
	var telphoneNumber 		= "#organization_telephoneNumber_" + parentIndex + index;
	var lkpCntctCntxtId 	= "#organization_lkpCntctCntxtId_" + parentIndex + index;
	var reportedDate 		= "#organization_reportedDate_" + parentIndex + index;
	
	$(contactContextId).each(function () {
		$(this).rules('add', {
			required: function(element) {
				return $(organizationName).val().length !== 0 ||
				       $(identifier).val().length !== 0 ||
				       $(address).val().length !== 0 ||
				       $(city).val().length !== 0 ||
				       $(postalCode).val().length !== 0 ||
				       $(lstCountry).val().length !== 0 ||
				       $(personName).val().length !== 0 ||
				       $(titleWithinOrg).val().length !== 0 ||
				       $(email).val().length !== 0 ||
				       $(telphoneNumber).val().length !== 0 ||
				       $(lkpCntctCntxtId).val().length !== 0 ||
				       $(reportedDate).val().length !== 0;
			},
		    messages: {
		    	required: errorMessage
		    }
		});
	});
}

window.onbeforeunload = function (event) {
    var message = 'Sure you want to leave?';
    if (typeof event == 'undefined') {
        event = window.event;
    }
    if (event) {
        event.returnValue = message;
    }
    return message;
};
