var formApp = angular.module('hcFormApp', ['angularFileUpload','commonCtrl']);

formApp.config( [
          '$compileProvider',
          function( $compileProvider )
          {  
        	    $compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|data):/);
          }
      ]);
formApp.filter('getIngredientRangeById', function() {
	  return function(input, id) {	    
	    var len=input.length;
	    for (var count=0; count<len; count++) {
	      if (input[count].id == id) {	    	  
	        return input[count];
	      }
	    }
	    return null;
	  }
	});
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
				else if (language=='fr')
				{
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
		//update the upper and lower limit range values based on  selected value from the range code drop down menu
		$scope.rangeChange = function(ingredient,range)
		{
			var ingredientVar = $filter('getIngredientRangeById')($scope.lstRange, range);
			if(ingredientVar!=null)
			{
				ingredient.lowerlimit=parseFloat(ingredientVar.lower);
				ingredient.upperlimit=parseFloat(ingredientVar.upper);
			}
		}
		$scope.sameNotifierChange=function(index,submitter,contact)
		{
			if(contact.sameAsNotifier)
				{
				$scope.contacts[index].catContactContextId=submitter.catContactContextId;			
				$scope.contacts[index].organizationName=submitter.organizationName;
				$scope.contacts[index].address=submitter.address;
				$scope.contacts[index].city=submitter.city;
				$scope.contacts[index].postalCode=submitter.postalCode;
				$scope.contacts[index].lstCountry=submitter.lstCountry;
				$scope.contacts[index].otherCountry=submitter.otherCountry;
				$scope.contacts[index].country=submitter.country;
				$scope.contacts[index].lstProvince=submitter.lstProvince;
				$scope.contacts[index].lstState=submitter.lstState;				
				$scope.contacts[index].region=submitter.region;
				$scope.contacts[index].provinceRegion=submitter.provinceRegion;
				$scope.contacts[index].website=submitter.website;
				$scope.contacts[index].personName=submitter.personName;
				$scope.contacts[index].titleWithinOrganization=submitter.titleWithinOrganization;
				$scope.contacts[index].email=submitter.email;
				$scope.contacts[index].telephoneNumber=submitter.telephoneNumber;
				$scope.contacts[index].faxNumber=submitter.faxNumber;
			}		
		}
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
	    };
	    // End: handle adding/removing documents. 
 
    //----------------------------END OF DOCUMENTS---------------------------------------------------------------------------
    
    //----------------------------START PRODUCTS---------------------------------------------------------------------------
    
$scope.otherProducts = [ {'name':''}];
    
    $scope.addOtherProduct = function () {
        $scope.otherProducts.push({'name': ''});        
    };
    
    $scope.deleteOtherProduct = function (index) {
        $scope.otherProducts.splice(index, 1);       
    };
    //----------------------------END OF PRODUCTS---------------------------------------------------------------------------
     
    //----------------------------START CONTACTS---------------------------------------------------------------------------
    
   $scope.contacts = [ {'sameAsNotifier':'', 'catContactContextId':'', 'organizationName':'', 'address':'', 'city':'', 'postalCode':'', 'lstCountry':'', 'otherCountry':'', 'country':'', 
    				'lstProvince':'', 'lstState':'', 'region':'', 'provinceRegion':'', 'website':'', 'personName':'', 'titleWithinOrganization':'', 'email':'', 'telephoneNumber':'', 'faxNumber':''}]; 
    
    $scope.addContact = function () {
        $scope.contacts.push({'sameAsNotifier':'', 'catContactContextId':'', 'organizationName':'', 'address':'', 'city':'', 'postalCode':'', 'lstCountry':'', 'otherCountry':'', 'country':'', 
			'lstProvince':'', 'lstState':'', 'region':'', 'provinceRegion':'', 'website':'', 'personName':'', 'titleWithinOrganization':'', 'email':'', 'telephoneNumber':'', 'faxNumber':''});        
    };
    
    $scope.deleteContact = function (index) {
        $scope.contacts.splice(index, 1);       
    };
    //----------------------------END OF CONTACTS---------------------------------------------------------------------------

    //----------------------------START INGREDIENTS---------------------------------------------------------------------------
    $scope.ingredients = [{}];
    
    $scope.addIngredient = function () {
        $scope.ingredients.push({'ingredientName': '', 'range': '', 'lowerlimit': '', 'upperlimit': '', 'mayContain': '', 'constantResultText': '', 'note': ''});        
    };
    
    $scope.deleteIngredient = function (index) {
        $scope.ingredients.splice(index, 1);       
    };
    //Call ajax sending selected ingredient name
    //Retrieve and set the returned values to the specific fields
    $scope.searchIngredient = function(index)
    {
        var language = $( "html" ).attr("lang");		
    	var name="water";
   		$scope.callAjax(name,index,language);   		
    }; 
    //Ajax call
    $scope.callAjax = function(name,index,language)
    {
    	var map = {};
    	map['index']=index;
    	map['language']=language;
		 $.ajax({
	         url: 'http://10.224.4.20:8086/cosmetic/service/substance/findSubstance',
	         async: true,
	         type:'GET',
	         map:map,
	         headers: {}, 
	         data: JSON.stringify({ name: "water"}),
	         dataType: 'json',
	         success: $scope.ajaxSuccess,
	         error: $scope.ajaxError	
		 });
    };
    //Ajax success method
    $scope.ajaxSuccess = function(data, status, headers, config,map)
    {
    	 var indexNew = this.map['index'];
    	 var language = this.map['language'];
         $scope.setIngredientsFromCosmeticValidation(indexNew,data,language);
    };  
    //Ajax error method
    $scope.ajaxError = function(xhr, ajaxOptions, thrownError)
    {  
    	//alert(xhr.toString() + thrownError + ajaxOptions);
    };
    //Set the retrieved cosmetic validation values to the hidden fields and the search result constant and note fields on the cosmetic form
    $scope.setIngredientsFromCosmeticValidation = function(indexNew,data,language)
    {
        var conditionText="";
		if(language=='en')
		{
			conditionText = data.conditions.text.en;
		}
		else if(language=="fr")
		{
			conditionText = data.conditions.text.fr;
		}
    	$scope.$apply(function() {    	
    		$scope.ingredients[indexNew].validationId=data.conditions.type;
    		$scope.ingredients[indexNew].constantResultText = data.conditions.id;
    		$scope.ingredients[indexNew].note=conditionText;
    	});
    	
    };
  //----------------------------END OF INGREDIENT---------------------------------------------------------------------------
    
//Cosmetic lists
  $scope.lstNotificationTypes= [
	{"id": "520050", "name": "New"},
    {"id": "520051", "name": "Amendment"},                
    {"id": "520052", "name": "Discontinue Sale"}
    
  ];
  
  $scope.lstNotificationTypesF= [
    {"id": "520050", "name": "Nouvelle"},
    {"id": "520051", "name": "Modification"},                
    {"id": "520052", "name": "Arrêt de la vente"}
  ];
  
  $scope.lstContactTypes= [
     {"id": "51748", "name": "Distributor"},
     {"id": "51749", "name": "Importer"},                
     {"id": "51751", "name": "Manufacturer"},     
     {"id": "51747", "name": "Retailer"}
  ];
  
  $scope.lstContactTypesF= [	
	{"id": "51747", "name": "Détaillant"},
    {"id": "51748", "name": "Distributeur"},                    
    {"id": "51751", "name": "Fabricant"},
    {"id": "51749", "name": "Importateur"}   
  ];
 
  $scope.lstDocumentTypesCosme= [
     {"id": "52020", "name": "Advertisement"},                
     {"id": "52023", "name": "Correspondence"},
     {"id": "52030", "name": "Evidence of Safety"},
     {"id": "52054", "name": "Image - Product"},
     {"id": "52055", "name": "Import Information"},
     {"id": "52060", "name": "Label - Marketplace"},                
     {"id": "52061", "name": "Label - Text"},
     {"id": "52069", "name": "Product Specifications"},
     {"id": "52089", "name": "Other"}
  ];
                                                   
  $scope.lstDocumentTypesCosmeF= [
	 {"id": "52023", "name": "Correspondance"},
	 {"id": "52060", "name": "Étiquette - Marché"},                
     {"id": "52061", "name": "Étiquette - Texte"},
     {"id": "52054", "name": "Image - Produit"},
     {"id": "52055", "name": "Information sur l'importation"},
     {"id": "52030", "name": "Preuve d'innocuité"},
     {"id": "52020", "name": "Publicité"},    
     {"id": "52069", "name": "Spécifications du produit"},
     {"id": "52089", "name": "Autre"}
  ];
    
    $scope.lstRange=[
       {"id": "1", "name": "1 = 30%-100%", "lower": "30", "upper":"100"},                
       {"id": "2", "name": "2 = 10%-30%", "lower": "10", "upper":"30"},                
       {"id": "3", "name": "3 = 3%-10%", "lower": "3", "upper":"10"}, 
       {"id": "4", "name": "4 = 1%-3%", "lower": "1", "upper":"3"}, 
       {"id": "5", "name": "5 = 0.3%-1%", "lower": "0.3","upper":"1"}, 
       {"id": "6", "name": "6 = 0.1%-0.3%", "lower": "0.1","upper":"0.3"}, 
       {"id": "7", "name": "7 = 0%-0.1%", "lower": "0","upper":"0.1"} 
    ];

   $scope.exportFormModel = function()
   {

	   var xmlDoc = exportAngularModel([
		   'report',
		   'submitter',
		   'affectedPersons',
		   'incident',
		   'product',
		   'productlbl',
		   'wheregotprdct',
		   'corrective',
		   'admin'
	   ],null);
        alert(xmlDoc);
    };

  }]);