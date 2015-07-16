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

//Set the default value for required status property 
formApp.directive('setRequiredStatus', [
     function() {
      return {
             link: function(scope, element, attr) {
            	 //field defaults to mandatory
            	 $("#investigation_investigativeActionsTimeline").prop("required", false);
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
	         if(thisElementVal==538276)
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
	         else if (thisElementVal==538274)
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
	         else if(thisElementVal==51749)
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
	         else if(thisElementVal==51751)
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
	      	if(reportTypeId=="545600" || reportTypeId=="545601")
	         {
				scope.checkBoxIsMatch(reportPurposeObject,reportTypeId);
	         }
	         
	      });
	    }
	  }
	});
//Watch for changes in the report purpose checkboxes -if the checkbox of voluntary is selcted then field investigationActionsTimeLine is not required
//and required for all other combinations
//=checkBoxList is the reportPurposes returned
formApp.directive('checkBoxList', function() {
	  return {
	    require: 'ngModel',
	    link: function(scope, elem, attrs) {
	    	
	    	 elem.bind('click', function () {	
	    		
	    		     var isMatch=false;	  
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
	 		      	var reporterTypeId='1'; //scope.submitter.lkpContactContextId;
	 		      
	    		     angular.forEach(reportPurposeObject,function(val,key)
	    		 			{
	    		    	 //Rule if report type is health care provider and the report purpose is voluntary (6) then show the field date of fiinal
	    		    		
	    		 				 if(reporterTypeId!='538274')
	    		 				{
	    		 					//alert("here in final" +reporterTypeId); 
	    	    					if(val.isSelected && val.id=='4')
	    	    					{alert("here in final");
	    	    						$("#investigation_investigativeActionsTimeline").prop("required", true);
		    		 					("label[for='investigation_investigativeActionsTimeline']").toggleClass("required"); 
		    	    		        	$("#investigation_predictedFinalDate").prop("required", true);
		    	    		        	$("label[for='investigation_predictedFinalDate']").toggleClass("required"); 
		    		 					//set the field "predicted date of final" to be hidden when reporter type is final
		    							scope.setNgShow=0;
	    	    					}
	    	    					else if(val.isSelected && val.id=='6')
	    	    					{alert("here in voluntary");
	    	    						$("#investigation_investigativeActionsTimeline").prop("required", false);
		    	    					$("label[for='investigation_investigativeActionsTimeline']").toggleClass("required");
		    	    					$("#investigation_predictedFinalDate").prop("required", false);
		    	    					$("label[for='investigation_predictedFinalDate']").toggleClass("required");
		    	    					scope.setNgShow=1;	
	    	    					}
	    	    					else
	    	    					{alert("here else where");
	    	    						$("#investigation_investigativeActionsTimeline").prop("required", true);
		    	    					$("label[for='investigation_investigativeActionsTimeline']").toggleClass("required");
		    	    					$("#investigation_predictedFinalDate").prop("required", true);
		    	    					$("label[for='investigation_predictedFinalDate']").toggleClass("required");
		    	    					scope.setNgShow=1;	
	    	    					}	
	    		 				}
	    		 				
	    		 				
	    		 			});	 
	           });
	    }
	  };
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
				if(arrayIdsMap[0]=="4")
				{
					if(reportTypeId!="52387")
					{
						
						msg = reportPurposeWarningMessage[0].name;
						window.alert(msg);
						
					}					
					
				}
					
			}
			else if (arrayIdsMap.length>2)
			{
				
				msg = reportPurposeWarningMessage[1].name;
				window.alert(msg);
			
				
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
						//set the field "predicted date of final" to be hidden when reporter type is not final
						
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
    	 if(submitterType==538274)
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
        {"id": "545600", "name": "New"},
        {"id": "545601", "name": "Update"}
     ];  
                          
     $scope.lstReportTypesF = [                           
        {"id": "545600", "name": "Nouveau"},
        {"id": "545601", "name": "Mise à jour"}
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
					
					objectCat.push(value.id);
				}
	    	});	
	    }
		// Note the values in this array are stored in a alphabetical order based on english values
     $scope.reportPurposes = [
 	    {"id":"545651","text":"Preliminary report for incident IN Canada (10-day). <abbr title='World Health Organization'>MDR</abbr> 60.(1)(a)(i) ",  "isSelected":false},
        {"id":"545652","text":"Preliminary report for incident IN Canada (30-day). <abbr title='World Health Organization'>MDR</abbr> 60.(1)(a)(ii) ", "isSelected":false},
        {"id":"545653","text":"Preliminary report for incident OUTSIDE of Canada. <abbr title='World Health Organization'>MDR</abbr> 60.(1)(b)", "isSelected":false},
        {"id":"545654","text":"Final report. <abbr title='World Health Organization'>MDR</abbr> 61.(1)", "isSelected":false},
        {"id":"545655","text":"Incident report for devices authorized under special Access. <abbr title='World Health Organization'>MDR</abbr> 77", "isSelected":false},
        {"id":"545656","text":"Voluntary report", "isSelected":false},
        {"id":"545657","text":"CMDSNet", "isSelected":false}
        ];
 	
     // Note the values in this array are stored in a alphabetical order based on french values
 	 $scope.reportPurposesF = [
		{"id":"545651","text":"Rapport préliminaire pour un incident qui s'est produit AU Canada conformément au paragraphe 60.(1)(a)(i) (10-jours)",  "isSelected":false},
		{"id":"545652","text":"Rapport préliminaire pour un incident qui s'est produit AU Canada conformément au paragraphe 60.(1)(a)(ii) (30-jours)", "isSelected":false},
		{"id":"545653","text":"Rapport préliminaire pour un incident qui s'est produit à l’étranger conformément au paragraphe 60.(1)(b)", "isSelected":false},
		{"id":"545654","text":"Rapport final conformément au paragraphe 61.(1)", "isSelected":false},
		{"id":"545655","text":"Rapport pour un incident conformément au paragraph 77 (pour instruments médicaux autorisés sous Accès Spécial)", "isSelected":false},
		{"id":"545656","text":"Rapport volontaire d'un incident", "isSelected":false},
		{"id":"545657","text":"Rapport du réseau Sentinel canadien pour les matériels médicaux", "isSelected":false}
		];
     
     $scope.lstReporterType= [
        {"id": "538276", "name": "Agent"},       
        {"id": "538274", "name": "Health Care Provider"},
        {"id": "51749", "name": "Importer"},
        {"id": "51751", "name": "Manufacturer"}
     ];
                              
     $scope.lstReporterTypeF= [
        {"id": "538276", "name": "Agent"},           
        {"id": "51751", "name": "Fabricant"},
        {"id": "538274", "name": "Fournisseur de soins de santé"},
        {"id": "51749", "name": "Importateur"}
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
        {"id": "51751", "name": "Manufacturer"}
     ];
                                                                          
     $scope.lstOrganizationTypeF= [
        {"id": "51751", "name": "Fabricant"},       
        {"id": "51749", "name": "Importateur"}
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
        {"id": "545502", "name": "Home"},
        {"id": "545503", "name": "Hospital"},
        {"id": "545504", "name": "Nursing Home"},
        {"id": "545505", "name": "Outpatient"},
        {"id": "545507", "name": "Unreported"},
        {"id": "545506", "name": "Unknown"}        
     ];
                                                                                                                         
     $scope.lstIncidentEnvironmentF= [
        {"id": "545502", "name": "Domicile"},
        {"id": "545504", "name": "Foyer de soins infirmiers ou centre de soins de longue durée"},                              
        {"id": "545503", "name": "Hôpital"},
        {"id": "545505", "name": "Soins en clinique externe"},
        {"id": "545507", "name": "Non déclaré"},
        {"id": "545506", "name": "Inconnu"}        
     ];
   
   
     $scope.lstRelationshipToAffectedPrsn= [
        {"id": "538274", "name": "Health Care Provider"},                                  
        {"id": "2", "name": "Patient"}, 
        {"id": "51769", "name": "Other"}
     ];  
                                                  
     $scope.lstRelationshipToAffectedPrsnF= [
        {"id": "538274", "name": "Fournisseur de soins de santé"},                                  
        {"id": "2", "name": "Patient"}, 
        {"id": "51769", "name": "Autre"}
     ];
  
     $scope.lstGender = [
        {"id": "52392", "name": "Female"},                
        {"id": "52393", "name": "Male"},
        {"id": "3", "name": "Unknown"}
     ];
    
     $scope.lstGenderF= [
        {"id": "52392", "name": "Femme"},                
        {"id": "52393", "name": "Homme"},
        {"id": "3", "name": "Inconnu"}
     ];
    
     $scope.lstIncidentType= [
        {"id": "545583", "name": "Death"},                
        {"id": "545584", "name": "Serious Injury"},
        {"id": "545586", "name": "Injury"},
        {"id": "545585", "name": "Potential for Death or Serious Injury"},         
        {"id": "545587", "name": "Unknown"}
     ];

     $scope.lstIncidentTypeF= [
        {"id": "545583", "name": "Mort"},                
        {"id": "545584", "name": "Blessure grave"},
        {"id": "545586", "name": "Blessure"},
        {"id": "545585", "name": "Possibilité de mort ou de blessure grave"},       
        {"id": "545587", "name": "Inconnu"}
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
        {"id": "538288", "name": "Documents"},
        {"id": "538290", "name": "General"},
        {"id": "538291", "name": "Image"},
        {"id": "538292", "name": "Letter"},
        {"id": "6", "name": "Test data"},        
        {"id": "7", "name": "Other"}
     ];
   
     $scope.lstDocumentTypesF= [
   	    {"id": "52023", "name": "Correspondance"},
        {"id": "538288", "name": "Documents"},
        {"id": "6", "name": "Données d'essai"},  
        {"id": "538290", "name": "Général"},        
        {"id": "538291", "name": "Image"},
        {"id": "538292", "name": "Lettre"},        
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
        {"id": "545609", "name": "I"},
        {"id": "545610", "name": "II"},
        {"id": "545611", "name": "III"},
        {"id": "545612", "name": "IV"}
     ];
     
     $scope.lstEmittingRadiation= [
        {"id": "545666", "name": "Yes"},
        {"id": "545667", "name": "No"},
        {"id": "545668", "name": "Unknown"}
     ]; 
                                            
     $scope.lstEmittingRadiationF= [
        {"id": "545666", "name": "Oui"},
        {"id": "545667", "name": "Non"},
        {"id": "545668", "name": "Inconnu"}
     ]; 
    
     $scope.lstSingleUse= [        
        {"id": "545556", "name": "Yes"},
        {"id": "545569", "name": "No"},
        {"id": "545570", "name": "Unknown"}
     ]; 
                                                                      
     $scope.lstSingleUseF= [
        {"id": "545556", "name": "Oui"},
        {"id": "545569", "name": "Non"},
        {"id": "545570", "name": "Inconnu"}
     ];
     
     $scope.lstReprocessedSingleUseYes= [
        {"id": "545558", "name": "Yes"},
        {"id": "545557", "name": "No"},
        {"id": "545568", "name": "Unknown"}
     ]; 
                                                                                                                     
     $scope.lstReprocessedSingleUseYesF= [
        {"id": "545558", "name": "Oui"},
        {"id": "545557", "name": "Non"},
        {"id": "545568", "name": "Inconnu"}
     ];
     
     $scope.lstReprocessedSingleUseNo= [
        {"id": "545658", "name": "Not applicable"}
     ]; 
                                                                                                                                                    
     $scope.lstReprocessedSingleUseNoF= [
        {"id": "545658", "name": "Pas applicable"}
     ];
     
     $scope.lstReprocessedSingleUseUnknown= [
        {"id": "545571", "name": "Yes"},
        {"id": "545572", "name": "No"},
        {"id": "545573", "name": "Unknown"}
     ]; 
                                                                                                                                                      
     $scope.lstReprocessedSingleUseUnknownF= [
        {"id": "545571", "name": "Oui"},
        {"id": "545572", "name": "Non"},
        {"id": "545573", "name": "Inconnu"}
     ];
    
     $scope.lstReprocessedSingleUseNotReport= [
        {"id": "545663", "name": "Yes"},
        {"id": "545662", "name": "No"},
        {"id": "545664", "name": "Unknown"}
     ]; 
                                                                                                                                                                                           
     $scope.lstReprocessedSingleUseNotReportF= [
        {"id": "545663", "name": "Oui"},
        {"id": "545662", "name": "Non"},
        {"id": "545664", "name": "Inconnu"}
     ];
     
     $scope.lstAvailableEvaluation= [
        {"id": "545551", "name": "Yes"},
        {"id": "545552", "name": "No"},
        {"id": "545670", "name": "Unknown"}
     ]; 
                                                                                        
     $scope.lstAvailableEvaluationF= [
        {"id": "545551", "name": "Oui"},
        {"id": "545552", "name": "Non"},
        {"id": "545670", "name": "Inconnu"}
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
     
     $scope.nameSpace="http://www.hc-sc.gc.ca/schema/MD-IM-0001.08";

     $scope.formDataChange = function() {
     	var language = $( "html" ).attr("lang");
    
    	 	var reportPurposeObject;
    	 	
    	 	if (language == "en") { 		 	
 		 	reportPurposeObject = $scope.reportPurposes;
 	 	} else { 	 		
 	 		reportPurposeObject = $scope.reportPurposesF;
 	 	}
  	
    	 	// Empty previous values from array in order to store the new values.
 	 	$scope.report.reportPurpose.lkpPurposeId = [];
 	    $scope.addCategoryForXml(reportPurposeObject, $scope.report.reportPurpose.lkpPurposeId);
         
 	    commonCtrlMethods.updateFormSaveUrl($scope.exportSections,
 	    									$scope.exportExclusions,
 	    									$scope.nameSpace, $scope)
     };

     $scope.importFormData = function() {
     	var checkBoxArrays = [{'section': 'report.reportPurpose', 'fields': {'name': 'lkpPurposeId'},'scopeArrayE': 'reportPurposes', 'scopeArrayF': 'reportPurposesF'}];
     	alert($scope.reportPurposes);
         commonCtrlMethods.formDataImport($scope,checkBoxArrays);
     };

     
     $scope.exportModel = function () {   
    
    	var language = $( "html" ).attr("lang");
 
     	var reportPurposeObject;     	 	
     	if (language == "en") {
 
  		 	reportPurposeObject = $scope.reportPurposes;
  	 	} else {

  	 		reportPurposeObject = $scope.reportPurposesF;
  	 	}   	
     	// Empty previous values from array in order to store the new values.
  	 	$scope.report.reportPurpose.lkpPurposeId = [];
  	    $scope.addCategoryForXml(reportPurposeObject, $scope.report.reportPurpose.lkpPurposeId);
		//Method to set case subtype based on report type
		$scope.setCaseSubType($scope.report.reportPurpose.lkpPurposeId);
		
        var xmlDoc = commonCtrlMethods.submitFormData($scope.exportSections, $scope.exportExclusions, $scope.nameSpace, $scope, $http);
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