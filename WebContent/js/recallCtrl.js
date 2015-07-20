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


//Watch for changes in the drop down menu for document type
//A message will appear above the drop down menu until a document with document type of "communication" and a document with document type of "risk evluation report" is
formApp.directive('checkDocumentType', function() {
	  return {
	    require: 'ngModel',
	    link: function(scope, ele, attrs, c) {
	      scope.$watch(attrs.ngModel, function() {
	    	  var isMatchCommunication=false;
	    	  var isMatchRisk=false;
	    	  var showDocumentTypeMessageObject="";
	    	  var language;
	    		if (language == "en") 
				{
	    			showDocumentTypeMessageObject = scope.documentTypeMessagesArray;
		   	 	} 
				else 
				{	   	 		
					showDocumentTypeMessageObject = scope.documentTypeMessagesArrayF;
		   	 	} 
	    	 
	    	  angular.forEach(scope.documents.document, function(value, key) {
	    		 
					if (value.fileType=='8') {							
						isMatchCommunication=true;
					}
					else if(value.fileType=='10')
					{
						isMatchRisk=true;
					}
		    	});

	    	  if(isMatchCommunication && !isMatchRisk)
	    	  {
	 				$(".detailsDocType").show();
	    		  //Place text into the paragraph element
	    		  //Dom manipulation is used due to angular ng-repeat having independent repeat sections
	    		  //Changes in one section will not affect changes in the anothe section
	    		  $(".detailsDocType h3").html(showDocumentTypeMessageObject[1].title);
	    		  $(".detailsDocType p").html(showDocumentTypeMessageObject[1].name);
	    	  }
	    	  else if(!isMatchCommunication && isMatchRisk)
	    	  {
	    		 $(".detailsDocType").show();
	    		  //Place text into the paragraph element
	    		  //Dom manipulation is used due to angular ng-repeat having independent repeat sections
	    		  //Changes in one section will not affect changes in the anothe section
	    		  $(".detailsDocType h3").html(showDocumentTypeMessageObject[0].title);
	    		  $(".detailsDocType p").html(showDocumentTypeMessageObject[0].name);
	    	  }
	    	  else if(isMatchCommunication && isMatchRisk)
	    	  {
				 $(".detailsDocType").hide();
	    	  }
	    	  else if(!isMatchCommunication && !isMatchRisk)
	    	  { 
				  $(".detailsDocType").show();
	    		  //Place text into the paragraph element
	    		  //Dom manipulation is used due to angular ng-repeat having independent repeat sections
	    		  //Changes in one section will not affect changes in the anothe section
	    		  $(".detailsDocType h3").html(showDocumentTypeMessageObject[2].title);
	    		  $(".detailsDocType p").html(showDocumentTypeMessageObject[2].name);
	    	  }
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
	      			//importer
	         if(thisElementVal=='51749')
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
	         else if(thisElementVal=='51751')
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
	      	if(reportTypeId=="545600" || reportTypeId=="545601")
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
				if(arrayIdsMap[0]=="545553")
				{			 
					//Rule: report purpose number 545553 is not valid on its own when report type is new
					if(reportTypeId!="545601")
					{	
						 
						 $("input[name='report_purpose_0']").prop("disabled", true);
					}
					else
					{
						 $("input[name='report_purpose_0']").prop("disabled", false);
					}
					
					//Show the field "actualRecallCompletnDate" when report purpose is "reporting results of recall" 
						isShowActualRecallCompletnDateField=true;
				}
				else if(arrayIdsMap[0]=="545554")
				{					 
					 $("input[name='report_purpose_1']").prop("disabled", false);
					//Hide the field "actualRecallCompletnDate" when report purpose is not "reporting results of recall" 
					isShowActualRecallCompletnDateField=false;
				}
			}
			else if(arrayIdsMap.length==0)
			{
				 if(reportTypeId=="545600")
				 {
					 $("input[name='report_purpose_0']").prop("disabled", false);
					 $("input[name='report_purpose_1']").prop("disabled", true);
					 
				 }
				 else 
				 {
					 $("input[name='report_purpose_0']").prop("disabled", false);
					 $("input[name='report_purpose_1']").prop("disabled", false);
				 }			
				//Hide the field "actualRecallCompletnDate" when report purpose is not "reporting results of recall" 
				isShowActualRecallCompletnDateField=false;
				
			}
			else 
			{
				 if(reportTypeId=="545600")
				 {
					if(arrayIdsMap.indexOf("545554")>-1)
					{	

					 $("input[name='report_purpose_1']").prop("disabled", true);					
					 }
					 else(arrayIdsMap.indexOf("545553")>-1)
					 {
						 $("input[name='report_purpose_0']").prop("disabled", false);
						 $("input[name='report_purpose_1']").prop("disabled", false);	
						
						
					 }	
				 }
				 if(arrayIdsMap.indexOf("545554")>-1)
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
		}
	 }       
	      });
	    }
			
	  }
	});

	formApp.controller('hcFormCtrl', ['$scope', '$upload','$filter','$http','commonCtrlMethods', function ($scope, $upload, $filter, $http, commonCtrlMethods) {	
	
	
	//----------------------------START OF REPORT PURPOSE---------------------------------------------------------------------------
		$scope.showHideSection={'showSection':0};
	//----------------------------END OF REPORT PURPOSE---------------------------------------------------------------------------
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
	
	  $scope.documentTypeMessagesArray = [                           
	                           {"id": "1", "name": "Select a document with document type communication report", "title":"Reminder"},
	                           {"id": "2", "name": "Select a document with document type risk evaluation report", "title":"Reminder"},
	                           {"id": "3", "name": "Select a document with doucment type communication report and a document with document type risk evaluation report", "title":"Reminder"}
	                           
	                        ]; 
	  $scope.documentTypeMessagesArrayF = [                           
	       	                           {"id": "1", "name": "Select a document with document type communication report", "title":"Reminder"},
	       	                           {"id": "2", "name": "Select a document with document type risk evaluation report", "title":"Reminder"},
	       	                           {"id": "3", "name": "Select a document with doucment type communication report and a document with document type risk evaluation report", "title":"Reminder"}
	       	                           
	       	                        ];
	  $scope.documentTypMessage="";
	  $scope.showDocumentTypeMessage="";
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
 	    {"id":"545554","text":" Providing details of recall per \n <abbr title='Medical Device Regulations'>MDR</abbr> paragraph 64 ", "isSelected":false},
        {"id":"545553","text":"Reporting results of recall per \n <abbr title='Medical Device Regulations'>MDR</abbr> paragraph 65 ", "isSelected":false}
     ];
 	
     // Note the values in this array are stored in a alphabetical order based on french values
 	 $scope.reportPurposesF = [
		{"id":"545554","text":"Providing details of recall per \n <abbr title='Medical Device Regulations'>MDR</abbr> au paragraphe 64","isSelected":false},
		{"id":"545553","text":"Reporting results of recall per \n <abbr title='Medical Device Regulations'>MDR</abbr> au paragraphe 65","isSelected":false}
	];
     
     $scope.lstReporterType= [        
        {"id": "51749", "name": "Importer"},
        {"id": "51751", "name": "Manufacturer"}
     ];
                              
     $scope.lstReporterTypeF= [                
        {"id": "51751", "name": "Fabricant"},       
        {"id": "51749", "name": "Importateur"}
     ];
    
     $scope.lstOnBehalfManufacturer= [
        {"id": "545597", "name": "Yes"},                
        {"id": "0", "name": "No"}
     ];
     
     $scope.lstOnBehalfManufacturerF= [
        {"id": "545597", "name": "Oui"},                
        {"id": "0", "name": "Non"}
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
        {"id": "52023", "name": "Correspondence"},                
        {"id": "538288", "name": "Documents"},
        {"id": "538290", "name": "General"},
        {"id": "538291", "name": "Image"},
        {"id": "538292", "name": "Letter"},
        {"id": "8", "name": "Recall Communication"},
        {"id": "9", "name": "Recall Report"},
        {"id": "10", "name": "Risk Evaluation report"},
        {"id": "6", "name": "Test data"},        
        {"id": "7", "name": "Other"}
     ];
   
     $scope.lstDocumentTypesF= [
   	    {"id": "52023", "name": "Correspondance"},
        {"id": "5382882", "name": "Documents"},
        {"id": "6", "name": "Données d'essai"},  
        {"id": "538290", "name": "Général"},        
        {"id": "538291", "name": "Image"},
        {"id": "538292", "name": "Lettre"},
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
        {"id": "545609", "name": "I"},
        {"id": "545610", "name": "II"},
        {"id": "545611", "name": "III"},
        {"id": "545612", "name": "IV"}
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
        {"id": "545614", "name": "Investigation Testing"},
        {"id": "543877", "name": "Licensed"},
        {"id": "3", "name": "Not Applicable"},
        {"id": "4", "name": "Not Approved"},
        {"id": "538227", "name": "Special Access"},
        {"id": "545615", "name": "Unknown"}
     ]; 
    
     $scope.lstDeviceStatusF= [
        {"id": "545614", "name": "Essais expérimentaux"},
        {"id": "2", "name": "Homologué"},
        {"id": "3", "name": "Non applicable"},
        {"id": "4", "name": "Sans approbation"},
        {"id": "538227", "name": "Accès spécial"},
        {"id": "545615", "name": "Inconnu"}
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