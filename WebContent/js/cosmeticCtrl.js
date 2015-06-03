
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
					$scope.documentType = commonCtrlLabels.documentType_en;
					$scope.title = commonCtrlLabels.title_en;
					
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

formApp.controller('hcFormCtrl', ['$scope', '$upload','$filter','$http','commonCtrlMethods', function ($scope, $upload, $filter,$http,commonCtrlMethods) {
	 $scope.$on('$locationChangeStart', function( event ) {
	        var answer = confirm("Are you sure you want to leave this page?")
	        if (!answer) {
	            event.preventDefault();
	        }
	    });
    
    $scope.$on('ngRepeatFinished', function() {
    	$("input[type=date]").trigger("wb-init.wb-date");
    	$("#removeDoc").trigger( "wb-init.wb-overlay" );
		
		alert("gotcah");
    });
	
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
		$scope.setHiddenSubtype = function(id, submission)
		{	
			if(id=="520052")
			{
				submission.catCaseSubtypeId="51680";
			}
			else if(id=="520051")
			{
				submission.catCaseSubtypeId="51679";
			}
			else if(id=="520050")
			{
				submission.catCaseSubtypeId="51678";
			}
		}

		$scope.sameNotifierChange=function(index,submitter,contact)
		{
			if(contact.sameAsNotifier)
			{
				contact.catContactContextId=submitter.catContactContextId;			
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
				contact.catContactContextId="";			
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
   
    //----------------------------START PRODUCTS---------------------------------------------------------------------------
		$scope.product={};
		$scope.product.otherProducts={};
		$scope.product.otherProducts.otherProduct=[];
		$scope.addOtherProduct = function () {
    	$scope.product.otherProducts.otherProduct.push({});
		};    
		$scope.deleteOtherProduct = function (index) {
			$scope.product.otherProducts.otherProduct.splice(index,1);
		};
    //----------------------------END OF PRODUCTS---------------------------------------------------------------------------
   	
    //----------------------------START CONTACTS---------------------------------------------------------------------------
    $scope.contacts={};
    $scope.contacts.contact=[{}];
    $scope.addContact = function () {
	$scope.contacts.contact.push({});	
	};   
	 $scope.deleteContact = function (index) {
		 $scope.contacts.contact.splice(index, 1);       
	};
    //----------------------------END OF CONTACTS---------------------------------------------------------------------------

    //----------------------------START INGREDIENTS---------------------------------------------------------------------------
    $scope.ingredients = {};
    $scope.ingredients.ingredient=[{}];
    $scope.addIngredient = function () {
       $scope.ingredients.ingredient.push({});
    };    
    $scope.deleteIngredient = function (index) {
        $scope.ingredients.ingredient.splice(index, 1);       
    };
    //Call ajax sending selected ingredient name
    //Retrieve and set the returned values to the specific fields
    $scope.searchIngredientAll = function()
    {
    	var mapIngredientLst = {};
    	
    	angular.forEach($scope.ingredients.ingredient, function(value, key) 
        		{
    		if(value.name!="")
    		{
    			mapIngredientLst[key] = value.name;
    		}

        		});
    }
    
    $scope.searchIngredient = function(name,index)
    {
        var language = $( "html" ).attr("lang");
		if(name!="" && name!=undefined)
		{
			 $scope.callAjax(name,index,language);  
		}
    };
    //Ajax call
    $scope.callAjax = function(name,index,language)
    {
    	var map = {};
    	map['language']=language;
    	map['index']=index;
		 $.ajax({
	         url: 'http://10.224.4.21:8086/cosmetic/service/substance/findSubstance',
	         async: true,
	         type:'GET',
	         map:map,
	         headers: {}, 
	         data: JSON.stringify({ name: name}),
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
    	console.log("error log" + xhr.toString() + thrownError + ajaxOptions);
    };
    //Set the retrieved cosmetic validation values to the hidden fields and the search result constant and note fields on the cosmetic form
    $scope.setIngredientsFromCosmeticValidation = function(data,index,language)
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
    		angular.forEach($scope.ingredients.ingredient, function(value, key) 
    		{
    		    if(key==index)
    		    {	
    		    	  value.catIngredientValidationId=data.conditions.type;
    		    	  value.registryConditionIdentE = data.conditions.id;
    		    	  value.registryConditionIdentF = data.conditions.id;
    		    	  value.conditionTextE=conditionText;
    		    	  value.conditionTextF=conditionText;
    		    	  value.externalIdentifier = "";//data.substance.id     				    	        
    		    }
    		});
    	});    	
    };
    //Reset the ingredient range menu  back to select range code if the values in the upper and/or lower limit text boxes are do not match
    //the selected value shown in the ingredient range code menu
    $scope.resetRangeDropDownMenu = function(ingredient)
    {
    	ingredient.range="";
    }
  //----------------------------END OF INGREDIENT---------------------------------------------------------------------------
	
  //----------------------------START PRODUCT AREA OF APPLICATION, FORM OF PRODUCT, FUNCTION OF PRODUCT--------------------------
    $scope.product.area={};
    $scope.product.prdctForm={};
    $scope.product.prdctFunction={};
	$scope.product.area.catProductCategoryId=[];
	$scope.product.prdctForm.catProductCategoryId=[];
	$scope.product.prdctFunction.catProductCategoryId=[];
 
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
	 		    	productObjectCat.push(value.value);
	 		    }
	 		});	
	    }
	
	 //Note the values in this array are stored in a alphabetical order based on english values
    $scope.areaProducts=[
		 {'text':'body','value':'520059', 'isSelected':false},
		 {'text':'eye','value':'520060', 'isSelected':false},
		 {'text':'face','value':'520061', 'isSelected':false},
		 {'text':'genital','value':'520065', 'isSelected':false},
		 {'text':'hair','value':'520066', 'isSelected':false},
		 {'text':'lips','value':'520064', 'isSelected':false},
		 {'text':'nails','value':'520062', 'isSelected':false},
		 {'text':'oral cavity','value':'520063', 'isSelected':false}];
    //Note the values in this array are stored in a alphabetical order based on french values
    $scope.areaProductsF=[
		{'text':'Cavité buccale','value':'520063', 'isSelected':false},
		{'text':'Cheveux','value':'520066', 'isSelected':false},
		{'text':'Corps','value':'520059', 'isSelected':false},
		{'text':'Lèvres','value':'520064', 'isSelected':false},
		{'text':'Ongles','value':'520062', 'isSelected':false},
		{'text':'Organes génitaux','value':'520065', 'isSelected':false},
		{'text':'Visage','value':'520061', 'isSelected':false},
		{'text':'Yeux','value':'520060', 'isSelected':false}];
     
	 //Note the values in this array are stored in a alphabetical order based on english values
 $scope.formProducts=[
		 {'text':'aerosol','value':'519058', 'isSelected':false},
		 {'text':'cake','value':'519070', 'isSelected':false},
		 {'text':'cream','value':'519063', 'isSelected':false},
		 {'text':'foam','value':'519059','isSelected':false},
		 {'text':'gel','value':'519064', 'isSelected':false},
		 {'text':'granule','value':'519067', 'isSelected':false},
		 {'text':'kit','value':'519071', 'isSelected':false},
		 {'text':'lotion','value':'519065', 'isSelected':false},
		 {'text':'nonOil','value':'519061', 'isSelected':false},
		 {'text':'oil','value':'519060', 'isSelected':false},
		 {'text':'ointment','value':'519066', 'isSelected':false},
		 {'text':'pwdrLoose','value':'519068', 'isSelected':false},
		 {'text':'pwdrPress','value':'519069', 'isSelected':false},
		 {'text':'suspension','value':'519062', 'isSelected':false}];
			
		 //Note the values in this array are stored in a alphabetical order based on french values
		 $scope.formProductsF=[
		 {'text':'Aérosol','value':'519058', 'isSelected':false},
		 {'text':'Barre - solide','value':'519070', 'isSelected':false},
		 {'text':'Crème semi-solide','value':'519063', 'isSelected':false},
		 {'text':'Gel semi-solide','value':'519064', 'isSelected':false},
		 {'text':'Granules solides','value':'519067', 'isSelected':false},
		 {'text':'Huile','value':'519060', 'isSelected':false},
		 {'text':'Liquide non huileux','value':'519061', 'isSelected':false},
		 {'text':'Lotion semi-solide','value':'519065', 'isSelected':false},	
		 {'text':'Mousse','value':'519059', 'isSelected':false},
		 {'text':'Onguent / baume semi-solide','value':'519066', 'isSelected':false},
		 {'text':'Poudre solide - libre','value':'519068', 'isSelected':false},
		 {'text':'Poudre solide - pressée','value':'519069', 'isSelected':false},
		 {'text':'Suspension liquide','value':'519062', 'isSelected':false},
		 {'text':'Trousse - Consultez le guide','value':'519071', 'isSelected':false}];

	 //Note the values in this array are stored in a alphabetical order based on english values
	 $scope.functionProducts=[
		 {'text':'adhesive','value':'518073', 'isSelected':false},
		 {'text':'adhsvRemov','value':'518074', 'isSelected':false},
		 {'text':'bath','value':'518077', 'isSelected':false},	  
		 {'text':'bleach','value':'518077', 'isSelected':false},
		 {'text':'brthFresh','value':'518078', 'isSelected':false},
		 {'text':'cleanser','value':'518079', 'isSelected':false},
		 {'text':'conditioner','value':'518083', 'isSelected':false},
		 {'text':'deodorant','value':'518075', 'isSelected':false},
		 {'text':'depilator','value':'518084', 'isSelected':false},
		 {'text':'douche','value':'518085', 'isSelected':false},
		 {'text':'epilator','value':'518086', 'isSelected':false},
		 {'text':'exfoChem','value':'518087', 'isSelected':false},
		 {'text':'exfoMec','value':'518088', 'isSelected':false},
		 {'text':'fragrance','value':'518097','isSelected':false},
		 {'text':'hairClrPerm','value':'518080', 'isSelected':false},
		 {'text':'hairClrTemp','value':'518081', 'isSelected':false},
		 {'text':'hairRemoval','value':'518089', 'isSelected':false},
		 {'text':'Lubricant','value':'518090', 'isSelected':false},
		 {'text':'mkUpNonPerm','value':'518091', 'isSelected':false},
		 {'text':'mkUpPerm','value':'518092', 'isSelected':false},
		 {'text':'mkUpRemove','value':'518093', 'isSelected':false},
		 {'text':'massage','value':'518094', 'isSelected':false},
		 {'text':'moisturizer','value':'518095', 'isSelected':false},
		 {'text':'mouthWash','value':'518096', 'isSelected':false},
		 {'text':'polish','value':'518098', 'isSelected':false},
		 {'text':'polishRemover','value':'518099', 'isSelected':false},
		 {'text':'shampoo','value':'518050', 'isSelected':false},
		 {'text':'shaving','value':'519051', 'isSelected':false},
		 {'text':'straightWav','value':'519052', 'isSelected':false},
		 {'text':'styling','value':'519053', 'isSelected':false},
		 {'text':'sunlessTan','value':'519054', 'isSelected':false},
		 {'text':'toothpaste','value':'519056', 'isSelected':false},
		 {'text':'toothWhtnr','value':'519055', 'isSelected':false}];
	 //Note the values in this array are stored in a alphabetical order based on french values
	 $scope.functionProductsF=[
	   {'text':'Adhésif','value':'518073', 'isSelected':false},
	   {'text':'Antisudorifique / désodorisant','value':'518075', 'isSelected':false},
	   {'text':'Colorant capillaire - permanent','value':'518080', 'isSelected':false},
	   {'text':'Colorant capillaire - temporaire','value':'518081', 'isSelected':false},
	   {'text':'Décolorant','value':'518077', 'isSelected':false},
	   {'text':'Démaquillant','value':'518093', 'isSelected':false},
	   {'text':'Dentifrice sans fluorure','value':'519056', 'isSelected':false},
	   {'text':'Dépilatoire','value':'518084', 'isSelected':false},
	   {'text':"Dissolvant d'adhésif",'value':'518074', 'isSelected':false},
	   {'text':'Dissolvant de vernis','value':'518099', 'isSelected':false},
	   {'text':'Douche vaginale','value':'518085', 'isSelected':false},	 
	   {'text':'Exfoliant - chimique','value':'518087', 'isSelected':false},
	   {'text':'Exfoliant - mécanique','value':'518088', 'isSelected':false},
	   {'text':'Hydratant','value':'518095', 'isSelected':false},
	   {'text':'Lubrifiant (sans spermicide, ne pas \n utiliser avec un préservatif)','value':'518090', 'isSelected':false},
	   {'text':'Maquillage (permanent) / \n encre de tatouage','value':'518092', 'isSelected':false},
	   {'text':'Maquillage (temporaire)','value':'518091', 'isSelected':false},
	   {'text':'Nettoyant','value':'518079', 'isSelected':false},
	   {'text':'Produit autobronzant (sans FPS)','value':'519054', 'isSelected':false},
	   {'text':'Produit coiffant','value':'519053', 'isSelected':false},
	   {'text':'Produit de bain','value':'518077', 'isSelected':false},	                 		
	   {'text':'Produit de blanchiment des dents','value':'519055', 'isSelected':false},
	   {'text':'Produits de défrisage et de mise \n en plis  (permanent/semi-permanent)','value':'519052', 'isSelected':false},
	   {'text':'Produit de massage','value':'518094', 'isSelected':false},
	   {'text':'Produit de parfum','value':'518097', 'isSelected':false},
	   {'text':'Produit de rasage','value':'519051', 'isSelected':false},
	   {'text':'Produit épilatoire','value':'518086', 'isSelected':false},
	   {'text':"Rafraîchisseur d'haleine",'value':'518078', 'isSelected':false},
	   {'text':'Revitalisant','value':'518083', 'isSelected':false},
	   {'text':'Rince-bouche','value':'518096', 'isSelected':false},
	   {'text':'Shampooing','value':'518050', 'isSelected':false},
	   {'text':'hairRemoval','value':'518089', 'isSelected':false},
	   {'text':'Vernis','value':'518098', 'isSelected':false}];

     //----------------------------end PRODUC AREA OF APPLICATION, FORM OF PRODUCT, FUNCTION OF PRODUCT----------------------------------------
	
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
		commonCtrlMethods.resetCountryRelatedFieldsNgRepeatSection(sectionLst,$scope,index,fieldsToEmpty);
    };
    $scope.populateObjectPropertyNgRepeatSection = function (sectionLst,index,fieldsToPopulate,fieldValueToAdd) 	
    { 
    	commonCtrlMethods.populateObjectPropertyNgRepeatSection(sectionLst,$scope,index,fieldsToPopulate,fieldValueToAdd);
    };
   

	//----------------------------END OF CALLING COMMON FUNCTIONS---------------------------------------------------------------------------
    
    $scope.lstCountryFieldsToEmpty=[
    {"name": "otherCountry"},
    {"name": "lstProvince"},
    {"name": "lstState"},
    {"name": "region"},
    {"name": "hiddenProvinceRegion"}
    ];
    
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
    
    $scope.lstRangeF=[
	 {"id": "1", "name": "1 = 30%-100%", "lowerf": "30", "upper":"100"},                
	 {"id": "2", "name": "2 = 10%-30%", "lowerf": "10", "upper":"30"},                
	 {"id": "3", "name": "3 = 3%-10%", "lowerf": "3", "upper":"10"}, 
	 {"id": "4", "name": "4 = 1%-3%", "lowerf": "1", "upper":"3"}, 
	 {"id": "5", "name": "5 = 0.3%-1%", "lowerf": "0.3","upper":"1"}, 
	 {"id": "6", "name": "6 = 0.1%-0.3%", "lowerf": "0.1","upper":"0.3"}, 
	 {"id": "7", "name": "7 = 0%-0.1%", "lowerf": "0","upper":"0.1"} 
  ];

 
  //Start of import function-------------------------------------------------------------------------------------------------------
    $scope.nameSpace="http://www.hc-sc.gc.ca/schema/CPS-SPC-003-008";
    $scope.nameSpaceF="http://www.hc-sc.gc.ca/schema/CPS-SPC-004-008";

    $scope.formDataChange = function() {
   	 var language = $( "html" ).attr("lang");
	 var nameSpace="";
	 var areaObject;
	 var formObject;
	 var functionObject;
 	 
	 if(language=="en")
	 {
		 nameSpace="http://www.hc-sc.gc.ca/schema/CPS-SPC-007-008";
		 areaObject=$scope.areaProducts;
    	 formObject=$scope.formProducts;
    	 functionObject=$scope.functionProducts;    		 
	 }
	 else if(language="fr")
	 {
		 nameSpace = "http://www.hc-sc.gc.ca/schema/CPS-SPC-008-008";
		 areaObject=$scope.areaProductsF;
    	 formObject=$scope.formProductsF;
    	 functionObject=$scope.functionProductsF;
	 }
	 //Check ingredient categories for any checked checkboxes
	 
	 //Empty previous values from array in order to store the new values.
	 $scope.product.area.catProductCategoryId=[];
	 $scope.product.prdctForm.catProductCategoryId=[];
	 $scope.product.prdctFunction.catProductCategoryId=[];
	 
	 $scope.addCategoryForXml(areaObject,$scope.product.area.catProductCategoryId);
	 $scope.addCategoryForXml(formObject,$scope.product.prdctForm.catProductCategoryId);
	 $scope.addCategoryForXml(functionObject,$scope.product.prdctFunction.catProductCategoryId);  
        
	    commonCtrlMethods.updateFormSaveUrl([
	                                         'form',
	                                         'report',
	                                         'submission',
	                                         'submitter',
	                                         'product',
	                                         'contacts',
	                                         'ingredients',
	                                         'documents',
	                                         'admin'
	                                     ],[
	                       				 {'section': 'submitter', 'fields': [{'name':'lstCountry'},
	                       				 {'name':'otherCountry'},{'name':'lstProvince'},{'name':'lstState'},{'name':'hiddenProvinceRegion'},{'name':'region'}]},
	                       				 {'section': 'contacts.contact', 'fields': [{'name':'lstCountry'},
	                       				 {'name':'otherCountry'},{'name':'lstProvince'},{'name':'lstState'},{'name':'hiddenProvinceRegion'},{'name':'region'}]},
	                       				 {'section': 'documents.document','fields': [{'name':'fileDataUrl'}]}                
	                                     ],nameSpace, $scope)
    };

    $scope.importFormData = function() {
		var checkBoxArrays = 
			[ {'section': 'product.area', 'fields': {'name':'catProductCategoryId'},'scopeArrayE': 'areaProducts', 'scopeArrayF':'areaProductsF'},
			  {'section': 'product.prdctForm', 'fields': {'name':'catProductCategoryId'},'scopeArrayE':'formProducts','scopeArrayF':'formProductsF'},
			  {'section': 'product.prdctFunction', 'fields': {'name':'catProductCategoryId'},'scopeArrayE':'functionProducts','scopeArrayF':'functionProductsF'}];	
		var contactArrays = 
			[ {'section': 'contacts.contact', 'fields': [{'name':'lstCountry'}],'fieldValueToAdd':{'name':'country'}},
			  {'section': 'contacts.contact', 'fields': [{'name':'lstProvince'},{'name':'hiddenProvinceRegion'},{'name':'region'}],'fieldValueToAdd':{'name':'provinceRegion'}},
			  {'section': 'contacts.contact', 'fields': [{'name':'lstState'},{'name':'hiddenProvinceRegion'},{'name':'region'}],'fieldValueToAdd':{'name':'provinceRegion'}},
			  {'section': 'submitter', 'fields': [{'name':'lstCountry'}],'fieldValueToAdd':{'name':'country'}},
			  {'section': 'submitter', 'fields': [{'name':'lstProvince'},{'name':'hiddenProvinceRegion'},{'name':'region'}],'fieldValueToAdd':{'name':'provinceRegion'}},
			  {'section': 'submitter', 'fields': [{'name':'lstState'},{'name':'hiddenProvinceRegion'},{'name':'region'}],'fieldValueToAdd':{'name':'provinceRegion'}}];
	
        commonCtrlMethods.formDataImport($scope,checkBoxArrays,contactArrays);
    };
    //end of import function
    
  //----------------------------START OF EXPORT FUNCTIONS---------------------------------------------------------------------------  
    $scope.exportModel = function () {
    	 var language = $( "html" ).attr("lang");
    	 var nameSpace="";
    	 var areaObject;
    	 var formObject;
    	 var functionObject;
     	 
    	 if(language=="en")
    	 {
    		 nameSpace="http://www.hc-sc.gc.ca/schema/CPS-SPC-007-008";
    		 areaObject=$scope.areaProducts;
        	 formObject=$scope.formProducts;
        	 functionObject=$scope.functionProducts;    		 
    	 }
    	 else if(language="fr")
    	 {
    		 nameSpace = "http://www.hc-sc.gc.ca/schema/CPS-SPC-008-008";
    		 areaObject=$scope.areaProductsF;
        	 formObject=$scope.formProductsF;
        	 functionObject=$scope.functionProductsF;
    	 }
    	 //Check ingredient categories for any checked checkboxes
    	 
    	 //Empty previous values from array in order to store the new values.
    	 $scope.product.area.catProductCategoryId=[];
    	 $scope.product.prdctForm.catProductCategoryId=[];
    	 $scope.product.prdctFunction.catProductCategoryId=[];
    	 
    	 $scope.addCategoryForXml(areaObject,$scope.product.area.catProductCategoryId);
    	 $scope.addCategoryForXml(formObject,$scope.product.prdctForm.catProductCategoryId);
    	 $scope.addCategoryForXml(functionObject,$scope.product.prdctFunction.catProductCategoryId);  
    	 
            var xmlDoc = commonCtrlMethods.exportAngularModel([
                'form',
                'report',
                'submission',
                'submitter',
                'product',
                'contacts',
                'ingredients',
                'documents',
                'admin'
            ],[
				 {'section': 'submitter', 'fields': [{'name':'lstCountry'},
				 {'name':'otherCountry'},{'name':'lstProvince'},{'name':'lstState'},{'name':'hiddenProvinceRegion'},{'name':'region'}]},
				 {'section': 'contacts.contact', 'fields': [{'name':'lstCountry'},
				 {'name':'otherCountry'},{'name':'lstProvince'},{'name':'lstState'},{'name':'hiddenProvinceRegion'},{'name':'region'}]},
				 {'section': 'documents.document','fields': [{'name':'fileDataUrl'}]}               
				 ],nameSpace, $scope,$http);         

    };
    //----------------------------END OF EXPORT FUNCTIONS---------------------------------------------------------------------------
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