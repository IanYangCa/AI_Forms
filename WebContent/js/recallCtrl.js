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
//set the default value for required status property for certain fields
formApp.directive('setRequiredStatus', [
     function() {
      return {
             link: function(scope, element, attr) {
            	 //field defaults to mandatory
            	 $("#investigation_investigativeActionsTimeline").prop("required", true);
            	 //fields default to not mandatory for manufacturer
             	 $("input[name^='manufacturer_organizationName']").prop("required", false);         	
            	 $("input[name^='manufacturer_personName']").prop("required", false);
            	 $("input[name^='manufacturer_telephoneNumber']").prop("required", false);
            	 $("input[name^='manufacturer_address']").prop("required", false); 
            	 $("input[name^='manufacturer_city']").prop("required", false); 
            	 $("input[name^='manufacturer_lstProvince']").prop("required", false);  
            	 $("input[name^='manufacturer_lstState']").prop("required", false);  
            	 $("input[name^='manufacturer_lstCountry']").prop("required", false);              	
            	}
           };
        }
    ]);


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

            	 $("input[name^='manufacturer_organizationName']").prop("required", false);            	           	
            	 $("input[name^='manufacturer_personName']").prop("required", false);            
            	 $("input[name^='manufacturer_telephoneNumber']").prop("required", false);            
            	 $("input[name^='manufacturer_address']").prop("required", false);             
            	 $("input[name^='manufacturer_city']").prop("required", false);             	
            	 $("input[name^='manufacturer_lstProvince']").prop("required", false);             	
            	 $("input[name^='manufacturer_lstState']").prop("required", false);             	
            	 $("input[name^='manufacturer_lstCountry']").prop("required", false); 
            	
	         }
	         //health care provider
	         else if (thisElementVal==2)
	         {
				 scope.investigation={};
				 scope.submitter.onBehalfManufacturer="";
				 scope.submitter.lkpContactContextId="";
				 $(scope.devices.device).each(function()
	   			{
	        		this.manufacturer={};
	   			});

            	 $("input[name^='manufacturer_organizationName']").prop("required", false);            	
                 $("input[name^='manufacturer_personName']").prop("required", false);            	
            	 $("input[name^='manufacturer_telephoneNumber']").prop("required", false);            	
            	 $("input[name^='manufacturer_address']").prop("required", false);            	
            	 $("input[name^='manufacturer_city']").prop("required", false);             	
            	 $("input[name^='manufacturer_lstProvince']").prop("required", false);             	
            	 $("input[name^='manufacturer_lstState']").prop("required", false);             
            	 $("input[name^='manufacturer_lstCountry']").prop("required", false); 
            
	         }
			//importer
	         else if(thisElementVal==3)
	    	 {

        	 $("input[name^='manufacturer_organizationName']").prop("required", true);        	
        	 $("input[name^='manufacturer_personName']").prop("required", true);        	
        	 $("input[name^='manufacturer_telephoneNumber']").prop("required", true);        	
        	 $("input[name^='manufacturer_address']").prop("required", true);         	
        	 $("input[name^='manufacturer_city']").prop("required", true);         	
        	 $("input[name^='manufacturer_lstProvince']").prop("required", true);         	
        	 $("input[name^='manufacturer_lstState']").prop("required", true);         
        	 $("input[name^='manufacturer_lstCountry']").prop("required", true);         	
	    	 }
	         //manufacturer
	         else if(thisElementVal==4)
	         {
			 scope.submitter.onBehalfManufacturer="";
			 $(scope.devices.device).each(function()
	   			{
	        		this.manufacturer={};
	   			});

        	 $("input[name^='manufacturer_organizationName']").prop("required", false);        
        	 $("input[name^='manufacturer_personName']").prop("required", false);    
        	 $("input[name^='manufacturer_telephoneNumber']").prop("required", false);       
        	 $("input[name^='manufacturer_address']").prop("required", false);         	
        	 $("input[name^='manufacturer_city']").prop("required", false);         	
        	 $("input[name^='manufacturer_lstProvince']").prop("required", false);         	
        	 $("input[name^='manufacturer_lstState']").prop("required", false);         	
        	 $("input[name^='manufacturer_lstCountry']").prop("required", false); 
        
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
	      	if(reportTypeId=="52386" || reportTypeId=="52387")
	         {
				scope.checkBoxIsMatch(reportPurposeObject,reportTypeId);
	         }
	         
	      });
	    }
	  }
	});

	formApp.controller('hcFormCtrl', ['$scope', '$upload','$filter','$http','commonCtrlMethods', function ($scope, $upload, $filter, $http, commonCtrlMethods) {	
		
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
	
	//----------------------------START OF REPORT PURPOSE---------------------------------------------------------------------------

	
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
		//Rule: 1 on its own is not valid 			
		var msg ="";
		var isMatch=false;
		if(arrayIdsMap.length==1)
		{
			if(arrayIdsMap[0]=="2")
			{			
				//Rule: report purpose number 2 is not valid on its own when report type is new
				if(reportTypeId!="52387")
				{	
					msg = reportPurposeWarningMessage[0].name;
					window.alert(msg);
				}					
				//set the field "actualRecallCompletnDate" to be shown when report purpose is reporting results of recall 
				$scope.setNgShow=1;
			}
			else if(arrayIdsMap[0]=="1")
			{
				//set the field "actualRecallCompletnDate" to be shown when report purpose is reporting results of recall 
				$scope.setNgShow=0;
			}
		}
		else
		{
			$scope.setNgShow=0;
		}
	}

	//----------------------------END OF REPORT PURPOSE---------------------------------------------------------------------------
	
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
 
     //----------------------------START OF LIST------------------------------------------------------------------------------
     $scope.lstReporterTypeMessages = [                           
           { "id": "1", "name": "Combination is not allowed"}
     ];  
     $scope.lstReporterTypeMessagesF = [                           
           {"id": "1", "name": "Combination pas acceptable"}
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
 	    {"id":"1","text":" Providing details of recall per \n <abbr title='Medical Device Regulations'>MDR</abbr> paragraph 64 ", "value":"1", "isSelected":false},
        {"id":"2","text":"Reporting results of recall per \n <abbr title='Medical Device Regulations'>MDR</abbr> paragraph 65 ","value":"2", "isSelected":false}
     ];
 	
     // Note the values in this array are stored in a alphabetical order based on french values
 	 $scope.reportPurposesF = [
		{"id":"1","text":"Providing details of recall per \n <abbr title='Medical Device Regulations'>MDR</abbr> au paragraphe 64", "value":"1", "isSelected":false},
		{"id":"2","text":"Reporting results of recall per \n <abbr title='Medical Device Regulations'>MDR</abbr> au paragraphe 65","value":"2", "isSelected":false}
	];
     
     $scope.lstReporterType= [        
        {"id": "3", "name": "Importer"},
        {"id": "4", "name": "Manufacturer"}
     ];
                              
     $scope.lstReporterTypeF= [                
        {"id": "4", "name": "Fabricant"},       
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
    
     $scope.lstOrganizationType= [
        {"id": "1", "name": "Importer"},       
        {"id": "2", "name": "Manufacturer"}
     ];
                                                                          
     $scope.lstOrganizationTypeF= [
        {"id": "1", "name": "Fabricant"},       
        {"id": "1", "name": "Importateur"}
     ];  
   
    
     $scope.lstDocumentTypes= [
        {"id": "1", "name": "Correspondence"},                
        {"id": "2", "name": "Documents"},
        {"id": "3", "name": "General"},
        {"id": "4", "name": "Image"},
        {"id": "5", "name": "Letter"},
        {"id": "8", "name": "Recall Communication"},
        {"id": "9", "name": "Recall Report"},
        {"id": "10", "name": "Risk Evaluation report"},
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
        {"id": "8", "name": "Recall Communication"},
        {"id": "9", "name": "Recall Report"},
        {"id": "10", "name": "Risk Evaluation report"},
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
                    	     'incident', 
                    	     'devices',
                    	     'investigation',
                    	     'documents',
                    	     'admin'];

     $scope.exportExclusions = [{'section': 'submitter', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name':'lstState'},{'name': 'region'}]},
                               {'section': 'incident.affectedPersons.affectedPerson','fields': [{'name': 'ageRange'}, {'name': 'ageYrs'}]}, 
                               {'section': 'incident', 'fields': [{'name': 'totalAffectedPersons'},{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name':'lstState'},{'name': 'region'}]}, 
                                {'section': 'devices.device.organizations.organization', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name': 'lstState'}, {'name': 'region'}]}, 
                          //      {'section': 'devices.device.manufacturers.manufacturer', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name': 'lstState'}, {'name': 'region'}]}, 
                                {'section': 'devices.device.manufacturer', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name': 'lstState'}, {'name': 'region'}]}, 

                                {'section': 'documents.document', 'fields': [{'name': 'fileDataUrl'},{'name':'fileSize'}]}
                                ];
     
     $scope.nameSpace="http://www.hc-sc.gc.ca/schema/MD-IM-0003.08";
     $scope.nameSpaceF="http://www.hc-sc.gc.ca/schema/MD-IM-0003.08";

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