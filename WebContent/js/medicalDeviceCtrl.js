var formApp = angular.module('hcFormApp', ['angularFileUpload','commonCtrl']);

	formApp.controller('hcFormCtrl', ['$scope', '$upload','$filter','$http','commonCtrlMethods', function ($scope, $upload, $filter, $http, commonCtrlMethods) {
	 $scope.populateCaseNumber = function (value) {
	    	if ((value != null) && (value == 52387)) {
	    		// Report type: "Update".
	    		$scope.device.caseNoAssigned = $scope.device.caseNo;
	    	} else {
	    		// Report type: "New".
	    		$scope.device.caseNoAssigned = "";
	    	}
	};
	
	//----------------------------START OF DOCUMENTS---------------------------------------------------------------------------
	//Note: the scope messages were passed in as parameters and not just commonCtrlMessages from commonCtrl.js because currently,
	//the messages are properly set based on language.  
	$scope.storeDocument = function (files) {commonCtrlMethods.storeDocument(files,$scope.filesRejected,$scope.fileSuccessMessage,
	$scope.fileCheckingError,$scope.duplicationMsg,$scope.fileExtensionList,$scope.mimeTypeNotAcceptMsg,$scope.totalFileSize,
	$scope.singleFileSizeMaxExceedMsg,$scope.totalFileSizeMaxExceedMsg,$scope.fileUploadSuccessMsg,$scope.documents.document,commonCtrlMethods,$scope);};
	// Start: handle adding/removing documents  
	$scope.fileCheckingError=[{'errorMessage':''}];
	$scope.fileSuccessMessage={'successMessage':''};
	$scope.totalFileSize={'size':0};
	$scope.filesRejected=[{'filename':''}];
	$scope.documents={};
	$scope.documents.document=[];
	$scope.deleteDocument = function (index,selectedfileSize){commonCtrlMethods.deleteDocument(index,$scope.fileCheckingError,$scope.filesRejected,$scope.fileSuccessMessage,$scope.totalFileSize,$scope.documents.document,selectedfileSize,$scope.totalFileSizeMaxExceedMsg);}
	$scope.deleteAllDocuments = function(){commonCtrlMethods.deleteAllDocuments($scope.documents.document,$scope.totalFileSize,$scope.fileCheckingError,$scope.filesRejected,$scope.fileSuccessMessage);}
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
        var currentSize = $scope.incident.affectedPersons.length;
        $scope.incident.totalAffectedPersons.size = currentSize;
    };
    
    $scope.resetAgeInMonthsAndYears = function (index) {
    	$scope.incident.affectedPersons.affectedPerson[index].ageYrs = '';
    	$scope.incident.affectedPersons.affectedPerson[index].ageMths = '';
    }
    
    $scope.populateAgeInMonths = function (value, index) {
		$scope.incident.affectedPersons.affectedPerson[index].ageMths = value * 12;
	};
    
    $scope.$on('ngRepeatFinished', function() {
    	$("input[type=date]").trigger("wb-init.wb-date");
    });
    //----------------------------END OF AFFECTED PERSON---------------------------------------------------------------------------
    
         
     //----------------------------START OF DEVICES---------------------------------------------------------------------------    
     // Start: handle adding/removing devices.
    
   
    $scope.devices = {};
    
    $scope.devices.device=[{'organizations':{'organization':[{}]},'manufacturers':{'manufacturer':[{}]}}];
	//$scope.devices.device=[];
	$scope.devices.device.organizations={};
	$scope.devices.device.organizations.organization=[{}];
    $scope.addDevice = function () {
	  $scope.devices.device.push({'organizations':{'organization':[{}]},'manufacturers':{'manufacturer':[{}]}});
	  //$scope.devices.device[0].pushorganizations.push({'organization':{}});
     };    
         
    $scope.deleteDevice = function (index) {
       $scope.devices.device.splice(index, 1);         
     };     
    
    
     //----------------------------START ORGANIZATIONS---------------------------------------------------------------------------
     
     $scope.addOrganization = function (index) {
    	 
    	$scope.devices.device[index].organizations.organization.push({});    
     }; 

     $scope.$on('ngRepeatFinished', function(ngRepeatFinishedEvent) {
     	$("input[type=date]").trigger("wb-init.wb-date");
     });
     
     $scope.deleteOrganization = function (index,parentIndex) {
        $scope.devices.device[parentIndex].organizations.organization.splice(index, 1);       
     };   
      
     //----------------------------END OF ORGANIZATIONS-----------------------------------------------------------------------
     
 //----------------------------START MANUFACTURER---------------------------------------------------------------------------
     $scope.devices.device.manufacturers={};
 	$scope.devices.device.manufacturers.manufacturer=[{}];
     $scope.addManufacturer = function (index) {
    	 
    	$scope.devices.device[index].manufacturers.manufacturer.push({});    
     }; 

     $scope.$on('ngRepeatFinished', function(ngRepeatFinishedEvent) {
     	$("input[type=date]").trigger("wb-init.wb-date");
     });
     
     $scope.deleteManufacturer = function (index,parentIndex) {
        $scope.devices.device[parentIndex].manufacturers.manufacturer.splice(index, 1);       
     };   
      
     //----------------------------END OF MANUFACTURERS-----------------------------------------------------------------------
     
     //----------------------------END OF DEVICES---------------------------------------------------------------------------
     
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
     $scope.populateObjectPropertyNgRepeatSection = function (sectionLst,index,parentIndex,fieldsToPopulate,fieldValueToAdd) 	
     { 
     	commonCtrlMethods.populateObjectPropertyNgRepeatSection(sectionLst,$scope,index,parentIndex,fieldsToPopulate,fieldValueToAdd);
     };
    

 	//----------------------------END OF CALLING COMMON FUNCTIONS---------------------------------------------------------------------------
     
     //if submitter type = Health Care Provider reset Corrective actions fields and Complainant section fields
     $scope.resetComplainantCorrectiveActionFields = function (submitterType) {
    	 if(submitterType==2)
    	 {
    		 if($scope.complainant!=undefined && $scope.complainant.length>0)
    		 {
    			 $scope.complainant.catContactContextId = '';
        		 $scope.complainant.personName = '';
        		 $scope.complainant.titleWithinOrganization = '';
        		 $scope.complainant.telephoneNumber = '';
        		 $scope.complainant.email = '';
        		 $scope.complainant.address = '';
        		 $scope.complainant.city = '';
        		 $scope.complainant.lstCountry = '';
        		 $scope.complainant.lstProvince = '';
        		 $scope.complainant.lstState = '';
        		 $scope.complainant.otherCountry = '';
        		 $scope.complainant.region = '';
        		 $scope.complainant.provinceRegion = '';
    		 }
    		 if($scope.investigation>0)
    		 {
    			 $scope.investigation.investigativeActionsTimeline = '';
        	     $scope.investigation.rootCause = '';
        	     $scope.investigation.correctiveMeasureExplanation = '';
        	     $scope.investigation.predictedFinalDate = '';    	
    		 } 
    	 }
    	 else if($scope.devices!=undefined && $scope.devices[0]!=undefined && submitterType==4)
    	 {
    		 $scope.devices[0].oganizations[0].catContactContextId="3";
    	 }
     }
     
     $scope.setHiddenSubtype = function(id, submission)
		{	
			if(id=="520052")
			{
				submission.catCaseSubtypeId="51680";
			}
			else if(id=="520051")
			{
				submission.catCaseSubtypeId="51679";
			}
			else if(id=="520050")
			{
				submission.catCaseSubtypeId="51678";
			}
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
 	$scope.report.catReportTypeId = $scope.lstReportTypes[0].id;
 	
 	// Need to do this to manually save the ids of the checkboxes to the model.
 	$scope.report.reportPurpose = {};
 	$scope.report.reportPurpose.catPurposeId = [];
 	
 	$scope.addCategoryForXml = function(object, objectCat) {	 	 
		$scope.addCategory(object, objectCat);
	}
		
	$scope.addCategory = function(object, objectCat) {
		angular.forEach(object, function(value, key) {
			if (value.isSelected) {	
				objectCat.push(value.value);
			}
    	});	
    }
 	 
 	// Note the values in this array are stored in a alphabetical order based on english values
     $scope.reportPurposes = [
 	    {"text":"Preliminary report for incident occurring IN Canada per Medical  \n Device Regulations paragraph 60.(1)(a)(i) (10-day)", "value":"1", "isSelected":false},
        {"text":"Preliminary report for incident occurring IN Canada per  \n <abbr title='Medical Device Regulations'>MDR</abbr> paragraph 60.(1)(a)(i) (30-day)","value":"518074", "isSelected":false},
        {"text":"Preliminary report for incident   \n occurring OUTSIDE of Canada per   \n &lt;abbr title='Medical Device Regulations'&gt;MDR&lt;/abbr&gt; paragraph 60.(1)(b)","value":"518075", "isSelected":false},
        {"text":"Final report per   \n  <abbr title='Medical Device Regulations'>MDR </abbr> paragraph 61.(1)","value":"518075", "isSelected":false},
        {"text":"Incident report per \n <abbr title='Medical Device Regulations'>MDR</abbr> paragraph 77 \n (for devices authorized under Special Access)","value":"518075", "isSelected":false},
        {"text":"Voluntary reporting of an incident", "value":"","isSelected":false}
        ];
 	
     // Note the values in this array are stored in a alphabetical order based on french values
 	 $scope.reportPurposesF = [
		{"text":"Preliminary report for incident occurring IN Canada per Medical Device Regulations paragraph 60.(1)(a)(i) (10-day)", "value":"1", "isSelected":false},
		{"text":"Preliminary report for incident occurring IN Canada per <abbr title='Medical Device Regulations'>MDR</abbr> paragraph 60.(1)(a)(i) (30-day)","value":"518074", "isSelected":false},
		{"text":"Preliminary report for incident occurring OUTSIDE of Canada per <abbr title='Medical Device Regulations'>MDR</abbr> paragraph 60.(1)(b)","value":"518075", "isSelected":false},
		{"text":"Final report per <abbr title='Medical Device Regulations'>MDR</abbr> paragraph 61.(1)","value":"518075", "isSelected":false},
		{"text":"Incident report per <abbr title='Medical Device Regulations'>MDR</abbr> paragraph 77 (for devices authorized under Special Access)","value":"518075", "isSelected":false},
		{"text":"Voluntary reporting of an incident", "isSelected":false}
		];
     
     $scope.lstReporterType= [
        {"id": "1", "name": "Agent"},       
        {"id": "2", "name": "Health Care Provider"},
        {"id": "3", "name": "Importer"},
        {"id": "4", "name": "Manufacturer"}
     ];
                              
     $scope.lstReporterTypeF= [
        {"id": "1", "name": "Agent"},           
        {"id": "4", "name": "Fabricant"},
        {"id": "2", "name": "Fournisseur de soins de santé"},
        {"id": "3", "name": "Importateur"}
     ];
    
     $scope.lstOnBehalfManufacturer= [
        {"id": "1", "name": "Yes"},                
        {"id": "0", "name": "No"}
     ];
     
     $scope.lstOnBehalfManufacturerF= [
        {"id": "1", "name": "Oui"},                
        {"id": "0", "name": "Non"}
     ];
   
     $scope.lstComplainantType= [
        {"id": "1", "name": "Consumer"},       
        {"id": "2", "name": "Health Care Provider"},
        {"id": "3", "name": "Other"}
     ];
                                                  
     $scope.lstComplainantTypeF= [
        {"id": "1", "name": "Consommateur"},       
        {"id": "2", "name": "Fournisseur de soins de santé"},
        {"id": "3", "name": "Autre"}
     ];
   
     $scope.lstOrganizationType= [
        {"id": "1", "name": "Importer"},       
        {"id": "2", "name": "Manufacturer"}
     ];
                                                                          
     $scope.lstOrganizationTypeF= [
        {"id": "1", "name": "Fabricant"},       
        {"id": "1", "name": "Importateur"}
     ];  
   
     $scope.lstWasReportedTo= [
        {"id": "1", "name": "Yes"},       
        {"id": "0", "name": "No"}
     ];
                                                                                                   
     $scope.lstWasReportedToF= [
        {"id": "1", "name": "Oui"},       
        {"id": "0", "name": "Non"}
     ]; 
   
     $scope.lstIncidentEnvironment= [
        {"id": "1", "name": "Home"},
        {"id": "2", "name": "Hospital"},
        {"id": "3", "name": "Nursing Home"},
        {"id": "4", "name": "Outpatient"},
        {"id": "5", "name": "Long Term Care"},
        {"id": "6", "name": "Unknown"}        
     ];
                                                                                                                         
     $scope.lstIncidentEnvironmentF= [
        {"id": "2", "name": "Hôpital"},       
        {"id": "1", "name": "Maison"},
        {"id": "3", "name": "Maison de repos"},
        {"id": "4", "name": "Service de consultation externe"},
        {"id": "5", "name": "Soins de longue durée "},
        {"id": "6", "name": "Inconnu"}        
     ];
   
   
     $scope.lstRelationshipToAffectedPrsn= [
        {"id": "1", "name": "Health Care Provider"},                                  
        {"id": "2", "name": "Patient"}, 
        {"id": "3", "name": "Other"}
     ];  
                                                  
     $scope.lstRelationshipToAffectedPrsnF= [
        {"id": "1", "name": "Fournisseur de soins de santé"},                                  
        {"id": "2", "name": "Patient"}, 
        {"id": "3", "name": "Autre"}
     ];
  
     $scope.lstGender = [
        {"id": "1", "name": "Female"},                
        {"id": "2", "name": "Male"},
        {"id": "3", "name": "Unknown"}
     ];
    
     $scope.lstGenderF= [
        {"id": "1", "name": "Femme"},                
        {"id": "2", "name": "Homme"},
        {"id": "3", "name": "Inconnu"}
     ];
    
     $scope.lstIncidentType= [
        {"id": "1", "name": "Death"},                
        {"id": "2", "name": "Serious Injury"},
        {"id": "3", "name": "Injury"},
        {"id": "4", "name": "Potential for Death or Serious Injury"},         
        {"id": "5", "name": "Unknown"}
     ];

     $scope.lstIncidentTypeF= [
        {"id": "1", "name": "Mort"},                
        {"id": "2", "name": "Blessure grave"},
        {"id": "3", "name": "Blessure"},
        {"id": "4", "name": "Possibilité de mort our de blessure grave"},       
        {"id": "5", "name": "Inconnu"}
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
        {"id": "1", "name": "Correspondence"},                
        {"id": "2", "name": "Documents"},
        {"id": "3", "name": "General"},
        {"id": "4", "name": "Image"},
        {"id": "5", "name": "Letter"},
        {"id": "6", "name": "Test data"},        
        {"id": "7", "name": "Other"}
     ];
   
     $scope.lstDocumentTypesF= [
   	    {"id": "1", "name": "Correspondance"},
        {"id": "2", "name": "Documents"},
        {"id": "6", "name": "Données d'essai"},  
        {"id": "3", "name": "Général"},        
        {"id": "4", "name": "Image"},
        {"id": "5", "name": "Lettre"},        
        {"id": "7", "name": "Autre"}
     ];    
    
     $scope.lstReleaseInfo= [
        {"id": "52131", "name": "Yes"},
        {"id": "52132", "name": "No"},
        {"id": "52133", "name": "Not Assessed"}
     ]; 
                        
     $scope.lstReleaseInfoF= [
        {"id": "52131", "name": "Oui"},
        {"id": "52132", "name": "Non"},
        {"id": "52133", "name": "Non évaluée"}
     ];   
  
     $scope.lstDeviceClassifications= [
        {"id": "1", "name": "I"},
        {"id": "2", "name": "II"},
        {"id": "3", "name": "III"},
        {"id": "4", "name": "IV"}
     ];
     
     $scope.lstEmittingRadiation= [
        {"id": "1", "name": "Yes"},
        {"id": "2", "name": "No"}
     ]; 
                                            
     $scope.lstEmittingRadiationF= [
        {"id": "1", "name": "Oui"},
        {"id": "2", "name": "Non"}
     ]; 
    
     $scope.lstSingleUse= [
        {"id": "1", "name": "Yes"},
        {"id": "2", "name": "No"}
     ]; 
                                                                      
     $scope.lstSingleUseF= [
        {"id": "1", "name": "Oui"},
        {"id": "2", "name": "Non"}
     ];
    
     $scope.lstAvailableEvaluation= [
        {"id": "1", "name": "Yes"},
        {"id": "2", "name": "No"}
     ]; 
                                                                                        
     $scope.lstAvailableEvaluationF= [
        {"id": "1", "name": "Oui"},
        {"id": "2", "name": "Non"}
     ];
    
     $scope.lstDeviceStatus= [
        {"id": "1", "name": "Investigation Testing"},
        {"id": "2", "name": "Licensed"},
        {"id": "3", "name": "Not Applicable"},
        {"id": "4", "name": "Not Approved"},
        {"id": "4", "name": "Special Access"},
        {"id": "4", "name": "Unknown"}
     ]; 
    
     $scope.lstDeviceStatusF= [
        {"id": "1", "name": "Essais expérimentaux"},
        {"id": "2", "name": "Homologué"},
        {"id": "3", "name": "Non applicable"},
        {"id": "4", "name": "Sans approbation"},
        {"id": "4", "name": "Accès spécial"},
        {"id": "4", "name": "Inconnu"}
     ]; 
    
  //----------------------------END OF LIST------------------------------------------------------------------------------
     
     $scope.exportSections = ['form',
                     	     'report',
                    	     'submission',
                    	     'submitter',
                    	     'complainant',
                    	     'incident', 
                    	     'devices',
                    	     'investigation',
                    	     'documents',
                    	     'admin'];

     $scope.exportExclusions = [{'section': 'submitter', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name':'lstState'},{'name': 'region'}]},
                               {'section': 'incident.affectedPersons.affectedPerson','fields': [{'name': 'ageRange'}, {'name': 'ageYrs'}]}, 
                               {'section': 'incident', 'fields': [{'name': 'totalAffectedPersons'},{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name':'lstState'},{'name': 'region'}]}, 
                               {'section': 'complainant', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name':'lstState'},{'name': 'region'}]}, 
                                {'section': 'devices.device.organizations.organization', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name': 'lstState'}, {'name': 'region'}]}, 
                                {'section': 'devices.device.manufacturers.manufacturer', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name': 'lstState'}, {'name': 'region'}]}, 
                                {'section': 'documents.document', 'fields': [{'name': 'fileDataUrl'},{'name':'fileSize'}]}
                                ];
     
     $scope.nameSpace="http://www.hc-sc.gc.ca/schema/MD-DM-0001-08";
     $scope.nameSpaceF="http://www.hc-sc.gc.ca/schema/MD-DM-0002-08";

     $scope.formDataChange = function() {
     	var language = $( "html" ).attr("lang");
     	var nameSpace= "";
    	 	var reportPurposeObject;
    	 	
    	 	if (language == "en") {
 		 	nameSpace = $scope.nameSpace;
 		 	reportPurposeObject = $scope.reportPurposes;
 	 	} else {
 	 		nameSpace = $scope.nameSpaceF;
 	 		reportPurposeObject = $scope.reportPurposesF;
 	 	}
  	
    	 	// Empty previous values from array in order to store the new values.
 	 	$scope.report.reportPurpose.catPurposeId = [];
 	    $scope.addCategoryForXml(reportPurposeObject, $scope.report.reportPurpose.catPurposeId);
         
 	    commonCtrlMethods.updateFormSaveUrl($scope.exportSections,
 	    									$scope.exportExclusions,
 	    									nameSpace, $scope)
     };

     $scope.importFormData = function() {
     	var checkBoxArrays = [{'section': 'report.reportPurpose', 'fields': {'name': 'catPurposeId'},'scopeArrayE': 'reportPurposes', 'scopeArrayF': 'reportPurposesF'}];
     	
         commonCtrlMethods.formDataImport($scope,checkBoxArrays);
     };

     
     $scope.exportModel = function () {   
    	 alert("hhddd");
    	var language = $( "html" ).attr("lang");
        var nameSpace= "";
     	var reportPurposeObject;     	 	
     	if (language == "en") {
  		 	nameSpace = $scope.nameSpace;
  		 	reportPurposeObject = $scope.reportPurposes;
  	 	} else {
  	 		nameSpace = $scope.nameSpaceF;
  	 		reportPurposeObject = $scope.reportPurposesF;
  	 	}   	
     	// Empty previous values from array in order to store the new values.
  	 	$scope.report.reportPurpose.catPurposeId = [];
  	    $scope.addCategoryForXml(reportPurposeObject, $scope.report.reportPurpose.catPurposeId);
        var xmlDoc = commonCtrlMethods.submitFormData($scope.exportSections, $scope.exportExclusions, nameSpace, $scope, $http);
     };
  }]);
	
	// JQuery validation function.
	// Validate the case number: must be mandatory if the report type is "Update", and must be in the format of 
	// YYYY-xxxxxx, ex. 2014-000001.
	function validateDeviceCaseNumber(caseNoId, errorMessage) {
		$.validator.addMethod("caseNoRegex", function(value, element, regexpr) {
		    return this.optional(element) || regexpr.test(value);
		}, errorMessage);
		
		$("#" + caseNoId).each(function () {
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