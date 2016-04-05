var formApp = angular.module('hcFormApp', ['angularFileUpload','commonCtrl']);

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

//Watch for changes in the drop down menu for who is reporting on voluntary
formApp.directive('checkReporterType', function() {
	return {
	    require: 'ngModel',
	    link: function(scope, ele, attrs, c) {
	    	scope.$watch(attrs.ngModel, function() {
	    		if(scope.submission!=null && scope.submission.lkpCaseTypeId!=null && scope.submitter!=null && scope.submitter.lkpContactContextId!=null)
	    		{
	    			if(scope.submitter.lkpContactContextId=="538270")
	    			{
	    				if(scope.submission.lkpCaseTypeId=="543759")
	    				{
	    					scope.submission.lkpCaseSubtypeId="543762";
	    				}
	    				else if(scope.submission.lkpCaseTypeId=="543760")
	    				{
	    					scope.submission.lkpCaseSubtypeId="543787";
	    				}
	    				else if(scope.submission.lkpCaseTypeId=="541051")
	    				{
	    					scope.submission.lkpCaseSubtypeId="541057";
	    				}
	    				else if(scope.submission.lkpCaseTypeId=="543761")
	    				{
	    					scope.submission.lkpCaseSubtypeId="543788";
	    				}
	    				else if(scope.submission.lkpCaseTypeId=="536068")
	    				{
	    					scope.submission.lkpCaseSubtypeId="542202";
	    				}
	    				else if(scope.submission.lkpCaseTypeId=="536066")
	        			{
	    					scope.submission.lkpCaseSubtypeId="542226";
	        			}
	    				else if(scope.submission.lkpCaseTypeId=="545590")
	        			{
	    					scope.submission.lkpCaseSubtypeId="545593";
	        			}
	    				else if(scope.submission.lkpCaseTypeId=="536067")
	        			{
	    					scope.submission.lkpCaseSubtypeId="542216";
	        			}
	    				else if(scope.submission.lkpCaseTypeId=="548762")
	        			{
	    					scope.submission.lkpCaseSubtypeId="548763";
	        			}    			
	    			}
	        		if(scope.submitter.lkpContactContextId!="538270")
	        			{
	        				if(scope.submission.lkpCaseTypeId=="543759")
	        				{
	        					scope.submission.lkpCaseSubtypeId="543763";
	        				}    				
	        				else if(scope.submission.lkpCaseTypeId=="543760")
	        				{
	        					scope.submission.lkpCaseSubtypeId="543786";
	        				}     				
	        				else if(scope.submission.lkpCaseTypeId=="541051")
	        				{
	        					scope.submission.lkpCaseSubtypeId="543750";
	        				}
	        				else if(scope.submission.lkpCaseTypeId=="543761")
	        				{    				
	        					scope.submission.lkpCaseSubtypeId="543789" ;
	        				}
	        				else if(scope.submission.lkpCaseTypeId=="536068")
	        				{    					
	        					scope.submission.lkpCaseSubtypeId="542203";
	        				}
	        				else if(scope.submission.lkpCaseTypeId=="536066")
	            			{    					
	        					scope.submission.lkpCaseSubtypeId="542227";
	            			}
	        				else if(scope.submission.lkpCaseTypeId=="545590")
	            			{
	        					scope.submission.lkpCaseSubtypeId="545594" ;
	            			}
	        				else if(scope.submission.lkpCaseTypeId=="536067")
	            			{
	        					scope.submission.lkpCaseSubtypeId="542217";
	            			}
	        				else if(scope.submission.lkpCaseTypeId=="548762")
	            			{
	        					scope.submission.lkpCaseSubtypeId="548764";
	            			}
	    			}
	    		}

	    	});
	    }
	}
});

formApp.controller('hcFormCtrl', ['$scope', '$upload', '$filter', '$http', '$timeout', 'commonCtrlMethods', 
                         function ($scope, $upload, $filter, $http, $timeout, commonCtrlMethods) {
	
		//new
	  $scope.isAutoFill=false; 
	var tempMap =commonCtrlMethods.retrieveUuid();
    $scope.uuidTemp=tempMap["uuid"];
	$scope.formIdTemp=tempMap["formId"];
	$scope.trackIdTemp=tempMap["trackId"];
	if(angular.element('#uuid').length)
		{

	commonCtrlMethods.retrieveDataAjaxXml($scope.uuidTemp,$scope.formIdTemp,$scope.trackIdTemp).then(function(data){
	     		var jsonDoc = JSON.parse(JSON.stringify(data), function(key, value) {
	    			 if(value!=null && key.indexOf("Date") != -1) {
	    			   value = new Date(value);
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
	    			//new
	    			angular.element('#uuid').remove();
	    			$scope.isAutoFill=true;
	    			angular.element('#report_lkpReportTypeId').focus();
	    		});
		}
	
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
     
	 $scope.lstReporterTypes= [
        {"id": "538270", "name": "Consumer"},           	   
	    {"id": "548667", "name": "Health Care Provider"},
	    {"id": "538271", "name": "Trade"}
	 ];
		                                               
	 $scope.lstReporterTypesF= [        
	    {"id": "538270", "name": "Consommateur"}, 
	    {"id": "548667", "name": "Fournisseur de soins de santé"},
		{"id": "538271", "name": "Industrie"}
	 ]; 
	 
	 $scope.lstNatureOfComplaint= [
        {"id": "542393", "name": "Advertising"},        
        {"id": "542394", "name": "Labelling or Packaging"},
        {"id": "548754", "name": "Product Licence or Marketing Authorisation issue"},
        {"id": "542395", "name": "Product Quality"},
        {"id": "542187", "name": "Site Licence or Estatblishment License Issue"},
        {"id": "545684", "name": "Unknown"}
     ];
                              
     $scope.lstNatureOfComplaintF= [
        {"id": "542394", "name": "Étiquetage ou emballage"},
        {"id": "542393", "name": "Publicité"},        
        {"id": "542395", "name": "Qualité du produit"},
        {"id": "542187", "name": "Question de licenses d'exploitation ou d'établissement"},
        {"id": "548754", "name": "Question de licences ou autorisations de mise en marché"},
        {"id": "545684", "name": "Inconnu"}
     ];
    
     $scope.lstProductType= [
        {"id": "543759", "name": "Blood and Blood components"},       
        {"id": "543760", "name": "Cells, Tissues, Organs and Xenografts"},
        {"id": "541051", "name": "Clinical Trial Health Product"},
        {"id": "543761", "name": "Donor Semen"},
        {"id": "536068", "name": "Drugs (Animal use)"},
        {"id": "536066", "name": "Drugs (Human use including biologics)"},
        {"id": "545590", "name": "Medical Devices"},
        {"id": "536067", "name": "Natural Health Products"},
        {"id": "548762", "name": "Unknown"}
     ];
                                                                          
     $scope.lstProductTypeF= [
	    {"id": "543760", "name": "Cellules, tissus, organes et xénogreffes"},
	    {"id": "541051", "name": "Étude d'essais cliniques pour les produits de santé"},
	    {"id": "545590", "name": "Instruments médicaux"}, 
        {"id": "536066", "name": "Médicaments (à usage humain incluant les produits biologiques)"},
        {"id": "536068", "name": "Médicaments (à usage animal)"},
        {"id": "536067", "name": "Produits de santé naturels"},
        {"id": "543759", "name": "Sang et les composantes du sang"},     
	    {"id": "543761", "name": "Sperme de donneur"},
        {"id": "548762", "name": "Inconnu"}
     ];  
     
     $scope.lstLevelHarm= [
        {"id": "1501", "name": "Yes"},                
        {"id": "1502", "name": "No"},
        {"id": "1503", "name": "Unknown"}
     ];

     $scope.lstLevelHarmF= [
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
    
     $scope.lstDocumentTypes= [
        {"id": "52023", "name": "Correspondence"},                
        {"id": "538288", "name": "Documents"},
        {"id": "538290", "name": "General"},
        {"id": "538291", "name": "Image"},
        {"id": "538292", "name": "Letter"},
        {"id": "52089", "name": "Other"}
     ];
                          
     $scope.lstDocumentTypesF= [
        {"id": "52023", "name": "Correspondance"},
        {"id": "538288", "name": "Documents"},        
        {"id": "538290", "name": "Général"},        
        {"id": "538291", "name": "Image"},
        {"id": "538292", "name": "Lettre"},        
        {"id": "52089", "name": "Autre"}
     ];     
    
     $scope.lstReleaseInfo= [
        {"id": "1501", "name": "Yes"},
        {"id": "1502", "name": "No"}
     ]; 
                        
     $scope.lstReleaseInfoF= [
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
     
     $scope.lstIncidentReportedOrganization= [
        {"id": "1501", "name": "Yes"},
        {"id": "1502", "name": "No"}
     ]; 
                                      
     $scope.lstIncidentReportedOrganizationF= [
        {"id": "1501", "name": "Oui"},
        {"id": "1502", "name": "Non"}
     ]; 
     
   //START OF SUBMISSION AND FORM AND SUBMITTER
 	$scope.submission={};
 	$scope.form={};
 	$scope.submitter={};
    // Set the default value to the submitter contact context consumer.
	$scope.submitter.lkpContactContextId = $scope.lstReporterTypes[0].id;
	$scope.submission.lkpCaseSubtypeId = "545593";	
 		
 	//END OF SUBMISSION AND FORM AND SUBMITTER    
     
     // CONFIRM BOX MESSAGES
 	$scope.deleteDeviceMsg="Product";
 	$scope.deleteDeviceMultiSubSectionMsg="Product ;Organization(s)";
  
 	$scope.deleteDeviceMsgF="produit";	
 	$scope.deleteDeviceMultiSubSectionMsgF="le produit ; entreprise(s)";
 	//END OF CONFIRM BOX MESSAGES
    //----------------------------END OF LIST------------------------------------------------------------------------------
    

	
	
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
	// End: handle adding/removing documents.
	//----------------------------END OF DOCUMENTS---------------------------------------------------------------------------
       
    //----------------------------START OF DEVICES/PRODUCTS---------------------------------------------------------------------------    
    // Start: handle adding/removing device/products.
    $scope.devices = {};
    
    $scope.devices.device = [{}];	
    $scope.addDevice = function () {
    	$scope.devices.device.push({});
    };    
         
    $scope.deleteDevice = function (index) {
    	$scope.devices.device.splice(index, 1);
    	
    	var currentSize = $scope.devices.device.length;
      	
      	// Set focus to the first element of the next device/product block.
      	// If there is no next block, set focus on the "Add Product" button.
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
    	
    	// Set focus on the first element of the newly added device/product block.
    	// Note: args[0] is the current index ng repeat (device/product).
    	
    	// Note if there is only one device/product block, don't set focus on its first element
    	// because this block is not added by the "Add" button.
    	if (args[0] != 0) {
    		var reportTypeId= $scope.report.lkpReportTypeId;
    		if (reportTypeId == "52386") {
	      		angular.element("#device_assignCaseNo_" + args[0]).focus();
	      	} else if (reportTypeId == "52387") {
    			angular.element("#device_caseNo_" + args[0]).focus();
    		}
    		
    		validateDeviceCaseNumber(args[0], errorMessage);
    	}
    });
    
    //----------------------------START RETAILER---------------------------------------------------------------------------
    $scope.devices.device.retailer = {};
    //----------------------------END OF RETAILER-----------------------------------------------------------------------
     
    //----------------------------START MANUFACTURER---------------------------------------------------------------------------
    $scope.devices.device.manufacturer = {};
    //----------------------------END OF MANUFACTURERS-----------------------------------------------------------------------
     
    //----------------------------END OF DEVICES/PRODUCTS---------------------------------------------------------------------------
    
	    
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
 	//----------------------------END OF CALLING COMMON FUNCTIONS---------------------------------------------------------------------------
    
       //----------------------------START OF IMPORT/EXPORT FUNCTIONS---------------------------------------------------------------------------

    $scope.exportSections = ['form',
                     	     'report',
                    	     'submission',
                    	     'submitter',         	     
                    	     'incident', 
                    	     'devices',                    	     
                    	     'documents'];

    $scope.exportExclusions = [{'section': 'submitter', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name':'lstState'},{'name': 'region'}]},
                               {'section': 'devices.device', 'fields': [{'name': 'assignCaseNo'}]},
                               {'section': 'devices.device.retailer', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name': 'lstState'}, {'name': 'region'}]}, 
                               {'section': 'devices.device.manufacturer', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name': 'lstState'}, {'name': 'region'}]}, 
                               {'section': 'form', 'fields': [{'name': 'assignCaseNo'}, {'name': 'submissionNo'}, {'name': 'formEnvironment'}]},
                               {'section': 'documents.document', 'fields': [{'name': 'fileDataUrl'},{'name':'fileSize'}]}];
     
    $scope.nameSpace="http://www.hc-sc.gc.ca/schema/MD-IM-0005.08";

    $scope.formDataChange = function() {
    	$scope.saveHiddenFieldValues();
        commonCtrlMethods.updateFormSaveUrlNOTIEBrowser($scope.exportSections,
 	    									$scope.exportExclusions,
 	    									$scope.nameSpace, $scope)
    };
    $scope.formDataChangeIEBrowserOnly = function() {
    	var language = $( "html" ).attr("lang");
    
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
    $scope.saveHiddenFieldValues = function() {
    	var formIdentifier="";   	
    	var language = $("html").attr("lang");
     	var languageId;     	 	
     	if (language == "en") { 
     		languageId = 512051;
     		formIdentifier="MD-IM-0005.08";
  	 	} else {  
     		languageId = 512052;
     		formIdentifier="MD-IM-0006.08";
  	 	}
	    $scope.form.formIdentifier=formIdentifier;
	   	$scope.form.formLang=languageId;
	   	$scope.submission.prgrmId=3;
	   	$scope.submission.subjectDefId=1;
	   	$scope.submission.lkpSubmissionTypeId=1538;
	   	$scope.report.lkpPurposeId=545629;
    }

    $scope.importFormData = function() {     	
     	commonCtrlMethods.formDataImport($scope);         
    };
     
    $scope.exportModel = function () {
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