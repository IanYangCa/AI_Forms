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

//Watch for changes in the drop down menu for document type
//A message will appear above the drop down menu until a document with document type of "communication" and a document with document type of "risk evluation report" is
formApp.directive('checkDocumentType', function() {
	  return {
	    require: 'ngModel',
	    link: function(scope, ele, attrs, c) {
	      scope.$watch(attrs.ngModel, function() {
	    	  var isMatchCommunication=false;
	    	  var isMatchRisk=false;
	    	  var isMatchDistribution=false;
	    	  var showDocumentTypeMessageObject="";
	    	  var language = $("html").attr("lang");
	    		if (language == "en") 
				{
	    			showDocumentTypeMessageObject = scope.documentTypeMessagesArray;
		   	 	} 
				else 
				{	   	 		
					showDocumentTypeMessageObject = scope.documentTypeMessagesArrayF;
		   	 	} 
	    	 
	    	  angular.forEach(scope.documents.document, function(value, key) {
	    		 
					if (value.lkpInfoResourceTypeId=='545598') {							
						isMatchCommunication=true;
						
					}
					if(value.lkpInfoResourceTypeId=='545599')
					{
						isMatchRisk=true;
					}
					if(value.lkpInfoResourceTypeId=='545689')
					{
						isMatchDistribution=true;
					}
		    	});
	    	 //For Recall Communication
	    	  if(isMatchCommunication && !isMatchRisk && !isMatchDistribution)
	    	  {
					angular.element(".detailsDocType").show();
	    		  //Place text into the paragraph element
	    		  //Dom manipulation is used due to angular ng-repeat having independent repeat sections
	    		  //Changes in one section will not affect changes in the anothe section
				 angular.element(".detailsDocType h5").html(showDocumentTypeMessageObject[0].title);
	    		angular.element(".detailsDocType p").html(showDocumentTypeMessageObject[0].name);
	    	  }
	    	  else if(isMatchCommunication && isMatchRisk && !isMatchDistribution)
	    	  {
					angular.element(".detailsDocType").show();
	    		  //Place text into the paragraph element
	    		  //Dom manipulation is used due to angular ng-repeat having independent repeat sections
	    		  //Changes in one section will not affect changes in the anothe section
				 angular.element(".detailsDocType h5").html(showDocumentTypeMessageObject[1].title);
	    		angular.element(".detailsDocType p").html(showDocumentTypeMessageObject[1].name);
	    	  }
	    	  else if(isMatchRisk && !isMatchCommunication && !isMatchDistribution)
	    	  {
					angular.element(".detailsDocType").show();
	    		  //Place text into the paragraph element
	    		  //Dom manipulation is used due to angular ng-repeat having independent repeat sections
	    		  //Changes in one section will not affect changes in the anothe section
				 angular.element(".detailsDocType h5").html(showDocumentTypeMessageObject[2].title);
	    		angular.element(".detailsDocType p").html(showDocumentTypeMessageObject[2].name);
	    	  }
	    	  else if(isMatchDistribution && isMatchCommunication && !isMatchRisk)
	    	  {
					angular.element(".detailsDocType").show();
	    		  //Place text into the paragraph element
	    		  //Dom manipulation is used due to angular ng-repeat having independent repeat sections
	    		  //Changes in one section will not affect changes in the anothe section
				 angular.element(".detailsDocType h5").html(showDocumentTypeMessageObject[3].title);
	    		angular.element(".detailsDocType p").html(showDocumentTypeMessageObject[3].name);
	    	  }	  
	    	  //For REcall Distribution List
	    	  else if(isMatchDistribution && !isMatchCommunication && !isMatchRisk)
	    	  {
					angular.element(".detailsDocType").show();
	    		  //Place text into the paragraph element
	    		  //Dom manipulation is used due to angular ng-repeat having independent repeat sections
	    		  //Changes in one section will not affect changes in the anothe section
				 angular.element(".detailsDocType h5").html(showDocumentTypeMessageObject[4].title);
	    		angular.element(".detailsDocType p").html(showDocumentTypeMessageObject[4].name);
	    	  }
	    	  else if(isMatchDistribution && !isMatchCommunication && isMatchRisk)
	    	  {
					angular.element(".detailsDocType").show();
	    		  //Place text into the paragraph element
	    		  //Dom manipulation is used due to angular ng-repeat having independent repeat sections
	    		  //Changes in one section will not affect changes in the anothe section
				 angular.element(".detailsDocType h5").html(showDocumentTypeMessageObject[5].title);
	    		angular.element(".detailsDocType p").html(showDocumentTypeMessageObject[5].name);
	    	  }  	
	     	  else if(!isMatchCommunication && !isMatchRisk && !isMatchDistribution)
	    	  {
	    		  angular.element(".detailsDocType").show();
	    		  //Place text into the paragraph element
	    		  //Dom manipulation is used due to angular ng-repeat having independent repeat sections
	    		  //Changes in one section will not affect changes in the anothe section
				 angular.element(".detailsDocType h5").html(showDocumentTypeMessageObject[6].title);
	    		angular.element(".detailsDocType p").html(showDocumentTypeMessageObject[6].name);
	    	  }	    	 
	    	  else if(isMatchCommunication && isMatchRisk && isMatchDistribution)
	    	  {
	    		  angular.element(".detailsDocType").hide();
	    	  }

	      });
	    }
	  }
	});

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

//Watch for changes in the drop down menu for who is reporting on medical form
//empty section information based on reporter type drop menu selection
formApp.directive('checkReporterType', function() {
	return {
	    require: 'ngModel',
	    link: function(scope, ele, attrs, c) {
	    	scope.$watch(attrs.ngModel, function() {
	    		var thisElementVal = ele.val();
		        
	    		// manufacturer
		        if (thisElementVal == 51751)
		        {
		        	scope.manufacturer = {};
		        	scope.manufacturer.lkpContactContextId = '51751';
		        } 
		       // importer or importer on behalf of the manufacturer or submitter for manufacturer or sumbitter for importer
	           else if(thisElementVal == 51749 || thisElementVal == 545597) {
	            	$(scope.devices.device).each(function() {
	            		$(this.organizations).each(function() {
		            		this.organization = [{"lkpContactContextId":"51749"}];	            		
		            	});            		
	            	});
	            }
	    	});
	    }
	}
});
//Watch for changes in the drop down menu value for report type 
formApp.directive('checkReportType', function() {
	  return {		
	    require: 'ngModel',
	    link: function(scope, ele, attrs, c) {
	      scope.$watch(attrs.ngModel, function() {
	    	  var language = $("html").attr("lang");
		      	var reportPurposeObject;  
				var arrayIdsMap=[];
		      	if (language == "en") 
				{
		   		 	reportPurposeObject = scope.reportPurposes;
		   	 	} 
				else 
				{	   	 		
		   	 		reportPurposeObject = scope.reportPurposesF;
		   	 	} 
	      	var reportTypeId= scope.report.lkpReportTypeId;
	      	if(reportTypeId=="52386" || reportTypeId=="52387")
	         {
			
				angular.forEach(reportPurposeObject,function(val,key)
				{
					if(val.isSelected)
					{
						arrayIdsMap.push(val.id);
					}
				});
			//Rule: 1 on its own is not valid 			
			var msg ="";
			var isShowActualRecallCompletnDateField=false;
			if(arrayIdsMap.length==1)
			{
				if(arrayIdsMap[0]=="545639")
				{			 
					//Rule: report purpose number 545639 is not valid on its own when report type is new
					angular.element("input[id='report_purpose_0']").prop("disabled", false);
					angular.element("input[id='report_purpose_1']").prop("disabled", false);
					if(reportTypeId!="52387")
					{	
						reportPurposeObject[1].isSelected=false;					
					}
					
					//Show the field "actualRecallCompletnDate" when report purpose is "reporting results of recall" 
						isShowActualRecallCompletnDateField=true;
				}
				else if(arrayIdsMap[0]=="545638")
				{					 
					angular.element("input[id='report_purpose_1']").prop("disabled", false);
					//Hide the field "actualRecallCompletnDate" when report purpose is not "reporting results of recall" 
					isShowActualRecallCompletnDateField=false;
				}
			}
			else if(arrayIdsMap.length==0)
			{
				 if(reportTypeId=="52386")
				 {
					 angular.element("input[id='report_purpose_0']").prop("disabled", false);
					 angular.element("input[id='report_purpose_1']").prop("disabled", true);
					 
				 }
				 else 
				 {
					 angular.element("input[id='report_purpose_0']").prop("disabled", false);
					 angular.element("input[id='report_purpose_1']").prop("disabled", false);
				 }			
				//Hide the field "actualRecallCompletnDate" when report purpose is not "reporting results of recall" 
				isShowActualRecallCompletnDateField=false;
			}
			else 
			{
				 if(reportTypeId=="52386")
				 {
					if(arrayIdsMap.indexOf("545638")>-1)
					{	
						angular.element("input[id='report_purpose_1']").prop("disabled", true);	
					 }
					 else(arrayIdsMap.indexOf("545639")>-1)
					 {
						angular.element("input[id='report_purpose_0']").prop("disabled", false);
						angular.element("input[id='report_purpose_1']").prop("disabled", false);	
					 }	
				 }
				 if(arrayIdsMap.indexOf("545638")>-1)
				 {
					//Hide the field "actualRecallCompletnDate" when report purpose is not "reporting results of recall" 
					isShowActualRecallCompletnDateField=true;
				 }
				 else
				 {
					 //Hide the field "actualRecallCompletnDate" when report purpose is not "reporting results of recall" 
					isShowActualRecallCompletnDateField=false;
				 }
			}

		//Display the investigation final date field if checkbox 545654 (final) has not been selected
		if(isShowActualRecallCompletnDateField)
		{
			scope.showHideSection.showSection=1;
		}
		else
		{
			scope.showHideSection.showSection=0;
			if(scope.isAutoFillForReportPurpose!=true && scope.investigation!=null && scope.investigation!=undefined)
				{
				scope.investigation.actualRecallCompletnDate ="";
				}
			
		}
	 }  
	      	//after inital load if form data is imported or autofilled set the value back to false so that normal functionality can proceed
	      	scope.isAutoFillForReportPurpose=false;
	      });
	    }
			
	  }
	});

formApp.controller('hcFormCtrl', ['$scope', '$upload', '$filter', '$http', '$timeout', 'commonCtrlMethods', 
	                     function ($scope, $upload, $filter, $http, $timeout, commonCtrlMethods) {
	
	//new
	$scope.isAutoFill=false; 
	$scope.isAutoFillForReportPurpose=false;
	$scope.isSubmitProcessing = false;
	var tempMap =commonCtrlMethods.retrieveUuid();
    $scope.uuidTemp=tempMap["uuid"];
	$scope.formIdTemp=tempMap["formId"];
	$scope.trackIdTemp=tempMap["trackId"];
	if(angular.element('#uuid').length)
		{

	commonCtrlMethods.retrieveDataAjaxXml($scope.uuidTemp,$scope.formIdTemp,$scope.trackIdTemp).then(function(data){
		var newDate;
	     		var jsonDoc = JSON.parse(JSON.stringify(data), function(key, value) {
	    			 if(value!=null && key.indexOf("Date") != -1 && value!=null) {
	    			   newDate = new Date(value);
	             	                    var convertedDate = new Date(newDate.getUTCFullYear(), newDate.getUTCMonth(), newDate.getUTCDate());
	                                	value=convertedDate;
	    			  }
	    			  else if(value!=null && key.indexOf("lkp")!=-1)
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
	//----------------------------START OF REPORT PURPOSE---------------------------------------------------------------------------
	$scope.showHideSection={'showSection':0};
	//----------------------------END OF REPORT PURPOSE---------------------------------------------------------------------------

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
	
	$scope.documentTypeMessagesArray = [                           
	                           {"id": "1", "name": "Please add a document with document type 'Recall Risk Evaluation Report' and 'Recall Distribution Information'.", "title":"WARNING"},
	                           {"id": "2", "name": "Please add a document with document type 'Recall Distribution Information'.", "title":"WARNING"},
	                           {"id": "3", "name": "Please add a document with document type 'Recall Communication' and 'Recall Distribution Information'.", "title":"WARNING"},
	                           {"id": "4", "name": "Please add a document with document type 'Recall Risk Evaluation Report'.", "title":"WARNING"},
	                           {"id": "5", "name": "Please add a document with document type 'Recall Communication' and 'Recall Risk Evaluation Report'.", "title":"WARNING"},
	                           {"id": "6", "name": "Please add a document with document type 'Recall Communication'.", "title":"WARNING"},
	                           {"id": "7", "name": "Please add a document with document type 'Recall Communication', 'Recall Distribution Information', AND 'Recall Risk Evaluation Report'.", "title":"WARNING"}

	                           
	]; 
	$scope.documentTypeMessagesArrayF = [                           
	       	                   {"id": "1", "name": "Veuillez ajouter un document de type « Rapport d'évaluation des risques lié au rappel » et « Information sur distribution du rappel ».", "title":"AVERTISSEMENT"},
	       	                   {"id": "2", "name": "Veuillez ajouter un document de type « Information sur distribution du rappel ».", "title":"AVERTISSEMENT"},
	       	                   {"id": "3", "name": "Veuillez ajouter un document de type « Communication de rappel » et  « Information sur distribution du rappel ».", "title":"AVERTISSEMENT"},
	       	                   {"id": "4", "name": "Veuillez ajouter un document de type « Rapport d'évaluation des risques lié au rappel ».", "title":"AVERTISSEMENT"},
	       	                   {"id": "5", "name": "Veuillez ajouter un document de type « Communication de rappel » et « Rapport d'évaluation des risques lié au rappel ».", "title":"AVERTISSEMENT"},
	       	                   {"id": "6", "name": "Veuillez ajouter un document de type « Communication de rappel ».", "title":"AVERTISSEMENT"},
	       	                   {"id": "4", "name": "Veuillez ajouter un document de type « Communication de rappel », « Information sur distribution du rappel » et « Rapport d'évaluation des risques lié au rappel ».", "title":"AVERTISSEMENT"}
    	                           
	];
	$scope.documentTypMessage="";
	$scope.showDocumentTypeMessage="";
	// End: handle adding/removing documents.
	//----------------------------END OF DOCUMENTS---------------------------------------------------------------------------
       
    //----------------------------START OF DEVICES---------------------------------------------------------------------------    
    // Start: handle adding/removing devices.
    $scope.devices = {};
    
    $scope.devices.device=[{'organizations':{'organization':[{"lkpContactContextId":"51749"}]}}];
	$scope.devices.device.organizations={};
	$scope.devices.device.organizations.organization=[{}];
    
	$scope.addDevice = function () {
    	$scope.devices.device.push({'organizations':{'organization':[{"lkpContactContextId":"51749"}]}});
    };    
    
    $scope.deleteDevice = function (index) {
       $scope.devices.device.splice(index, 1);
        
      	var currentSize = $scope.devices.device.length;
      	
      	// Set focus to the first element of the next device block.
      	// If there is no next block, set focus on the "Add Device" button.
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
    		errorMessage = "Mauvais format pour ce champ. Utilisez ce format: ex. 2014-000001.";
		}
		else {
			errorMessage = "Wrong format for this field. Use this format: ex. 2014-000001.";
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
    		
    		validateDeviceCaseNumber(args[0], errorMessage);
       		if(!$scope.isAutoFill)
    		{
    			var language = $( "html" ).attr("lang");
    			validateEmail('emailValidation', language);
    		}
    	}
    });
    
    //----------------------------START ORGANIZATIONS---------------------------------------------------------------------------
    $scope.addOrganization = function (index) {
    	$scope.devices.device[index].organizations.organization.push({"lkpContactContextId":"51749"});    
    }; 
    
    $scope.deleteOrganization = function (index, parentIndex) {
        $scope.devices.device[parentIndex].organizations.organization.splice(index, 1);
        
        var currentSize = $scope.devices.device[parentIndex].organizations.organization.length;
        
        // Set focus to the first element of the next organization block.
        // If there is no next block, set focus on the "Add Organization" button.
        if (index == currentSize) {
        	angular.element("#organization_addOrganization_" + parentIndex).focus();
        } else {
        	$timeout(function () {
        		angular.element("#organization_organizationIdentifier_" + parentIndex + index).focus();
			});
        }
    };   
    
    $scope.$on('ngRepeatFinishedOrganizations', function(event, args) {
    	$("input[type=date]").trigger("wb-init.wb-date");
    	
    	// Set focus on the first element of the newly added organization block.
    	// Note: args[0] is the parent index of ng repeat (organization), 
    	// args[1] is the current index ng repeat (organization).
    	
    	// Note if there is only one contact block, don't set focus on its first element
    	// because this block is not added by the "Add" button.
    	if (args[1] != 0) {
    		angular.element("#organization_organizationIdentifier_" + args[0] + args[1]).focus();
       		if(!$scope.isAutoFill)
    		{
    			var language = $( "html" ).attr("lang");
    			validateEmail('emailValidation', language);
    		}
    	}
    });
    //----------------------------END OF ORGANIZATIONS-----------------------------------------------------------------------
     
    //----------------------------START MANUFACTURER---------------------------------------------------------------------------
    //$scope.devices.device.manufacturer={};
    //----------------------------END OF MANUFACTURERS-----------------------------------------------------------------------
     
    //----------------------------END OF DEVICES---------------------------------------------------------------------------
    
    //----------------------------START INVESTIGATION---------------------------------------------------------------------------
    $scope.investigation={};
    //----------------------------END OF INVESTIGATION-----------------------------------------------------------------------
    
	//START OF SUBMISSION AND FORM
	$scope.submission={};
	$scope.form={};
	$scope.manufacturer={};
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
   
    // CONFIRM BOX MESSAGES
	$scope.deleteImporterMsg="Importer";
	$scope.deleteDeviceMsg="Device";
	$scope.deleteDeviceMultiSubSectionMsg="Device ;Importer(s)";
 
	$scope.deleteImporterMsgF="l'importateur";
	$scope.deleteDeviceMsgF="l'instrument";	
	$scope.deleteDeviceMultiSubSectionMsgF="l'instrument;importateur(s) ";
	//END OF CONFIRM BOX MESSAGES
    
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
 	    {"id":"545638","text":"Providing details of recall per Section 64 of the \n <em>Medical Devices Regulations</em>", "isSelected":false},
        {"id":"545639","text":"Reporting results of recall per Section 65 of the \n <em>Medical Devices Regulations</em>", "isSelected":false}
     ];
 	
    // Note the values in this array are stored in a alphabetical order based on french values
 	$scope.reportPurposesF = [
		{"id":"545638","text":"Fournir les détails du rappel en vertu de l'article 64 du  \n <em>Règlement sur les instruments médicaux</em>","isSelected":false},
		{"id":"545639","text":"Rendre compte des résultats de rappel en vertu de l'article 65 du \n <em>Règlement sur les instruments médicaux</em>","isSelected":false}
	];
     
    $scope.lstReporterType= [        
        {"id": "51749", "name": "Importer"},        
        {"id": "545597", "name": "Importer on behalf of the manufacturer"},
        {"id": "51751", "name": "Manufacturer"},
        {"id": "550603", "name": "Submitting for Importer"},
        {"id": "550602", "name": "Submitting for Manufacturer"}
    ];
                              
    $scope.lstReporterTypeF= [                
        {"id": "51751", "name": "Fabricant"},       
        {"id": "51749", "name": "Importateur"},
        {"id": "545597", "name": "Importateur au nom du fabricant"},
        {"id": "550603", "name": "Soumis pour l'importateur"},
        {"id": "550602", "name": "Soumis pour le fabricant"}
    ];
    
    $scope.lstOrganizationType= [
        {"id": "51749", "name": "Importer"},       
        {"id": "51751", "name": "Manufacturer"}
    ];
                                                                          
    $scope.lstOrganizationTypeF= [
        {"id": "51751", "name": "Fabricant"},       
        {"id": "51749", "name": "Importateur"}
    ];  
   
    $scope.lstDocumentTypes= [
        {"id": "545688", "name": "Consolidated Recall Report"},                
        {"id": "545598", "name": "Recall Communication"},
        {"id": "545689", "name": "Recall Distribution Information"},
        {"id": "545599", "name": "Recall Risk Evaluation Report"},
        {"id": "545690", "name": "Recall Strategy"}
    ];
   
    $scope.lstDocumentTypesF= [
	    {"id": "545598", "name": "Communication de rappel"},
	    {"id": "545689", "name": "Information sur distribution du rappel"},
   	    {"id": "545688", "name": "Rapport consolidé du rappel"},
        {"id": "545599", "name": "Rapport d'évaluation des risques lié au rappel"},
        {"id": "545690", "name": "Stratégie du rappel"}
    ];    
    
    $scope.lstReleaseInfo= [
        {"id": "1501", "name": "Yes"},
        {"id": "1502", "name": "No"}
    ]; 
                        
    $scope.lstReleaseInfoF= [
        {"id": "1501", "name": "Oui"},
        {"id": "1502", "name": "Non"}
    ];   
  
    $scope.lstHealthRiskClassification= [
        {"id": "542168", "name": "Type I"},
        {"id": "542169", "name": "Type II"},
        {"id": "542170", "name": "Type III"},        
        {"id": "545685", "name": "Unknown"}
    ]; 
    
    $scope.lstHealthRiskClassificationF= [
        {"id": "542168", "name": "Type I"},
        {"id": "542169", "name": "Type II"},
        {"id": "542170", "name": "Type III"},        
        {"id": "545685", "name": "Inconnu"}
    ];
     
    $scope.lstIncidentReported= [
      {"id": "1501", "name": "Yes"},
      {"id": "1502", "name": "No"}
    ]; 
                                                                           
    $scope.lstIncidentReportedF= [
      {"id": "1501", "name": "Oui"},
      {"id": "1502", "name": "Non"}
    ]; 
     
    $scope.lstIncidentReportedImporter= [
        {"id": "1501", "name": "Yes"},
        {"id": "1502", "name": "No"}
    ]; 
                                      
    $scope.lstIncidentReportedImporterF= [
        {"id": "1501", "name": "Oui"},
        {"id": "1502", "name": "Non"}
    ]; 
     
    $scope.lstIncidentReportedManufacturer= [
      {"id": "1501", "name": "Yes"},
      {"id": "1502", "name": "No"}
    ]; 
                                                                        
    $scope.lstIncidentReportedManufacturerF= [
       {"id": "1501", "name": "Oui"},
       {"id": "1502", "name": "Non"}
    ]; 
    
    //----------------------------END OF LIST------------------------------------------------------------------------------
    //----------------------------START OF IMPORT/EXPORT FUNCTIONS---------------------------------------------------------------------------
    $scope.exportSections = ['form',
                     	     'report',
                    	     'submission',
                    	     'submitter',
                    	     'manufacturer',
                    	     'incident', 
                    	     'devices',
                    	     'investigation',
                    	     'documents'];

     $scope.exportExclusions = [{'section': 'submitter', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name':'lstState'},{'name': 'region'}]},
                                {'section': 'manufacturer', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name':'lstState'},{'name': 'region'}]},
                                {'section': 'devices.device', 'fields': [{'name': 'assignCaseNo'}]},
                                {'section': 'devices.device.organizations.organization', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name': 'lstState'}, {'name': 'region'}]}, 
                                {'section': 'form', 'fields': [{'name': 'instructions'}, {'name': 'assignCaseNo'}, {'name': 'submissionNo'},{'name':'formEnvironment'}]},
                                {'section': 'documents.document', 'fields': [{'name': 'fileDataUrl'},{'name':'fileSize'}]}];
     
     $scope.nameSpace="http://www.hc-sc.gc.ca/schema/MD-IM-0003.08";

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
      		formIdentifier="MD-IM-0003.08";
      		instructions = "To View this form please visit https://healthycanadians.gc.ca/apps/radar/MD-IM-0003.08.html and go to the final section to load the form.";
   	 	} 
      	else
      	{  
      		languageId = 512052;
      		formIdentifier="MD-IM-0004.08";
      		instructions = "Pour consulter ce formulaire, veuillez visiter https://canadiensensante.gc.ca/apps/radar/MD-IM-0004.08.html et allez à la dernière section pour charger le formulaire.";
   	 	} 
      	$scope.form.instructions=instructions;
      	$scope.form.formIdentifier=formIdentifier;
    	 $scope.form.formLang=languageId;
    	 $scope.submission.prgrmId=3;
    	 $scope.submission.lkpCaseTypeId=545590;
    	 $scope.submission.lkpCaseSubtypeId=545592;
    	 $scope.submission.subjectDefId=1;
    	 $scope.submission.lkpSubmissionTypeId=1539;
    	 $scope.manufacturer.lkpContactContextId=51751;
     }

     $scope.importFormData = function() {
     	var checkBoxArrays = [{'section': 'report.reportPurposes', 'fields': {'name': 'lkpPurposeId'},'scopeArrayE': 'reportPurposes', 'scopeArrayF': 'reportPurposesF'}];
     	$scope.isAutoFillForReportPurpose=true;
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
