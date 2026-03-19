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

formApp.directive('formatTxtToHtmlAreaType', function () {
    return {
    	restrict: 'A',
    	link: function (scope, element, attr) { 

    			 element.append(scope.areaType.text);	 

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
		$scope.language = $("html").attr("lang");	 
		$scope.isAutoFill=false;
		$scope.isSubmitProcessing = false;
	    var mapLstNo =commonCtrlMethods.retrieveCaseNoAndSubmissionNo();
	    $scope.caseNoTemp=mapLstNo["caseNo"];
	    $scope.formIdTemp=mapLstNo["formId"];
		$scope.validateIngredientDuplicated="";
		$scope.options = [{id: 1, name: 'Contact 1'}, {id: 2, name: 'Contact 2'}, {id: 3, name: 'Contact 3'}, {id: 4, name: 'Contact 4'}, {id: 5, name: 'Contact 5'}, {id: 6, name: 'Contact 6'}, {id: 7, name: 'Contact 7'}, {id: 8, name: 'Contact 8'}, {id: 9, name: 'Contact 9'}, {id: 10, name: 'Contact 10'}];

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
    $scope.isAutoFill=false;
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
					$scope.updateLowerUpperlimit();
	    			angular.element('#uuid').remove();
	    			$scope.isAutoFill=false;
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
		} else {
			ingredient.lowerlimit='';
			ingredient.upperlimit='';
		}
		$scope.updateLowerUpperlimit();
	}
	$scope.resetConcentrations = function(ingredient){
		ingredient.range = '';
		ingredient.lowerlimit = '';
		ingredient.upperlimit = '';
		ingredient.nominallimit = '';
		$scope.updateLowerUpperlimit();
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
		if(contact.sameAsNotifier || contact.sameAs)
		{
			if(index == 0){
				contact.sameAs = false;
				contact.lkpContactContextId=submitter.lkpContactContextId;			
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
			} else {
				contact.sameAsNotifier = false;
				contact.lkpContactContextId=$scope.contacts.contact[contact.sameAs-1].lkpContactContextId;			
				contact.organizationName=$scope.contacts.contact[contact.sameAs-1].organizationName;
				contact.address=$scope.contacts.contact[contact.sameAs-1].address;
				contact.city=$scope.contacts.contact[contact.sameAs-1].city;
				contact.postalCode=$scope.contacts.contact[contact.sameAs-1].postalCode;
				contact.lstCountry=$scope.contacts.contact[contact.sameAs-1].lstCountry;
				contact.otherCountry=$scope.contacts.contact[contact.sameAs-1].otherCountry;
				contact.country=$scope.contacts.contact[contact.sameAs-1].country;
				contact.lstProvince=$scope.contacts.contact[contact.sameAs-1].lstProvince;
				contact.lstState=$scope.contacts.contact[contact.sameAs-1].lstState;
				contact.region=$scope.contacts.contact[contact.sameAs-1].region;
				contact.provinceRegion=$scope.contacts.contact[contact.sameAs-1].provinceRegion;
				contact.website=$scope.contacts.contact[contact.sameAs-1].website;
				contact.personName=$scope.contacts.contact[contact.sameAs-1].personName;
				contact.titleWithinOrganization=$scope.contacts.contact[contact.sameAs-1].titleWithinOrganization;
				contact.email=$scope.contacts.contact[contact.sameAs-1].email;
				contact.telephoneNumber=$scope.contacts.contact[contact.sameAs-1].telephoneNumber;
				contact.faxNumber=$scope.contacts.contact[contact.sameAs-1].faxNumber;
			}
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
	
	$scope.addOtherProduct = function () {
		$scope.product.otherProducts.otherProduct.push({});
	};
	
	$scope.deleteOtherProduct = function (index) {
		$scope.product.otherProducts.otherProduct.splice(index, 1);
		
		var currentSize = $scope.product.otherProducts.otherProduct.length;
      	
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
	$scope.hasMultipleProductName = function(){
		return $scope.product.otherProducts.otherProduct.length > 1;
	}
	
	$scope.$on('ngRepeatFinishedOtherProductNames', function(event, args) {
    	// Set focus on the first element of the newly added other product name block.
    	// Note: args[0] is the current index ng repeat (other product name).
    	
    	// Note if there is only one other product name block, don't set focus on its first element
    	// because this block is not added by the "Add" button.
    	if (args[0] != 0) {
    		angular.element("#otherProduct_name_" + args[0]).focus();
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
	$scope.showDelContactBtn = function(){
		return $scope.contacts.contact.length > 1;
	}
	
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
        
    $scope.ingredients = {};
    $scope.lowerConcentration = 0;
    $scope.upperConcentration = 0;
    
    //NOTE: lkpIngredientValidationId is defaulted to "not validated"  (520068)
    //When the search ingredient button is not selected and the form is submitted this will ensure that lkpIngredientValidationId has a value
    $scope.ingredients.ingredient = [{'ingredientName':'','lkpIngredientValidationId':'520068', 'mayContain': '0','allergen': '0','contain':'false','ingredientList':[]}];
    
    $scope.addIngredient = function () {
       $scope.ingredients.ingredient.push({'ingredientName':'','lkpIngredientValidationId':'520068', 'mayContain': '0', 'allergen': '0', 'contain':'false'});
    };
    
    $scope.deleteIngredient = function (index) {
    	$scope.ingredients.ingredient.splice(index, 1);
    	
        var currentSize = $scope.ingredients.ingredient.length;
      	
      	// Set focus to the first element of the next ingredient block.
      	// If there is no next block, set focus on the "Add ingredient" button.
      	if (index == currentSize) {
      		angular.element("#ingredient_addIngredient").focus();
      	} else {
      		$timeout(function () {
      			angular.element("#ingredient_ingredientName_" + index).focus();
			});
      	}
		$scope.updateLowerUpperlimit();
    };
    $scope.showDelIngredientBtn = function(){
		return $scope.ingredients.ingredient.length > 1;
	}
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
    
    $scope.searchIngredient = function(name,otherName,index)
    {
        var language = $( "html" ).attr("lang");
		var errorMessage ="";
		if(name!="" && name!=undefined) {
			 $scope.callAjax(name,otherName,index,language);  
		} else if(otherName!="" && otherName!=undefined){
			 $scope.callAjax(otherName,name,index,language);  
		} else {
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
    $scope.callAjax = function(name,otherName,index,language)
    {
    	var map = {};
    	map['language']=language;
    	map['index']=index;
    	map['otherName']=otherName;
    	var encodedName = encodeURIComponent(name);
		 $.ajax({
			 //url: "http://10.148.180.242:8780/cosmetic-server/api/"+ 'v1/substance/findSubstance?name='+encodedName,			
			 url: radar_cosmetic_endpoint + 'v1/substance/findSubstanceExt?name='+encodedName,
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
        if('Not_found' === data.conditions[0].cosTextEn && this.map['otherName'] && this.map['otherName'] != ''){
			var other = this.map['otherName'];
			this.map['otherName'] = '';
			$scope.callAjax(other, '', index,language);
		}
         $scope.setIngredientsFromCosmeticValidation(data,index,language);
		 $scope.$apply();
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
//        var conditionTextE="";
//        var conditionTextF="";
//        var lkpIngredientValidationIds;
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
    		angular.forEach($scope.ingredients.ingredient, function(value, key) 
    		{
    		    if(key==index)
    		    {	
    		    	//Default value when search ingredient button not clicked and if cosmetic validation service is not available
    		    	var lkpIngredId =lkpIngredientValidationIds[5].lkpId;
    		    	lkpIngredId = $scope.mapStringToId(conditionType,lkpIngredientValidationIds,value);
		    		value.lkpIngredientValidationId=lkpIngredId;
		    		//value.lkpIngredientValidationIdStr=conditionType;
					value.docRequired =data.conditions[0].docRequired;
		    		value.registryConditionIdentE =data.conditions[0].id;
		    		value.registryConditionIdentF = data.conditions[0].id;
		    		value.conditionTextE=data.conditions[0].textEn;//conditionTextE;
		    		value.conditionTextF=data.conditions[0].textFr;//conditionTextF;
		    		value.externalIdentifier = data.id;   				    	        
					value.errorMessage="";
					value.cNotRequired = data.conditions[0].cNotRequired;
					//check Concentration Not Required
					if(data.conditions[0].cNotRequired == "Y"){
						$('#ingredient_exactlimit_' + index).removeAttr('required');
						$('#ingredient_range_' + index).removeAttr('required');
						$('#ingredient_lowerlimit_'+index).val('');
						$('#ingredient_upperlimit_'+index).val('');
					}
    		    }
    		});
    };
    $scope.showSearchResult = false;
    $scope.findIngredient = function(contain, searchFor, index){
		console.log('contain: ' + contain + '    searchFor: ' + searchFor + '   index: ' + index);
		if(searchFor.length < 3){
			return;
		}
        var language = $( "html" ).attr("lang");
		var errorMessage ="";
		if(searchFor!="" && searchFor!=undefined) {
			 $scope.callAjaxFind(searchFor,contain, index,language);  
		} else {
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
    $scope.callAjaxFind = function(name,contain,index,language)
    {
    	var map = {};
    	map['language']=language;
    	map['index']=index;
    	map['contain']=contain;
    	var encodedName = encodeURIComponent(name);
		 $.ajax({
			 //url: "http://10.148.180.242:8780/cosmetic-server/api/"+ 'v1/substance/findSubstance?name='+encodedName,			
			 url: radar_cosmetic_endpoint + 'cosmeticService?substanceName='+encodedName+'&contain='+contain,
			 //url: 'http://localhost:8080/cosmetic-server/api/'+'v1/substance/findSubstance?name='+encodedName,
			 async: true,
	         type:'GET',
	         map:map,
	         headers: {},
	         dataType: 'json',
	         success: $scope.ajaxSuccessFind,
	         error: $scope.ajaxError	
		 });

    };
    $scope.ajaxSuccessFind = function(data, status, headers, config,map)
    {
    	 var index = this.map['index'];
         $scope.ingredients.ingredient[index].ingredientList = data;
         if(!$scope.showSearchResult && data.length > 0){
			var el = document.getElementById('ingredient_name_'+index);
			if(el){
				var show = window.getComputedStyle(el);
				if(show.display === 'none'){
					jQuery('#ingredient_name_'+index).toggle();
				}
			} else {
				jQuery('#ingredient_name_'+index).toggle();
			}
		 }
         $scope.showSearchResult = true;
         $scope.$apply();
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

	$scope.toggleSingleCheckbox = function(element, value){
		var eles = element.split('.');
		if (value){
			commonCtrlMethods.populateObjectPropertyByValue(true,element, $scope);
		} else {
			commonCtrlMethods.populateObjectPropertyByValue(false,element, $scope);
		}
	}

    
    //Reset the ingredient range menu  back to select range code if the values in the upper and/or lower limit text boxes are do not match
    //the selected value shown in the ingredient range code menu
    $scope.resetRangeDropDownMenu = function(ingredient)
    {
    	ingredient.range="";
    	$scope.updateLowerUpperlimit();
    }

	$scope.isDiscontinueSale = function(){
		if($scope.report.lkpPurposeId == 545625){
			return true;
		}
		return false;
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
	$scope.areaTypeList=[
		 {'text':'Rinse-off','id':'702030', 'isSelected':false},
		 {'text':'Leave-on','id':'702029', 'isSelected':false}];
		 
	$scope.areaTypeListF=[
		 {'text':'Produit à rincer','id':'702030', 'isSelected':false},
		 {'text':'Produit sans rinçage','id':'702029', 'isSelected':false}];
	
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
		 {'text':'Liquid Non-oily','id':'519061', 'isSelected':false},
		 {'text':'Liquid Oil','id':'519060', 'isSelected':false},
		 {'text':'Liquid Suspension','id':'519062', 'isSelected':false},
		 {'text':'Semi-solid Cream','id':'519063', 'isSelected':false},		
		 {'text':'Semi-solid Gel','id':'519064', 'isSelected':false},
		 {'text':'Semi-solid Lotion','id':'519065', 'isSelected':false},
		 {'text':'Semi-solid Ointment/Balm','id':'519066', 'isSelected':false},		 
		 {'text':'Solid Granules','id':'519067', 'isSelected':false},
		 {'text':'Solid Powder - Loose','id':'519068', 'isSelected':false},
		 {'text':'Solid Powder - Pressed','id':'519069', 'isSelected':false},
		 {'text':'Solid - Cake','id':'519070', 'isSelected':false},
		 {'text':'Kit (two or more components which are mixed together)' ,'id':'519071', 'isSelected':false}];	
			
    //Note the values in this array are stored in a alphabetical order based on french values
	$scope.formProductsF=[
		 {'text':'Aérosol','id':'519058', 'isSelected':false},
		 {'text':'Barre solide','id':'519070', 'isSelected':false},
		 {'text':'Crème semi-solide','id':'519063', 'isSelected':false},
		 {'text':'Gel semi-solide','id':'519064', 'isSelected':false},
		 {'text':'Granules solides','id':'519067', 'isSelected':false},
		 {'text':'Huile','id':'519060', 'isSelected':false},
		 {'text':'Liquide non-huileux','id':'519061', 'isSelected':false},
		 {'text':'Lotion semi-solide','id':'519065', 'isSelected':false},	
		 {'text':'Mousse','id':'519059', 'isSelected':false},
		 {'text':'Onguent ou baume semi-solide','id':'519066', 'isSelected':false},
		 {'text':'Poudre solide - libre','id':'519068', 'isSelected':false},
		 {'text':'Poudre solide - pressée','id':'519069', 'isSelected':false},
		 {'text':'Suspension liquide','id':'519062', 'isSelected':false},
		 {'text':'Trousse (deux composants ou plus qui doivent être mélangés ensemble)','id':'519071', 'isSelected':false}];

	 //Note the values in this array are stored in a alphabetical order based on english values
	 $scope.functionProducts=[
		 {'text':'Adhesive','id':'518073', 'isSelected':false},
		 {'text':'Adhesive Remover','id':'518074', 'isSelected':false},
		 {'text':'Antiperspirant/Deodorant','id':'518075', 'isSelected':false},
		 {'text':'Bath Product','id':'518076', 'isSelected':false},	  
		 {'text':'Bleach','id':'518077', 'isSelected':false},
		 {'text':'Breath Freshener','id':'518078', 'isSelected':false},
		 {'text':'Cleanser','id':'518079', 'isSelected':false},
		 {'text':'Conditioner','id':'518083', 'isSelected':false},		 
		 {'text':'Depilator','id':'518084', 'isSelected':false},
		 {'text':'Douche','id':'518085', 'isSelected':false},
		 {'text':'Epilator','id':'518086', 'isSelected':false},
		 {'text':'Exfoliant - Chemical','id':'518087', 'isSelected':false},
		 {'text':'Exfoliant - Mechanical','id':'518088', 'isSelected':false},
		 {'text':'Fragrance Product','id':'518097','isSelected':false},
		 {'text':'Hair Colour - Permanent','id':'518080', 'isSelected':false},
		 {'text':'Hair Colour - Temporary','id':'518081', 'isSelected':false},
		 {'text':'Hair Removal After-care','id':'518089', 'isSelected':false},
		 {'text':'Lubricant (personal, non-spermicidal)','id':'518090', 'isSelected':false},
		 {'text':'Makeup (non-permanent)','id':'518091', 'isSelected':false},
		 {'text':'Makeup (permanent)/Tattoo Ink','id':'518092', 'isSelected':false},
		 {'text':'Makeup Remover','id':'518093', 'isSelected':false},
		 {'text':'Massage Product','id':'518094', 'isSelected':false},
		 {'text':'Moisturizer','id':'518095', 'isSelected':false},
		 {'text':'Mouthwash','id':'518096', 'isSelected':false},
		 {'text':'Nail Polish','id':'518098', 'isSelected':false},
		 {'text':'Nail Polish Remover','id':'518099', 'isSelected':false},
		 {'text':'Nail Product','id':'709007', 'isSelected':false},
		 {'text':'Shampoo','id':'519050', 'isSelected':false},
		 {'text':'Shaving Product','id':'519051', 'isSelected':false},
		 {'text':'Straightening, Waving and Curling Products (permanent/semi-permanent)','id':'519052', 'isSelected':false},
		 {'text':'Styling Product','id':'519053', 'isSelected':false},
		 {'text':'Sunless Tanning Product (non-SPF)','id':'519054', 'isSelected':false},
		 {'text':'Toothpaste - Non-fluorinated','id':'519056', 'isSelected':false},
		 {'text':'Tooth Whitener','id':'519055', 'isSelected':false}];
	 
	 //Note the values in this array are stored in a alphabetical order based on french values
	 $scope.functionProductsF=[
	   {'text':'Adhésif','id':'518073', 'isSelected':false},
	   {'text':'Antisudorifique ou désodorisant','id':'518075', 'isSelected':false},
	   {'text':'Colorant capillaire - permanent','id':'518080', 'isSelected':false},
	   {'text':'Colorant capillaire - temporaire','id':'518081', 'isSelected':false},
	   {'text':'Décolorant','id':'518077', 'isSelected':false},
	   {'text':'Démaquillant','id':'518093', 'isSelected':false},
	   {'text':'Dentifrice sans fluorure','id':'519056', 'isSelected':false},
	   {'text':'Dépilatoire','id':'518084', 'isSelected':false},
	   {'text':"Dissolvant d'adhésif",'id':'518074', 'isSelected':false},
	   {'text':'Dissolvant de vernis à ongles','id':'518099', 'isSelected':false},
	   {'text':'Douche vaginale','id':'518085', 'isSelected':false},	 
	   {'text':'Exfoliant - chimique','id':'518087', 'isSelected':false},
	   {'text':'Exfoliant - mécanique','id':'518088', 'isSelected':false},
	   {'text':'Hydratant','id':'518095', 'isSelected':false},
	   {'text':'Lubrifiant (personnel, sans spermicide)','id':'518090', 'isSelected':false},
	   {'text':'Maquillage (permanent) ou \n encre de tatouage','id':'518092', 'isSelected':false},
	   {'text':'Maquillage (temporaire)','id':'518091', 'isSelected':false},
	   {'text':'Nettoyant','id':'518079', 'isSelected':false},
	   {'text':'Produit autobronzant (sans FPS)','id':'519054', 'isSelected':false},
	   {'text':'Produit coiffant','id':'519053', 'isSelected':false},
	   {'text':'Produit de bain','id':'518076', 'isSelected':false},	                 		
	   {'text':'Produit de blanchiment des dents','id':'519055', 'isSelected':false},
	   {'text':'Produits de défrisage et de mise \n en plis  (permanent ou semi-permanent)','id':'519052', 'isSelected':false},
	   {'text':'Produit de massage','id':'518094', 'isSelected':false},
	   {'text':'Produit de parfum','id':'518097', 'isSelected':false},
	   {'text':'Produit de rasage','id':'519051', 'isSelected':false},
	   {'text':'Produit épilatoire','id':'518086', 'isSelected':false},
	   {'text':'Produit pour les ongles','id':'709007', 'isSelected':false},
	   {'text':"Rafraîchisseur d'haleine",'id':'518078', 'isSelected':false},
	   {'text':'Revitalisant','id':'518083', 'isSelected':false},
	   {'text':'Rince-bouche','id':'518096', 'isSelected':false},
	   {'text':'Shampooing','id':'519050', 'isSelected':false},
	   {'text':'Soins après épilation','id':'518089', 'isSelected':false},
	   {'text':'Vernis à ongles','id':'518098', 'isSelected':false}];
    //----------------------------END PRODUC AREA OF APPLICATION, FORM OF PRODUCT, FUNCTION OF PRODUCT----------------------------------------

		//START OF SUBMISSION REPORT AND FORM
	 	$scope.report = {};
	 	$scope.submission={signatureDate: submissionToday};
		$scope.form={};
		$scope.submitter={};
		$scope.language = $( "html" ).attr("lang");
		$scope.form.formLang = $scope.language == 'fr' ? 512052 : 512051;	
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
    $scope.operatorChange = function (elm) {
    	var id = elm.id;
    	var temp = id.split('_');
    	var index = temp[temp.length -1];
    	$scope.ingredients.ingredient[index].contain = $(elm).val();    	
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
    
    $scope.lstContactTypes_cn= [
        {"id": "51764", "name": "Agent"},
	    {"id": "717002", "name": "Formulator or Third Party Manufacturer"},
        {"id": "51765", "name": "Label Contact"},
        {"id": "51749", "name": "Importer"},                
        {"id": "51751", "name": "Manufacturer"}
       ];
     
    $scope.lstContactTypesF_cn= [		
        {"id": "51764", "name": "Agent"},                    
        {"id": "51765", "name": "Coordonnées figurant sur l'étiquette"},                    
	    {"id": "51751", "name": "Fabricant"},
	    {"id": "51749", "name": "Importateur"},
	    {"id": "717002", "name": "Personne qui a formulé le cosmétique ou un fabricant tiers"}
    ];
 
	// !!!! IMPORTANT !!! 
	// If you make changes to this list, make sure you update validateDocumentTypes() 
	// so that the index is updated accodingly as well ! 
    $scope.lstDocumentTypesCosme= [                     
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
                                                   
	// !!!! IMPORTANT !!! 
	// If you make changes to this list, make sure you update validateDocumentTypes() 
	// so that the index is updated accodingly as well ! 
    $scope.lstDocumentTypesCosmeF= [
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
       {"id": "1", "name": "1 = More than 80% up to 100%", "lower": "80", "upper":"100"},                
       {"id": "2", "name": "2 = More than 65% but no more than 80%", "lower": "65", "upper":"80"},                
       {"id": "3", "name": "3 = More than 50% but no more than 65%", "lower": "50", "upper":"65"}, 
       {"id": "4", "name": "4 = More than 40% but no more than 50%", "lower": "40", "upper":"50"}, 
       {"id": "5", "name": "5 = More than 30% but no more than 40%", "lower": "30","upper":"40"}, 
       {"id": "6", "name": "6 = More than 20% but no more than 30%", "lower": "20","upper":"30"}, 
       {"id": "7", "name": "7 = More than 10% but no more than 20%", "lower": "10","upper":"20"}, 
       {"id": "8", "name": "8 = More than 3% but no more than 10%", "lower": "3","upper":"10"}, 
       {"id": "9", "name": "9 = More than 1% but no more than 3%", "lower": "1","upper":"3"}, 
       {"id": "10", "name": "10 = More than 0.3% but no more than 1%", "lower": "0.3","upper":"1"}, 
       {"id": "11", "name": "11 = More than 0.1% but no more than 0.3%", "lower": "0.1","upper":"0.3"}, 
       {"id": "12", "name": "12 = More than 0.001% but no more than 0.1%", "lower": "0.001","upper":"0.1"}, 
       {"id": "13", "name": "13 = More than 0% but no more than 0.001%", "lower": "0","upper":"0.001"} 
    ];
    
    $scope.lstRangeF=[
       {"id": "1", "name": "1 = Supérieure à 80%, jusqu’à 100%", "lowerf": "80", "upper":"100"},                
       {"id": "2", "name": "2 = Supérieure à 65%, sans dépasser 80%", "lowerf": "65", "upper":"80"},                
       {"id": "3", "name": "3 = Supérieure à 50%, sans dépasser 65%", "lowerf": "50", "upper":"65"}, 
       {"id": "4", "name": "4 = Supérieure à 40%, sans dépasser 50%", "lowerf": "40", "upper":"50"}, 
       {"id": "5", "name": "5 = Supérieure à 30%, sans dépasser 40%", "lowerf": "30","upper":"40"}, 
       {"id": "6", "name": "6 = Supérieure à 20%, sans dépasser 30%", "lowerf": "20","upper":"30"}, 
       {"id": "7", "name": "7 = Supérieure à 10%, sans dépasser 20%", "lowerf": "10","upper":"20"}, 
       {"id": "8", "name": "8 = Supérieure à 3%, sans dépasser 10%", "lowerf": "3","upper":"10"}, 
       {"id": "9", "name": "9 = Supérieure à 1%, sans dépasser 3%", "lowerf": "1","upper":"3"}, 
       {"id": "10", "name": "10 = Supérieure à 0,3%, sans dépasser 1%", "lowerf": "0.3","upper":"1"}, 
       {"id": "11", "name": "11 = Supérieure à 0,1%, sans dépasser 0,3%", "lowerf": "0.1","upper":"0.3"}, 
       {"id": "12", "name": "12 =Supérieure à 0,001%, sans dépasser 0,1%", "lowerf": "0.001","upper":"0.1"}, 
       {"id": "13", "name": "13 = Supérieure à 0%, sans dépasser 0,001%", "lowerf": "0","upper":"0.001"} 
	 ];
 
    //----------------------------START OF IMPORT/EXPORT FUNCTIONS---------------------------------------------------------------------------
    
    $scope.exportSections = [
                             'form',
                             'report',
                             'submission',
                             'submitter',
                             'product',
                             'contacts',
                             'ingredients',
                             'documents'];

	$scope.exportExclusions = [
       	                 {'section': 'submitter', 'fields': [{'name':'lstCountry'},
       	                 	{'name':'otherCountry'},{'name':'lstProvince'},{'name':'lstState'},{'name':'hiddenProvinceRegion'},{'name':'region'}]},
       	                 {'section': 'contacts.contact', 'fields': [{'name':'lstCountry'}, {'name':'sameAsNotifier'},{'name':'sameAs'},
       	                 	{'name':'otherCountry'},{'name':'lstProvince'},{'name':'lstState'},{'name':'hiddenProvinceRegion'},{'name':'region'}]},
       	                 {'section': 'ingredients.ingredient', 'fields': [{'name':'lkpIngredientValidationIdStr'},{'name':'errorMessage'},{'name':'contain'},{'name':'ingredientList'},{'name':'docRequired'},{'name':'cNotRequired'}]}, 
       	                 {'section': 'form', 'fields': [{'name': 'instructions'}, {'name': 'assignCaseNo'}, {'name': 'submissionNo'},{'name':'formEnvironment'}]},
       	                 {'section': 'documents.document', 'fields': [{'name': 'fileDataUrl'},{'name':'fileSize'}]}];
       	                    
    
    $scope.nameSpace="http://www.hc-sc.gc.ca/schema/CPS-SPC-0007.08";    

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
    var instructions="";
   	var language = $("html").attr("lang");
    var languageId;     	 	
     	if (language == "en")
     	{ 
     		languageId = 512051;
     		formIdentifier="CPS-SPC-0007.08";
     		instructions = "To View this form please visit https://healthycanadians.gc.ca/apps/radar/CPS-SPC-0007.08.html and go to the final section to load the form.";
  	 	} 
     	else
     	{  
     		languageId = 512052;
     		formIdentifier="CPS-SPC-0008.08";
     		instructions = "Pour consulter ce formulaire, veuillez visiter https://canadiensensante.gc.ca/apps/radar/CPS-SPC-0008.08.html et allez à la dernière section pour charger le formulaire.";
  	 	} 
	 $scope.form.formLang = languageId;
     $scope.form.instructions=instructions;
     $scope.form.formIdentifier=formIdentifier;
   	 $scope.submission.prgrmId=1;
   	 $scope.submission.lkpCaseTypeId=51609;
   	 $scope.submission.subjectDefId=1;
   	 $scope.submission.lkpSubmissionTypeId=1533;
   	 $scope.report.lkpReportTypeId=52386;
   	 $scope.submitter.lkpContactContextId=51753;
    }

    $scope.importFormData = function() {
		var checkBoxArrays = 
			[ {'section': 'product.areas', 'fields': {'name':'lkpProductCategoryId'},'scopeArrayE': 'areaProducts', 'scopeArrayF':'areaProductsF'},
			  {'section': 'product.prdctForms', 'fields': {'name':'lkpProductCategoryId'},'scopeArrayE':'formProducts','scopeArrayF':'formProductsF'},
			  {'section': 'product.prdctFunctions', 'fields': {'name':'lkpProductCategoryId'},'scopeArrayE':'functionProducts','scopeArrayF':'functionProductsF'}
		  ];	
	
        commonCtrlMethods.formDataImport($scope,checkBoxArrays);
        
    };
    
	var submissionToday = new Date();
	submissionToday = submissionToday.toISOString().split('T')[0];

	$scope.submission.signatureDate = submissionToday;


	$scope.clickAlertOk = function(){

		if($scope.submission.acknowledge == 1){
			$scope.submission.acknowledge = true;
		} else if($scope.submission.acknowledge == 0){
			$scope.submission.acknowledge = false;
		}
		if($scope.submission.declare == 1){
			$scope.submission.declare = true;
		} else if($scope.submission.declare == 0){
			$scope.submission.declare = false;
		}

		var submissionToday = new Date();
		submissionToday = submissionToday.toISOString().split('T')[0];

		$scope.submission.signatureDate = submissionToday;
	};
  


    $scope.exportModel = function () {
    	 var language = $( "html" ).attr("lang");    	 
    	 var areaObject;
    	 var formObject;
    	 var functionObject;
     	 
    	 if(language=="en") {
    		 areaObject=$scope.areaProducts;
        	 formObject=$scope.formProducts;
        	 functionObject=$scope.functionProducts;    		 
    	 } else if(language="fr") {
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
		 //load the saved data and make provinceRegion is empty
		 if($scope.submitter.country == "Canada"){
			$scope.submitter.provinceRegion = $scope.submitter.lstProvince;
		 } else if($scope.submitter.country == "United States" || $scope.submitter.country == "États-Unis"){
			$scope.submitter.provinceRegion = $scope.submitter.lstState;
		 }
		 if($scope.contacts. contact && $scope.contacts. contact.length > 0){
			$scope.contacts. contact.forEach(function(item){
				if(item.country == "Canada"){
					item.provinceRegion = item.lstProvince;
				} else if(item.country == "United States" || item.country == "États-Unis"){
					item.provinceRegion = item.lstState;
				}
				
			});
		 }
		 var xmlDoc = commonCtrlMethods.submitFormData(
	   				$scope.exportSections,
	   				$scope.exportExclusions,
	   				$scope.nameSpace, $scope, $http);
    };
    
    $scope.submitForm = function(event) {
		 $scope.hcform.$valid = false;
		 $("#hcform").valid();
		 var validator = $("#hcform").validate();
 		 var errors = validator.errorList;
		  // Loop through all form controls
		  angular.forEach(errors, function(error) {
				var element = error.element;
				var name = element.name;
	
				// Set custom validity in AngularJS
				if ($scope.hcform[name]) {
				  // Mark control as invalid with a custom key, e.g., 'jquery'
				  $scope.hcform[name].$setValidity('jquery', false);
				}
		  });
		 
	   	 if(errors && errors.length > 0) {
	    	 $("#hcform").validate();
	     } else {
			//remove opposite chemical name
			if($scope.ingredients.ingredient){
				$scope.ingredients.ingredient.forEach(function(item){
					if($scope.language == 'fr'){
						item.genericChemicalNameEn = '';
					} else {
						item.genericChemicalNameFr = '';
					}
				});
			}
	    	 $scope.exportModel();
	  	 }
   	 	
      	event.preventDefault();

    };
    
    $scope.showHideLabel = function(element, index){
		if($scope.report.lkpPurposeId == 545625){
			return false;
		}
		if($scope.ingredients && $scope.ingredients.ingredient.length > 0){
			if(element == 'range'){
				if($scope.ingredients.ingredient[index].nominallimit && $scope.ingredients.ingredient[index].nominallimit > 0){
					$scope.ingredients.ingredient[index].lowerlimit = '';
					$scope.ingredients.ingredient[index].upperlimit = '';
					$scope.ingredients.ingredient[index].range = '';
					return true;
				} else {
					return false;
				}
			} else if(element == 'exact' ){
				if(!$scope.ingredients.ingredient[index].lowerlimit && !$scope.ingredients.ingredient[index].upperlimit){
					return false;
				} else if($scope.ingredients.ingredient[index].lowerlimit && $scope.ingredients.ingredient[index].lowerlimit > 0
					|| $scope.ingredients.ingredient[index].upperlimit && $scope.ingredients.ingredient[index].upperlimit>0){
						$scope.ingredients.ingredient[index].nominallimit = '';
					return true;
				} else if($scope.ingredients.ingredient[index].nominallimit && $scope.ingredients.ingredient[index].nominallimit > 0){
					return true;
				} else {
					return false;
				}
			}

			return true;
		}
	}
	$scope.updateLowerUpperlimit = function(){
		var totalLowerSum = 0;
		var totalUpperSum = 0;
		var PRECISION = 1000000;
		var i = 0;
		while (i < $scope.ingredients.ingredient.length) {
//			if($scope.ingredients.ingredient[i].allergen == '1' && $scope.ingredients.ingredient[i].allergen == 1){
//				i++;
//				continue;
//			}
			var valueTmpMin="";
			var valueTmpMax="";
			var exactVal = "";
			if( $scope.ingredients.ingredient[i].mayContain != '1' && $scope.ingredients.ingredient[i].mayContain != 1 
				&& $scope.ingredients.ingredient[i].allergen != '1' && $scope.ingredients.ingredient[i].allergen != 1
			){
				valueTmpMax=$scope.ingredients.ingredient[i].lowerlimit;
			}
			valueTmpMin=$scope.ingredients.ingredient[i].upperlimit;
			exactVal=$scope.ingredients.ingredient[i].nominallimit;
			totalLowerSum += parseInt(valueTmpMax*PRECISION) || 0;
			totalUpperSum += parseInt(valueTmpMin*PRECISION) || 0;
			if(	$scope.ingredients.ingredient[i].mayContain != '1' && $scope.ingredients.ingredient[i].mayContain != 1 
				&&	$scope.ingredients.ingredient[i].allergen != '1' && $scope.ingredients.ingredient[i].allergen != 1 
			){
				totalLowerSum += parseInt(exactVal*PRECISION) || 0;
			}
			totalUpperSum += parseInt(exactVal*PRECISION) || 0;
		    i++;
		}
		$('.limitLowerErrorValidation').val(totalLowerSum/PRECISION);
		$('.limitUpperErrorValidation').val(totalUpperSum/PRECISION);
	}

	$scope.getRanges = function( to){
		return $scope.options.filter(function(item) {
				  return item.id <= to;
				}); 
	}
	$scope.updateOptions = function(i){
		var language = $( "html" ).attr("lang");    	 
		var options = "Contact " + (i+1) + " -- ";
		if(language == 'fr'){
			options = "Personne-ressource " + (i+1) + " -- ";
		}
		var temp = $("#contact_lkpContactContextId_"+i + " option:selected").text();
		$scope.options[i].name = options + temp;
	}
	$scope.checkPoint = function(value){
		//console.log("check me" + value);
		return true;
	};
	$scope.specialCharacters = function(text){
		if(!text){
			return 0;
		}
		var specialCharacters = {
			'&':4,
			'<':3,
			'>':3,
			"'":5,
			'"':5,
			'/':5
		};
		total = 0;
		for (const [char, count] of Object.entries(specialCharacters)) {
		    console.log(`Character: ${char}, Value: ${count}`);
			number = text.split(char).length - 1;
			total += number * count;
		}
		return total;
	}
    //----------------------------END OF IMPORT/EXPORT FUNCTIONS---------------------------------------------------------------------------
}]);
//-----------------------RADAR-3313-----------------------

function validateDocumentTypes() {

		//find all the buttons
	var searchButtonList = $(".searchButton");
	angular.forEach(searchButtonList, function(searchButton){
		searchButton.click();
	});


	
	var language = $( "html" ).attr("lang");
	var msgEn='One or more ingredient is described as restricted on the <a href="https://www.canada.ca/en/health-canada/services/consumer-product-safety/cosmetics/cosmetic-ingredient-hotlist-prohibited-restricted-ingredients/hotlist.html" target="_blank">Cosmetic Ingredient Hotlist</a> . A copy of the label must be attached in Section 6 of the form. The document type to be selected must be “Label – Text” or “Label – Marketplace”';
	var msgFr="Un ou plusieurs ingrédients sont décrits comme étant restreints sur la <a href='https://www.canada.ca/fr/sante-canada/services/securite-produits-consommation/cosmetiques/liste-critique-ingredients-cosmetiques-ingredients-interdits-usage-restreint/liste-critique.html' target='_blank'>Liste critique des ingrédients de cosmétiques</a>. Une copie de l'étiquette doit être jointe à la section 6 du formulaire. Le type de document à sélectionner doit être « Étiquette – Texte » ou « Étiquette – Marché ».";
	var msg="";

	if(language=="fr") {
		msg=msgFr;
	} else {
		msg=msgEn;
	}
	$.validator.addMethod("docTypeRequired", function() {
		if($("#report_lkpPurposeId").val()==545625){
			return true;
		}
		var checkDoc = false;
		var language = $( "html" ).attr("lang");
		angular.forEach($(".searchResultDocReq"),function(element){
			if("DocRequired" == element.value){
				checkDoc = true;
			}
		});
		if(checkDoc){
			checkDoc = false;
			angular.forEach($(".documentType"),function(element){
				if(language == 'fr' && element.value && (element.value == 1 || element.value== 2)){
					checkDoc = true;
				} else if(language == 'en' && element.value && (element.value == 4 || element.value==5)){
					checkDoc = true;
				}
			});
		} else {
			checkDoc = true;
		}
		return checkDoc;
	}, msg);

}
function validateConcentrationLimits() {
	var language = $( "html" ).attr("lang");
	var minMsgEn="Invalid upper concentration value(s). The total upper concentration for all the entered ingredients must be >=100%.";
	var minMsgFr="Valeur(s) supérieure(s) de concentration non valide(s). La concentration supérieure totale pour tous les ingrédients saisis doit être >=100%.";
	var minMsg="";

	var maxMsgEn="Invalid lower concentration value(s). The total lower concentration for all the entered ingredients must be <=100%.";
	var maxMsgFr="Valeur(s) inférieure(s) de concentration non valide(s). La concentration inférieure totale pour tous les ingrédients saisis doit être <=100%.";
	var maxMsg="";
		
	if(language=="en")
	{	
		minMsg=minMsgEn;
		maxMsg=maxMsgEn;
	}
	else if(language=="fr")
	{
		minMsg=minMsgFr;
		maxMsg=maxMsgFr;
	}		
			
	$.validator.addMethod("minValue100", function() {
		var notificationType = $('#report_lkpPurposeId').val();	

		// if notification type is discontinue sale by-pass validation
		if(notificationType == '545625'){
			return true;
		}

		var totalSum = 0;
		var upperLimits = $('.upperLimit_validation');
		var exactLimits = $('.limit_validation');
	
		let i = 0;
	
		while (i < upperLimits.length) {
			
			var valueTmpMin="";
			var exactVal = "";
	
			if(language=="fr")
			{
				valueTmpMin=upperLimits[i].value.replace(/\,/g,".").replace(/\s+/g, '');
				exactVal=exactLimits[i].value.replace(/\,/g,".").replace(/\s+/g, '');
			}
			else if(language=="en")
			{
				valueTmpMin=upperLimits[i].value.replace(/\,/g,"").replace(/\s+/g, '');
				exactVal=exactLimits[i].value.replace(/\,/g,"").replace(/\s+/g, '');
			}
			totalSum += parseFloat(valueTmpMin) || 0;
			totalSum += parseFloat(exactVal) || 0;
		    i++;
		}
		totalSum = totalSum.toFixed(6);
		$('.limitUpperErrorValidation').val(totalSum);
		return totalSum >= 100 ; 
	}, minMsg);
	
	$.validator.addMethod("maxValue100", function() {	
		var notificationType = $('#report_lkpPurposeId').val();	

		// if notification type is discontinue sale by-pass validation
		if(notificationType == '545625'){
			return true;
		}

		var totalSum = 0;
		var lowerLimits = $('.lowerLimit_validation');
		var mayContains = $('.may_contain');
		var exactLimits = $('.limit_validation');
	
		let i = 0;
	
		while (i < lowerLimits.length) {
			
			var valueTmpMax="";
			var exactVal = "";
			if(!mayContains[i*2].checked && ! mayContains[i*2+1].checked){
				if(language=="fr") {
					valueTmpMax=lowerLimits[i].value.replace(/\,/g,".").replace(/\s+/g, '');
				} else {
					valueTmpMax=lowerLimits[i].value.replace(/\,/g,"").replace(/\s+/g, '');
				}
				if(language=="fr") {
					exactVal=exactLimits[i].value.replace(/\,/g,".").replace(/\s+/g, '');
				} else {
					exactVal=exactLimits[i].value.replace(/\,/g,"").replace(/\s+/g, '');
				}
			} 
			totalSum += parseFloat(valueTmpMax) || 0;
			totalSum += parseFloat(exactVal) || 0;
		    i++;
		}
		
		totalSum = totalSum.toFixed(6);
		$('.limitLowerErrorValidation').val(totalSum);
		return totalSum <= 100 ; 
	}, maxMsg);
				
					
	$(".limitLowerErrorValidation").each(function () {
		$(this).rules('add', {				
			maxValue100:true,
		});
	});
	$(".limitUpperErrorValidation").each(function () {
		$(this).rules('add', {				
			minValue100:true,			
		});
	});
}



function validateManufacturerContactInfo(){

	var language = $( "html" ).attr("lang");

	var contactFullAddressMissingMsgEn="The full postal address consisting of the address, city, province, postal code and country is required. ";
	var contactFullAddressMissingMsgFr="L'adresse postale complète composée de l'adresse, de la ville, de la province, du code postal et du pays est requise.";
	var contactFullAddressMissingMsg="";


	if(language=="en")
	{	
		contactFullAddressMissingMsg = contactFullAddressMissingMsgEn;
	}
	else if(language=="fr")
	{
		contactFullAddressMissingMsg = contactFullAddressMissingMsgFr;
	}		

	$.validator.addMethod("contactAddressVerification", function(value, element) {	

		var elementId = element.id;

		var id = elementId.split('_')[1];

		if ($("#contact_lkpContactContextId_"+id)[0].selectedOptions[0].text == 'Manufacturer' ||
			$("#contact_lkpContactContextId_"+id)[0].selectedOptions[0].text == 'Fabricant' ||
			$("#contact_lkpContactContextId_"+id)[0].selectedOptions[0].text == 'Importer' ||
			$("#contact_lkpContactContextId_"+id)[0].selectedOptions[0].text == 'Importateur'){ //  Manufacturer/Importer

			var emailString   = $("#contact_email_"+id)[0].value.trim();
			var phoneString   = $("#contact_telephoneNumber_"+id)[0].value.trim();
			var websiteString = $("#contact_website_"+id)[0].value.trim();
			var contactCountry = "";
			var temp = $("#contact_lstCountry_"+id)[0].selectedOptions[0];
			if(temp && temp.text){
				contactCountry = temp.text;
			}
	
			if( contactCountry == 'Canada' && !hasFullPostalAddress(id)){
				return false;
			}

		}

		return true;

	}, contactFullAddressMissingMsg);

	var labelContactMsgList = $('.labelContactMsg');
	let i = 0;

	while (i< labelContactMsgList.length){

		$(".labelContactMsg").each(function () {
			$(this).rules('add', {				
				contactAddressVerification:true,
			});
		});
		i++
	} 
}

function validateLabelContactInfo(){

	var language = $( "html" ).attr("lang");
	var notifierCanadaRegidencyMsgEn="Label Contact – At least one of the following fields is required: email, telephone, website or postal address (consisting of the following fields: address, city, postal code and province).";
	var notifierCanadaRegidencyMsgFr="Coordonnées figurant sur l’étiquette – Au moins un des champs suivants est obligatoire : courriel, numéro de téléphone, site Web ou adresse postale (composé des champs suivants : adresse, ville, code postal et province)";
	var notifierCanadaRegidencyMsg="";
	if(language=="en")
	{	
		notifierCanadaRegidencyMsg = notifierCanadaRegidencyMsgEn;
	}
	else if(language=="fr")
	{
		notifierCanadaRegidencyMsg = notifierCanadaRegidencyMsgFr;
	}		

	$.validator.addMethod("labelContactVerification", function(value, element) {	
 
		var elementId = element.id;

		var id = elementId.split('_')[1];

		if ($("#contact_lkpContactContextId_"+id+" option:selected").text() == 'Label Contact' ||
				$("#contact_lkpContactContextId_"+id+" option:selected").text() == "Coordonnées figurant sur l'étiquette"){ //  label contact type

			var emailString   = $("#contact_email_"+id)[0].value.trim();
			var phoneString   = $("#contact_telephoneNumber_"+id)[0].value.trim();
			var websiteString = $("#contact_website_"+id)[0].value.trim();
	
			if( !hasFullPostalAddress(id) 
					&& emailString == "" 
					&& phoneString == "" 
					&& websiteString == ""){
				return false;
			}

		}

		return true;
 
	}, notifierCanadaRegidencyMsg);
 
	var labelContactMsgList = $('.labelContactMsg');
	let i = 0;

	while (i< labelContactMsgList.length){

		$(".labelContactMsg").each(function () {
			$(this).rules('add', {				
				labelContactVerification:true,
			});
		});
		i++
	} 
}

function validateContactCountry(){

	var language = $( "html" ).attr("lang");
	var notifierCanadaRegidencyMsgEn="The manufacturer or an importer entered in Section 4 must be located in Canada.";
	var notifierCanadaRegidencyMsgFr="Le fabricant ou un importateur indiqué à la section 4 doit être situé au Canada. ";
	var notifierCanadaRegidencyMsg="";
	if(language=="en")
	{	
		notifierCanadaRegidencyMsg = notifierCanadaRegidencyMsgEn;
	}
	else if(language=="fr")
	{
		notifierCanadaRegidencyMsg = notifierCanadaRegidencyMsgFr;
	}		

	$.validator.addMethod("contactCountryVerification", function(value, element) {	
 
		var notificationType = $('#report_lkpPurposeId').val();	

		// if notification type is discontinue sale by-pass validation
		if(notificationType == '545625'){
			return true;
		}
		var scope = $($('#report_lkpPurposeId')).scope();
		var contactTypeList = scope.contacts.contact;
		var candianManufacturerOrImporterExists = false;
		var manufacturerOrImporterExists = false;
		angular.forEach(contactTypeList,function(contact, key){
			if(contact.lkpContactContextId == 51749 || contact.lkpContactContextId == 51751){
				manufacturerOrImporterExists = true;
				if(contact.lstCountry == 'Canada'){
					candianManufacturerOrImporterExists = true;
				}
			}
		});
		
/*		var contactTypeList = $('.contact_type');
		var contactCountryListt = $('.contact_country');
		var candianManufacturerOrImporterExists = false;
		var manufacturerOrImporterExists = false;

		let i = 0;

		while (i < contactTypeList.length){
			var selectedContactType = contactTypeList[i];
 			var selectedCountryType = contactCountryListt[i]
			var contactType = selectedContactType.selectedOptions[0].text;
			var countryType = selectedCountryType.selectedOptions[0].text;

			if(contactType == "Manufacturer" || contactType == "le fabricant"
				|| contactType == "Importer" || contactType =="l'importateur"){
				manufacturerOrImporterExists = true;
				if(countryType == 'Canada'){
					candianManufacturerOrImporterExists = true;
				}
			}
			i++;
		}
*/
		return !manufacturerOrImporterExists || candianManufacturerOrImporterExists;
 
	}, notifierCanadaRegidencyMsg);
 

	$(".invalidCountryMsg").each(function () {
		$(this).rules('add', {				
			contactCountryVerification:true,
		});
	}); 
}

function validateManufacturerContactExists(){
 
	var language = $( "html" ).attr("lang");
	var manufacturerContactMissingEn="Please provide the information on the manufacturer or the importer by selecting “Manufacturer” or “Importer” in the field Contact Type. If Importer is selected, you must also enter the information for the Formulator or third party manufacturer by selecting “Formulator or Third Party Manufacturer” in the field Contact Type.";
	var manufacturerContactMissingFr="Veuillez fournir les informations sur le fabricant ou l’importateur en sélectionnant « Fabricant » ou « Importateur » dans le champ Type de personne-ressource. Si l’importateur est sélectionné, vous devez également entrer les informations sur la personne qui a formulé le cosmétique ou un fabricant tiers en sélectionnant le type de personne-ressource « Personne qui a formulé le cosmétique ou un fabricant tiers ».";
	var manufacturerContactMissing="";
	if(language=="en")
	{	
		manufacturerContactMissing=manufacturerContactMissingEn;
	}
	else if(language=="fr")
	{
		manufacturerContactMissing=manufacturerContactMissingFr;
	}		
 
	$.validator.addMethod("manufacturerContactVerification", function(value, element) {	
 
		var notificationType = $('#report_lkpPurposeId').val();	

		// if notification type is discontinue sale by-pass validation
		if(notificationType == '545625'){
			return true;
		}

		var scope = $($('#report_lkpPurposeId')).scope();
		var contactList = scope.contacts.contact;
		var manufacturerContactCounter = 0;
		angular.forEach(contactList, function(contact, key){
			if(contact.lkpContactContextId == 51749 || contact.lkpContactContextId == 51751){
				manufacturerContactCounter ++;
			}
		});

				
/*		var contactList = $('.contactType_validation');
 
		let i = 0;
 
		while (i < contactList.length){
			var contact = contactList[i];
			if (contact.selectedOptions[0].text == 'Manufacturer' ||
					contact.selectedOptions[0].text == 'Fabricant' ||
					contact.selectedOptions[0].text == 'Importer' ||
					contact.selectedOptions[0].text == 'Importateur'){ 
				manufacturerContactCounter ++;
			}
			i++
		}
*/ 
		return manufacturerContactCounter >= 1;
 
	}, manufacturerContactMissing);
 

	$(".manufacturerContactTypeMsg").each(function () {
		$(this).rules('add', {				
			manufacturerContactVerification:true,
		});
	}); 
}



function validateFormulatorContactExists(){
 
	var language = $( "html" ).attr("lang");
	var formulatorContactMissingEn="Please add another contact and provide the information for the Formulator or third party manufacturer. Select “Formulator or Third Party Manufacturer” in the field Contact Type.";
	var formulatorContactMissingFr="Veuillez ajouter une autre personne-resource et fournir les informations sur la personne qui a formulé le cosmétique ou un fabricant tiers. Sélectionnez le type de personne-ressource « Personne qui a formulé le cosmétique ou un fabricant tiers ».";
	var formulatorContactMissing="";
	if(language=="en")
	{	
		formulatorContactMissing=formulatorContactMissingEn;
	}
	else if(language=="fr")
	{
		formulatorContactMissing=formulatorContactMissingFr;
	}		

	$.validator.addMethod("formulatorContactVerification", function(value, element) {	
 
		var notificationType = $('#report_lkpPurposeId').val();	

		// if notification type is discontinue sale by-pass validation
		if(notificationType == '545625'){
			return true;
		}

		var scope = $($('#report_lkpPurposeId')).scope();
		var contactList = scope.contacts.contact;
		var importerContactCounter = 0;
		var formulatorContactCounter = 0;
		angular.forEach(contactList, function(contact){
			if (contact.lkpContactContextId == 51749){ //  importorter
				importerContactCounter ++;
			}
			if (contact.lkpContactContextId == 717002){ //  Formulator or 
				formulatorContactCounter ++;
			}
			
		});

/*		var contactList = $('.contactType_validation');
		var importerContactCounter = 0;
 		var formulatorContactCounter = 0;

		let i = 0;
 
		while (i < contactList.length){
			var contact = contactList[i];
			if (contact.selectedOptions[0].text == 'Importer' ||
					contact.selectedOptions[0].text == "l'importateur"){ //  Manufacturer contact type
				importerContactCounter ++;
			}
			i++;
		}
 
		if( importerContactCounter >= 1){
			let j = 0;
			while (j < contactList.length){
				var contact = contactList[j];
				if (contact.selectedOptions[0].text == 'Formulator or Third Party Manufacturer' ||
						contact.selectedOptions[0].text == 'le personne que a formulé le cosmétique ou un fabricant'){ //  Manufacturer contact type
					formulatorContactCounter ++;
				}
				j++;
			}
		}
*/
		var formulatorExistsOrNotRequired = (importerContactCounter > 0 &&  formulatorContactCounter == 0 );
//			|| (importerContactCounter > 0 && formulatorContactCounter > 0 );
 		return ! formulatorExistsOrNotRequired;

	}, formulatorContactMissing);
 


	$(".formulatorContactTypeMsg").each(function () {
		$(this).rules('add', {				
			formulatorContactVerification:true,
		});
	}); 

 }

function validateLabelContactExists(){
 
	var language = $( "html" ).attr("lang");
	var labelContactMissingEn="Please provide the contact information as it appears on the product label by selecting Label Contact in the field Contact Type.";
	var labelContactMissingFr="Veuillez fournir les coordonnées figurant sur l’étiquette du produit en sélectionnant Coordonnées figurant sur l’étiquette dans le champ Type de personne-ressource.";
	var labelContactMissing="";
	if(language=="en")
	{	
		labelContactMissing=labelContactMissingEn;
	}
	else if(language=="fr")
	{
		labelContactMissing=labelContactMissingFr;
	}		
 
 
	$.validator.addMethod("lablelContactVerification", function(value, element) {	
 
		var notificationType = $('#report_lkpPurposeId').val();	

		// if notification type is discontinue sale by-pass validation
		if(notificationType == '545625'){
			return true;
		}

		var scope = $($('#report_lkpPurposeId')).scope();
		var contactList = scope.contacts.contact;
		var labelContactCounter = 0;
		angular.forEach(contactList, function(contact, key){
			if(contact.lkpContactContextId == 51765){
				labelContactCounter ++;
			}
		});

/*		var contactList = $('.contactType_validation');
		var labelContactCounter = 0;
 
		let i = 0;
 
		while (i < contactList.length){
			var contact = contactList[i];
			if (contact.selectedOptions[0].text == 'Label Contact' ||
					contact.selectedOptions[0].text == "coordonnées figurant sur l’étiquette"){ //  label contact type
				labelContactCounter ++;
			}
			i++
		}
*/ 
		return labelContactCounter >= 1;
 
	}, labelContactMissing);
 
	$(".labelContactTypeMsg").each(function () {
		$(this).rules('add', {				
			lablelContactVerification:true,
		});
	});

}
 

function validateSignature(){
	var language = $( "html" ).attr("lang");
	var minMsgEn="Please ensure that the name entered in the Contact Person field in Section 3 matches the name entered in the Signature field in the Declaration section.";
	var minMsgFr="Veuillez vous assurer que le nom inscrit dans le champ « Nom de la Personne-ressource » de la section 3 correspond au nom inscrit dans le champ Signature de la section Déclaration.";
	
	var minMsg = "";

	if(language=="en")
	{	
			minMsg = minMsgEn;
	}
	else if(language=="fr")
	{
			minMsg = minMsgFr;
	}
	$.validator.addMethod("matchContact", function(value, element) {
    	return $('#submitter_personName').val() == value;
	}, minMsg);
	$(".submission_signature").each(function () {
		$(this).rules('add', {				
			matchContact:true,					
		});
	});

}


function validateIngredientDuplicated(){

	var language = $( "html" ).attr("lang");
	var minMsgEn="You have entered the same ingredient more than once in Product Ingredients - Section 5.";
	var minMsgFr="Vous avez saisi le même ingrédient plus d’une fois dans la section Ingrédients - Section 5.";
	
	var minMsg = "";

	if(language=="en") { minMsg = minMsgEn; } else if(language=="fr") { minMsg = minMsgFr; }
	
	$.validator.addMethod("searchDuplicated", function(value, element) {

		var notificationType = $('#report_lkpPurposeId').val();	
	
		// if notification type is discontinue sale by-pass validation
		if(notificationType == '545625'){
			return true;
		}

		var value = $(element).val();
		var id = $(element)[0].id;
		var ndx = id.substring(id.lastIndexOf('_')+1);
		var mayCntn = $("#ingredient_mayContain_"+ndx)[0].checked;

		if (value == '' || mayCntn){
			return true;
		}
		
		var ingredients = $('.validateIngredientDuplicated');
		var duplicated = [];
		var ingredientList = [];

		for (var i = 0 ; i < ingredients.length ; i++){
			var ingredientElement = ingredients[i];
			var ingredientId =  ingredientElement.id;
			var ingredientNdx = ingredientId.substring(ingredientId.lastIndexOf('_')+1);
			if(ingredientNdx != ndx){
				var ingredientValue = ingredientElement.value;
				var mayCntn = $("#ingredient_mayContain_"+ingredientNdx)[0].checked;
				if(!mayCntn && ingredientValue.toUpperCase() == value.toUpperCase()){
					return false;
				}
			}
		}
		
    	return true;
	}, minMsg);
	$('.validateIngredientDuplicated').each(function () {
		$(this).rules('add', {				
			searchDuplicated: true,					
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
