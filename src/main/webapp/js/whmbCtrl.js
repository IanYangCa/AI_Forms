var formApp = angular.module('hcFormApp', ['angularFileUpload','commonCtrl']);

formApp.directive('onFinishRenderOtherProductNames', function ($timeout) {
    return {
    	restrict: 'A',
    	link: function (scope, element, attr) {
    		if (scope.$last === true) {
    			$timeout(function () {
    				scope.$emit('ngRepeatFinishedOtherProductNames', [scope.$index]);
    			});
    		}
    	}
    }
});

formApp.directive('onFinishRenderContacts', function ($timeout) {
    return {
    	restrict: 'A',
    	link: function (scope, element, attr) {
    		if (scope.$last === true) {
    			$timeout(function () {
    				scope.$emit('ngRepeatFinishedContacts', [scope.$index]);
    			});
    		}
    	}
    }
});

formApp.directive('onFinishRenderIngredients', function ($timeout) {
    return {
    	restrict: 'A',
    	link: function (scope, element, attr) {
    		if (scope.$last === true) {
    			$timeout(function () {
    				scope.$emit('ngRepeatFinishedIngredients', [scope.$index]);
    			});
    		}
    	}
    }
});

formApp.directive('formatTxtToHtmlAreaProduct', function () {
    return {
    	restrict: 'A',
    	link: function (scope, element, attr) { 

    			 element.append(scope.areaProduct.text);	 

    	}
    }
});

formApp.directive('formatTxtToHtmlFormProduct', function () {
    return {
    	restrict: 'A',
    	link: function (scope, element, attr) { 
    			 element.append(scope.formProduct.text); 	
    	}
    }
});

formApp.directive('formatTxtToHtmlFunctionProduct', function () {
    return {
    	restrict: 'A',
    	link: function (scope, element, attr) { 
    			 element.append(scope.functionProduct.text); 
    	}
    }
});

formApp.directive('lowerLimit', function() {
	return {
	    require: 'ngModel',
	    link: function(scope, ele, attrs, c) {
	    	scope.$watch(attrs.ngModel, function() {
	    		var thisElementVal = ele.val();
	    		if(scope.ingredient.lowerlimit != undefined)
	    		{
	    			ele.trigger("focus"); 	        	
	    			var idStr = ele.attr("id");
	    			var upperLimit = idStr.replace("lowerlimit","upperlimit");
	    			var range = idStr.replace("lowerlimit","range");
	    		}
	    	});
	    }
	}
});

formApp.directive('upperLimit', function() {
	return {
	    require: 'ngModel',
	    link: function(scope, ele, attrs, c) {
	    	scope.$watch(attrs.ngModel, function() {
	    		var thisElementVal = ele.val();
	    		if(scope.ingredient.upperlimit != undefined)
	    		{
	    			ele.trigger("focus");
	    			var idStr = ele.attr("id");
	    			var lowerLimit = idStr.replace("upperlimit","lowerlimit");
	    			var range = idStr.replace("upperlimit","range");
	    		}
	    	});
	    }
	}
});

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

formApp.controller('hcFormCtrl', ['$scope', '$upload', '$filter', '$http', '$timeout', 'commonCtrlMethods', 
                         function ($scope, $upload, $filter, $http, $timeout, commonCtrlMethods) {
	  $scope.isAutoFill=false;
	  var mapLstNo =commonCtrlMethods.retrieveCaseNoAndSubmissionNo();
	    $scope.caseNoTemp=mapLstNo["caseNo"];
	    $scope.formIdTemp=mapLstNo["formId"];


    if(angular.element('#caseNoSubmissionNo').length)
	   	{
 

    	commonCtrlMethods.retrieveDataAjaxDatabase($scope.caseNoTemp,$scope.formIdTemp).then(function(data){
    		var newDate;
		     		var jsonDoc = JSON.parse(JSON.stringify(data), function(key, value) {
		    			 if(value!=null && key.indexOf("Date") != -1  && value!=null) {
		    				  newDate = new Date(value);
		  	                    var convertedDate = new Date(newDate.getUTCFullYear(), newDate.getUTCMonth(), newDate.getUTCDate());
		                     	value=convertedDate;
		    			  }
		    			  else if(value!=null && key.indexOf("lkp")!=-1)
	    			     {

		    				  if(value==0 || value=="0")
		    				  	    				  {
		    				  	    					  value=null;
		    				  	    				  }
		    				  	    				  else
		    				  	    				  {
	    			       	value=value.toString();
	    			     }
	    			     }
		    			 return value;
		    		});//end of parse
		    		for (var name in jsonDoc) {
		    		     if(jsonDoc.hasOwnProperty(name)) {
		    		    	$scope[name] = jsonDoc[name];
		    		     }    		     
		    		}//end of for
		    		}).then(function(){
		    			var language = $( "html" ).attr("lang");
		    			if(language=="en")
		    			{
		    			$scope.loadAreaFormFunctionChkbx($scope["product"].areas,$scope.areaProducts);
		    			$scope.loadAreaFormFunctionChkbx($scope["product"].prdctForms,$scope.formProducts);
		    			$scope.loadAreaFormFunctionChkbx($scope["product"].prdctFunctions,$scope.functionProducts);
		    			}
		    			else if(language=="fr")
		    			{
		    				$scope.loadAreaFormFunctionChkbx($scope["product"].areas,$scope.areaProductsF);
			    			$scope.loadAreaFormFunctionChkbx($scope["product"].prdctForms,$scope.formProductsF);
			    			$scope.loadAreaFormFunctionChkbx($scope["product"].prdctFunctions,$scope.functionProductsF);
		    			}

		    			angular.element('#caseNoSubmissionNo').remove();
		    			angular.element('#report_lkpReportTypeId').focus();
		    		});
	
		}//end of if
    //new
    //new
	var tempMap =commonCtrlMethods.retrieveUuid();
    $scope.uuidTemp=tempMap["uuid"];
	$scope.formIdTemp=tempMap["formId"];
	$scope.trackIdTemp=tempMap["trackId"];
    if(angular.element('#uuid').length)
   	{

	commonCtrlMethods.retrieveDataAjaxXml($scope.uuidTemp,$scope.formIdTemp,$scope.trackIdTemp).then(function(data){
		var newDate="";
	     		var jsonDoc = JSON.parse(JSON.stringify(data), function(key, value) {
	    			 if(value!=null && key.indexOf("Date") != -1  && value!=null) {
	    				  newDate = new Date(value);
	  	                    var convertedDate = new Date(newDate.getUTCFullYear(), newDate.getUTCMonth(), newDate.getUTCDate());
	                     	value=convertedDate;
	    			  }
	    			  else if(key.indexOf("lkp")!=-1 && value!=null)
    			     {

	    				  if(value==0 || value=="0")
	    				  	    				  {
	    				  	    					  value=null;
	    				  	    				  }
	    				  	    				  else
	    				  	    				  {
    			       	value=value.toString();
	    				  	    				  }
    			     }	  
	    			  else if(key.indexOf("mayContain")!=-1 && value!=null)
	    				 {
	    					  value=value.toString();
	    				 }
    			     
	    			 return value;
	    		});//end of parse
	    		for (var name in jsonDoc) {
	    		     if(jsonDoc.hasOwnProperty(name)) {
	    		    	$scope[name] = jsonDoc[name];
	    		     }
	    		}//end of for
	    		}).then(function(){
	    			//This is for the cosmetic checkboxes
	    			var language = $( "html" ).attr("lang");
	    			if($scope["product"]!=null)
	    			{
	    			if(language=="en")
	    			{
	    					if($scope["product"].areas!=null)
	    					{	    						
	    			$scope.loadAreaFormFunctionChkbx($scope["product"].areas,$scope.areaProducts);
	    					}
	    					if($scope["product"].prdctForms!=null)
	    					{
	    			$scope.loadAreaFormFunctionChkbx($scope["product"].prdctForms,$scope.formProducts);

	    					}
	    					if($scope["product"].prdctFunctions!=null)
	    					{
	    			$scope.loadAreaFormFunctionChkbx($scope["product"].prdctFunctions,$scope.functionProducts);
	    			}
		    			}
	    			else if(language=="fr")
	    			{
		    				if($scope["product"].areas!=null)
		    				{	    						
	    				$scope.loadAreaFormFunctionChkbx($scope["product"].areas,$scope.areaProductsF);
	    					}
	    					if($scope["product"].prdctForms!=null)
	    					{
		    			$scope.loadAreaFormFunctionChkbx($scope["product"].prdctForms,$scope.formProductsF);
	    					}
	    					if($scope["product"].prdctFunctions!=null)
	    					{
		    			$scope.loadAreaFormFunctionChkbx($scope["product"].prdctFunctions,$scope.functionProductsF);
	    			}
		    			}
	    			}
	    			
	    			//new
	    			angular.element('#uuid').remove();
	    			$scope.isAutoFill=true;
	    			angular.element('#report_lkpReportTypeId').focus();
	    		});

	}//end of if
	
	$scope.$on('$locationChangeStart', function( event ) {
        var answer = confirm("Are you sure you want to leave this page?")
        if (!answer) {
            event.preventDefault();
        }
    });
	//This method is only used for autofilling the form
    //valuesArray contains the selected product forms, areas or functions retrieved from the case
    //productArray contains the values for the checkboxes on the form for product forms, areas and functions
   $scope.loadAreaFormFunctionChkbx=function(valuesArray,productArray)
   {
	    JSON.parse(JSON.stringify(valuesArray), function(key, value) {
		   if(value!=null)
			   {
			   var lkpProductCategoryId=value.toString();
			   var arrayLst=lkpProductCategoryId.split(",");
				  angular.forEach(arrayLst,function(value2,key2)
				  {
					  angular.forEach(productArray, function(value1, key1)
						{
						   	if(value1.id!=null && value2!=null && value1.id==value2.toString())
						 	{
						   	   	value1.isSelected=true;
						 	}
						});
				  });
			   }

		});
   } 
     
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

	$scope.setHiddenValues = function(report, submission)
	{	
		//Discontinue
		if(report.lkpPurposeId=="545625")
		{			
			submission.lkpCaseSubtypeId="51680";			
		}
		//Amendment
		else if(report.lkpPurposeId=="545622")
		{			
			submission.lkpCaseSubtypeId="51679";			
		}
		//New
		else if(report.lkpPurposeId=="545626")
		{			
			submission.lkpCaseSubtypeId="51678";
			report.regulatoryIdentifier = "";
		}
		else {
			report.regulatoryIdentifier = "";
			submission.lkpCaseSubtypeId="";			
		}
	}

	$scope.sameNotifierChange=function(index,submitter,contact)
	{
		if(contact.sameAsNotifier)
		{
			contact.lkpContactContextId=submitter.claimantType;			
			contact.organizationName=submitter.organizationName;
			contact.address=submitter.address;
			contact.city=submitter.city;
			contact.postalCode=submitter.postalCode;
			contact.lstCountry=submitter.lstCountry;
			contact.otherCountry=submitter.otherCountry;
			contact.country=submitter.country;
			contact.lstProvince=submitter.lstProvince;
			contact.lstState=submitter.lstState;
			contact.region=submitter.region;
			contact.provinceRegion=submitter.provinceRegion;
			contact.website=submitter.website;
			contact.personName=submitter.personName;
			contact.titleWithinOrganization=submitter.titleWithinOrganization;
			contact.email=submitter.email;
			contact.telephoneNumber=submitter.telephoneNumber;
			contact.faxNumber=submitter.faxNumber;
		}
		else
		{
			contact.lkpContactContextId="";			
			contact.organizationName="";	
			contact.address="";	
			contact.city="";	
			contact.postalCode="";	
			contact.lstCountry="";	
			contact.otherCountry="";	
			contact.country="";	
			contact.lstProvince="";	
			contact.lstState="";	
			contact.region="";	
			contact.provinceRegion="";	
			contact.website="";	
			contact.personName="";	
			contact.titleWithinOrganization="";	
			contact.email="";	
			contact.telephoneNumber="";	
			contact.faxNumber="";	
		}
	}
	

	//----------------------------START OF DOCUMENTS---------------------------------------------------------------------------
		//Note: the scope messages were passed in as parameters and not just commonCtrlMessages from commonCtrl.js because currently,
		//the messages are properly set based on language.  
		$scope.storeDocument = function (files) {commonCtrlMethods.storeDocument(files,$scope.filesRejected,$scope.fileSuccessMessage,
		$scope.fileCheckingError,$scope.duplicationMsg,$scope.fileExtensionList,$scope.mimeTypeNotAcceptMsg,$scope.totalFileSize,
		$scope.singleFileSizeMaxExceedMsg,$scope.totalFileSizeMaxExceedMsg,$scope.fileUploadSuccessMsg,$scope.fileNameLengthExceedMsg,$scope.documents.document,commonCtrlMethods,$scope);};
		// Start: handle adding/removing documents  
		$scope.fileCheckingError=[{'errorMessage':''}];
		$scope.fileSuccessMessage={'successMessage':''};
		$scope.totalFileSize={'size':0};
		$scope.filesRejected=[{'filename':''}];
		$scope.documents={};
		$scope.documents.document=[];
		$scope.deleteDocument = function(index,selectedfileSize){commonCtrlMethods.deleteDocument(index,$scope,$timeout,
				  																				  $scope.fileCheckingError,$scope.filesRejected,$scope.fileSuccessMessage,
				  																				  $scope.totalFileSize,$scope.documents.document,
				  																				  selectedfileSize,$scope.totalFileSizeMaxExceedMsg,
				  																				  'form_formIdentifierDisplay');}
		$scope.deleteAllDocuments = function(){commonCtrlMethods.deleteAllDocuments($scope.documents.document,$scope.totalFileSize,
																					$scope.fileCheckingError,$scope.filesRejected,$scope.fileSuccessMessage,
																					'form_formIdentifierDisplay');}
		
	    $scope.$on('ngRepeatFinishedDocuments', function() {
      		
	    	// Set focus on the first element of the newly added document block.
	    	var indexOfLastElement = $scope.documents.document.length-1;
	    	
	    	// Note if there is only one element, don't set focus 
	    	// because it is not added by the "Add" button.
	    	if (indexOfLastElement != 0) {
	    		angular.element("#document_documentType_" + indexOfLastElement).focus();
	    	}
	    });
		// End: handle adding/removing documents.
	//----------------------------END OF DOCUMENTS---------------------------------------------------------------------------
   
    //----------------------------START PRODUCTS---------------------------------------------------------------------------
	    $scope.product = {};
		$scope.product.otherProducts  ={};
		$scope.product.otherProducts.otherProduct = [{}];			

		$scope.addOtherProduct = function (index) {
			//$scope.product.otherProducts.otherProduct.push({});
			$scope.claims.claim[index].otherProducts.otherProduct.push({});
		};

		$scope.deleteOtherProduct = function (index, parentIndex) {
			$scope.claims.claim[parentIndex].otherProducts.otherProduct.splice(index, 1);

			var currentSize = $scope.claims.claim[parentIndex].otherProducts.otherProduct.length;

			// Set focus to the first element of the next other product name block.
			// If there is no next block, set focus on the "Add Other Name" button.
			if (index == currentSize) {
				angular.element("#otherProduct_addAnotherName").focus();
			} else {
				$timeout(function () {
					angular.element("#otherProduct_name_" + index).focus();
				});
			}
		};

		$scope.$on('ngRepeatFinishedOtherProductNames', function(event, args) {
			// Set focus on the first element of the newly added other product name block.
			// Note: args[0] is the current index ng repeat (other product name).

			// Note if there is only one other product name block, don't set focus on its first element
			// because this block is not added by the "Add" button.
			if (args[0] != 0) {
				angular.element("#otherProduct_name_" + args[1]).focus();
			}
		});
    //----------------------------END OF PRODUCTS---------------------------------------------------------------------------
   	
    //----------------------------START CONTACTS---------------------------------------------------------------------------
    $scope.contacts = {};
    $scope.contacts.contact = [{}];
    
    $scope.addContact = function () {
    	$scope.contacts.contact.push({});	
	};
	
	$scope.deleteContact = function (index) {
		$scope.contacts.contact.splice(index, 1);
		
		var currentSize = $scope.contacts.contact.length;
      	
      	// Set focus to the first element of the next contact block.
      	// If there is no next block, set focus on the "Add Contact" button.
      	if (index == currentSize) {
      		angular.element("#contact_addContact").focus();
      	} else {
      		$timeout(function () {
      			angular.element("#contact_sameAsNotifier_" + index).focus();
			});
      	}
	};
	
	$scope.$on('ngRepeatFinishedContacts', function(event, args) {
    	// Set focus on the first element of the newly added contact block.
    	// Note: args[0] is the current index ng repeat (contact).
    	
    	// Note if there is only one contact block, don't set focus on its first element
    	// because this block is not added by the "Add" button.
    	if (args[0] != 0) {
    		if(!$scope.isAutoFill)
    		{
    			var language = $( "html" ).attr("lang");
    			validateEmail('emailValidation', language);
    		}
    		angular.element("#contact_sameAsNotifier_" + args[0]).focus();
    	}
    });
    //----------------------------END OF CONTACTS---------------------------------------------------------------------------

    //----------------------------START INGREDIENTS---------------------------------------------------------------------------
	
	//ajax error if no connection could be established with the cosmetic ingredient service
	   
    $scope.ajaxIngredientSearchErrorMessage={'errorMessage':''};
    
    $scope.ingredientSearchErrorMessage= [
	    {"id": "1", "value": "Warning: The ingredient search service is currently not responding. Please try again later."},
        {"id": "2", "value": 'Warning: You clicked on "Search Ingredient". An Ingredient Name must be entered before you attempt to search Condition of use for the ingredient in a cosmetic product. Please enter an ingredient name.'}
    ];
 
    $scope.ingredientSearchErrorMessageF= [
        {"id": "1", "value": "Avertissement : Le service de recherche d\'ingrédients est actuellement hors service. Veuillez réessayer plus tard."},
        {"id": "2", "value": "Avertissement : Vous avez cliqué sur « Rechercher l\'ingrédient ». Un nom d\'ingrédient doit être saisi avant de rechercher les conditions d\'usage pour un ingrédient dans un produit cosmétique. Veuillez saisir un nom d\'ingrédient."}
    ];
        
    //$scope.ingredients = {};
    
    //NOTE: lkpIngredientValidationId is defaulted to "not validated"  (520068)
    //When the search ingredient button is not selected and the form is submitted this will ensure that lkpIngredientValidationId has a value
    //$scope.ingredients.ingredient = [{'lkpIngredientValidationId':'520068', 'mayContain': '0'}];
    
    $scope.addIngredient = function (index) {
       //$scope.ingredients.ingredient.push({'lkpIngredientValidationId':'520068', 'mayContain': '0'});
    	$scope.claims.claim[index].ingredients.ingredient.push({});
    };
    
    $scope.deleteIngredient = function (index, parentIndex) {
    	$scope.claims.claim[parentIndex].ingredients.ingredient.splice(index, 1);
    	
        var currentSize = $scope.claims.claim[parentIndex].ingredients.ingredient.length;
      	
      	// Set focus to the first element of the next ingredient block.
      	// If there is no next block, set focus on the "Add ingredient" button.
      	if (index == currentSize) {
      		angular.element("#ingredient_addIngredient").focus();
      	} else {
      		$timeout(function () {
      			angular.element("#ingredient_ingredientName_" + index).focus();
			});
      	}
    };
    
    $scope.$on('ngRepeatFinishedIngredients', function(event, args) {
    	// Set focus on the first element of the newly added ingredient block.
    	// Note: args[0] is the current index ng repeat (ingredient).
    	
    	// Note if there is only one ingredient block, don't set focus on its first element
    	// because this block is not added by the "Add" button.
    	if (args[0] != 0) {
    		angular.element("#ingredient_ingredientName_" + args[0]).focus();
    	}
    	//Apply the validation again after an affected person is added.  Do not re-validate on first initial load because that is already
    	//covered by $(".wb-frmvld").on("wb-ready.wb-frmvld", function (event) { in html form
    	if($scope.ingredients.ingredient.length>1 && !$scope.isAutoFill)
		{
    		  var language = $( "html" ).attr("lang");
    		  validateNumberDecimalsIngredLimit('ingredLimit_validation',language);
    		}
    });
    
    //Call ajax sending selected ingredient name
    //Retrieve and set the returned values to the specific fields
    $scope.searchIngredientAll = function()
    {
    	var mapIngredientLst = {};
    	
    	angular.forEach($scope.ingredients.ingredient, function(value, key) {
    		if(value.name!="")
    		{
    			mapIngredientLst[key] = value.name;
    		}
    	});
    }
    
    $scope.searchIngredient = function(name,index)
    {
        var language = $( "html" ).attr("lang");
		var errorMessage ="";
		if(name!="" && name!=undefined)
		{
			 $scope.callAjax(name,index,language);  
		}
		else
	        {
	            if(language=="en")
	            {
			   		errorMessage=$scope.ingredientSearchErrorMessage[1].value;
	            }
	            else if(language=="fr")
	            {
					errorMessage=$scope.ingredientSearchErrorMessageF[1].value;
	            }
				angular.forEach($scope.ingredients.ingredient, function(value, key) 
     			{
					if(key==index)
					{	
						//Add error message to ingredient object error message field				    	
							value.errorMessage=errorMessage;
					}
     			});	            
	        }
    };
    
    //Ajax call
    $scope.callAjax = function(name,index,language)
    {
    	var map = {};
    	map['language']=language;
    	map['index']=index;
    	var encodedName = encodeURIComponent(name);
		 $.ajax({
			 //url: "http://10.148.180.242:8780/cosmetic-server/api/"+ 'v1/substance/findSubstance?name='+encodedName,			
			 url: radar_cosmetic_endpoint + 'v1/substance/findSubstance?name='+encodedName,
			 //url: 'http://localhost:8080/cosmetic-server/api/'+'v1/substance/findSubstance?name='+encodedName,
			 async: true,
	         type:'GET',
	         map:map,
	         headers: {},
	         dataType: 'json',
	         success: $scope.ajaxSuccess,
	         error: $scope.ajaxError	
		 });

    };
    
    //Ajax success method
    $scope.ajaxSuccess = function(data, status, headers, config,map)
    {
    	 var language = this.map['language'];
    	 var index = this.map['index'];
         $scope.setIngredientsFromCosmeticValidation(data,index,language);
    };
    
    //Ajax error method
    $scope.ajaxError = function(xhr, ajaxOptions, thrownError)
    {  
    	 var language = this.map['language'];
    	 var index = this.map['index'];
		 var errorMsg="";
         if(language=="en")
         {
			errorMsg=$scope.ingredientSearchErrorMessage[0].value;
         }
         else if(language=="fr")
         {
			 errorMsg=$scope.ingredientSearchErrorMessageF[0].value;
         }
         
         $scope.$apply(function() { 
        	 $scope.ajaxIngredientSearchErrorMessage.errorMessage;
        	 //If cosmetic validation service is not available and the form is submitted "not validated" value will be saved for ingredient
        	 //validationId
     		angular.forEach($scope.ingredients.ingredient, function(value, key) 
     		{
     		    if(key==index)
     		    {	
     		    	//Default value when search ingredient button not clicked and if cosmetic validation service is not available
     		    	var lkpIngredId =$scope.lkpIngredientValidationIdsE[5].lkpId;     		    	
     		    		value.lkpIngredientValidationId=lkpIngredId;
						value.errorMessage=errorMsg;
     		    }
     		});
     	});    
    };
    
    //Set the retrieved cosmetic validation values to the hidden fields and the search result constant and note fields on the cosmetic form
    $scope.setIngredientsFromCosmeticValidation = function(data,index,language)
    {
        var conditionTextE="";
        var conditionTextF="";
        var lkpIngredientValidationIds;
		if(language=='en')
		{
			//conditionTextE=data.conditions[0].textEn;
			lkpIngredientValidationIds=$scope.lkpIngredientValidationIdsE;
			conditionType=data.conditions[0].cosTextEn;
		}
		else if(language=="fr")
		{
			//conditionTextF=data.conditions[0].textFr;
			lkpIngredientValidationIds=$scope.lkpIngredientValidationIdsF;
			conditionType=data.conditions[0].cosTextFr;
		}
    	$scope.$apply(function() {    		
    		angular.forEach($scope.ingredients.ingredient, function(value, key) 
    		{
    		    if(key==index)
    		    {	
    		    	//Default value when search ingredient button not clicked and if cosmetic validation service is not available
    		    	var lkpIngredId =lkpIngredientValidationIds[5].lkpId;
    		    	lkpIngredId = $scope.mapStringToId(conditionType,lkpIngredientValidationIds,value);
    		    		value.lkpIngredientValidationId=lkpIngredId;
    		    		//value.lkpIngredientValidationIdStr=conditionType;
    		    		value.registryConditionIdentE =data.conditions[0].id;
    		    		value.registryConditionIdentF = data.conditions[0].id;
    		    		value.conditionTextE=data.conditions[0].textEn;//conditionTextE;
    		    		value.conditionTextF=data.conditions[0].textFr;//conditionTextF;
    		    		value.externalIdentifier = data.id;   				    	        
						value.errorMessage="";
    		    }
    		});
    	});    	
    };
    
    $scope.lkpIngredientValidationIdsE=[
                 	 {"id": "1", "lkpId": "520053","name": "Not_found","nameStr": "Not Found"},                
                 	 {"id": "2", "lkpId": "520054","name": "Unknown","nameStr": "Unknown"},                
                 	 {"id": "3", "lkpId": "520056","name": "Restricted","nameStr": "Restricted"}, 
                 	 {"id": "4", "lkpId": "520057","name": "Known","nameStr": "Known"}, 
                 	 {"id": "5", "lkpId": "520055","name": "Prohibited","nameStr": "Prohibited"}, 
                 	 {"id": "6", "lkpId": "520068","name": "validation_service_unavailable","nameStr": "validation service unavailable"}
    ];
    
    $scope.lkpIngredientValidationIdsF=[
                     {"id": "1", "lkpId": "520053","name": "Non_Trouvé","nameStr": "Non trouvé"},                
                     {"id": "2", "lkpId": "520054","name": "Inconnu","nameStr": "Inconnu"},                
                     {"id": "3", "lkpId": "520056","name": "Restreinte","nameStr": "Restreinte"}, 
                     {"id": "4", "lkpId": "520057","name": "Connu","nameStr": "Connu"}, 
                     {"id": "5", "lkpId": "520055","name": "Interdit","nameStr": "Interdit"}, 
                     {"id": "6", "lkpId": "520068","name": "service_non_disponible","nameStr": "service non disponible"}
    ];
    
    //Map the current text value to the id
    $scope.mapStringToId = function (valueStr,lkpIngredientValidationIds,value)
    {
    	var lkpIdVal;
    	 angular.forEach(lkpIngredientValidationIds, function(value1, key) 
    		 		{
    		 	if(valueStr!=null && valueStr!=undefined)
    		 	{
    		 		    if(value1.name.toUpperCase() == valueStr.toUpperCase())    		 		    	
    		 		    {	
    		 		    	lkpIdVal=value1.lkpId;
    		 		    	value.lkpIngredientValidationIdStr=value1.nameStr;
    		 		    	return lkpIdVal;
    		 		    }
    		 	}
    		 		  
    		 		});	
    	return lkpIdVal;
    },
    
    //Reset the ingredient range menu  back to select range code if the values in the upper and/or lower limit text boxes are do not match
    //the selected value shown in the ingredient range code menu
    $scope.resetRangeDropDownMenu = function(ingredient)
    {
    	ingredient.range="";
    }
    //----------------------------END OF INGREDIENT---------------------------------------------------------------------------
	
	// CONFIRM BOX MESSAGES
	$scope.deleteOtherProductMsg="Other Product Name";
	$scope.deleteContactMsg="Contact";
	$scope.deleteIngredientMsg="Ingredient";
	
	$scope.deleteOtherProductMsgF="l'autre nom du produit";
	$scope.deleteContactMsgF="la personne-ressource";
	$scope.deleteIngredientMsgF="l'ingrédient";	
	//END OF CONFIRM BOX MESSAGES
	
	//----------------------------START PRODUCT AREA OF APPLICATION, FORM OF PRODUCT, FUNCTION OF PRODUCT--------------------------
    $scope.product.areas={};
    $scope.product.prdctForms={};
    $scope.product.prdctFunctions={};
	$scope.product.areas.lkpProductCategoryId=[];
	$scope.product.prdctForms.lkpProductCategoryId=[];
	$scope.product.prdctFunctions.lkpProductCategoryId=[];
 
	$scope.addCategoryForXml = function(object,productObjectCat)
	{	 	 
	 	$scope.addCategory(object,productObjectCat);
	}
	
	$scope.addCategory=function(object,productObjectCat)
	{
	    	 angular.forEach(object, function(value, key) 
	 		{
	 		    if(value.isSelected)
	 		    {	
	 		    	productObjectCat.push(value.id);
	 		    }
	 		});	
	}
	
	//Note the values in this array are stored in a alphabetical order based on english values
    $scope.areaProducts=[
		 {'text':'Body','id':'520059', 'isSelected':false},
		 {'text':'Eyes','id':'520060', 'isSelected':false},
		 {'text':'Face','id':'520061', 'isSelected':false},
		 {'text':'Genitals','id':'520065', 'isSelected':false},
		 {'text':'Hair','id':'520066', 'isSelected':false},
		 {'text':'Lips','id':'520064', 'isSelected':false},
		 {'text':'Nails','id':'520062', 'isSelected':false},
		 {'text':'Oral Cavity','id':'520063', 'isSelected':false}];
    
    //Note the values in this array are stored in a alphabetical order based on french values
    $scope.areaProductsF=[
		{'text':'Cavité buccale','id':'520063', 'isSelected':false},
		{'text':'Cheveux','id':'520066', 'isSelected':false},
		{'text':'Corps','id':'520059', 'isSelected':false},
		{'text':'Lèvres','id':'520064', 'isSelected':false},
		{'text':'Ongles','id':'520062', 'isSelected':false},
		{'text':'Organes génitaux','id':'520065', 'isSelected':false},
		{'text':'Visage','id':'520061', 'isSelected':false},
		{'text':'Yeux','id':'520060', 'isSelected':false}];
     
	 //Note the values in this array are stored in a alphabetical order based on english values
    $scope.formProducts=[
		 {'text':'Aerosol','id':'519058', 'isSelected':false},
		 {'text':'Foam','id':'519059','isSelected':false},
		 {'text':'Gas','id':'604850', 'isSelected':false},
		 {'text':'Liquid Non-oily','id':'519061', 'isSelected':false},
		 {'text':'Liquid Oil','id':'519060', 'isSelected':false},
		 {'text':'Liquid Suspension','id':'519062', 'isSelected':false},		
		 {'text':'Semi-solid Gel','id':'519064', 'isSelected':false},
		 {'text':'Solid Granules','id':'519067', 'isSelected':false},
		 {'text':'Solid Powder - Loose','id':'519068', 'isSelected':false},		 
		 {'text':'Solid Powder - Pressed','id':'519069', 'isSelected':false},
		 {'text':'Solid - Cake','id':'519070', 'isSelected':false}];	
			
  //Note the values in this array are stored in a alphabetical order based on french values
	$scope.formProductsF=[
		 {'text':'Aérosol','id':'519058', 'isSelected':false},
		 {'text':'Mousse','id':'519059', 'isSelected':false},
		 {'text':'Gaz','id':'604850', 'isSelected':false},
		 {'text':'Liquide non-huileux','id':'519061', 'isSelected':false},
		 {'text':'Huile','id':'519060', 'isSelected':false},
		 {'text':'Suspension liquide','id':'519062', 'isSelected':false},
		 {'text':'Gel semi-solide','id':'519064', 'isSelected':false},
		 {'text':'Granules solides','id':'519067', 'isSelected':false},	
		 {'text':'Poudre solide - libre','id':'519068', 'isSelected':false},
		 {'text':'Poudre solide - pressée','id':'519069', 'isSelected':false},
		 {'text':'Barre solide','id':'519070', 'isSelected':false}];

	 //Note the values in this array are stored in a alphabetical order based on english values
	 $scope.functionProducts=[
		 {'text':'Activator','id':'518073', 'isSelected':false},
		 {'text':'Adhesive','id':'518074', 'isSelected':false},
		 {'text':'Catalyst','id':'518075', 'isSelected':false},
		 {'text':'Cleaner','id':'518076', 'isSelected':false},	  
		 {'text':'Corrosion inhibitor','id':'518077', 'isSelected':false},
		 {'text':'Defoamer','id':'518078', 'isSelected':false},
		 {'text':'Deodorizer','id':'518079', 'isSelected':false},
		 {'text':'Descaling agent','id':'518083', 'isSelected':false},		 
		 {'text':'Extraction agent','id':'518084', 'isSelected':false},
		 {'text':'Feedstock','id':'518085', 'isSelected':false},
		 {'text':'Fertilizer','id':'518086', 'isSelected':false},
		 {'text':'Fuel','id':'518087', 'isSelected':false},
		 {'text':'Heavy oil diluent','id':'518088', 'isSelected':false},
		 {'text':'Hydrolic fluid','id':'518097','isSelected':false},
		 {'text':'Insulation','id':'518080', 'isSelected':false},
		 {'text':'Lubricant','id':'518081', 'isSelected':false},
		 {'text':'Metalworking fluid','id':'518089', 'isSelected':false},
		 {'text':'Plasticizer','id':'518090', 'isSelected':false},
		 {'text':'Plating agent','id':'518091', 'isSelected':false},
		 {'text':'Polish','id':'518092', 'isSelected':false},
		 {'text':'Reagent','id':'518093', 'isSelected':false},
		 {'text':'Refrigerant','id':'518094', 'isSelected':false},
		 {'text':'Sanitizer','id':'518095', 'isSelected':false},
		 {'text':'Sealant','id':'518096', 'isSelected':false},
		 {'text':'Solvent','id':'518098', 'isSelected':false},
		 {'text':'Surface coating','id':'518099', 'isSelected':false},
		 {'text':'Surfactant','id':'519050', 'isSelected':false},
		 {'text':'Viscosifier','id':'519051', 'isSelected':false},
		 {'text':'Water treatment','id':'519052', 'isSelected':false},
		 {'text':'Other','id':'519053', 'isSelected':false}];
	 
	 //Note the values in this array are stored in a alphabetical order based on french values
	 $scope.functionProductsF=[
		   {'text':'Activateur','id':'518073', 'isSelected':false},
		   {'text':'Adhésif','id':'518075', 'isSelected':false},
		   {'text':'Catalyseur','id':'518080', 'isSelected':false},
		   {'text':'Nettoyeur','id':'518081', 'isSelected':false},
		   {'text':'Un inhibiteur de corrosion','id':'518077', 'isSelected':false},
		   {'text':'Antimousse','id':'518093', 'isSelected':false},
		   {'text':'Désodorisant','id':'519056', 'isSelected':false},
		   {'text':'Agent de détartrage','id':'518084', 'isSelected':false},
		   {'text':"Agent d'extraction",'id':'518074', 'isSelected':false},
		   {'text':'Matière première','id':'518099', 'isSelected':false},
		   {'text':'Engrais','id':'518085', 'isSelected':false},	 
		   {'text':'Carburant','id':'518087', 'isSelected':false},
		   {'text':'Diluant huile lourde','id':'518088', 'isSelected':false},
		   {'text':'Fluide hydrolique','id':'518095', 'isSelected':false},
		   {'text':'Isolation','id':'518090', 'isSelected':false},
		   {'text':'Lubrifiant','id':'518092', 'isSelected':false},
		   {'text':'Fluide de travail des métaux','id':'518091', 'isSelected':false},
		   {'text':'Plastifiant','id':'518079', 'isSelected':false},
		   {'text':'Agent de placage','id':'519054', 'isSelected':false},
		   {'text':'polonais','id':'519053', 'isSelected':false},
		   {'text':'Réactif','id':'518076', 'isSelected':false},	                 		
		   {'text':'Réfrigérant','id':'519055', 'isSelected':false},
		   {'text':'Assainisseur','id':'519052', 'isSelected':false},
		   {'text':'Mastic','id':'518094', 'isSelected':false},
		   {'text':'Solvant','id':'518097', 'isSelected':false},
		   {'text':'Revêtement de surface','id':'519051', 'isSelected':false},
		   {'text':'Tensioactif','id':'518086', 'isSelected':false},
		   {'text':'Viscosifiant','id':'518078', 'isSelected':false},
		   {'text':"Traitement de l'eau",'id':'518083', 'isSelected':false},
		   {'text':'Autre','id':'518096', 'isSelected':false}];
    //----------------------------END PRODUC AREA OF APPLICATION, FORM OF PRODUCT, FUNCTION OF PRODUCT----------------------------------------

		//START OF SUBMISSION REPORT AND FORM
	 	$scope.report = {};
	 	$scope.submission={};
		$scope.form={};
		$scope.submitter={};		
		//END OF SUBMISSION REPORT AND FORM
		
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
	$scope.resetCountryRelatedFieldsNgRepeatSection= function (sectionLst,index, fieldsToEmpty) {
		 var parentIndex=null;
		commonCtrlMethods.resetCountryRelatedFieldsNgRepeatSection(sectionLst,$scope,index,null,fieldsToEmpty);
    };
    $scope.populateObjectPropertyNgRepeatSection = function (sectionLst,index,fieldsToPopulate,fieldValueToAdd) { 
    	var parentIndex=null;
    	commonCtrlMethods.populateObjectPropertyNgRepeatSection(sectionLst,$scope,index,parentIndex,fieldsToPopulate,fieldValueToAdd);
    };
    $scope.copyText = function (val, nm) {
    	commonCtrlMethods.copyText(val, nm);    	
    };
	//----------------------------END OF CALLING COMMON FUNCTIONS---------------------------------------------------------------------------
    
    //Cosmetic lists
    $scope.lstCountryFieldsToEmpty=[
    {"name": "otherCountry"},
    {"name": "lstProvince"},
    {"name": "lstState"},
    {"name": "region"},
    {"name": "hiddenProvinceRegion"}
    ];
    
    $scope.lstNotificationTypes= [
	{"id": "545626", "name": "New"},
    {"id": "545622", "name": "Amendment"},                
    {"id": "545625", "name": "Discontinue Sale"}    
    ];
  
    $scope.lstNotificationTypesF= [
    {"id": "545626", "name": "Nouvelle"},
    {"id": "545622", "name": "Modification"},                
    {"id": "545625", "name": "Arrêt de la vente"}
    ];
  
    $scope.lstContactTypes= [
     {"id": "51748", "name": "Distributor"},
     {"id": "51749", "name": "Importer"},                
     {"id": "51751", "name": "Manufacturer"}
    ];
  
    $scope.lstContactTypesF= [		
    {"id": "51748", "name": "Distributeur"},                    
    {"id": "51751", "name": "Fabricant"},
    {"id": "51749", "name": "Importateur"}   
    ];
 
    $scope.lstDocumentTypes= [                     
     {"id": "52023", "name": "Correspondence"},
     {"id": "52030", "name": "Evidence of Safety"},
     {"id": "52054", "name": "Image - Product"},
     {"id": "52055", "name": "Import Information"},
     {"id": "52060", "name": "Label - Marketplace"},                
     {"id": "52061", "name": "Label - Text"},
     {"id": "52020", "name": "Product Advertisement"},
     {"id": "52069", "name": "Product Specifications"},
     {"id": "52089", "name": "Other Documents"}
    ];
                                                   
    $scope.lstDocumentTypesF= [
	 {"id": "52023", "name": "Correspondance"},
	 {"id": "52060", "name": "Étiquette - Marché"},                
     {"id": "52061", "name": "Étiquette - Texte"},
     {"id": "52054", "name": "Image - Produit"},
     {"id": "52055", "name": "Information sur l'importation"},
     {"id": "52030", "name": "Preuve d'innocuité"},
     {"id": "52020", "name": "Publicité sur le produit"},    
     {"id": "52069", "name": "Spécifications du produit"},
     {"id": "52089", "name": "Autres documents"}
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
    
    $scope.lstRangeF=[
	 {"id": "1", "name": "1 = 30%-100%", "lowerf": "30", "upper":"100"},                
	 {"id": "2", "name": "2 = 10%-30%", "lowerf": "10", "upper":"30"},                
	 {"id": "3", "name": "3 = 3%-10%", "lowerf": "3", "upper":"10"}, 
	 {"id": "4", "name": "4 = 1%-3%", "lowerf": "1", "upper":"3"}, 
	 {"id": "5", "name": "5 = 0.3%-1%", "lowerf": "0.3","upper":"1"}, 
	 {"id": "6", "name": "6 = 0.1%-0.3%", "lowerf": "0.1","upper":"0.3"}, 
	 {"id": "7", "name": "7 = 0%-0.1%", "lowerf": "0","upper":"0.1"} 
	 ];
    
    //WHMB form new IDs
    $scope.lstsubmitterclaimantType=[
    	{"id": "574752", "name": "Employer"},
    	{"id": "574751", "name": "Supplier"}
    ];
    
    $scope.lstsubmitterthirdParty=[
    	{"id": "1501", "name": "Yes"},
    	{"id": "1502", "name": "No"}
    ];
    
    $scope.lstsubmitterAgent=[
    	{"id": "51764", "name": "Agent"}
    ];
    
    //logic to disable Employer only checkboxes if Employer is not selected
    document.getElementById('submitter_claimantType').addEventListener('change', function () {
	    document.getElementById('cb4').disabled = (this.value == 574752 ) ? false : true;
	    document.getElementById('cb5').disabled = (this.value == 574752 ) ? false : true;
	    document.getElementById('cb6').disabled = (this.value == 574752 ) ? false : true;
	});
    
    //logic to add a new claim using Add Claim button
    $scope.claims = {};

	$scope.claims.claim = [{'ingredients':{'ingredient':[{}]},'otherProducts':{'otherProduct':[{}]}}];
	$scope.claims.claim.ingredients = {};
	$scope.claims.claim.ingredients.ingredient = [{}];
	
	$scope.claims.claim.otherProducts = {};
	$scope.claims.claim.otherProducts.otherProduct = [{}];


	$scope.addClaim = function () {
		$scope.claims.claim.push({'ingredients':{'ingredient':[{}]},'otherProducts':{'otherProduct':[{}]}});
	};

	$scope.deleteClaim = function (index) {
		$scope.claim.addClaims.addClaim.splice(index, 1);

		var currentSize = $scope.claim.addClaims.addClaim.length;

		// Set focus to the first element of the next other product name block.
		// If there is no next block, set focus on the "Add Claim" button.
		if (index == currentSize) {
			angular.element("#claim_addClaim").focus();
		} else {
			$timeout(function () {
				angular.element("#claim_addClaim_{{$index}}" + index).focus();
			});
		}
	};
    
	
	//END OF CONFIRM BOX MESSAGES
	

    //----------------------------START OF FORM INCIDENT FOR INDUSTRY AND CONSUMER---------------------------------------------------------------------------
    $scope.lstReportTypes = [
        {"id": "52386", "name": "New"},
        {"id": "52387", "name": "Update"}
    ];
    
    $scope.lstReportTypesF = [
        {"id": "52386", "name": "Nouveau"},
        {"id": "52387", "name": "Mise à jour"}
    ];
       
	//----------------------------END OF FORM INCIDENT FOR INDUSTRY AND CONSUMER---------------------------------------------------------------------------
    
    
	//----------------------------START OF DOCUMENTS---------------------------------------------------------------------------
	// Note: the scope messages were passed in as parameters and not just commonCtrlMessages from commonCtrl.js because currently,
	//		 the messages are properly set based on language.   
	$scope.storeDocument = function (files) {commonCtrlMethods.storeDocument(files,$scope.filesRejected,$scope.fileSuccessMessage,
	$scope.fileCheckingError,$scope.duplicationMsg,$scope.fileExtensionList,$scope.mimeTypeNotAcceptMsg,$scope.totalFileSize,
	$scope.singleFileSizeMaxExceedMsg,$scope.totalFileSizeMaxExceedMsg,$scope.fileUploadSuccessMsg,$scope.fileNameLengthExceedMsg,$scope.documents.document,commonCtrlMethods,$scope);};
	
	// Start: handle adding/removing documents  
	$scope.fileCheckingError=[{'errorMessage':''}];
	$scope.fileSuccessMessage={'successMessage':''};
	$scope.totalFileSize={'size':0};
	$scope.filesRejected=[{'filename':''}];
	$scope.documents={};
	$scope.documents.document=[];
	$scope.deleteDocument = function(index,selectedfileSize){commonCtrlMethods.deleteDocument(index,$scope,$timeout,
            						  $scope.fileCheckingError,$scope.filesRejected,$scope.fileSuccessMessage,
            						  $scope.totalFileSize,$scope.documents.document,
            						  selectedfileSize,$scope.totalFileSizeMaxExceedMsg,
            						  'admin_lkpHowAwareIncdtId');}

	$scope.deleteAllDocuments = function(){commonCtrlMethods.deleteAllDocuments($scope.documents.document, $scope.totalFileSize,
																				$scope.fileCheckingError,$scope.filesRejected,$scope.fileSuccessMessage,
																				'admin_lkpHowAwareIncdtId');}
	
    $scope.$on('ngRepeatFinishedDocuments', function() {
  		
    	// Set focus on the first element of the newly added document block.
    	var indexOfLastElement = $scope.documents.document.length-1;
    	
    	// Note if there is only one element, don't set focus 
    	// because it is not added by the "Add" button.
    	if (indexOfLastElement != 0) {
    		angular.element("#document_documentType_" + indexOfLastElement).focus();
    	}
    });
	// End: handle adding/removing documents.
		
	//----------------------------END OF DOCUMENTS---------------------------------------------------------------------------
    
    //----------------------------START OF AFFECTED PERSON---------------------------------------------------------------------------
	$scope.incident = {};
	$scope.incident.affectedPersons = {};
    $scope.incident.affectedPersons.affectedPerson = [{}];
    $scope.incident.totalAffectedPersons = {size: 1};
    
    
    //----------------------------END OF AFFECTED PERSON---------------------------------------------------------------------------
    
	//START OF SUBMISSION,FORM,SUBMITTER AND PRODUCTLABEL
	$scope.submission={};
	$scope.form={};
	$scope.submitter={}; 
	$scope.productLabel={};
	//END OF SUBMISSIONSUBMISSION,FORM,SUBMITTER AND PRODUCTLABEL
	
    //----------------------------START OF CALLING COMMON FUNCTIONS---------------------------------------------------------------------------
    
    $scope.populateCounty= function (lstCountry, otherCountry, hiddenCountry) {
    	commonCtrlMethods.populateCounty(lstCountry, otherCountry, hiddenCountry, $scope);
    };
    
    $scope.resetCountryRelatedFields= function (otherCountry, lstProvince, lstState, region, hiddenProvinceRegion) {
    	commonCtrlMethods.resetCountryRelatedFields(otherCountry, lstProvince, lstState, region, hiddenProvinceRegion, $scope);
    };    
    $scope.copyText = function (val, nm) {
    	commonCtrlMethods.copyText(val, nm);    	
    };
	//----------------------------END OF CALLING COMMON FUNCTIONS--------------------------------------------------------------------------- 
    
	//----------------------------START OF IMPORT/EXPORT FUNCTIONS---------------------------------------------------------------------------
   /* $scope.exportSections = ['form',
                             'report',
                             'submission',
                             'submitter',
                             'incident',
                             'product',
                             'productLabel',
                             'whereGotPrdct',
                             'documents',
                             'admin'
        ];

    $scope.exportExclusions = [{'section': 'submitter', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name':'lstState'}, {'name': 'region'}]}, 
                               {'section': 'incident.affectedPersons.affectedPerson','fields': [{'name': 'ageRange'}, {'name': 'ageYrs'}, {'name': 'ageMths_temp'}]}, 
                               {'section': 'incident', 'fields': [{'name': 'totalAffectedPersons'}]}, 
              				   {'section': 'productLabel', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name': 'lstState'}, {'name': 'region'}]}, 
              				   {'section': 'whereGotPrdct', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name': 'lstState'}, {'name': 'region'}]},
              				   {'section': 'form', 'fields': [{'name': 'assignCaseNo'}, {'name': 'submissionNo'},{'name':'formEnvironment'}]},
              				   {'section': 'documents.document', 'fields': [{'name': 'fileDataUrl'}, {'name':'fileSize'}]},
              				   {'section': 'admin', 'fields': [{'name': 'submitOption'}]}];*/
    
    $scope.exportSections = ['form',
        'submitter',
        'documents'
];

$scope.exportExclusions = [{'section': 'submitter', 'fields': []}, 
	{'section': 'documents.document', 'fields': [{'name': 'fileDataUrl'},{'name':'fileSize'}]},
			   {'section': 'form', 'fields': [{'name': 'assignCaseNo'}, {'name': 'submissionNo'},{'name':'formEnvironment'}]}];

    

//    $scope.nameSpace="http://www.hc-sc.gc.ca/schema/CPS-SPC-0001.08";
    $scope.nameSpace="http://www.hc-sc.gc.ca/schema/HPP-PPD-0001.01";    

    $scope.formDataChange = function() {
    	var language = $("html").attr("lang");	 
    	var areaObject;
    	var formObject;
    	var functionObject;
 	 
    	if(language=="en")
    	{
			areaObject=$scope.areaProducts;
	    	formObject=$scope.formProducts;
	    	functionObject=$scope.functionProducts;    		 
		}
		else if(language=="fr")
		{
			areaObject=$scope.areaProductsF;
	    	formObject=$scope.formProductsF;
	    	functionObject=$scope.functionProductsF;
		}
		//Check ingredient categories for any checked checkboxes
		 
		//Empty previous values from array in order to store the new values.
		$scope.product.areas.lkpProductCategoryId=[];
		$scope.product.prdctForms.lkpProductCategoryId=[];
		$scope.product.prdctFunctions.lkpProductCategoryId=[];
		
		$scope.addCategoryForXml(areaObject,$scope.product.areas.lkpProductCategoryId);
		$scope.addCategoryForXml(formObject,$scope.product.prdctForms.lkpProductCategoryId);
		$scope.addCategoryForXml(functionObject,$scope.product.prdctFunctions.lkpProductCategoryId);  
		$scope.saveHiddenFieldValues();
		commonCtrlMethods.updateFormSaveUrlNOTIEBrowser($scope.exportSections,
					$scope.exportExclusions,
					$scope.nameSpace, $scope)
    };
    $scope.formDataChangeIEBrowserOnly = function() {
    	var language = $( "html" ).attr("lang");
    	var areaObject;
    	var formObject;
    	var functionObject;
    
    	if(language=="en")
    	{
			areaObject=$scope.areaProducts;
	    	formObject=$scope.formProducts;
	    	functionObject=$scope.functionProducts;    		 
		}
		else if(language=="fr")
		{
			areaObject=$scope.areaProductsF;
	    	formObject=$scope.formProductsF;
	    	functionObject=$scope.functionProductsF;
		}
		//Check ingredient categories for any checked checkboxes
		 
		//Empty previous values from array in order to store the new values.
		$scope.product.areas.lkpProductCategoryId=[];
		$scope.product.prdctForms.lkpProductCategoryId=[];
		$scope.product.prdctFunctions.lkpProductCategoryId=[];
		
		$scope.addCategoryForXml(areaObject,$scope.product.areas.lkpProductCategoryId);
		$scope.addCategoryForXml(formObject,$scope.product.prdctForms.lkpProductCategoryId);
		$scope.addCategoryForXml(functionObject,$scope.product.prdctFunctions.lkpProductCategoryId);  
    	$scope.saveHiddenFieldValues();
	    commonCtrlMethods.updateFormSaveUrlIEBrowserOnly($scope.exportSections,
	    									$scope.exportExclusions,
	    									$scope.nameSpace, $scope)
    };
    $scope.saveAndOrShowDoc=function(href,filename)
    {
    	return commonCtrlMethods.saveAndOrShowDocumentFireFoxChrome(href);
    
 
    };
    
    $scope.saveAndOrShowDocIEBrowser=function(href,filename,isShow)
    {
    	return commonCtrlMethods.saveAndOrShowDocument(href,filename,isShow);
    }
    $scope.saveHiddenFieldValues = function()
    {
   	var formIdentifier="";
   	var language = $("html").attr("lang");
    var languageId;     	 	
     	if (language == "en")
     	{ 
     		languageId = 512051;
     		formIdentifier="HPP-PPD-0001.01";
  	 	} 
     	else
     	{  
     		languageId = 512052;
     		formIdentifier="HPP-PPD-0001.02";
  	 	}
     $scope.form.formIdentifier=formIdentifier;
   	 $scope.form.formLang=languageId;
   	 $scope.submission.prgrmId=1;
   	 $scope.submission.lkpCaseTypeId=51609;
   	 $scope.submission.subjectDefId=1;
   	 $scope.submission.lkpSubmissionTypeId=1533;
   	 $scope.report.lkpReportTypeId=52386;
   	 $scope.submitter.claimantType=574572;
    }

    $scope.importFormData = function() {
		var checkBoxArrays = 
			[ {'section': 'product.areas', 'fields': {'name':'lkpProductCategoryId'},'scopeArrayE': 'areaProducts', 'scopeArrayF':'areaProductsF'},
			  {'section': 'product.prdctForms', 'fields': {'name':'lkpProductCategoryId'},'scopeArrayE':'formProducts','scopeArrayF':'formProductsF'},
			  {'section': 'product.prdctFunctions', 'fields': {'name':'lkpProductCategoryId'},'scopeArrayE':'functionProducts','scopeArrayF':'functionProductsF'}];	
	
        commonCtrlMethods.formDataImport($scope,checkBoxArrays);
    };
    
    $scope.exportModel = function () {
    	 var language = $( "html" ).attr("lang");    	 
    	 var areaObject;
    	 var formObject;
    	 var functionObject;
     	 
    	 if(language=="en")
    	 {
    		 areaObject=$scope.areaProducts;
        	 formObject=$scope.formProducts;
        	 functionObject=$scope.functionProducts;    		 
    	 }
    	 else if(language="fr")    	 {
    		 
    		 areaObject=$scope.areaProductsF;
        	 formObject=$scope.formProductsF;
        	 functionObject=$scope.functionProductsF;
    	 }
    	 //Check ingredient categories for any checked checkboxes
    	 
    	 //Empty previous values from array in order to store the new values.
    	 $scope.product.areas.lkpProductCategoryId=[];
    	 $scope.product.prdctForms.lkpProductCategoryId=[];
    	 $scope.product.prdctFunctions.lkpProductCategoryId=[];
    	 
    	 $scope.addCategoryForXml(areaObject,$scope.product.areas.lkpProductCategoryId);
    	 $scope.addCategoryForXml(formObject,$scope.product.prdctForms.lkpProductCategoryId);
    	 $scope.addCategoryForXml(functionObject,$scope.product.prdctFunctions.lkpProductCategoryId);  
    	 $scope.saveHiddenFieldValues();
		 var xmlDoc = commonCtrlMethods.submitFormData(
	   				$scope.exportSections,
	   				$scope.exportExclusions,
	   				$scope.nameSpace, $scope, $http);
    };
    
    $scope.submitForm = function() {
    		$("#hcform").data("validator").settings.submitHandler = function () {
       	 		$scope.exportModel();
       	 	};
    };
    //----------------------------END OF IMPORT/EXPORT FUNCTIONS---------------------------------------------------------------------------
}]);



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