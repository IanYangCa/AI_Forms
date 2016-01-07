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
 	         if(scope.ingredient.lowerlimit!=undefined)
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
	         if(scope.ingredient.upperlimit!=undefined)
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
	
	    var mapLstNo =commonCtrlMethods.retrieveCaseNoAndSubmissionNo();
	    $scope.caseNoTemp=mapLstNo["caseNo"];
	    $scope.formIdTemp=mapLstNo["formId"];
	
    if(angular.element('#caseNoSubmissionNo').length)
	   	{
    	

    	commonCtrlMethods.retrieveDataAjaxDatabase($scope.caseNoTemp,$scope.formIdTemp).then(function(data){
				//    var data={"form":{"formLang":512051,"formIdentifier":"CPS-SPC-0007.08","assignCaseNo":"2015-000193","submissionNo":null},"report":{"lkpReportTypeId":545626,"regulatoryIdentifier":"545626"},"submission":{"prgrmId":1,"lkpSubmissionTypeId":1533,"subjectDefId":1,"lkpCaseTypeId":51609,"lkpCaseSubtypeId":51678},"submitter":{"lkpContactContextId":51748,"organizationName":"Rich Brands LLC","address":"17172 Mallard Court","city":"Eden Prairie","postalCode":"55346","country":"United States","provinceRegion":"Minnesota","website":null,"personName":"Linda Bartelme","titleWithinOrganization":"Regulatory Affairs","email":"lbartelme@richbrands.biz","telephoneNumber":"612-709-6677","faxNumber":null,"lstCountry":"United States","otherCountry":null,"lstProvince":null,"lstState":"Minnesota","region":null},"product":{"industryProductIdentifier":null,"productBrandName":"Vitabath Pineapple Sunset Body Lotion","otherProducts":{"otherProduct":[{"name":"Vitabath Raspberry Vanilla Velvet Body Lotion"}]},"productDescription":"Body Lotion","areas":{"lkpProductCategoryId":["520059"]},"prdctFunctions":{"lkpProductCategoryId":["518095"]},"prdctForms":{"lkpProductCategoryId":["519065"]}},"contacts":{"contact":[{"lkpContactContextId":51748,"organizationName":"business name","address":null,"city":null,"postalCode":null,"country":"Canada","provinceRegion":"Ontario","website":null,"personName":"asdf","titleWithinOrganization":null,"email":null,"telephoneNumber":null,"faxNumber":null,"lstCountry":"Canada","otherCountry":null,"lstProvince":"Ontario","lstState":null,"region":null}]},"ingredients":{"ingredient":[{"ingredientName":"ricinus communis (castor) seed oil","range":0,"lowerlimit":0.3,"upperlimit":1.0,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E35BC07853003CEBE04015AC12060AB9","registryConditionIdentE":"E35BC07852FF3CEBE04015AC12060AB9","externalIdentifier":"E35BC07852FC3CEBE04015AC12060AB9","conditionTextE":"E35BC07852FF3CEBE04015AC12060AB9","conditionTextF":"E35BC07853003CEBE04015AC12060AB9","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"cetyl alcohol","range":0,"lowerlimit":0.3,"upperlimit":1.0,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E5A5074C93095D13E04015AC12063C9F","registryConditionIdentE":"E5A5074C93085D13E04015AC12063C9F","externalIdentifier":"E35BC076DAEA3CEBE04015AC12060AB9","conditionTextE":"E5A5074C93085D13E04015AC12063C9F","conditionTextF":"E5A5074C93095D13E04015AC12063C9F","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"triethanolamine","range":0,"lowerlimit":0.1,"upperlimit":0.3,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E35BC0772E2F3CEBE04015AC12060AB9","registryConditionIdentE":"E35BC0772E2E3CEBE04015AC12060AB9","externalIdentifier":"E35BC0772E2B3CEBE04015AC12060AB9","conditionTextE":"E35BC0772E2E3CEBE04015AC12060AB9","conditionTextF":"E35BC0772E2F3CEBE04015AC12060AB9","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"euterpe oleracea fruit extract","range":0,"lowerlimit":0.0,"upperlimit":0.1,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E35BC078F2103CEBE04015AC12060AB9","registryConditionIdentE":"E35BC078F20F3CEBE04015AC12060AB9","externalIdentifier":"E35BC078F20C3CEBE04015AC12060AB9","conditionTextE":"E35BC078F20F3CEBE04015AC12060AB9","conditionTextF":"E35BC078F2103CEBE04015AC12060AB9","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"disodium edta","range":0,"lowerlimit":0.0,"upperlimit":0.1,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E35BC07732EE3CEBE04015AC12060AB9","registryConditionIdentE":"E35BC07732ED3CEBE04015AC12060AB9","externalIdentifier":"E35BC07732EA3CEBE04015AC12060AB9","conditionTextE":"E35BC07732ED3CEBE04015AC12060AB9","conditionTextF":"E35BC07732EE3CEBE04015AC12060AB9","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"garcinia mangostana peel extract","range":0,"lowerlimit":0.0,"upperlimit":0.1,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E35BC078446F3CEBE04015AC12060AB9","registryConditionIdentE":"E35BC078446E3CEBE04015AC12060AB9","externalIdentifier":"E35BC078446B3CEBE04015AC12060AB9","conditionTextE":"E35BC078446E3CEBE04015AC12060AB9","conditionTextF":"E35BC078446F3CEBE04015AC12060AB9","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"coffea arabica (coffee) seed extract","range":0,"lowerlimit":0.0,"upperlimit":0.1,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E35BC0784E573CEBE04015AC12060AB9","registryConditionIdentE":"E35BC0784E563CEBE04015AC12060AB9","externalIdentifier":"E35BC0784E533CEBE04015AC12060AB9","conditionTextE":"E35BC0784E563CEBE04015AC12060AB9","conditionTextF":"E35BC0784E573CEBE04015AC12060AB9","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"iodopropynyl butylcarbamate","range":0,"lowerlimit":0.1,"upperlimit":0.3,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E35BC07744463CEBE04015AC12060AB9","registryConditionIdentE":"E35BC07744453CEBE04015AC12060AB9","externalIdentifier":"E35BC07744423CEBE04015AC12060AB9","conditionTextE":"E35BC07744453CEBE04015AC12060AB9","conditionTextF":"E35BC07744463CEBE04015AC12060AB9","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"lycium barbarum fruit extract","range":0,"lowerlimit":0.0,"upperlimit":0.1,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E35BC07836B63CEBE04015AC12060AB9","registryConditionIdentE":"E35BC07836B53CEBE04015AC12060AB9","externalIdentifier":"E35BC07836B23CEBE04015AC12060AB9","conditionTextE":"E35BC07836B53CEBE04015AC12060AB9","conditionTextF":"E35BC07836B63CEBE04015AC12060AB9","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"copernicia cerifera (carnauba) wax","range":0,"lowerlimit":0.3,"upperlimit":1.0,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E35BC079A05B3CEBE04015AC12060AB9","registryConditionIdentE":"E35BC079A05A3CEBE04015AC12060AB9","externalIdentifier":"E35BC079A0573CEBE04015AC12060AB9","conditionTextE":"E35BC079A05A3CEBE04015AC12060AB9","conditionTextF":"E35BC079A05B3CEBE04015AC12060AB9","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"carbomer","range":0,"lowerlimit":0.1,"upperlimit":0.3,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E5AD4C916AB3EEE8E04015AC12064ED6","registryConditionIdentE":"E5AD4C916AB2EEE8E04015AC12064ED6","externalIdentifier":"E35BC0772D133CEBE04015AC12060AB9","conditionTextE":"E5AD4C916AB2EEE8E04015AC12064ED6","conditionTextF":"E5AD4C916AB3EEE8E04015AC12064ED6","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"punica granatum extract","range":0,"lowerlimit":0.0,"upperlimit":0.1,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E35BC078508F3CEBE04015AC12060AB9","registryConditionIdentE":"E35BC078508E3CEBE04015AC12060AB9","externalIdentifier":"E35BC078508B3CEBE04015AC12060AB9","conditionTextE":"E35BC078508E3CEBE04015AC12060AB9","conditionTextF":"E35BC078508F3CEBE04015AC12060AB9","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"Fragrance","range":0,"lowerlimit":0.3,"upperlimit":1.0,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E35BC0771CA63CEBE04015AC12060AB9","registryConditionIdentE":"E35BC0771CA53CEBE04015AC12060AB9","externalIdentifier":"E35BC0771CA23CEBE04015AC12060AB9","conditionTextE":"E35BC0771CA53CEBE04015AC12060AB9","conditionTextF":"E35BC0771CA63CEBE04015AC12060AB9","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"camellia sinensis leaf extract","range":0,"lowerlimit":0.0,"upperlimit":0.1,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E35BC077E8633CEBE04015AC12060AB9","registryConditionIdentE":"E35BC077E8623CEBE04015AC12060AB9","externalIdentifier":"E35BC077E85F3CEBE04015AC12060AB9","conditionTextE":"E35BC077E8623CEBE04015AC12060AB9","conditionTextF":"E35BC077E8633CEBE04015AC12060AB9","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"cetearyl alcohol","range":0,"lowerlimit":1.0,"upperlimit":3.0,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E35BC077350E3CEBE04015AC12060AB9","registryConditionIdentE":"E35BC077350D3CEBE04015AC12060AB9","externalIdentifier":"E35BC077350A3CEBE04015AC12060AB9","conditionTextE":"E35BC077350D3CEBE04015AC12060AB9","conditionTextF":"E35BC077350E3CEBE04015AC12060AB9","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"aloe barbadensis leaf juice","range":0,"lowerlimit":0.0,"upperlimit":0.1,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E35BC077E4C23CEBE04015AC12060AB9","registryConditionIdentE":"E35BC077E4C13CEBE04015AC12060AB9","externalIdentifier":"E35BC077E4BE3CEBE04015AC12060AB9","conditionTextE":"E35BC077E4C13CEBE04015AC12060AB9","conditionTextF":"E35BC077E4C23CEBE04015AC12060AB9","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"panthenol","range":0,"lowerlimit":0.0,"upperlimit":0.1,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E5A27E321AA42741E04015AC120676E1","registryConditionIdentE":"E5A27E321AA32741E04015AC120676E1","externalIdentifier":"E35BC076DC413CEBE04015AC12060AB9","conditionTextE":"E5A27E321AA32741E04015AC120676E1","conditionTextF":"E5A27E321AA42741E04015AC120676E1","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"retinyl palmitate","range":0,"lowerlimit":0.0,"upperlimit":0.1,"mayContain":1,"lkpIngredientValidationId":520056,"registryConditionIdentF":"FE787D0D552DAA1CE04015AC120678C0","registryConditionIdentE":"FE787D0D552CAA1CE04015AC120678C0","externalIdentifier":"E35BC07915503CEBE04015AC12060AB9","conditionTextE":"FE787D0D552CAA1CE04015AC120678C0","conditionTextF":"FE787D0D552DAA1CE04015AC120678C0","lkpIngredientValidationIdStr":"Restricted"},{"ingredientName":"dmdm hydantoin","range":0,"lowerlimit":0.3,"upperlimit":1.0,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E35BC0773B1E3CEBE04015AC12060AB9","registryConditionIdentE":"E35BC0773B1D3CEBE04015AC12060AB9","externalIdentifier":"E35BC0773B1A3CEBE04015AC12060AB9","conditionTextE":"E35BC0773B1D3CEBE04015AC12060AB9","conditionTextF":"E35BC0773B1E3CEBE04015AC12060AB9","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"beeswax","range":0,"lowerlimit":0.3,"upperlimit":1.0,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E5AD2FE487BE566AE04015AC1206461D","registryConditionIdentE":"E5AD2FE487BD566AE04015AC1206461D","externalIdentifier":"E35BC0799FB93CEBE04015AC12060AB9","conditionTextE":"E5AD2FE487BD566AE04015AC1206461D","conditionTextF":"E5AD2FE487BE566AE04015AC1206461D","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"glyceryl stearate","range":0,"lowerlimit":1.0,"upperlimit":3.0,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E5AD45599B7A6D74E04015AC12064C7E","registryConditionIdentE":"E5AD45599B796D74E04015AC12064C7E","externalIdentifier":"E35BC0772A553CEBE04015AC12060AB9","conditionTextE":"E5AD45599B796D74E04015AC12064C7E","conditionTextF":"E5AD45599B7A6D74E04015AC12064C7E","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"polysorbate 20","range":0,"lowerlimit":0.3,"upperlimit":1.0,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E35BC0772FD63CEBE04015AC12060AB9","registryConditionIdentE":"E35BC0772FD53CEBE04015AC12060AB9","externalIdentifier":"E35BC0772FD23CEBE04015AC12060AB9","conditionTextE":"E35BC0772FD53CEBE04015AC12060AB9","conditionTextF":"E35BC0772FD63CEBE04015AC12060AB9","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"ascorbic acid","range":0,"lowerlimit":0.0,"upperlimit":0.1,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E5A26192F3162D7EE04015AC12066E4C","registryConditionIdentE":"E5A26192F3152D7EE04015AC12066E4C","externalIdentifier":"E35BC076D72F3CEBE04015AC12060AB9","conditionTextE":"E5A26192F3152D7EE04015AC12066E4C","conditionTextF":"E5A26192F3162D7EE04015AC12066E4C","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"niacinamide","range":0,"lowerlimit":0.0,"upperlimit":0.1,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E5A2B7C56BCC90D3E04015AC12060860","registryConditionIdentE":"E5A2B7C56BCB90D3E04015AC12060860","externalIdentifier":"E35BC076EB233CEBE04015AC12060AB9","conditionTextE":"E5A2B7C56BCB90D3E04015AC12060860","conditionTextF":"E5A2B7C56BCC90D3E04015AC12060860","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"peg-40 hydrogenated castor oil","range":0,"lowerlimit":0.3,"upperlimit":1.0,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E35BC0773C563CEBE04015AC12060AB9","registryConditionIdentE":"E35BC0773C553CEBE04015AC12060AB9","externalIdentifier":"E35BC0773C523CEBE04015AC12060AB9","conditionTextE":"E35BC0773C553CEBE04015AC12060AB9","conditionTextF":"E35BC0773C563CEBE04015AC12060AB9","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"glycerin","range":0,"lowerlimit":3.0,"upperlimit":10.0,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"02D10B777F499607E05015AC12062E96","registryConditionIdentE":"02D10B777F489607E05015AC12062E96","externalIdentifier":"E35BC07912833CEBE04015AC12060AB9","conditionTextE":"02D10B777F489607E05015AC12062E96","conditionTextF":"02D10B777F499607E05015AC12062E96","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"morinda citrifolia fruit extract","range":0,"lowerlimit":0.0,"upperlimit":0.1,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E35BC0786F303CEBE04015AC12060AB9","registryConditionIdentE":"E35BC0786F2F3CEBE04015AC12060AB9","externalIdentifier":"E35BC0786F2C3CEBE04015AC12060AB9","conditionTextE":"E35BC0786F2F3CEBE04015AC12060AB9","conditionTextF":"E35BC0786F303CEBE04015AC12060AB9","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"hydrolyzed wheat protein","range":0,"lowerlimit":0.0,"upperlimit":0.1,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E35BC07740263CEBE04015AC12060AB9","registryConditionIdentE":"E35BC07740253CEBE04015AC12060AB9","externalIdentifier":"E35BC07740223CEBE04015AC12060AB9","conditionTextE":"E35BC07740253CEBE04015AC12060AB9","conditionTextF":"E35BC07740263CEBE04015AC12060AB9","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"isopropyl palmitate","range":0,"lowerlimit":3.0,"upperlimit":10.0,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E5A2B7C56BA690D3E04015AC12060860","registryConditionIdentE":"E5A2B7C56BA590D3E04015AC12060860","externalIdentifier":"E35BC076D9193CEBE04015AC12060AB9","conditionTextE":"E5A2B7C56BA590D3E04015AC12060860","conditionTextF":"E5A2B7C56BA690D3E04015AC12060860","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"aqua","range":0,"lowerlimit":30.0,"upperlimit":100.0,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E59E408AE5058163E04015AC120637E2","registryConditionIdentE":"E59E408AE5048163E04015AC120637E2","externalIdentifier":"E35BC078EEF03CEBE04015AC12060AB9","conditionTextE":"E59E408AE5048163E04015AC120637E2","conditionTextF":"E59E408AE5058163E04015AC120637E2","lkpIngredientValidationIdStr":"Found "},{"ingredientName":"tocopheryl acetate","range":0,"lowerlimit":0.0,"upperlimit":0.1,"mayContain":1,"lkpIngredientValidationId":520057,"registryConditionIdentF":"E35BC0772B743CEBE04015AC12060AB9","registryConditionIdentE":"E35BC0772B733CEBE04015AC12060AB9","externalIdentifier":"E35BC0772B703CEBE04015AC12060AB9","conditionTextE":"E35BC0772B733CEBE04015AC12060AB9","conditionTextF":"E35BC0772B743CEBE04015AC12060AB9","lkpIngredientValidationIdStr":"Found "}]},"documents":{"document":[{"fileName":"artwork lotion raspberry.pdf","lkpInfoResourceTypeId":52020,"infoResourceTitle":"vitabath raspberry vanilla velvet lotion","fileSize":2,"fileDataUrl":"asdfasd"},{"fileName":"artwork lotion pineapple.pdf","lkpInfoResourceTypeId":52020,"infoResourceTitle":"vitabath pinepple sunset lotion","fileSize":2,"fileDataUrl":"dgdf"},{"fileName":"HC Pineapple and Raspberry lotion.pdf","lkpInfoResourceTypeId":52020,"infoResourceTitle":"Cosmetic Notification / DÃ©claration de cosmÃ©tique","fileSize":2,"fileDataUrl":"dd"}]},"totalFileSize":{"size":6}};
		     		var jsonDoc = JSON.parse(JSON.stringify(data), function(key, value) {
		    			 if(key.indexOf("Date") != -1) {
		    			   value = new Date(value);
		    			  }
		    			  else if(key.indexOf("lkp")!=-1 && value!=null)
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
		    			
		    			$scope.loadAreaFormFunctionChkbx($scope["product"].areas,$scope.areaProducts);
		    			$scope.loadAreaFormFunctionChkbx($scope["product"].prdctForms,$scope.formProducts);
		    			$scope.loadAreaFormFunctionChkbx($scope["product"].prdctFunctions,$scope.functionProducts);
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
	     		var jsonDoc = JSON.parse(JSON.stringify(data), function(key, value) {
	    			 if(key.indexOf("Date") != -1) {
	    			   value = new Date(value);
	    			  }
	    			  else if(key.indexOf("lkp")!=-1 && value!=null)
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
	    			$scope.loadAreaFormFunctionChkbx($scope["product"].areas,$scope.areaProducts);
	    			$scope.loadAreaFormFunctionChkbx($scope["product"].prdctForms,$scope.formProducts);
	    			$scope.loadAreaFormFunctionChkbx($scope["product"].prdctFunctions,$scope.functionProducts);
	    			
	    			//This is for the medical mandatory, voluntary and recall forms
//	    			$scope.loadAreaFormFunctionChkbx($scope["product"].areas,$scope.areaProducts);
//	    			$scope.loadAreaFormFunctionChkbx($scope["product"].prdctForms,$scope.formProducts);
//	    			$scope.loadAreaFormFunctionChkbx($scope["product"].prdctFunctions,$scope.functionProducts);
	    				    			
	    			//new
	    			angular.element('#uuid').remove();
	    			
	    			//angular.element('#report_lkpReportTypeId').focus();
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
			  var lkpProductCategoryId=value;
			   angular.forEach(productArray, function(value1, key1) 
				{
				   	if(value1.id==lkpProductCategoryId.toString())
				 	{	
				   	   	value1.isSelected=true;
				 	}
				 });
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
	//$scope.setHiddenSubtypeAndPurpose = function(id, submission)
	$scope.setHiddenValues = function(report, submission)
	{	
		
		//Discontinue
		if(report.lkpReportTypeId=="545625")
		{
			report.lkpPurposeId="545625";
			submission.lkpCaseSubtypeId="51680";			
		}
		//Amendment
		else if(report.lkpReportTypeId=="545622")
		{
			report.lkpPurposeId="545622";
			submission.lkpCaseSubtypeId="51679";			
		}
		//New
		else if(report.lkpReportTypeId=="545626")
		{
			report.lkpPurposeId="545626";
			submission.lkpCaseSubtypeId="51678";
			report.regulatoryIdentifier = "";
		}
		else{
			report.regulatoryIdentifier = "";
			submission.lkpCaseSubtypeId="";
			report.lkpPurposeId="";
		}
	}

	$scope.sameNotifierChange=function(index,submitter,contact)
	{
		if(contact.sameAsNotifier)
		{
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
	
	$scope.$on('ngRepeatFinishedContacts', function(event, args) {
    	// Set focus on the first element of the newly added contact block.
    	// Note: args[0] is the current index ng repeat (contact).
    	
    	// Note if there is only one contact block, don't set focus on its first element
    	// because this block is not added by the "Add" button.
    	if (args[0] != 0) {
    		angular.element("#contact_sameAsNotifier_" + args[0]).focus();
    	}
    });
    //----------------------------END OF CONTACTS---------------------------------------------------------------------------

    //----------------------------START INGREDIENTS---------------------------------------------------------------------------
	
	//ajax error if no connection could be established with the cosmetic ingredient service
	   
    $scope.ajaxIngredientSearchErrorMessage={'errorMessage':''};
    
    $scope.ingredientSearchErrorMessage= [
     {"id": "1", "value": "Error connecting to the cosmetic validation service"},
     {"id": "2", "value": "Please enter an ingredient name"}
    ];
 
    $scope.ingredientSearchErrorMessageF= [
     {"id": "1", "value": "Error connecting to the cosmetic validation service (fr)"},
     {"id": "2", "value": "Please enter an ingredient name (fr)"}
    ];
        
    $scope.ingredients = {};
    
    //NOTE: lkpIngredientValidationId is defaulted to "not validated"  (520068)
    //When the search ingredient button is not selected and the form is submitted this will ensure that lkpIngredientValidationId has a value
    $scope.ingredients.ingredient = [{'lkpIngredientValidationId':'520068', 'mayContain': '0'}];
    
    $scope.addIngredient = function () {
       $scope.ingredients.ingredient.push({'lkpIngredientValidationId':'520068', 'mayContain': '0'});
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
    };
    
    $scope.$on('ngRepeatFinishedIngredients', function(event, args) {
    	// Set focus on the first element of the newly added ingredient block.
    	// Note: args[0] is the current index ng repeat (ingredient).
    	
    	// Note if there is only one ingredient block, don't set focus on its first element
    	// because this block is not added by the "Add" button.
    	if (args[0] != 0) {
    		angular.element("#ingredient_ingredientName_" + args[0]).focus();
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
		 $.ajax({
			 url: 'http://localhost:20170/cosmetic/api/v1/substance/findSubstance',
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
        var conditionText="";
        var lkpIngredientValidationIds;
		if(language=='en')
		{
			conditionText = data.conditions.cosTextEn;
			lkpIngredientValidationIds=$scope.lkpIngredientValidationIdsE;
		}
		else if(language=="fr")
		{
			conditionText = data.conditions.cosTextFr;
			lkpIngredientValidationIds=$scope.lkpIngredientValidationIdsF;
		}
    	$scope.$apply(function() {    		
    		angular.forEach($scope.ingredients.ingredient, function(value, key) 
    		{
    		    if(key==index)
    		    {	
    		    	//Default value when search ingredient button not clicked and if cosmetic validation service is not available
    		    	var lkpIngredId =lkpIngredientValidationIds[5].lkpId;
    		    	 lkpIngredId = $scope.mapStringToId(data.conditions.type,lkpIngredientValidationIds);
    		    		value.lkpIngredientValidationId=lkpIngredId;
    		    		value.lkpIngredientValidationIdStr=data.conditions.type;
    		    		value.registryConditionIdentE = data.conditions.id;
    		    		value.registryConditionIdentF = data.conditions.id;
    		    		value.conditionTextE=conditionText;
    		    		value.conditionTextF=conditionText;
    		    		value.externalIdentifier = data.id;   				    	        
						value.errorMessage="";
    		    }
    		});
    	});    	
    };
    
    $scope.lkpIngredientValidationIdsE=[
                 	 {"id": "1", "lkpId": "520053","name": "Not_found"},                
                 	 {"id": "2", "lkpId": "520054","name": "Unknown"},                
                 	 {"id": "3", "lkpId": "520056","name": "Restricted"}, 
                 	 {"id": "4", "lkpId": "520057","name": "Known"}, 
                 	 {"id": "5", "lkpId": "520055","name": "Prohibited"}, 
                 	 {"id": "6", "lkpId": "520068","name": "validation_service_unavailable"} 
    ];
    
    $scope.lkpIngredientValidationIdsF=[
                     {"id": "1", "lkpId": "520053","name": "Non_Trouvé"},                
                     {"id": "2", "lkpId": "520054","name": "Inconnu"},                
                     {"id": "3", "lkpId": "520056","name": "Restreint"}, 
                     {"id": "4", "lkpId": "520057","name": "Connu"}, 
                     {"id": "5", "lkpId": "520055","name": "Interdit"}, 
                     {"id": "6", "lkpId": "520068","name": "service_non_disponible"} 
    ];
    
    //Map the current text value to the id
    $scope.mapStringToId = function (valueStr,lkpIngredientValidationIds)
    {
    	var lkpIdVal;
    	 angular.forEach(lkpIngredientValidationIds, function(value, key) 
    		 		{
    		 	if(valueStr!=null && valueStr!=undefined)
    		 	{
    		 		    if(value.name.toUpperCase() == valueStr.toUpperCase())    		 		    	
    		 		    {	
    		 		    	lkpIdVal=value.lkpId;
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
	$scope.deleteOtherProductMsg="other product name";
	$scope.deleteContactMsg="contact";
	$scope.deleteIngredientMsg="ingredient";
	
	$scope.deleteOtherProductMsgF="autre nom";
	$scope.deleteContactMsgF="personne-ressource";
	$scope.deleteIngredientMsgF="ingredient";	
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
		 {'text':'Liquid Non-Oily','id':'519061', 'isSelected':false},
		 {'text':'Liquid Oil','id':'519060', 'isSelected':false},
		 {'text':'Liquid Suspension','id':'519062', 'isSelected':false},
		 {'text':'Semi-solid Cream','id':'519063', 'isSelected':false},		
		 {'text':'Semi-solid Gel','id':'519064', 'isSelected':false},
		 {'text':'Semi-solid Lotion','id':'519065', 'isSelected':false},
		 {'text':'Semi-solid Ointment/Balm','id':'519066', 'isSelected':false},		 
		 {'text':'Solid Granules','id':'519067', 'isSelected':false},
		 {'text':'Solid Powder - Loose','id':'519068', 'isSelected':false},
		 {'text':'Solid Powder - Pressed','id':'519069', 'isSelected':false},
		 {'text':'Solid-Cake','id':'519070', 'isSelected':false},
		 {'text':'kit- see guide','id':'519071', 'isSelected':false}];		
			
    //Note the values in this array are stored in a alphabetical order based on french values
	$scope.formProductsF=[
		 {'text':'Aérosol','id':'519058', 'isSelected':false},
		 {'text':'Barre - solide','id':'519070', 'isSelected':false},
		 {'text':'Crème semi-solide','id':'519063', 'isSelected':false},
		 {'text':'Gel semi-solide','id':'519064', 'isSelected':false},
		 {'text':'Granules solides','id':'519067', 'isSelected':false},
		 {'text':'Huile','id':'519060', 'isSelected':false},
		 {'text':'Liquide non huileux','id':'519061', 'isSelected':false},
		 {'text':'Lotion semi-solide','id':'519065', 'isSelected':false},	
		 {'text':'Mousse','id':'519059', 'isSelected':false},
		 {'text':'Onguent ou baume semi-solide','id':'519066', 'isSelected':false},
		 {'text':'Poudre solide - libre','id':'519068', 'isSelected':false},
		 {'text':'Poudre solide - pressée','id':'519069', 'isSelected':false},
		 {'text':'Suspension liquide','id':'519062', 'isSelected':false},
		 {'text':'Trousse - Consultez le guide','id':'519071', 'isSelected':false}];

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
		 {'text':'Exofoliant-Chemical','id':'518087', 'isSelected':false},
		 {'text':'Exofoliant-Mechanical','id':'518088', 'isSelected':false},
		 {'text':'Fragrance Product','id':'518097','isSelected':false},
		 {'text':'Hair Colour - Permanent','id':'518080', 'isSelected':false},
		 {'text':'Hair Colour - Temporary','id':'518081', 'isSelected':false},
		 {'text':'Hair Removal After-Care','id':'518089', 'isSelected':false},
		 {'text':'Lubricant (non-spermicidal, not for use with condoms)','id':'518090', 'isSelected':false},
		 {'text':'Make-Up (non-permanent)','id':'518091', 'isSelected':false},
		 {'text':'Make-Up (permanent)/Tattoo Ink','id':'518092', 'isSelected':false},
		 {'text':'Make-Up Remover','id':'518093', 'isSelected':false},
		 {'text':'Massage Product','id':'518094', 'isSelected':false},
		 {'text':'Moisturizer','id':'518095', 'isSelected':false},
		 {'text':'Mouth Wash','id':'518096', 'isSelected':false},
		 {'text':'Polish','id':'518098', 'isSelected':false},
		 {'text':'Polish Remover','id':'518099', 'isSelected':false},
		 {'text':'Shampoo','id':'519050', 'isSelected':false},
		 {'text':'Shaving Product','id':'519051', 'isSelected':false},
		 {'text':'Straightening, Waving and Curling Products (permanent/semi-permanent)','id':'519052', 'isSelected':false},
		 {'text':'Styling Product','id':'519053', 'isSelected':false},
		 {'text':'Sunless Tanning Product (non-SPF)','id':'519054', 'isSelected':false},
		 {'text':'Toothpaste - Non-Fluorinated','id':'519056', 'isSelected':false},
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
	   {'text':'Dissolvant de vernis','id':'518099', 'isSelected':false},
	   {'text':'Douche vaginale','id':'518085', 'isSelected':false},	 
	   {'text':'Exfoliant - chimique','id':'518087', 'isSelected':false},
	   {'text':'Exfoliant - mécanique','id':'518088', 'isSelected':false},
	   {'text':'Hydratant','id':'518095', 'isSelected':false},
	   {'text':'Lubrifiant (sans spermicide, ne pas \n utiliser avec un préservatif)','id':'518090', 'isSelected':false},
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
	   {'text':"Rafraîchisseur d'haleine",'id':'518078', 'isSelected':false},
	   {'text':'Revitalisant','id':'518083', 'isSelected':false},
	   {'text':'Rince-bouche','id':'518096', 'isSelected':false},
	   {'text':'Shampooing','id':'519050', 'isSelected':false},
	   {'text':'Soins après épilation','id':'518089', 'isSelected':false},
	   {'text':'Vernis','id':'518098', 'isSelected':false}];
    //----------------------------END PRODUC AREA OF APPLICATION, FORM OF PRODUCT, FUNCTION OF PRODUCT----------------------------------------

	//START OF SUBMISSION REPORT AND FORM
	 	$scope.report = {};
	 	
	 	//$scope.report.reportPurposes=[{'lkpPurposeId':'0'}];  	
		//$scope.report.reportPurposes = $scope.reportPurposes[0].lkpPurposeId;	 	
	 	$scope.submission={};
		$scope.form={};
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
       	                 {'section': 'contacts.contact', 'fields': [{'name':'lstCountry'}, {'name':'sameAsNotifier'},
       	                 {'name':'otherCountry'},{'name':'lstProvince'},{'name':'lstState'},{'name':'hiddenProvinceRegion'},{'name':'region'}]},
       	                 {'section': 'ingredients.ingredient', 'fields': [{'name':'lkpIngredientValidationIdStr'},{'name':'range'},{'name':'errorMessage'}]}, 
       	                 {'section': 'form', 'fields': [{'name': 'assignCaseNo'}, {'name': 'submissionNo'},{'name':'formEnvironment'}]},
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
		else if(language="fr")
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
		commonCtrlMethods.updateFormSaveUrl($scope.exportSections,
					$scope.exportExclusions,
					$scope.nameSpace, $scope)
    };
    
    $scope.saveHiddenFieldValues = function()
    {
    var formIdentifier="";   	
   	var language = $("html").attr("lang");
    var languageId;     	 	
     	if (language == "en")
     	{ 
     		languageId = 512051;
     		formIdentifier="CPS-SPC-0007.08";
  	 	} 
     	else
     	{  
     		languageId = 512052;
     		formIdentifier="CPS-SPC-0008.08";
  	 	} 
     $scope.form.formIdentifier=formIdentifier;
   	 $scope.form.formLang=languageId;
   	 $scope.submission.prgrmId=1;
   	 $scope.submission.lkpCaseTypeId=51609;
   	 $scope.submission.subjectDefId=1;
   	 $scope.submission.lkpSubmissionTypeId=52463;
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

    $scope.submitForm = function(event) {

   	 if(!angular.element("#hcform").valid())
     {
    	 angular.element("#hcform").validate();
     }
     else
     {
    	 $scope.exportModel();
  	 }
       	event.preventDefault();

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