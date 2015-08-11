var formApp = angular.module('hcFormApp', ['angularFileUpload','commonCtrl']);

//Watch for changes in the drop down menu for who is reporting on voluntary
formApp.directive('checkReporterType', function() {
	  return {
	    require: 'ngModel',
	    link: function(scope, ele, attrs, c) {
	      scope.$watch(attrs.ngModel, function() {
	         var thisElementVal = ele.val();		      
	      			//consumer
	         if(thisElementVal=='51746')
	    	 { 
        	   //case sub=type = 545593  (Complaint-Consumer)                                       	
        	     	
	    	 }
	         
	         else 
	         {
			// //case sub=type = 545594  (Complaint-Trade)  
        
	         }
	      });
	    }
	  }
	});

//Watch for changes in the drop down menu forproduct type on voluntary
formApp.directive('checkProductType', function() {
	  return {
	    require: 'ngModel',
	    link: function(scope, ele, attrs, c) {
	      scope.$watch(attrs.ngModel, function() {
	         var thisElementVal = ele.val();		      
	      			
	         if (thisElementVal=='')
	    	 { 
        	   //case type =   ()                                       	
        	     	
	    	 }
	         
	         
	         else if (thisElementVal=='')
	         {
	        	//case type =   ()      
        
	         }
	      });
	    }
	  }
	});


	formApp.controller('hcFormCtrl', ['$scope', '$upload','$filter','$http','commonCtrlMethods', function ($scope, $upload, $filter, $http, commonCtrlMethods) {	
	
	
	
	//----------------------------START OF CASE NUMBER FUNCTIONS---------------------------------------------------------------------------
		$scope.populateCaseNumber = function (value) {
		if($scope.product!=undefined)
		{
			if ((value != null) && (value == 52387)) {
	    		// Report type: "Update".
	    		$scope.product.caseNoAssigned = $scope.product.caseNo;
	    	} else {
	    		// Report type: "New".
	    		$scope.product.caseNoAssigned = "";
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
       
     //----------------------------START OF PRODUCTS---------------------------------------------------------------------------    
     // Start: handle adding/removing productss.
    
   
    $scope.products = {};
    
    $scope.products.product=[{}];	
    $scope.addProduct = function () {
	  $scope.products.product.push({});
     };    
         
    $scope.deleteProduct = function (index) {
       $scope.products.product.splice(index, 1);         
     };     
    
    
     //----------------------------START RETAILER---------------------------------------------------------------------------
     
     $scope.products.product.retailer={};

     $scope.$on('ngRepeatFinished', function(ngRepeatFinishedEvent) {
     	$("input[type=date]").trigger("wb-init.wb-date");
     });

      
     //----------------------------END OF RETAILER-----------------------------------------------------------------------
     
 //----------------------------START MANUFACTURER---------------------------------------------------------------------------
     $scope.products.product.manufacturer={};

     $scope.$on('ngRepeatFinished', function(ngRepeatFinishedEvent) {
     	$("input[type=date]").trigger("wb-init.wb-date");
     });

      
     //----------------------------END OF MANUFACTURERS-----------------------------------------------------------------------
     
     //----------------------------END OF PRODUCTS---------------------------------------------------------------------------
     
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
     
	$scope.lstReporterType= [
	   {"id": "51746", "name": "Consumer"},
	   {"id": "51748", "name": "Distributor"},
	   {"id": "538274", "name": "Health Care Provider"},
	   {"id": "51749", "name": "Importer"},		   
	   {"id": "51751", "name": "Manufacturer"},
	   {"id": "51747", "name": "Retailer"}
	 ];
		                                               
	 $scope.lstReporterTypeF= [
	    {"id": "51746", "name": "Consommateur"},
		{"id": "51747", "name": "Détaillant"},
		{"id": "51748", "name": "Distributeur"},
		{"id": "51751", "name": "Fabricant"},
		{"id": "538274", "name": "Fournisseur de soins de santé"},
		{"id": "51749", "name": "Importateur"}
	 ];
		
	 $scope.lstNatureOfComplaint= [
        {"id": "542393", "name": "Advertising"},
        {"id": "542187", "name": "HC Authorisation (Product, Site, Establishmant, or Clinical Trial)"},
        {"id": "542394", "name": "Labelling or Packaging"},
        {"id": "542395", "name": "Product Quality"},
        {"id": "545684", "name": "Unknown"}
     ];
                              
     $scope.lstNatureOfComplaintF= [
        {"id": "542394", "name": "Étiquetage/Emballage"},
        {"id": "542393", "name": "Publicité"},
        {"id": "542187", "name": "Question de licenses d'exploitation ou d'établissement"},
        {"id": "542395", "name": "Qualité du produit"},     
        {"id": "545684", "name": "Inconnu"}
     ];
    
     $scope.lstProductType= [
        {"id": "543830", "name": "Blood and Blood components"},       
        {"id": "543829", "name": "Cells, Tissues, Organs"},
        {"id": "543833", "name": "Clinical Trial Health Product"},
        {"id": "543831", "name": "Donor Semen"},
        {"id": "538306", "name": "Drugs (Animal use)"},
        {"id": "538297", "name": "Drugs (Human use including biologics)"},
        {"id": "1", "name": "Medical Devices"},
        {"id": "538305", "name": "Natural Health Products"},
        {"id": "538304", "name": "Radiopharmaceuticals"},
        {"id": "2", "name": "Xenografts"},
        {"id": "3", "name": "Unknown"}
     ];
                                                                          
     $scope.lstProductTypeF= [
        {"id": "543830", "name": "Sang et les composantes du sang"},     
        {"id": "543829", "name": "Cellules, tissus, organes"},
        {"id": "543833", "name": "Médicaments à usage humain - Essai clinique"},
        {"id": "543831", "name": "Sperme de donneur"},
        {"id": "538306", "name": "Médicaments vétérinaires"},
        {"id": "538297", "name": "Médicaments pour usage humain"},
        {"id": "1", "name": "Instruments médicaux"},
        {"id": "538305", "name": "Produits de santé naturels"},
        {"id": "538304", "name": "Radiopharmaceutiques"},
        {"id": "2", "name": "Xénogreffes"},
        {"id": "3", "name": "Inconnu"}
     ];  
     
     $scope.lstLevelHarm= [
        {"id": "545588", "name": "Yes"},                
        {"id": "545589", "name": "No"},
        {"id": "545587", "name": "Unknown"}
     ];

     $scope.lstLevelHarmF= [
        {"id": "545588", "name": "oui"},                
        {"id": "545589", "name": "Non"},
        {"id": "545587", "name": "Inconnu"}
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
        {"id": "52131", "name": "Yes"},
        {"id": "52132", "name": "No"}
     ]; 
                        
     $scope.lstReleaseInfoF= [
        {"id": "52131", "name": "Oui"},
        {"id": "52132", "name": "Non"}
     ];       
         
     $scope.lstIncidentReportedManufacturer= [
        {"id": "545677", "name": "Yes"},
        {"id": "545678", "name": "No"}
     ]; 
                                                                           
     $scope.lstIncidentReportedManufacturerF= [
        {"id": "545677", "name": "Oui"},
        {"id": "545678", "name": "Non"}
     ]; 
     
     $scope.lstIncidentReportedOrganization= [
        {"id": "545681", "name": "Yes"},
        {"id": "545682", "name": "No"}
     ]; 
                                      
     $scope.lstIncidentReportedOrganizationF= [
        {"id": "545681", "name": "Oui"},
        {"id": "545682", "name": "Non"}
     ]; 
    
  //----------------------------END OF LIST------------------------------------------------------------------------------
     
     $scope.exportSections = ['form',
                     	     'report',
                    	     'submission',
                    	     'submitter',         	     
                    	     'incident', 
                    	     'products',                    	     
                    	     'documents',
                    	     'admin'];

     $scope.exportExclusions = [{'section': 'submitter', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name':'lstState'},{'name': 'region'}]},
                                {'section': 'products.product', 'fields': [{'name': 'assignCaseNo'}]},
                                {'section': 'products.product.retailer', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name': 'lstState'}, {'name': 'region'}]}, 
                                {'section': 'products.product.manufacturer', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name': 'lstState'}, {'name': 'region'}]}, 
                                {'section': 'form', 'fields': [{'name': 'submissionNo'}, {'name': 'formEnvironment'}]},
                                {'section': 'documents.document', 'fields': [{'name': 'fileDataUrl'},{'name':'fileSize'}]}];
     
     $scope.nameSpace="http://www.hc-sc.gc.ca/schema/MD-IM-0005.08";


     $scope.formDataChange = function() {
         
 	    commonCtrlMethods.updateFormSaveUrl($scope.exportSections,
 	    									$scope.exportExclusions,
 	    									$scope.nameSpace, $scope)
     };

     $scope.importFormData = function() {     	
     	 commonCtrlMethods.formDataImport($scope);         
     };

     
     $scope.exportModel = function () {
		
        var xmlDoc = commonCtrlMethods.submitFormData($scope.exportSections, $scope.exportExclusions, $scope.nameSpace, $scope, $http);
     };
	
	
  }]);
	
	// JQuery validation function.
	// Validate the case number: must be mandatory if the report type is "Update", and must be in the format of 
	// YYYY-xxxxxx, ex. 2014-000001.
	function validateProductCaseNumber(caseNoId, errorMessage) {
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