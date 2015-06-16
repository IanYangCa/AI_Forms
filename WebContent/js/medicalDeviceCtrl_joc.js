var formApp = angular.module('hcFormApp', ['angularFileUpload','commonCtrl']);

formApp.config( [
          '$compileProvider',
          function( $compileProvider )
          {  
        	    $compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|data):/);
          }
      ]);

//--- Detect change when the select drop down menu is chosen using cursor keys
formApp.directive("select", function() {
    return {
      restrict: "E",
      require: "?ngModel",
      scope: false,
      link: function (scope, element, attrs, ngModel) {
        if (!ngModel) {
          return;
        }
        element.bind("keyup", function() {
          element.triggerHandler("change");
        })       
      }
   }
});


formApp.directive('onFinishRender', function ($timeout) {
    return {
    	restrict: 'A',
    	link: function (scope, element, attr) {
    		if (scope.$last === true) {
    			$timeout(function () {
    				scope.$emit('ngRepeatFinished');
    			});
    		}
    	}
    }
});

formApp.directive('commonMessageDisplay', function() {
	return {	
	restrict: 'A',
	controller: function($scope, commonCtrlLabels,commonCtrlMessages,commonCtrlArrays,commonCtrlDropDownListValues) 
		{
			var language = $( "html" ).attr("lang");			
			$scope.fileExtensionList=commonCtrlArrays.fileExtensionList;		
				if(language=='en')
				{
					$scope.duplicationMsg=commonCtrlMessages.duplicationMsg_en;
					$scope.mimeTypeNotAcceptMsg=commonCtrlMessages.mimeTypeNotAcceptMsg_en;
					$scope.totalFileSizeMaxExceedMsg=commonCtrlMessages.totalFileSizeMaxExceedMsg_en;
					$scope.singleFileSizeMaxExceedMsg=commonCtrlMessages.singleFileSizeMaxExceedMsg_en;
					$scope.fileUploadSuccessMsg=commonCtrlMessages.fileUploadSuccessMsg_en;
					
					$scope.numFileUploadMsg=commonCtrlLabels.numFileUploadMsg_en;
					$scope.totalFileSizeUploadMsg=commonCtrlLabels.totalFileSizeUploadMsg_en;
					$scope.maximumFileSizeMsg=commonCtrlLabels.maximumFileSizeMsg_en;
					$scope.rejectedFilesMsg=commonCtrlLabels.rejectedFilesMsg_en;
					$scope.fileNameMsg=commonCtrlLabels.fileNameMsg_en;
					
					$scope.lstCountries=commonCtrlDropDownListValues.lstCountries;
					$scope.lstProvinces=commonCtrlDropDownListValues.lstProvinces;
					$scope.lstStates=commonCtrlDropDownListValues.lstStates;
					$scope.lstSubmitOptions=commonCtrlDropDownListValues.lstSubmitOptions;
					$scope.lstAgeRange=commonCtrlDropDownListValues.lstAgeRange;
				
				}
				else if (language=='fr')				{
					
					$scope.duplicationMsg=commonCtrlMessages.duplicationMsg_fr;
					$scope.mimeTypeNotAcceptMsg=commonCtrlMessages.mimeTypeNotAcceptMsg_fr;
					$scope.totalFileSizeMaxExceedMsg=commonCtrlMessages.totalFileSizeMaxExceedMsg_fr;
					$scope.singleFileSizeMaxExceedMsg=commonCtrlMessages.singleFileSizeMaxExceedMsg_fr;
					$scope.fileUploadSuccessMsg=commonCtrlMessages.fileUploadSuccessMsg_fr;
					
					$scope.numFileUploadMsg=commonCtrlLabels.numFileUploadMsg_fr;
					$scope.totalFileSizeUploadMsg=commonCtrlLabels.totalFileSizeUploadMsg_fr;
					$scope.maximumFileSizeMsg=commonCtrlLabels.maximumFileSizeMsg_fr;
					$scope.rejectedFilesMsg=commonCtrlLabels.rejectedFilesMsg_fr;
					$scope.fileNameMsg=commonCtrlLabels.fileNameMsg_fr;
					
					$scope.lstCountriesF=commonCtrlDropDownListValues.lstCountriesF;
					$scope.lstProvincesF=commonCtrlDropDownListValues.lstProvincesF;
					$scope.lstStatesF=commonCtrlDropDownListValues.lstStatesF;  
					$scope.lstSubmitOptionsF=commonCtrlDropDownListValues.lstSubmitOptionsF;
					$scope.lstAgeRangeF=commonCtrlDropDownListValues.lstAgeRangeF;
					

				}
	   		}
		};
	});


	formApp.controller('hcFormCtrl', ['$scope', '$upload','$filter','commonCtrlMethods', function ($scope, $upload, $filter,commonCtrlMethods) {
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
	$scope.singleFileSizeMaxExceedMsg,$scope.totalFileSizeMaxExceedMsg,$scope.fileUploadSuccessMsg,$scope.documents,commonCtrlMethods,$scope);};
	// Start: handle adding/removing documents  
	$scope.fileCheckingError=[{'errorMessage':''}];
	$scope.fileSuccessMessage={'successMessage':''};
	$scope.totalFileSize={'size':0};
	$scope.filesRejected=[{'filename':''}];
	$scope.documents= [ {'fileName':'', 'fileDataUrl':'', 'fileType': '', 'fileTitle': '','fileSize':''}];
	$scope.addDocument = function () {commonCtrlMethods.addDocument($scope.documents);};
	$scope.deleteDocument = function (index){commonCtrlMethods.deleteDocument(index,$scope.fileCheckingError,$scope.filesRejected,$scope.fileSuccessMessage,$scope.totalFileSize,$scope.documents,$scope.totalFileSizeMaxExceedMsg);}
	$scope.deleteAllDocuments = function(){commonCtrlMethods.deleteAllDocuments($scope.documents,$scope.totalFileSize,$scope.fileCheckingError,$scope.filesRejected,$scope.fileSuccessMessage);}
	// End: handle adding/removing documents.
	//----------------------------END OF DOCUMENTS---------------------------------------------------------------------------
  
    //----------------------------START OF AFFECTED PERSON---------------------------------------------------------------------------
	$scope.incident = {};	
    $scope.incident.affectedPersons = [{order: 0}];
    $scope.incident.totalAffectedPersons = {size: 1};
    
    $scope.addAffectedPerson = function () {
    	var currentIndex = $scope.incident.affectedPersons.length;
    	$scope.incident.affectedPersons.push({order:currentIndex});
        $scope.incident.totalAffectedPersons.size = currentIndex + 1;
    };
    
    $scope.deleteAffectedPerson = function (index) {
        $scope.incident.affectedPersons.splice(index, 1);
        
        var index, currentSize = $scope.incident.affectedPersons.length;
        for (index = 0; index < currentSize; index++) {
        	$scope.incident.affectedPersons[index].order = index;
        }
        
        $scope.incident.totalAffectedPersons.size = currentSize;
    };
    
    $scope.resetAgeInMonthsAndYears = function (index) {
    	$scope.incident.affectedPersons[index].ageYrs = '';
    	$scope.incident.affectedPersons[index].ageMths = '';
    }
    
    $scope.populateAgeInMonths = function (value, index) {
		$scope.incident.affectedPersons[index].ageMths = value * 12;
	};
    
    // Comment out. Seems useless now.
    //$scope.personCount = $scope.incident.affectedPersons.length;    
   
    //----------------------------END OF AFFECTED PERSON---------------------------------------------------------------------------
    
         
     //----------------------------START OF DEVICES---------------------------------------------------------------------------    
     // Start: handle adding/removing devices.
    
   
    $scope.devices = {};
    
    $scope.devices.device=[{'organizations':[{}]}];
	// $scope.devices.device.organizations={};
    $scope.addDevice = function () {
	   $scope.devices.device.push({'organizations':[{}]});
     };    
         
    $scope.deleteDevice = function (index) {
       $scope.devices.device.splice(index, 1);         
     };     
    
    
     //----------------------------START ORGANIZATIONS---------------------------------------------------------------------------
     
     $scope.addOrganization = function (index) {
		$scope.devices.device[index].organizations.push({'organization':{'catContactContextId':'','organizationName':''}});
     }; 

     $scope.$on('ngRepeatFinished', function(ngRepeatFinishedEvent) {
     	$("input[type=date]").trigger("wb-init.wb-date");
     });
     
     $scope.deleteOrganization = function (index,parentIndex) {
        $scope.devices.device[parentIndex].organizations.splice(index, 1);       
     };   
      
     //----------------------------END OF ORGANIZATIONS-----------------------------------------------------------------------
     
     //----------------------------END OF DEVICES---------------------------------------------------------------------------
     
     //----------------------------START OF CALLING COMMON FUNCTIONS---------------------------------------------------------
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
     
     $scope.resetCountryRelatedFieldsNgRepeatSection= function (oraganization) {
 		commonCtrlMethods.resetCountryRelatedFieldsNgRepeatSection(oraganization);
     };
 	 //----------------------------END OF CALLING COMMON FUNCTIONS-----------------------------------------------------------
     //if submitter type = Health Care Provider reset Corrective actions fields and Complainant section fields
     $scope.resetComplainantCorrectiveActionFields = function (submitterType) {
    	 if(submitterType==2)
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
    		 $scope.investigation.investigativeActionsTimeline = '';
    	     $scope.investigation.rootCause = '';
    	     $scope.investigation.correctiveMeasureExplanation = '';
    	     $scope.investigation.predictedFinalDate = '';    	     
    	 }
    	 else if(submitterTypeValue==4)
    	 {
    		 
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
     
     // Set the default value to the report type.
 	 $scope.report = {};
 	 $scope.report.catReportTypeId = $scope.lstReportTypes[0].id;
 	 
 	// Note the values in this array are stored in a alphabetical order based on english values
     $scope.reportPurposes = [
 	    {"text":"Preliminary report for incident occurring IN Canada per Medical Device Regulations paragraph 60.(1)(a)(i) (10-day)", 		 "value":"1", "isSelected":false},
        {"text":"14(3) - Manufacturer/Importer report (Section 7 required)", 			"value":"518074", "isSelected":false},
        {"text":"Notification - evaluated as not an incident", 							"value":"518075", "isSelected":false}];
 	
     // Note the values in this array are stored in a alphabetical order based on french values
 	 $scope.reportPurposesF = [
 	    {"text":"14(2) - Renseignements concernant un incident (section 7 n'est pas nécessaire)", 	"value":"518073", "isSelected":false},
 	    {"text":"14(3) - Fabricant - importateur seulement : rapport (section 7 est requise)", 		"value":"518074", "isSelected":false},
 	    {"text":"Déclaration - non-considéré comme un incident", 									"value":"518075", "isSelected":false}];
     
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
     $scope.exportModel = function () {
    	 var language = $( "html" ).attr("lang");
    	 var nameSpace="";
    	 
    	 if(language=="en")
    	 {
    		 nameSpace="http://www.hc-sc.gc.ca/schema/MD-DM-0001-08";    		   		 
    	 }
    	 else if(language="fr")
    	 {
    		 nameSpace = "http://www.hc-sc.gc.ca/schema/MD-DM-0002-08";    		
    	 }
   
    	 var xmlDoc = commonCtrlMethods.exportAngularModel([
    	     'form',
    	     'report',
    	     'submission',
    	     'submitter',
    	     'complainant',
    	     'incident', 
    	     'devices',
    	     'investigation',
    	     'documents',
    	     'admin'
    	 ],[
    	     {'section': 'submitter', 'field': 'lstCountry'},
    	     {'section': 'submitter', 'field': 'otherCountry'},
    	     {'section': 'submitter', 'field': 'lstProvince'},
    	     {'section': 'submitter', 'field': 'lstState'},
    	     {'section': 'submitter', 'field': 'region'},
    	     {'section': 'complainant', 'field': 'lstCountry'},
    	     {'section': 'complainant', 'field': 'otherCountry'},
    	     {'section': 'complainant', 'field': 'lstProvince'},
    	     {'section': 'complainant', 'field': 'lstState'},
    	     {'section': 'complainant', 'field': 'region'},
    	     {'section': 'devices.device.organizations.organization', 'field': 'lstCountry'},
    	     {'section': 'devices.device.organizations.organization', 'field': 'otherCountry'},
    	     {'section': 'devices.device.organizations.organization', 'field': 'lstProvince'},
    	     {'section': 'devices.device.organizations.organization', 'field': 'lstState'},
    	     {'section': 'devices.device.organizations.organization', 'field': 'region'}, 
    	     {'section': 'document', 'field': 'fileDataUrl'}               
    	 ],nameSpace, $scope, $http); 
      
     };
  }]);
	
	// JQuery validation function.
	// Validate the case number: must be mandatory if the report type is "Update", and must be in the format of 
	// YYYY-xxxxxx, ex. 2014-000001.
	function validateCaseNumber(caseNoId, errorMessage) {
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