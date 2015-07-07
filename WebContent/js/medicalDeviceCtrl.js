var formApp = angular.module('hcFormApp', ['angularFileUpload','commonCtrl']);

//Method to replace label tag with text from the reportPurpose array properly formatted to process html code for <abbr>
formApp.directive('formatTxtToHtmlReportPurpose', function () {
    return {
    	restrict: 'A',
    	link: function (scope, element, attr) {
    				element.append(scope.reportPurpose.text);
    			//	$("input[type=checkbox]").prop("checked", true);
    	}
    }
});

//Set the default value for required status property 
formApp.directive('setRequiredStatus', [
     function() {
      return {
             link: function(scope, element, attr) {
            	 //field defaults to mandatory
            	 $("#investigation_investigativeActionsTimeline").prop("required", false);
            	// $("label[for='investigation_investigativeActionsTimeline']").toggleClass("required");
            	 //fields default to not mandatory for manufacturer
            	 $("#manufacturer_lkpContactContextId").prop("required", false);
            	 $("#manufacturer_organizationName").prop("required", false);
            	 $("#manufacturer_organizationIdentifier").prop("required", false);
            	 $("#manufacturer_personName").prop("required", false);
            	 $("#manufacturer_telephoneNumber").prop("required", false);
            	 $("#incident_otherCountry").prop("required",false);
             }
           };
        }
    ]);

//watch for changes in the incident country drop down menu.  
//If selection is 'other' make the 'other country" field mandatory
formApp.directive('checkCountry', function(){
	 return {
		    require: 'ngModel',
		    link: function(scope, ele, attrs, c) {
		      scope.$watch(attrs.ngModel, function() {
			    	  var countryValue = ele.val();
		    	   var language = $( "html" ).attr("lang");
			      	var lstCountriesObject;     	 	
			      	if (language == "en") 
					{
			      		lstCountriesObject = scope.lstCountries;
			   	 	} 
					else 
					{	   	 		
						lstCountriesObject = scope.lstCountriesF;
			   	 	}
			   	 	angular.forEach(lstCountriesObject,function(val,key)
			 			{
			 				if(val.id==countryValue)
			 				{
			 					$("#incident_otherCountry").prop("required",true);
			 					$("label[for='incident_otherCountry']").toggleClass("required");
			 				}
			 			});
		      });
		    }
		  }
		});
//Watch for changes in the drop down menu for who is reporting on medical form
formApp.directive('checkReporterType', function() {
	  return {
	    require: 'ngModel',
	    link: function(scope, ele, attrs, c) {
	      scope.$watch(attrs.ngModel, function() {
	         var thisElementVal = ele.val();	
	        
	         //agent
	         if(thisElementVal==1)
	         {
				 scope.submitter.onBehalfManufacturer="";
				 $(scope.devices.device).each(function()
	   			{
	        		this.manufacturer={};
	   			});
				 $("#manufacturer_lkpContactContextId").prop("required", false);
				 $("label[for='manufacturer_lkpContactContextId']").toggleClass("required");
            	 $("#manufacturer_organizationName").prop("required", false);
            	 $("label[for='manufacturer_organizationName']").toggleClass("required");
            	 $("#manufacturer_organizationIdentifier").prop("required", false);
            	 $("label[for='manufacturer_organizationIdentifier']").toggleClass("required");
            	 $("#manufacturer_personName").prop("required", false);
            	 $("label[for='manufacturer_personName']").toggleClass("required");
            	 $("#manufacturer_telephoneNumber").prop("required", false);     
            	 $("label[for='manufacturer_telephoneNumber']").toggleClass("required");
	         }
	         //health care provider
	         else if (thisElementVal==2)
	         {
				 scope.complainant={};
				 scope.investigation={};
				 scope.submitter.onBehalfManufacturer="";
				 scope.submitter.organizationIdentifier="";
				 $(scope.devices.device).each(function()
	   			{
	        		this.manufacturer={};
	   			});
				 $("#manufacturer_lkpContactContextId").prop("required", false);
				 $("label[for='manufacturer_lkpContactContextId']").toggleClass("required");
            	 $("#manufacturer_organizationName").prop("required", false);
            	 $("label[for='manufacturer_organizationName']").toggleClass("required");
            	 $("#manufacturer_organizationIdentifier").prop("required", false);
            	 $("label[for='manufacturer_organizationIdentifier']").toggleClass("required");
            	 $("#manufacturer_personName").prop("required", false);
            	 $("label[for='manufacturer_personName']").toggleClass("required");
            	 $("#manufacturer_telephoneNumber").prop("required", false);
            	 $("label[for='manufacturer_telephoneNumber']").toggleClass("required");
            	
	         }
			//importer
	         else if(thisElementVal==3)
	    	 {
	        	 $("#manufacturer_lkpContactContextId").prop("required", true);
	        	 $("label[for='manufacturer_lkpContactContextId']").toggleClass("required");
            	 $("#manufacturer_organizationName").prop("required", true);
            	 $("label[for='manufacturer_organizationName']").toggleClass("required");
            	 $("#manufacturer_organizationIdentifier").prop("required", true);
            	 $("label[for='manufacturer_organizationIdentifier']").toggleClass("required");
            	 $("#manufacturer_personName").prop("required", true);
            	 $("label[for='manufacturer_personName']").toggleClass("required");
            	 $("#manufacturer_telephoneNumber").prop("required", true);
            	 $("label[for='manufacturer_telephoneNumber']").toggleClass("required");
	    	 }
	         //manufacturer
	         else if(thisElementVal==4)
	         { 
			 scope.submitter.onBehalfManufacturer="";
			 $(scope.devices.device).each(function()
	   			{
	        		this.manufacturer={};
	   			});
			 $("#manufacturer_lkpContactContextId").prop("required", false);
			 $("label[for='manufacturer_lkpContactContextId']").toggleClass("required");
        	 $("#manufacturer_organizationName").prop("required", false);
        	 $("label[for='manufacturer_organizationName']").toggleClass("required");
        	 $("#manufacturer_organizationIdentifier").prop("required", false);
        	 $("label[for='manufacturer_organizationIdentifier']").toggleClass("required");
        	 $("#manufacturer_personName").prop("required", false);
        	 $("label[for='manufacturer_personName']").toggleClass("required");
        	 $("#manufacturer_telephoneNumber").prop("required", false);
        	 $("label[for='manufacturer_telephoneNumber']").toggleClass("required");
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
	         var thisElementVal = ele.val();
	         var language = $( "html" ).attr("lang");
	      	var reportPurposeObject;     	 	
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
				scope.checkBoxIsMatch(reportPurposeObject,reportTypeId);
	         }
	         
	      });
	    }
	  }
	});

	formApp.controller('hcFormCtrl', ['$scope', '$upload','$filter','$http','commonCtrlMethods', function ($scope, $upload, $filter, $http, commonCtrlMethods) {
	
		 //----------------------------START OF REPORTER TYPE AND REPORT TYPE FUNCTIONS---------------------------------------------------------------------------
		
		$scope.setNgShow=0;
                          
		$scope.checkBoxIsMatch = function(reportPurposeObject,reportTypeId)
		{
			  var language = $( "html" ).attr("lang");
		      	var reportPurposeWarningMessage;     	 	
		      	if (language == "en") 
				{
		      		reportPurposeWarningMessage = $scope.lstReporterTypeMessages;
		   	 	} 
				else 
				{	   	 		
					reportPurposeWarningMessage = $scope.lstReporterTypeMessagesF;
		   	 	}

			var arrayIdsMap = [];
	    	
			angular.forEach(reportPurposeObject,function(val,key)
			{
				if(val.isSelected)
				{
					arrayIdsMap.push(val.id);	
					
				}
			});

			//Rule: 4 on its own is not valid 
			//Rule: selecting more than 3 checkboxes is not allowed
			var msg ="";
			var isMatch=false;
			if(arrayIdsMap.length==1)
			{
				if(arrayIdsMap[0]=="4" || arrayIdsMap.length>2)
				{
					if(reportTypeId!="52387")
					{
						
						msg = reportPurposeWarningMessage[0].name;
						window.alert(msg);
						
					}					
					//set the field "predicted date of final" to be shown when reporter type is final
					$scope.setNgShow=1;
				}
					
			}
			else if (arrayIdsMap.length>2)
			{
				
				msg = reportPurposeWarningMessage[1].name;
				window.alert(msg);
			
				//set the field "predicted date of final" to be hidden when reporter type is not final
				$scope.setNgShow=0;
			}
			else
			{
				for(var i=0; i<arrayIdsMap.length;i++)
				{
					if(arrayIdsMap[i] == "5" || arrayIdsMap[i]=="6") 
					{
						
						msg = reportPurposeWarningMessage[2].name;
						window.alert(msg);
						continue;
					}
					else if(arrayIdsMap[i] == "4")
					{
						continue;
					}
					else if(isMatch)
					{
					
						msg = reportPurposeWarningMessage[3].name;
						window.alert(msg);
						continue;
					}
					else if(arrayIdsMap[i] != "4")
					{
						isMatch=true; 
					}
						
					
				}
				//set the field "predicted date of final" to be hidden when reporter type is not final
				$scope.setNgShow=0;
			}	
		}
		//Method to check report purpose value and the report type value.
		//If the report type value is "new" and the report purpose value is "final" then display a warning message
		$scope.checkReportPurposeValue = function(reportPurpose,reportTypeId)
		{
			//if report type is "new"
	         var language = $( "html" ).attr("lang");
	         var nameSpace= "";
	      	var reportPurposeObject;  
			
	      	if (language == "en") 
			{
	   		 	reportPurposeObject = $scope.reportPurposes;
	   	 	} 
			else 
			{	   	 		
	   	 		reportPurposeObject = $scope.reportPurposesF;
	   	 	} 
	
			if(reportTypeId=="52386" || reportTypeId=="52387")
			{			
				$scope.checkBoxIsMatch(reportPurposeObject,reportTypeId);																   
			}
			//if report purpose is "voluntary report"
			if(reportPurpose.id=="6" && reportPurpose.isSelected)
			{
				$("#investigation_investigativeActionsTimeline").prop("required", false);						
			}
			else
			{
				$("#investigation_investigativeActionsTimeline").prop("required", true);
				$("label[for='investigation_investigativeActionsTimeline']").toggleClass("required");
			}
		}
		
		//----------------------------END OF REPORTER TYPE AND REPORT TYPE FUNCTIONS---------------------------------------------------------------------------
	
		//----------------------------START OF CASE NUMBER FUNCTIONS---------------------------------------------------------------------------
		$scope.populateCaseNumber = function (value) {
		if($scope.device!=undefined)
		{
			if ((value != null) && (value == 52387)) {
	    		// Report type: "Update".
	    		$scope.device.caseNoAssigned = $scope.device.caseNo;
	    	} else {
	    		// Report type: "New".
	    		$scope.device.caseNoAssigned = "";
	    	}
		}	    	
	};
	//----------------------------END OF CASE NUMBER FUNCTIONS---------------------------------------------------------------------------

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
    };    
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
    $scope.devices.device=[{'organizations':{'organization':[{}]},'manufacturer':{}}];
	$scope.devices.device.organizations={};
	$scope.devices.device.organizations.organization=[{}];
    $scope.addDevice = function () {
	  $scope.devices.device.push({'organizations':{'organization':[{}]},'manufacturer':{}});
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
     $scope.devices.device.manufacturer={};

     $scope.$on('ngRepeatFinished', function(ngRepeatFinishedEvent) {
     	$("input[type=date]").trigger("wb-init.wb-date");
     });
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
     
   //----------------------------START OF COMPLAINANT FUNCTIONS---------------------------------------------------------------------------
     //if submitter type = Health Care Provider reset Corrective actions fields and Complainant section fields
     $scope.resetComplainantCorrectiveActionFields = function (submitterType) {
    	 if(submitterType==2)
    	 {
    		 if($scope.complainant!=undefined && $scope.complainant.length>0)
    		 {
    			 $scope.complainant.lkpContactContextId = '';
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
    		 $scope.devices[0].oganizations[0].lkpContactContextId="3";
    	 }
     }
   //----------------------------END OF COMPLAINANT FUNCTIONS---------------------------------------------------------------------------
     
     //----------------------------START OF CASE SUBTYPE FUNCTIONS---------------------------------------------------------------------------
     
     // If the report type is voluntary then the subtype is voluntary
	// if the report type is not just voluntary but a list of values then subtype is mandatory
	 $scope.setCaseSubType = function(objectArray) {

			 angular.forEach($scope.reportPurposes, function(val, key) 
			 {
				 if(objectArray.length==1 && objectArray[0]==val.value)
				 {
					 $scope.submission.lkpCaseSubTypeId=objectArray[0];
				 }
				 else if(val.id=="4")
				 {
					 $scope.submission.lkpCaseSubTypeId=val.value;
				 }
		 });		
    };

    //----------------------------END OF CASE SUBTYPE FUNCTIONS---------------------------------------------------------------------------
 
    //----------------------------START OF LIST------------------------------------------------------------------------------
    
    $scope.lstReporterTypeMessages = [                           
         { "id": "1", "name": "Warning: This is not acceptable just 4"},
         { "id": "2", "name": "Combination is not allowed more than 2 selected"},
         { "id": "3", "name": "Combination is not again 5 and 6"},
         { "id": "4", "name": "Combination is not allowed"}
    ];  
    $scope.lstReporterTypeMessagesF = [                           
         {"id": "1", "name": "Attention: cette combination n'est pas acceptable juste 4"},
         {"id": "2", "name": "Attention plus de 2 a choisi"},
         {"id": "3", "name": "Attention encore 5 and 6"},
         {"id": "4", "name": "Combination pas acceptable"}
    ];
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
	 	$scope.report.reportPurpose = {};
	 	$scope.report.reportPurpose.lkpPurposeId = [];
	 	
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
 	    {"id":"1","text":"Preliminary report for incident IN Canada (10-day). <abbr title='World Health Organization'>MDR</abbr> 60.(1)(a)(i) ", "value":"518073", "isSelected":false},
        {"id":"2","text":"Preliminary report for incident IN Canada (30-day). <abbr title='World Health Organization'>MDR</abbr> 60.(1)(a)(ii) ","value":"518074", "isSelected":false},
        {"id":"3","text":"Preliminary report for incident OUTSIDE of Canada. <abbr title='World Health Organization'>MDR</abbr> 60.(1)(b)","value":"518075", "isSelected":false},
        {"id":"4","text":"Final report. <abbr title='World Health Organization'>MDR</abbr> 61.(1)","value":"518075", "isSelected":false},
        {"id":"5","text":"Incident report for devices authorized under special Access. <abbr title='World Health Organization'>MDR</abbr> 77","value":"518077", "isSelected":false},
        {"id":"6","text":"Voluntary report", "value":"518078","isSelected":false}

        ];
 	
     // Note the values in this array are stored in a alphabetical order based on french values
 	 $scope.reportPurposesF = [
		{"id":"1","text":"Rapport préliminaire pour un incident qui s'est produit AU Canada conformément au paragraphe 60.(1)(a)(i) (10-jours)", "value":"1", "isSelected":false},
		{"id":"2","text":"Rapport préliminaire pour un incident qui s'est produit AU Canada conformément au paragraphe 60.(1)(a)(ii) (30-jours)","value":"518074", "isSelected":false},
		{"id":"3","text":"Rapport préliminaire pour un incident qui s'est produit à l’étranger conformément au paragraphe 60.(1)(b)","value":"518075", "isSelected":false},
		{"id":"4","text":"Rapport final conformément au paragraphe 61.(1)","value":"518075", "isSelected":false},
		{"id":"5","text":"Rapport pour un incident conformément au paragraph 77 (pour instruments médicaux autorisés sous Accès Spécial)","value":"518075", "isSelected":false},
		{"id":"6","text":"Rapportage volontaire d'un incident","value":"55555", "isSelected":false}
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
                                {'section': 'devices.device.manufacturer', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name': 'lstState'}, {'name': 'region'}]}, 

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
 	 	$scope.report.reportPurpose.lkpPurposeId = [];
 	    $scope.addCategoryForXml(reportPurposeObject, $scope.report.reportPurpose.lkpPurposeId);
         
 	    commonCtrlMethods.updateFormSaveUrl($scope.exportSections,
 	    									$scope.exportExclusions,
 	    									nameSpace, $scope)
     };

     $scope.importFormData = function() {
     	var checkBoxArrays = [{'section': 'report.reportPurpose', 'fields': {'name': 'lkpPurposeId'},'scopeArrayE': 'reportPurposes', 'scopeArrayF': 'reportPurposesF'}];
     	
         commonCtrlMethods.formDataImport($scope,checkBoxArrays);
     };

     
     $scope.exportModel = function () {   
    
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
  	 	$scope.report.reportPurpose.lkpPurposeId = [];
  	    $scope.addCategoryForXml(reportPurposeObject, $scope.report.reportPurpose.lkpPurposeId);
		//Method to set case subtype based on report type
		$scope.setCaseSubType($scope.report.reportPurpose.lkpPurposeId);
		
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