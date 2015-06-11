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
	$scope.storeDocument = function (files) {		   	 
		if (files && files.length) 
		{ 		      	    
			$scope.filesRejected.splice(1);
			$scope.fileSuccessMessage={'successMessage':''};
		    $(files).each(function () {	     			
			    var reader = new FileReader();
				var filename=this.name;
				var size = this.size;
				var type=this.type;
				var isMatch=false;		
				var errorMessage="";	    
				$scope.fileCheckingError.splice(1); 
				isMatch =commonCtrlMethods.checkDuplicateFiles(filename,$scope.documents);
				errorMessage=$scope.duplicationMsg;
				if(isMatch)
				{
					$scope.fileCheckingError.push({'errorMessage':errorMessage});
				};   
				isMatch = commonCtrlMethods.checkMimeType(filename,$scope.fileExtensionList);
				errorMessage=$scope.mimeTypeNotAcceptMsg;
				if(isMatch)
				{
					$scope.fileCheckingError.push({'errorMessage':errorMessage});
				};			
				var isSizeMaxExceed = commonCtrlMethods.checkTotalSize(size,filename,$scope.totalFileSize,$scope.fileCheckingError,$scope.singleFileSizeMaxExceedMsg,$scope.totalFileSizeMaxExceedMsg);
				if(isSizeMaxExceed==1)
				{
					$scope.fileCheckingError.push({'errorMessage':$scope.singleFileSizeMaxExceedMsg});
				}
				else if(isSizeMaxExceed==2)
				{
					$scope.fileCheckingError.push({'errorMessage':$scope.totalFileSizeMaxExceedMsg});
				};					      		
				//Process file and store as dataURL into documents array
				if($scope.fileCheckingError.length==1)
				{	
					//Use fileReader to load the file and store into documents array
					$scope.processFile(commonCtrlMethods,reader,filename,size,$scope.documents,$scope.duplicationMsg,$scope.fileCheckingError,$scope.totalFileSize,$scope.fileSuccessMessage,$scope.fileUploadSuccessMsg,$scope.filesRejected)
					//Use fileReader to read as a dataURL
					reader.readAsDataURL(this); 
				}
				else
				{				        	
					$scope.filesRejected.push({'filename':filename+ ' (' +size/1000+ 'KB)'});
				}
			});
		} 
	};
	//----------------------------START OF DOCUMENTS---------------------------------------------------------------------------
	 // Start: handle adding/removing documents  
    $scope.fileCheckingError=[{'errorMessage':''}];
    $scope.fileSuccessMessage={'successMessage':''};
    $scope.totalFileSize={'size':0};
    $scope.filesRejected=[{'filename':''}];
    $scope.documents= [ {'fileName':'', 'fileDataUrl':'', 'fileType': '', 'fileTitle': '','fileSize':''}];   
    $scope.processFile = function(commonCtrlMethods,reader,filename,size,documents,duplicationMsg,fileCheckingError,totalFileSize,fileSuccessMessage,fileUploadSuccessMsg,filesRejected)
    {    	
    	//Use fileReader to load the file and store into documents array
        reader.onload = function(e)
        {
        	var isMatch =commonCtrlMethods.checkDuplicateFilesDataURL(e,documents);
        	var errorMessage =duplicationMsg; 
        	if(isMatch){fileCheckingError.push({'errorMessage':errorMessage});};        	
        	if(fileCheckingError.length==1)				        		
	      	{	
        		totalFileSize.size=totalFileSize.size+ size;
        		fileSuccessMessage.successMessage=fileUploadSuccessMsg;
        		//$scope.apply is used to display the new uploaded file immediately 					        		
        		$scope.$apply(function () {documents.push({'fileName':filename,'fileDataUrl':e.target.result,'fileType': '','fileTitle':'','fileSize':size });})
	      	}
        	else
        	{				        		
        		$scope.$apply(function() {filesRejected.push({'filename':filename+ ' (' +size/1000+ 'KB)'});	});
			}
	    }    	
    }    
    $scope.addDocument = function () {
    	$scope.documents.push( {'fileName':'', 'fileDataUrl':'', 'fileType': '', 'fileTitle': '','fileSize':''});       
    };
    $scope.deleteDocument = function (index){    	 
    	$scope.fileCheckingError.splice(1);
    	$scope.filesRejected.splice(1); 
    	$scope.fileSuccessMessage={'successMessage':''};
        var totalFileSizeTemp =$scope.totalFileSize.size;
        var currentSelectedFileSize = $scope.documents[index].fileSize;
        var totalFileSizeNew= totalFileSizeTemp - currentSelectedFileSize;
        $scope.totalFileSize.size =totalFileSizeNew;
      	if($scope.totalFileSize.size>100000000)
	    {
	      	fileCheckingError.push({'errorMessage':$scope.totalFileSizeMaxExceedMsg});
	      	$scope.totalFileSize.size =totalFileSizeTemp;
	    }
        $scope.documents.splice(index, 1);
    };    
    $scope.deleteAllDocuments = function()
    {  
    	$scope.documents.splice(1);
    	$scope.totalFileSize.size= 0;
    	$scope.fileCheckingError.splice(1);
    	$scope.filesRejected.splice(1); 
    	$scope.fileSuccessMessage={'successMessage':''};
    }  
    // End: handle adding/removing documents. 

  //----------------------------END OF DOCUMENTS---------------------------------------------------------------------------
  
  //----------------------------START OF CALLING COMMON FUNCTIONS----------------------------------------------------------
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
  //----------------------------END OF CALLING COMMON FUNCTIONS----------------------------------------------------------------
    
  //----------------------------START TRANSPORT LIST---------------------------------------------------------------------------
    $scope.lstPrograms= [
        {"id": "1", "name": "Consumer Product Safety"},                
        {"id": "1", "name": "Cosmetics"},
        {"id": "2", "name": "Pre-market Food"},
        {"id": "3", "name": "Drugs and Natural Health Products"},
        {"id": "5", "name": "Medical Devices"}
    ];
    
    $scope.lstProgramsF= [
        {"id": "2", "name": "Alimentation pré-marché"},
        {"id": "1", "name": "Cosmétiques"},
        {"id": "5", "name": "Instruments médicaux"},
        {"id": "3", "name": "Médicaments et produits de santé naturels"},
        {"id": "1", "name": "Sécurité des produits de consommation"}               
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
   
     $scope.lstcbiClaim= [
         {"id": "52390", "name": "Yes"},                
         {"id": "52391", "name": "No"}
     ];

     $scope.lstcbiClaimF= [
         {"id": "52390", "name": "Oui"},                
         {"id": "52391", "name": "Non"}
     ]; 
    
     $scope.lstDocumentTypesTransport= [
         {"id": "52020", "name": "Advertisement"},                
         {"id": "52023", "name": "Correspondence"},
         {"id": "520067", "name": "Cosmetic Notifications"},
         {"id": "52027", "name": "Distribution Records (S13)"},
         {"id": "52052", "name": "Image - Incident"},
         {"id": "52053", "name": "Image - Location"},
         {"id": "52054", "name": "Image - Product"},
         {"id": "52055", "name": "Import Information"},
         {"id": "52056", "name": "Incident Report - Consumer"},
         {"id": "52057", "name": "Incident Report - Industry"},
         {"id": "52060", "name": "Label - Marketplace"},                
         {"id": "52061", "name": "Label - Text"},
         {"id": "52069", "name": "Product Specifications"},
         {"id": "52070", "name": "Proof of Accreditation"},
         {"id": "52071", "name": "Proof of Certification"},
         {"id": "52072", "name": "Proof of Standards Compliance"},
         {"id": "52074", "name": "Recall - Foreign"},
         {"id": "52086", "name": "Storage Information"},
         {"id": "52087", "name": "Test data"},
         {"id": "52088", "name": "Transport Information"},
         {"id": "52089", "name": "Other"}
     ];
                          
     $scope.lstDocumentTypesTransportF= [
  	     {"id": "52056", "name": "Rapport d'incident - Consommateur"},
         {"id": "52023", "name": "Correspondance"},
         {"id": "520067", "name": "Déclaration de cosmétique"},
         {"id": "52087", "name": "Données d'essai"},
         {"id": "52027", "name": "Dossiers de distribution (S13)"},
         {"id": "52060", "name": "Étiquette - Marché"},                
         {"id": "52061", "name": "Étiquette - Texte"},       
         {"id": "52086", "name": "Information sur le stockage"},
         {"id": "52088", "name": "Information sur le transport"},
         {"id": "52055", "name": "Information sur l'importation"},
         {"id": "52052", "name": "Image - Incident"},
         {"id": "52053", "name": "Image - Localisation"},
         {"id": "52054", "name": "Image - Produit"},
         {"id": "52070", "name": "Preuve d'accréditation"},
         {"id": "52071", "name": "Preuve de certification"},
         {"id": "52072", "name": "Preuve de conformité aux normes"},
         {"id": "52020", "name": "Publicité"},
         {"id": "52074", "name": "Rappel - Affaires Étrangères"},
         {"id": "52057", "name": "Rapport d'incident - Industrie"},      
         {"id": "52069", "name": "Spécifications du produit"}, 
         {"id": "52089", "name": "Autre"}
      ];     
//     
    //----------------------------END OF LIST----------------------------------------------------------------------------------------
    
    //----------------------------START OF EXPORT FUNCTIONS---------------------------------------------------------------------------
      $scope.exportModel = function () {

          var nameSpace="http://www.hc-sc.gc.ca/schema/HCT-TSC-001-008";

              var xmlDoc = commonCtrlMethods.exportAngularModel([
                  'form',
                  'report',
                  'submission',
                  'submitter',                                   
                  'admin'
              ],[                  
                  {'section': 'submitter', 'field': 'lstCountry'},
                  {'section': 'submitter', 'field': 'otherCountry'},
                  {'section': 'submitter', 'field': 'lstProvince'},
                  {'section': 'submitter', 'field': 'lstState'},
                  {'section': 'submitter', 'field': 'region'}                  
                  ],nameSpace, $scope, $http);
              alert(xmlDoc);

      };

      //----------------------------END OF EXPORT FUNCTIONS---------------------------------------------------------------------------
 }]);

//JQuery validation function.
//Validate the case number: must be mandatory if the report type is "Update", and must be in the format of 
//YYYY-xxxxxx, ex. 2014-000001.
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