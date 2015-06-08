var formApp = angular.module('hcFormApp', ['angularFileUpload','commonCtrl']);

formApp.config([
	'$compileProvider',
	function($compileProvider) {  
		$compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|data):/);
	}
]);

// Detect change when the select drop down menu is chosen using cursor keys.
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
	controller: function($scope, commonCtrlLabels,commonCtrlMessages,commonCtrlArrays,commonCtrlDropDownListValues) {
			var language = $( "html" ).attr("lang");
			$scope.fileExtensionList=commonCtrlArrays.fileExtensionList;
				if(language=='en') {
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
					$scope.documentType = commonCtrlLabels.documentType_en;
					$scope.title = commonCtrlLabels.title_en;
					
					$scope.lstCountries=commonCtrlDropDownListValues.lstCountries;
					$scope.lstProvinces=commonCtrlDropDownListValues.lstProvinces;
					$scope.lstStates=commonCtrlDropDownListValues.lstStates;
					$scope.lstSubmitOptions=commonCtrlDropDownListValues.lstSubmitOptions;
					$scope.lstAgeRange=commonCtrlDropDownListValues.lstAgeRange;
				
				}
				else if (language=='fr') {
					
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
					$scope.documentType = commonCtrlLabels.documentType_fr;
					$scope.title = commonCtrlLabels.title_fr;
					
					$scope.lstCountriesF=commonCtrlDropDownListValues.lstCountriesF;
					$scope.lstProvincesF=commonCtrlDropDownListValues.lstProvincesF;
					$scope.lstStatesF=commonCtrlDropDownListValues.lstStatesF;  
					$scope.lstSubmitOptionsF=commonCtrlDropDownListValues.lstSubmitOptionsF;
					$scope.lstAgeRangeF=commonCtrlDropDownListValues.lstAgeRangeF;
				}
	   		}
		};
	});


formApp.controller('hcFormCtrl', ['$scope', '$upload','$filter','$http','commonCtrlMethods', function ($scope, $upload, $filter, $http, commonCtrlMethods) {
	//----------------------------START FOOD LIST---------------------------------------------------------------------------
    $scope.lstFoodTypes= [
        {"id": "527061", "name": "Food Additives"},                
        {"id": "531125", "name": "Infant Formula"},
        {"id": "531124", "name": "Novel Foods"},
        {"id": "531057", "name": "Supplemented Foods"}
    ];
    
    $scope.lstFoodTypesF= [
        {"id": "527061", "name": "Additifs alimentaires"},
        {"id": "531057", "name": "Aliments enrichis"},
        {"id": "531125", "name": "Formules pour enfant"},
        {"id": "531124", "name": "Nouveaux aliments"}       
    ];
    
    $scope.lstFdSubTypesAdditive= [
        {"id": "531056", "name": "New Food Additive"},                
        {"id": "527063", "name": "Extension of Use"},
        {"id": "532061", "name": "Level of Use Change"}
    ];
    
    $scope.lstFdSubTypesAdditiveF= [
        {"id": "531056", "name": "Additif alimentaire nouveau"},                
        {"id": "527063", "name": "Élargissement d'utilisation"},
        {"id": "532061", "name": "Niveau de changement d'utilisation"}
    ];
    
    $scope.lstFdSubTypesFormula= [
        {"id": "531129", "name": "New Infant Formula"},                
        {"id": "531130", "name": "Major Change"},
        {"id": "531131", "name": "Minor Change"}
    ];
	              
    $scope.lstFdSubTypesFormulaF= [
        {"id": "531129", "name": "Nouvelle préparation pour nourrisson"},                
        {"id": "531130", "name": "Changement majeur"},
        {"id": "531131", "name": "Changement mineur"}
    ];
    
    $scope.lstFdSubTypesNovelFd= [
        {"id": "531126", "name": "GMO"},                
        {"id": "531128", "name": "New Novel Food"},
        {"id": "531127", "name": "Novel Process"}
    ]; 
	                                           
    $scope.lstFdSubTypesNovelFdF= [
        {"id": "531126", "name": "Organisme génétiquement modifié (OGM)"},                
        {"id": "531127", "name": "Processus pour produits nouveaux"},
        {"id": "531128", "name": "Produit nouveau"}
    ];
    
    $scope.lstFdSubTypesSuppFd= [
        {"id": "531058", "name": "CED"},                
        {"id": "531059", "name": "Non-CED"},
        {"id": "531060", "name": "Meal Replacement"},
        {"id": "531061", "name": "Nutrition Supplements"}
    ];
    
    $scope.lstFdSubTypesSuppFdF= [
        {"id": "531058", "name": "Boisson énergisante caféinée"},                
        {"id": "531059", "name": "Boisson énergisante non-caféinée"},
        {"id": "531061", "name": "Substitut de nutrition"},
        {"id": "531060", "name": "Substitut de repas"}
    ];
    
    $scope.lstWhoAreYouFd= [
        {"id": "51746", "name": "Consumer"},                
        {"id": "531063", "name": "Consultant"},
        {"id": "51751", "name": "Manufacturer"},
        {"id": "531062", "name": "Petitioner"}
    ];
    
    $scope.lstWhoAreYouFdF= [
        {"id": "51746", "name": "Consommateurs"},                
        {"id": "531063", "name": "Consultant"},
        {"id": "51751", "name": "Fabricant"},
        {"id": "531062", "name": "Requérant"}
    ];
    
    $scope.lstSubjectTypes= [
        {"id": "1", "name": "Product"},                
        {"id": "2", "name": "Substance"}
    ];
    
    $scope.lstSubjectTypesF= [
        {"id": "1", "name": "Produit"},                
        {"id": "2", "name": "Substance"}
    ];
    
    $scope.lstDocumentTypesFd= [
        {"id": "531067", "name": "Response to Deficiency"},                
        {"id": "531068", "name": "Submission Package"}
    ];
    
    $scope.lstDocumentTypesFdF= [
        {"id": "531067", "name": "Réponse a une déficience"},                
        {"id": "531068", "name": "Soumission"}
    ];
    //----------------------------END OF LIST----------------------------------------------------------------------------------------
    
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
     
    //----------------------------START ADDING/REMOVING CONTACTS ---------------------------------------------------------------------------
	$scope.contacts = {};
	$scope.contacts.contact = [{}];
    
    $scope.addContact = function () {
        $scope.contacts.contact.push({});
    };
    
    $scope.deleteContact = function (index) {
        $scope.contacts.contact.splice(index, 1);       
    };    
    //----------------------------END OF ADDING/REMOVING CONTACTS---------------------------------------------------------------------------  
    
    //----------------------------START OF CALLING COMMON FUNCTIONS---------------------------------------------------------------------------
    $scope.populateObjectPropertyByValue = function (valueFrom, valueTo) {
    	commonCtrlMethods.populateObjectPropertyByValue(valueFrom, valueTo, $scope);
    };
    
    $scope.populateObjectProperty = function (valueFrom, valueTo) {
    	commonCtrlMethods.populateObjectProperty(valueFrom, valueTo, $scope);
    };
    
    $scope.populateCounty = function (lstCountry, otherCountry, hiddenCountry) {
    	commonCtrlMethods.populateCounty(lstCountry, otherCountry, hiddenCountry, $scope);
    };
    
    $scope.resetCountryRelatedFields = function (otherCountry, lstProvince, lstState, region, hiddenProvinceRegion) {
    	commonCtrlMethods.resetCountryRelatedFields(otherCountry, lstProvince, lstState, region, hiddenProvinceRegion, $scope);
    };
    
    $scope.resetCountryRelatedFieldsNgRepeatSection = function (sectionLst, index, fieldsToEmpty) {
		commonCtrlMethods.resetCountryRelatedFieldsNgRepeatSection(sectionLst, $scope, index, fieldsToEmpty);
    };
    
    $scope.populateObjectPropertyNgRepeatSection = function (sectionLst, index, fieldsToPopulate, fieldValueToAdd) {
    	commonCtrlMethods.populateObjectPropertyNgRepeatSection(sectionLst, $scope,index, fieldsToPopulate, fieldValueToAdd);
    };
    // ----------------------------END OF CALLING COMMON FUNCTIONS--------------------------------------------------------------------------- 
    
    //----------------------------START OF EXPORT FUNCTIONS---------------------------------------------------------------------------
    $scope.exportSections = ['form',
             				 'report',
            				 'submission',
            				 'submitter',
            				 'contacts',           
            				 'product',
            				 'documents',
            				 'admin'];

    $scope.exportExclusions = [{'section': 'submitter', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name':'lstState'}, {'name': 'region'}]}, 
                               {'section': 'contacts.contact', 'fields': [{'name':'lstCountry'}, {'name':'otherCountry'}, {'name':'lstProvince'}, {'name':'lstState'}, {'name':'region'}]},
                               {'section': 'documents.document','fields': [{'name':'fileDataUrl'}]}];
    
    $scope.nameSpace="http://www.hc-sc.gc.ca/schema/FD-DA-0001.08";
    $scope.nameSpaceF="http://www.hc-sc.gc.ca/schema/FD-DA-0002.08";

    $scope.formDataChange = function() {
    	var language = $( "html" ).attr("lang");
    	var nameSpace= "";
   	 	var reportPurposeObject;
   	 	
   	 	if (language == "en") {
		 	nameSpace = $scope.nameSpace;
	 	} else {
	 		nameSpace = $scope.nameSpaceF;
	 	}
 	    
   	 	commonCtrlMethods.updateFormSaveUrl($scope.exportSections,
	    									$scope.exportExclusions,
	    									nameSpace, $scope)
    };

    $scope.importFormData = function() {
    	commonCtrlMethods.formDataImport($scope,checkBoxArrays);
    };

    $scope.exportModel = function () {
        var language = $( "html" ).attr("lang");
        var nameSpace= "";
   	 	var reportPurposeObject;
   	 	
   	 	if (language == "en") {
		 	nameSpace = $scope.nameSpace;
	 	} else {
	 		nameSpace = $scope.nameSpaceF;
	 	}
 	
   	 	var xmlDoc = commonCtrlMethods.submitFormData($scope.exportSections,
        											  $scope.exportExclusions,
        											  nameSpace, $scope, $http);
        //console.log(xmlDoc);
    };
    //----------------------------END OF EXPORT FUNCTIONS---------------------------------------------------------------------------
}]);