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
formApp.directive('onFinishRenderClaim', function ($timeout) {
	return {
		restrict: 'A',
		link: function (scope, element, attr) {
			if (scope.$last === true) {
				$timeout(function () {
					scope.$emit('ngRepeatFinishedClaim', [scope.$index]);
				});
			}
		}
	}
});
formApp.directive('onFinishRenderClaimDocuments', function ($timeout) {
	return {
		restrict: 'A',
		link: function (scope, element, attr) {
			if (scope.$last === true) {
				$timeout(function () {
					scope.$emit('ngRepeatFinishedClaimDocuments', [scope.$index]);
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

//formApp.directive('lowerLimit', function() {
//	return {
//		require: 'ngModel',
//		link: function(scope, ele, attrs, c) {
//			scope.$watch(attrs.ngModel, function() {
//				var thisElementVal = ele.val();
//				if(scope.ingredient.lowerlimit != undefined)
//				{
//					ele.trigger("focus"); 	        	
//					var idStr = ele.attr("id");
//					var upperLimit = idStr.replace("lowerlimit","upperlimit");
//					var range = idStr.replace("lowerlimit","range");
//				}
//			});
//		}
//	}
//});

//formApp.directive('upperLimit', function() {
//	return {
//		require: 'ngModel',
//		link: function(scope, ele, attrs, c) {
//			scope.$watch(attrs.ngModel, function() {
//				var thisElementVal = ele.val();
//				if(scope.ingredient.upperlimit != undefined)
//				{
//					ele.trigger("focus");
//					var idStr = ele.attr("id");
//					var lowerLimit = idStr.replace("upperlimit","lowerlimit");
//					var range = idStr.replace("upperlimit","range");
//				}
//			});
//		}
//	}
//});

formApp.directive('validateRegistryNumber', function() {
	var RegNum_REGEXP = /^[0-9]{1,8}$/;

	return {
		require : '?ngModel',
		link : function(scope, elm, attrs, ctrl) {
			if (ctrl && ctrl.$validators.pattern) {

				// this will overwrite the default AngularJS email validator
				ctrl.$validators.pattern = function(modelValue) {
					return ctrl.$isEmpty(modelValue)
							|| RegNum_REGEXP.test(modelValue);
				};
			}
		}
	};
});
formApp.directive('customAutofocus', function($timeout) {
	  return {
		    restrict: 'A',
		    link: function(scope, element, attrs) {
		    	if( scope.addNewElement != '' && attrs['id'].startsWith(scope.addNewElement)){
			        $timeout(function() {
			            element[0].focus();
			         }, 0);
		    	}
		      }
		    };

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
	$scope.isSubmitProcessing = false;
	var mapLstNo =commonCtrlMethods.retrieveCaseNoAndSubmissionNo();
	$scope.caseNoTemp=mapLstNo["caseNo"];
	$scope.formIdTemp=mapLstNo["formId"];
	$scope.language = $( "html" ).attr("lang");
	$scope.addNewElement = '';
	$scope.alertCloseBtn = $scope.language == 'fr' ? "D'accord" : 'Ok';
	$scope.alertCloseBtnDesc =  $scope.language == 'fr' ? 'Fermer la boîte de dialogue' : 'Close dialog box';

	//initial claimRegistryId
	$scope.claimRegistryId = 'claimRegistry_' + $scope.$id++;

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
					if(Object.prototype.toString.call(newDate) == "[object Date]"){
						if(isNaN(newDate.getTime())){
							var convertedDate = value['year'] + '-' + (value['month']-1) + '-' + value['day'];
							value = convertedDate;
						} else {
							var convertedDate = newDate.getUTCFullYear() + '-' + (newDate.getUTCMonth()+1) + '-' + newDate.getUTCDate();
							value=convertedDate;
						}
					}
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
				return value;
			});//end of parse
			for (var name in jsonDoc) {
				if(jsonDoc.hasOwnProperty(name)) {
					$scope[name] = jsonDoc[name];
				}
			}//end of for
			$scope['submitter'].lstCountry = $scope.submitter.country;
			$scope['agent'].lstCountry = $scope.agent.country;
			if($scope.submitter.country == 'Canada'){
				$scope['submitter'].lstProvince = $scope.submitter.provinceRegion;
			} else if ($scope.submitter.country == 'United States' || $scope.submitter.country == 'États-Unis'){
				$scope['submitter'].lstState = $scope.submitter.provinceRegion;
			} else {
				$scope['submitter'].lstCountry = $scope.language == 'fr' ? 'Autre' : 'Other' ;
				$scope['submitter'].otherCountry = $scope.submitter.country ;
				$scope['submitter'].region = $scope.submitter.provinceRegion;
			}
			if($scope.agent.country == 'Canada'){
				$scope['agent'].lstProvince = $scope.agent.provinceRegion;
			} else if ($scope.agent.country == 'United States' || $scope.agent.country == 'États-Unis'){
				$scope['agent'].lstState = $scope.agent.provinceRegion;
			} else {
				$scope['agent'].lstCountry = $scope.language == 'fr' ? 'Autre' : 'Other' ;
				$scope['agent'].otherCountry = $scope.agent.country ;
				$scope['agent'].region = $scope.agent.provinceRegion;
			}
			validateMaxDate('maxDate',$scope.language);
		}).then(function(){
			angular.element('#uuid').remove();
			$scope.isAutoFill=false;
			angular.element('#submitterType').focus();
			$scope.claims.claim.forEach( function(item, index){
				if(item.product.ecoLoss){
					$('#claim_ecoGain_'+index).removeAttr('required');
					$('label[for="claim_ecoGain_' + index + '"]').removeClass('required');
					$('label[for="claim_ecoGain_' + index + '"]').find('strong').remove();
					$('#claim_ecoGainFinancial_'+index).removeAttr('required');
					$('label[for="claim_ecoGainFinancial_' + index + '"]').removeClass('required');
					$('label[for="claim_ecoGainFinancial_' + index + '"]').find('strong').remove();
					$('#claim_ecoGainYears_'+index).removeAttr('required');
					$('label[for="claim_ecoGainYears_' + index + '"]').removeClass('required');
					$('label[for="claim_ecoGainYears_' + index + '"]').find('strong').remove();
				} else {
					$('#claim_ecoLoss_'+index).removeAttr('required');
					$('label[for="claim_ecoLoss_' + index + '"]').removeClass('required');
					$('label[for="claim_ecoLoss_' + index + '"]').find('strong').remove();
					$('#claim_ecoLossFinancial_'+index).removeAttr('required');
					$('label[for="claim_ecoLossFinancial_' + index + '"]').removeClass('required');
					$('label[for="claim_ecoLossFinancial_' + index + '"]').find('strong').remove();
					$('#claim_ecoGainYears_'+index).removeAttr('required');
					$('label[for="claim_ecoLossYears_' + index + '"]').removeClass('required');
					$('label[for="claim_ecoLossYears_' + index + '"]').find('strong').remove();
				}
				if(item.product.isGreaterLoss && item.product.isGreaterLoss == 0){
					item.product.isGreaterLoss = null;
				}
				$scope.$apply();
			});
		});

	}//end of if
	
	$scope.fixCountryProvince = function(){
        if($scope.submitter.country){
    		$scope.submitter['lstCountry'] = null;
        	if($scope.language == 'fr'){
        		$scope.lstCountries.forEach(function(item, index){
        			if(item.id == $scope.submitter.country){
        				$scope.submitter.lstCountry = $scope.lstCountriesF[index].id;
        				$scope.submitter.country = $scope.submitter.lstCountry;
        			}
        		});
            	if(! $scope.submitter.lstCountry){
            		$scope.submitter['lstCountry'] = 'Autre';
            		$scope.submitter.otherCountry = $scope.submitter.country;
            	}
        	} else {
        		$scope.lstCountriesF.forEach(function(item, index){
        			if(item.id == $scope.submitter.country){
        				$scope.submitter.lstCountry = $scope.lstCountries[index].id;
        				$scope.submitter.country = $scope.submitter.lstCountry;
        			}
        		});
            	if(! $scope.submitter.lstCountry){
            		$scope.submitter['lstCountry'] = 'Other';
            		$scope.submitter.otherCountry = $scope.submitter.country;
            	}
        	}
        } 
        if($scope.agent.country){
    		$scope.agent['lstCountry'] = null;
        	if($scope.language == 'fr'){
        		$scope.lstCountries.forEach(function(item, index){
        			if(item.id == $scope.agent.country){
        				$scope.agent.lstCountry = $scope.lstCountriesF[index].id;
        				$scope.agent.country = $scope.agent.lstCountry;
        			}
        		});
            	if(! $scope.agent.lstCountry){
            		$scope.agent['lstCountry'] = 'Autre';
            		$scope.agent.region = $scope.agent.country;
            	}
        	} else {
        		$scope.lstCountriesF.forEach(function(item, index){
        			if(item.id == $scope.agent.country){
        				$scope.agent.lstCountry = $scope.lstCountries[index].id;
        				$scope.agent.country = $scope.agent.lstCountry;
        			}
        		});
            	if(! $scope.agent.lstCountry){
            		$scope.agent['lstCountry'] = 'Other';
            		$scope.agent.region = $scope.submitter.country;
            	}
        	}
        	$scope.$apply(function(){$scope.agent.lstCountry});
        } 
       if($scope.submitter.provinceRegion){
        	if($scope.language == 'fr'){
        		if($scope.submitter && $scope.submitter.country == 'Canada'){
        			$scope.lstEngFraCa.forEach(function(item, index){
            			if(item.en == $scope.submitter.provinceRegion){
            				$scope.submitter.provinceRegion = $scope.lstEngFraCa[index].fr;
            			}	                                				
        			});
        			if($scope.submitter.provinceRegion){
        				$scope.submitter.lstProvince = $scope.submitter.provinceRegion;
        			}
    	        	$scope.$apply(function(){$scope.submitter.lstProvince});
        		} else if($scope.submitter.country == 'United States' || $scope.submitter.country == 'États-Unis'){
        			$scope.lstEngFraUS.forEach(function(item, index){
            			if(item.en == $scope.submitter.provinceRegion){
            				$scope.submitter.provinceRegion = $scope.lstEngFraUS[index].fr;
            			}	                                				
        			});
        			if($scope.submitter.provinceRegion){
        				$scope.submitter.lstState = $scope.submitter.provinceRegion;
        			}
    	        	$scope.$apply(function(){$scope.submitter.lstState});
        		} else {
        			$scope.submitter.region = $scope.submitter.provinceRegion;
        		}
        	} else {
        		if($scope.submitter.country == 'Canada'){
        			$scope.lstEngFraCa.forEach(function(item, index){
            			if(item.fr == $scope.submitter.provinceRegion){
            				$scope.submitter.provinceRegion = $scope.lstEngFraCa[index].en;
            			}	                                				
        			});
        			if($scope.submitter.provinceRegion){
        				$scope.submitter.lstProvince = $scope.submitter.provinceRegion;
        			}
        		} else if($scope.submitter && ($scope.submitter.country == 'United States' || $scope.submitter.country == 'États-Unis')){
        			$scope.lstEngFraUS.forEach(function(item, index){
            			if(item.fr == $scope.submitter.provinceRegion){
            				$scope.submitter.provinceRegion = $scope.lstEngFraUS[index].en;
            			}	                                				
        			});
        			if($scope.submitter.provinceRegion){
        				$scope.submitter.lstState = $scope.submitter.provinceRegion;
        			}
    	        	$scope.$apply(function(){$scope.submitter.lstState});
        		} else {
        			$scope.submitter.region = $scope.submitter.provinceRegion;
        		}
        	}
        }
       if($scope.agent.provinceRegion){
       	if($scope.language == 'fr'){
    		if($scope.agent && $scope.agent.country == 'Canada'){
    			$scope.lstEngFraCa.forEach(function(item, index){
        			if(item.en == $scope.agent.provinceRegion){
        				$scope.agent.provinceRegion = $scope.lstEngFraCa[index].fr;
        			}	                                				
    			});
    			if($scope.agent.provinceRegion){
    				$scope.agent.lstProvince = $scope.agent.provinceRegion;
    			}
	        	$scope.$apply(function(){$scope.agent.lstProvince});
    		} else if($scope.agent && ($scope.agent.country == 'United States' || $scope.agent.country == 'États-Unis')){
    			$scope.lstEngFraUS.forEach(function(item, index){
        			if(item.en == $scope.agent.provinceRegion){
        				$scope.agent.provinceRegion = $scope.lstEngFraUS[index].fr;
        			}	                                				
    			});
    			if($scope.agent.provinceRegion){
    				$scope.agent.lstState = $scope.agent.provinceRegion;
    			}
	        	$scope.$apply(function(){$scope.agent.lstState});
    		} else {
    			$scope.agent.region = $scope.agent.provinceRegion;
    		}
       	} else {
    		if($scope.agent && $scope.agent.country == 'Canada'){
    			$scope.lstEngFraCa.forEach(function(item, index){
        			if(item.fr == $scope.agent.provinceRegion){
        				$scope.agent.provinceRegion = $scope.lstEngFraCa[index].en;
        			}	                                				
    			});
    			if($scope.agent.provinceRegion){
    				$scope.agent.lstProvince = $scope.agent.provinceRegion;
    			}
	        	$scope.$apply(function(){$scope.agent.lstProvince});
    		} else if($scope.agent && ($scope.agent.country == 'United States' || $scope.agent.country == 'États-Unis')){
    			$scope.lstEngFraUS.forEach(function(item, index){
        			if(item.fr == $scope.agent.provinceRegion){
        				$scope.agent.provinceRegion = $scope.lstEngFraUS[index].en;
        			}	                                				
    			});
    			if($scope.agent.provinceRegion){
    				$scope.agent.lstState = $scope.agent.provinceRegion;
    			}
	        	$scope.$apply(function(){$scope.agent.lstState});
    		} else {
    			$scope.agent.region = $scope.agent.provinceRegion;
    		}

       	}
       }
	}

	$scope.$on('$locationChangeStart', function( event ) {			
		var answer = confirm("Are you sure you want to leave this page?")		

		if (!answer) {
			event.preventDefault();
		}
	});
	$scope.initialValidate = function(event, className){
		validateRegNum(className, 'Invalid Format(ex.00026547)');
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


	//----------------------------START OF DOCUMENTS---------------------------------------------------------------------------
	//Note: the scope messages were passed in as parameters and not just commonCtrlMessages from commonCtrl.js because currently,
	//the messages are properly set based on language.  
	$scope.storeDocument = function (files) {
		$scope.skipTo ='';
		$scope.claimIndex = -1;
		commonCtrlMethods.storeDocument(files,$scope.filesRejected,$scope.fileSuccessMessage,
			$scope.fileCheckingError,$scope.duplicationMsg,$scope.fileExtensionList,$scope.mimeTypeNotAcceptMsg,$scope.totalFileSize,
			$scope.singleFileSizeMaxExceedMsg,$scope.totalFileSizeMaxExceedMsg,$scope.fileUploadSuccessMsg,$scope.fileNameLengthExceedMsg,
			$scope.documents.document,commonCtrlMethods,$scope);
	};
	$scope.checkDocumentFiles = function (){
		if( $scope.documents.document.length < 1){
			return true;
		}
		return false;
	}		
	$scope.storeClaimDocument = function (event) {
		$scope.skipTo = '';
		files = event.target.files;
		var temp = event.currentTarget.id.split('_');
		var index = temp[3];
		$scope.claimIndex = index;
		if(!$scope.claimFilesRejected[index]){
			$scope.claimFilesRejected[index] = [{'filename':''}];
		}
		if(! $scope.claimFileSuccessMessage[index]){
			$scope.claimFileSuccessMessage[index] = {'successMessage':''};
		}
		if(! $scope.claimFileCheckingError[index]){
			$scope.claimFileCheckingError[index] = [{'errorMessage':''}];
		}
		commonCtrlMethods.storeDocument(files,$scope.claimFilesRejected[index],$scope.claimFileSuccessMessage[index],
			$scope.claimFileCheckingError[index],$scope.claimDuplicationMsg,$scope.fileExtensionList,$scope.mimeTypeNotAcceptMsg,$scope.totalFileSize,
			$scope.singleFileSizeMaxExceedMsg,$scope.totalFileSizeMaxExceedMsg,$scope.claimFileUploadSuccessMsg,$scope.fileNameLengthExceedMsg,
			$scope.claims.claim[index].documents.document,commonCtrlMethods,$scope);
		$scope.$apply();
	};
	$scope.checkClaimDocumentFiles = function (index){
		if( $scope.claims.claim[index].documents.document.length < 1){
			return true;
		}
		return false;
	}
	$scope.documentLoadOk = function () {
		if($scope.skipTo != ''){
			$timeout(function(){$('#'+$scope.skipTo).focus()}, 200 );
		}
		console.log('document is ok');
	}
			
	// Start: handle adding/removing documents  
	$scope.fileCheckingError=[{'errorMessage':''}];
	$scope.fileSuccessMessage={'successMessage':''};
	$scope.totalFileSize={'size':0};
	$scope.filesRejected=[{'filename':''}];
	
	$scope.claimFileCheckingError=[[{'errorMessage':''}]];
	$scope.claimFileSuccessMessage=[{'successMessage':''}];
	$scope.claimFilesRejected=[[{'filename':''}]];

	$scope.documents={};
	$scope.documents.document=[];
	$scope.deleteDocument = function(index,selectedfileSize){
		commonCtrlMethods.deleteDocument(index,$scope,$timeout,
			$scope.fileCheckingError,$scope.filesRejected,$scope.fileSuccessMessage,
			$scope.totalFileSize,$scope.documents.document,
			$scope.documents.document[index].fileSize,$scope.totalFileSizeMaxExceedMsg,
	'document_fileName');
	};
	$scope.deleteClaimDocument = function(index,pIdx, selectedfileSize){
		commonCtrlMethods.deleteDocument(index,$scope,$timeout,
			$scope.fileCheckingError,$scope.filesRejected,$scope.fileSuccessMessage,
			$scope.totalFileSize,$scope.claims.claim[pIdx].documents.document,
			$scope.claims.claim[pIdx].documents.document[index].fileSize,$scope.totalFileSizeMaxExceedMsg,
	'document_fileName_claim_'+pIdx);
	};
	$scope.deleteAllDocuments = function(){
		commonCtrlMethods.deleteAllDocuments($scope.documents.document,$scope.totalFileSize,
			$scope.fileCheckingError,$scope.filesRejected,$scope.fileSuccessMessage,
	'form_formIdentifierDisplay');
	};
	$scope.deleteAllClaimDocuments = function(index){
		commonCtrlMethods.deleteAllDocuments($scope.claims.claim[index].documents.document,$scope.totalFileSize,
			$scope.fileCheckingError,$scope.filesRejected,$scope.fileSuccessMessage,
	'form_formIdentifierDisplay');
	};
	$scope.showHideLabel = function(concentration, parentId, id) {
		if(parentId && parentId == null){
			return true;
		}
		var tempLow = $scope.claims.claim[parentId].product.ingredients.ingredient[id].lowerlimit; 
		var temp = $scope.claims.claim[parentId].product.ingredients.ingredient[id].nominallimit; 
		var tempUp = $scope.claims.claim[parentId].product.ingredients.ingredient[id].upperlimit;
		if(concentration == 'lower' || concentration == 'upper'){
		    if ( !isNaN(temp) && angular.isNumber(temp) && temp != 0) {
		    	$scope.claims.claim[parentId].product.ingredients.ingredient[id].lowerlimit = '';
		    	$scope.claims.claim[parentId].product.ingredients.ingredient[id].upperlimit = '';
		        return false;
		    }
	        return true; 
		} else {
			if ( !isNaN(tempLow) && angular.isNumber(tempLow) || !isNaN(tempUp) && angular.isNumber(tempUp)){
				$scope.claims.claim[parentId].product.ingredients.ingredient[id].nominallimit = '';
				return false;
			}
			return true;
		}
	};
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
				$scope.addNewElement = 'otherProduct_name_';
				$scope.claims.claim[index].product.otherProducts.otherProduct.push({});
			};
			$scope.messageTextBeginning = $scope.language == 'fr' ? "Êtes-vous certain de vouloir enlever les renseignements pour" : "Are you sure you want to remove ";
			$scope.deleteClaimMsg = $scope.language == 'fr' ? "Demande" : "Claim"
			$scope.component = '';
			$scope.componentIdx = '';
			$scope.componentPIdx = '';
			$scope.deleteComponentTitle = '';
			$scope.deleteComponentMsg = '';
			$scope.deleteComponent = function(component, index, pIndex){
				$scope.component = component;
				$scope.componentIdx = index;
				$scope.componentPIdx = pIndex;
				//console.log("delete:" + component + " index:" + index + " parent index:" + pIndex);
				if('otherProduct' == component){
					$scope.deleteComponentTitle = $scope.language == 'fr' ? $scope.deleteOtherProductMsgF : $scope.deleteOtherProductMsg ; 
					$scope.deleteComponentMsg = $scope.messageTextBeginning + " " + $scope.deleteComponentTitle + " " + (index + 1) + '?';
				} else if ('ingredient' == component){
					$scope.deleteComponentTitle = $scope.language == 'fr' ? $scope.deleteIngredientMsgF : $scope.deleteIngredientMsg ; 
					$scope.deleteComponentMsg = $scope.messageTextBeginning + " " + $scope.deleteComponentTitle + " " + (index + 1) + '?';
				} else if ('claim' == component){
					$scope.deleteComponentTitle = $scope.language == 'fr' ? $scope.deleteClaimMsg : $scope.deleteClaimMsg ; 
					$scope.deleteComponentMsg = $scope.messageTextBeginning + " " + $scope.deleteComponentTitle + " " + (index + 1) + '?';
				} else if ('claimDocument' == component){
					$scope.deleteComponentTitle = $scope.language == 'fr' ? 'Demande Document ' : 'Claim Document' ; 
					$scope.deleteComponentMsg = $scope.messageTextBeginning + " " + $scope.deleteComponentTitle + " " + (index + 1) + '?';
				} else if ('allClaimDocuments' == component){
					$scope.deleteComponentTitle = $scope.language == 'fr' ? 'Demande Documents ' : 'Claim Documents' ; 
					$scope.deleteComponentMsg = $scope.messageTextBeginning + " " + $scope.deleteComponentTitle + '?';
				} else if ('document' == component){
					$scope.deleteComponentTitle = 'Document' ; 
					$scope.deleteComponentMsg = $scope.messageTextBeginning + " " + $scope.deleteComponentTitle + " " + (index + 1) + '?';
				} else if ('allDocuments' == component){
					$scope.deleteComponentTitle = 'Documents' ; 
					$scope.deleteComponentMsg = $scope.messageTextBeginning + " " + $scope.deleteComponentTitle + '?';
				} else if ('contact' == component){
					$scope.deleteComponentTitle = 'Contact' ; 
					$scope.deleteComponentMsg = $scope.messageTextBeginning + " " + $scope.deleteComponentTitle + '?';
				}
//				$('#mid-screen').trigger('open.wb-overlay');
				wb.doc.trigger( "open.wb-lbx", [ [ { src: "#mid-screen", type: "inline"} ],true ]);
			}
			$scope.confirmDelComponent = function(){
//				console.log("confirmed delete:" + $scope.component + " index:" + $scope.componentIdx + " parent index:" + $scope.componentPIdx);
				if('otherProduct' == $scope.component ){
					$scope.deleteOtherProduct($scope.componentIdx, $scope.componentPIdx);
					if($scope.componentIdx === $scope.claims.claim[$scope.componentPIdx].product.otherProducts.otherProduct.length){
						$scope.skipTo = 'otherProduct_addAnotherName_' + $scope.componentPIdx;
					} else {
						$scope.skipTo = 'otherProduct_name_' + $scope.componentPIdx + '_' + $scope.componentIdx;
					}
					focusOnElement($scope.skipTo);
				} else if ('ingredient' == $scope.component){
					$scope.deleteIngredient($scope.componentIdx, $scope.componentPIdx);
					if($scope.componentIdx === $scope.claims.claim[$scope.componentPIdx].product.ingredients.ingredient.length){
						$scope.skipTo = 'ingredient_addIngredient_' + $scope.componentPIdx;
					} else {
						$scope.skipTo = 'ingredients_ingredient_' + $scope.componentPIdx + '_' + $scope.componentIdx + '_0';
					}
					focusOnElement($scope.skipTo);
				} else if ('claim' == $scope.component){
					$scope.deleteClaim($scope.componentIdx);
					if($scope.componentIdx === $scope.claims.claim.length){
						$scope.skipTo = 'claim_addClaim';
					} else {
						$scope.skipTo = 'claim_Type_' + $scope.componentPIdx;
					}
					focusOnElement($scope.skipTo);
				} else if ('claimDocument' == $scope.component){
					$scope.deleteClaimDocument($scope.componentIdx,$scope.componentPIdx, 0);
					if($scope.componentIdx === $scope.claims.claim[$scope.componentPIdx].documents.document.length){
						$scope.skipTo = 'product_productBrandName_' + $scope.componentPIdx;
					} else {
						$scope.skipTo = 'document_documentType_' + $scope.componentPIdx + '_' + $scope.componentIdx;
					}
					focusOnElement($scope.skipTo);
				} else if ('document' == $scope.component){
					$scope.deleteDocument($scope.componentIdx, 0);
					if($scope.componentIdx === $scope.documents.document.length){
						$scope.skipTo = 'claim_1';
					} else {
						$scope.skipTo = 'document_documentType_' + $scope.componentPIdx;
					}
					focusOnElement($scope.skipTo);
				} else if ('allClaimDocuments' == $scope.component){
					$scope.deleteAllClaimDocuments($scope.componentIdx);
					focusOnElement('product_productBrandName_' + $scope.componentPIdx);
				} else if ('allDocuments' == $scope.component){
					$scope.deleteAllDocuments();
					focusOnElement('claim_1');
				} else if ('contact' == $scope.component){
					$scope.deleteContact($scope.componentIdx);
				}
			}
			$scope.deleteOtherProduct = function (index, parentIndex) {
				$scope.claims.claim[parentIndex].product.otherProducts.otherProduct.splice(index, 1);

				var currentSize = $scope.claims.claim[parentIndex].product.otherProducts.otherProduct.length;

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
			$scope.deleteContact = function(index){
				if($scope.claims.claim[$scope.componentPIdx].contacts.contact[index]){
					$scope.claims.claim[$scope.componentPIdx].contacts.contact.splice(index,1);
				}
			}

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
//			$scope.contacts = {};
//			$scope.contacts.contact = [];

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
			$scope.$on('ngRepeatFinishedClaim', function(event, args) {
				if (args[0] != 0) {
					if(!$scope.isAutoFill)
					{
						validateClaimDocType();
					}
				}
			});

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

			//NOTE: lkpIngredientValidationId is defaulted to "not validated"  (520068)
			//When the search ingredient button is not selected and the form is submitted this will ensure that lkpIngredientValidationId has a value
			//$scope.ingredients.ingredient = [{'lkpIngredientValidationId':'520068', 'mayContain': '0'}];

			$scope.addIngredient = function (index) {
				$scope.addNewElement = "ingredients_ingredient_";
				$scope.claims.claim[index].product.ingredients.ingredient.push({});
			};

			$scope.deleteIngredient = function (index, parentIndex) {
				$scope.claims.claim[parentIndex].product.ingredients.ingredient.splice(index, 1);

				var currentSize = $scope.claims.claim[parentIndex].product.ingredients.ingredient.length;

				// Set focus to the first element of the next ingredient block.
				// If there is no next block, set focus on the "Add ingredient" button.
				if (index == currentSize) {
					angular.element("#ingredient_addIngredient").focus();
				} else {
					$timeout(function () {
						angular.element("#ingredient_ingredientName_" + index).focus();
					});
				}
				$scope.updateLowerUpperConcentration(parentIndex);
			};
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
				map['language']=$scope.language;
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
				if($scope.language=="en")
				{
					errorMsg=$scope.ingredientSearchErrorMessage[0].value;
				}
				else if($scope.language=="fr")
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
			$scope.deleteOtherProductMsg="Other Product Identifier";
			$scope.deleteContactMsg="Contact";
			$scope.deleteIngredientMsg="Ingredient";

			$scope.deleteOtherProductMsgF="Autres identifiants de produit";
			$scope.deleteContactMsgF="la personne-ressource";
			$scope.deleteIngredientMsgF="l'ingrédient";	
			$scope.isMobile = $(window).width() > 440 ? false : true;
			//END OF CONFIRM BOX MESSAGES
			
			$scope.fileNameMsgLbl_cmn = $scope.language == 'fr' ? "Joindre un ou plusieurs documents courants":"Attach one or many common documents";
			$scope.fileNameMsgLbl_claim = $scope.language == 'fr' ? "Joindre un ou plusieurs documents spécifiques à la demande de dérogation":"Attach one or many claim documents";

			//----------------------------START PRODUCT AREA OF APPLICATION, FORM OF PRODUCT, FUNCTION OF PRODUCT--------------------------

			//Note the values in this array are stored in a alphabetical order based on english values
			$scope.formProducts=[
				{'text':'Aerosol','id':'519058', 'isSelected':false},
				{'text':'Gas','id':'604850', 'isSelected':false},
				{'text':'Gas under pressure','id':'655950', 'isSelected':false},
				{'text':'Liquid','id':'606900', 'isSelected':false},
				{'text':'Solid','id':'642901', 'isSelected':false},
				{'text':'Other','id':'642900', 'isSelected':false}
				];	

			//Note the values in this array are stored in a alphabetical order based on french values
			$scope.formProductsF=[
				{'text':'Aérosol','id':'519058', 'isSelected':false},
				{'text':'Gaz','id':'604850', 'isSelected':false},
				{'text':'Gaz sous pression','id':'655950', 'isSelected':false},
				{'text':'Liquide','id':'606900', 'isSelected':false},
				{'text':'Solide','id':'642901', 'isSelected':false},
				{'text':'Autre','id':'642900', 'isSelected':false}
				];

			//Note the values in this array are stored in a alphabetical order based on english values
			$scope.functionProducts=[
				{'text':'Additive','id':'641905', 'isSelected':false},
				{'text':'Adhesive','id':'518073', 'isSelected':false},
				{'text':'Brake fluid','id':'641906', 'isSelected':false},
				{'text':'Catalyst','id':'641907', 'isSelected':false},
				{'text':'Cleaner','id':'641908', 'isSelected':false},	  
				{'text':'Construction','id':'641909', 'isSelected':false},
				{'text':'Corrosion inhibitor','id':'641910', 'isSelected':false},
				{'text':'Defoamer','id':'641911', 'isSelected':false},
				{'text':'Deodorizer','id':'641912', 'isSelected':false},
				{'text':'Descaling agent','id':'641913', 'isSelected':false},		 
				{'text':'Extraction agent','id':'641914', 'isSelected':false},
				{'text':'Feedstock','id':'641915', 'isSelected':false},
				{'text':'Fertilizer','id':'641916', 'isSelected':false},
				{'text':'Fuel','id':'641917', 'isSelected':false},
				{'text':'Heavy oil diluent','id':'641918', 'isSelected':false},
				{'text':'Insulation','id':'641919', 'isSelected':false},
				{'text':'Lubricant','id':'641920', 'isSelected':false},
				{'text':'Metalworking fluid','id':'641921', 'isSelected':false},
				{'text':'Painting or Coating','id':'641922', 'isSelected':false},
				{'text':'Plasticizer','id':'641923', 'isSelected':false},
				{'text':'Plating agent','id':'641924', 'isSelected':false},
				{'text':'Polish','id':'641925', 'isSelected':false},
				{'text':'Reagent','id':'641926', 'isSelected':false},
				{'text':'Refrigerant','id':'641927', 'isSelected':false},
				{'text':'Sanitizer','id':'641928', 'isSelected':false},
				{'text':'Sealant','id':'641929', 'isSelected':false},
				{'text':'Surfactant','id':'641930', 'isSelected':false},
				{'text':'Viscosifier','id':'641931', 'isSelected':false},
				{'text':'Waste Stream','id':'641932', 'isSelected':false},
				{'text':'Water treatment','id':'641933', 'isSelected':false},
				{'text':'Other','id':'641934', 'isSelected':false}];

			//Note the values in this array are stored in a alphabetical order based on french values
			$scope.functionProductsF=[
				{'text':'Additif','id':'641905', 'isSelected':false},
				{'text':'Adhésif','id':'518073', 'isSelected':false},
				{'text':'Liquide de frein','id':'641906', 'isSelected':false},
				{'text':'Catalyseur','id':'641907', 'isSelected':false},
				{'text':'Nettoyeur','id':'641908', 'isSelected':false},
				{'text':'Construction','id':'641909', 'isSelected':false},
				{'text':'Inhibiteur de corrosion','id':'641910', 'isSelected':false},
				{'text':'Antimousse','id':'641911', 'isSelected':false},
				{'text':'Désodorisant','id':'641912', 'isSelected':false},
				{'text':'Agent de détartrage','id':'641913', 'isSelected':false},
				{'text':"Agent d'extraction",'id':'641914', 'isSelected':false},
				{'text':'Matière première','id':'641915', 'isSelected':false},
				{'text':'Engrais','id':'641916', 'isSelected':false},	 
				{'text':'Carburant','id':'641917', 'isSelected':false},
				{'text':"Diluant d'huile lourde",'id':'641918', 'isSelected':false},
				{'text':'Isolation','id':'641919', 'isSelected':false},
				{'text':'Lubrifiant','id':'641920', 'isSelected':false},
				{'text':'Fluide de travail des métaux','id':'641921', 'isSelected':false},
				{'text':'Peinture ou revêtement','id':'641922', 'isSelected':false},
				{'text':'Plastifiant','id':'641923', 'isSelected':false},
				{'text':'Agent de placage','id':'641924', 'isSelected':false},
				{'text':'Polissant','id':'641925', 'isSelected':false},
				{'text':'Réactif','id':'641926', 'isSelected':false},	                 		
				{'text':'Réfrigérant','id':'641927', 'isSelected':false},
				{'text':'Désinfectant','id':'641928', 'isSelected':false},
				{'text':'Scellant','id':'641929', 'isSelected':false},
				{'text':'Surfactant','id':'641930', 'isSelected':false},
				{'text':'Viscosifiant','id':'641931', 'isSelected':false},
				{'text':'Flux de déchets','id':'641932', 'isSelected':false},
				{'text':"Traitement de l'eau",'id':'641933', 'isSelected':false},
				{'text':'Autre','id':'641934', 'isSelected':false}];
			//----------------------------END PRODUC AREA OF APPLICATION, FORM OF PRODUCT, FUNCTION OF PRODUCT----------------------------------------

			//START OF SUBMISSION REPORT AND FORM
			$scope.report = {};
			var whbmToday = new Date();
			whbmToday = whbmToday.toISOString().split('T')[0];
			$scope.submission={'totalClaims':1,'totalOriginal':0,'totalRefile':0,'totalFee':0, signatureDate: whbmToday};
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
			$scope.populateClaimContactProperty= function (value, valueTo, index, parent_index) {
				$scope.claims.claim[parent_index].contacts.contact[index][valueTo] = value;
			};
			$scope.populateCounty= function (lstCountry, otherCountry, hiddenCountry) {
				commonCtrlMethods.populateCounty(lstCountry, otherCountry, hiddenCountry, $scope);
			};    
			$scope.populateClaimCounty= function (lstCountry, otherCountry, hiddenCountry, index, parent_index) {
				$scope.claims.claim[parent_index].contacts.contact[index][lstCountry] = '';
				$scope.claims.claim[parent_index].contacts.contact[index][otherCountry] = '';
				$scope.claims.claim[parent_index].contacts.contact[index][hiddenCountry] = '';
			};    
			$scope.resetCountryRelatedFields= function (otherCountry, lstProvince, lstState, region, hiddenProvinceRegion) {
				commonCtrlMethods.resetCountryRelatedFields(otherCountry, lstProvince, lstState, region, hiddenProvinceRegion, $scope);
			};	
			$scope.resetClaimContactCountryRelatedFields= function (otherCountry, lstProvince, lstState, region, hiddenProvinceRegion, index, parent_index) {
				$scope.claims.claim[parent_index].contacts.contact[index][otherCountry] = '';
				$scope.claims.claim[parent_index].contacts.contact[index][lstProvince] = '';
				$scope.claims.claim[parent_index].contacts.contact[index][lstState] = '';
				$scope.claims.claim[parent_index].contacts.contact[index][region] = '';
				$scope.claims.claim[parent_index].contacts.contact[index][hiddenProvinceRegion] = '';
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
				{'id': '618900', 'name':'Authorization - Third Party'},
				{'id': '52023', 'name':'Correspondence'},
				{'id': '618905', 'name':'Cover Letter'},
				{'id': '618910', 'name':'Declaration'},
				{'id': '52089', 'name':'Other Documents'}
				];

			$scope.lstDocumentTypesF= [
				{'id': '618900', 'name':'Autorisation de tiers'},
				{'id': '52023', 'name':'Correspondance'},
				{'id': '618905', 'name':'Lettre de motivation'},
				{'id': '618910', 'name':'Déclaration'},
				{'id': '52089', 'name':'Autres documents'}
				];

/*			$scope.lstClaimDocumentTypes= [
				{'id': '641901', 'name':'Component Safety Data Sheet Bilingual'},
				{'id': '641902', 'name':'Component Safety Data Sheet English'},
				{'id': '641903', 'name':'Component Safety Data Sheet French'},
				{'id': '594902', 'name':'Confidential business information substantiation'},
				{'id': '52030', 'name':'Evidence of Safety'},
				{'id': '52060', 'name':'Label - Marketplace'},
				{'id': '52061', 'name':'Label - Text'},
				{'id': '52089', 'name':'Other Documents'},
				{'id': '611852', 'name':'Physical Chemistry'},
				{'id': '618916', 'name':'Product Safety Data Sheet Bilingual'},
				{'id': '618917', 'name':'Product Safety Data Sheet English'},
				{'id': '618918', 'name':'Product Safety Data Sheet French'},
				{'id': '52069', 'name':'Product Specifications'},
				{'id': '594911', 'name':'Toxicological study'}
				];

			$scope.lstClaimDocumentTypesF= [
				{'id': '641901', 'name':'Fiche de données de sécurité du composant bilingue'},
				{'id': '641902', 'name':'Fiche de données de sécurité du composant anglais'},
				{'id': '641903', 'name':'Fiche de données de sécurité du composant français'},
				{'id': '594902', 'name':'Justification des informations commerciales confidentielles'},
				{'id': '52030', 'name':"Preuve d'innocuité"},
				{'id': '52060', 'name':'Étiquette - Marché'},
				{'id': '52061', 'name':'Étiquette - Texte'},
				{'id': '52089', 'name':'Autres documents'},
				{'id': '611852', 'name':'Chimie physique'},
				{'id': '618916', 'name':'Fiche de données de sécurité du produit bilingue'},
				{'id': '618917', 'name':'Fiche de données de sécurité du produit anglais'},
				{'id': '618918', 'name':'Fiche de données de sécurité du produit français'},
				{'id': '52069', 'name':'Spécifications du produit'},
				{'id': '594911', 'name':'Étude toxicologique'}
				];
*/				
/*			$scope.lstClaimDocumentTypes1 = [
		         {"id": "700001", "name": "Claim for Exemption"},
		         {"id": "700002", "name": "Inspection"}
			];
		
			$scope.lstClaimDocumentTypes1F = [
		         {"id": "700001", "name": "Demande de dérogation"},
		         {"id": "700002", "name": "Inspection"}
			];
*/		
			$scope.lstClaimDocumentTypes = [
				{"id": "700004", "name": "Component SDS (Bilingual)"},
				{"id": "700005", "name": "Component SDS (English)"},
				{"id": "700006", "name": "Component SDS (French)"},
				{"id": "700009", "name": "Label - Amended HPR (Bilingual)"},
				{"id": "700010", "name": "Label - Amended HPR (English)"},
				{"id": "700011", "name": "Label - Amended HPR (French)"},
				{"id": "700012", "name": "Label - Former HPR (Bilingual)"},
				{"id": "700013", "name": "Label - Former HPR (English)"},
				{"id": "700014", "name": "Label - Former HPR (French)"},
				{"id": "700015", "name": "Other Documents"},
				{"id": "700016", "name": "Product Composition"},
				{"id": "700017", "name": "Product SDS - Amended HPR (Bilingual)"},
				{"id": "700018", "name": "Product SDS - Amended HPR (English)"},
				{"id": "700019", "name": "Product SDS - Amended HPR (French)"},
				{"id": "700020", "name": "Product SDS - Former HPR (Bilingual)"},
				{"id": "700021", "name": "Product SDS - Former HPR (English)"},
				{"id": "700022", "name": "Product SDS - Former HPR (French)"},
				{"id": "700023", "name": "Toxicological Information"}
			];
		
			$scope.lstClaimDocumentTypesF = [
				{"id": "700015", "name": "Autres documents"},
				{"id": "700016", "name": "Composition du produit"},
				{"id": "700009", "name": "Étiquette - RPD modifié (bilingue)"},
				{"id": "700010", "name": "Étiquette - RPD modifié (anglais)"},
				{"id": "700011", "name": "Étiquette - RPD modifié (français)"},
				{"id": "700012", "name": "Étiquette - Version antérieure du RPD (bilingue)"},
				{"id": "700013", "name": "Étiquette - Version antérieure du RPD (anglais)"},
				{"id": "700014", "name": "Étiquette - Version antérieure du RPD (français)"},
				{"id": "700004", "name": "FDS du composant (bilingue)"},
				{"id": "700005", "name": "FDS du composant (anglais)"},
				{"id": "700006", "name": "FDS du composant (français)"},
				{"id": "700017", "name": "FDS du produit - RPD modifié (bilingue)"},
				{"id": "700018", "name": "FDS du produit - RPD modifié (anglais)"},
				{"id": "700019", "name": "FDS du produit - RPD modifié (français)"},
				{"id": "700020", "name": "FDS du produit - Version antérieure du RPD (bilingue)"},
				{"id": "700021", "name": "FDS du produit - Version antérieure du RPD (anglais)"}, 
				{"id": "700022", "name": "FDS du produit - Version antérieure du RPD (français)"},
				{"id": "700023", "name": "Information toxicologique"}
			];
/*			$scope.lstDocumentTypesWHMBInspection = [
				{"id": "700025", "name": "Complaint"},
				{"id": "700026", "name": "Component SDS (Bilingual)"},
				{"id": "700027", "name": "Component SDS (English)"},
				{"id": "700028", "name": "Component SDS (French)"},
				{"id": "700029", "name": "Correspondence"},
				{"id": "700030", "name": "HPA Form - 2.1.1 – Compliance Verification Referral"},
				{"id": "700031", "name": "HPA Form - 3.1.1 – Internal HPA Inspection Report"},
				{"id": "700032", "name": "HPA Form - 3.2.1 – Receipt for Samples"},
				{"id": "700033", "name": "HPA Form - 3.3.1 – Notice of Inspection Letter"},
				{"id": "700034", "name": "HPA Form - 5.1.1 – HPA Inspection Results Letter"},
				{"id": "700035", "name": "HPA Form - 5.1.2 – Request for Information Related to an Inspection"},
				{"id": "700036", "name": "HPA Form - 5.1.3 – Completion of a Satisfactory HPA Inspection Letter"},
				{"id": "700037", "name": "HPA Form - 5.1.4 – Completion of an Unsatisfactory HPA Inspection Letter"},
				{"id": "700038", "name": "HPA Form - 5.1.5 – HPA Inspection Closing Letter"},
				{"id": "700039", "name": "HPA Form - 6.1.1 – Voluntary Consent for Destruction"},
				{"id": "700040", "name": "HPA Form - 6.2.1 – Notice of Seizure"},
				{"id": "700041", "name": "HPA Form - 6.2.2 – Under Seizure Tag"},
				{"id": "700042", "name": "HPA Form - 6.2.3 – Notice of Release"},
				{"id": "700043", "name": "HPA Form - 6.3.1 – Voluntary Forfeiture"},
				{"id": "700044", "name": "HPA Form - 6.3.2 – Destruction of Thing Seized"},
				{"id": "700045", "name": "HPA Form - 8.1.1 – Recommending a Ministerial Order under the HPA"},
				{"id": "700046", "name": "Label - Amended HPR (Bilingual)"},
				{"id": "700047", "name": "Label - Amended HPR (English)"},
				{"id": "700048", "name": "Label - Amended HPR (French)"},
				{"id": "700049", "name": "Label - Former HPR (Bilingual)"},
				{"id": "701000", "name": "Label - Former HPR (English)"},
				{"id": "701001", "name": "Label - Former HPR (French)"},
				{"id": "701002", "name": "Letter - HPR Classification Review Letter"},
				{"id": "701003", "name": "Letter – Warning Letter"},
				{"id": "701004", "name": "Other Documents"},
				{"id": "701005", "name": "Product Composition"},
				{"id": "701006", "name": "Product SDS - Amended HPR (Bilingual)"},
				{"id": "701007", "name": "Product SDS - Amended HPR (English)"},
				{"id": "701008", "name": "Product SDS - Amended HPR (French)"},
				{"id": "701009", "name": "Product SDS - Former HPR (Bilingual)"},
				{"id": "701010", "name": "Product SDS - Former HPR (English)"},
				{"id": "701011", "name": "Product SDS - Former HPR (French)"}
			];
		
			$scope.lstDocumentTypesWHMBInspectionF = [
				{"id": "701004", "name": "Autres documents"},
				{"id": "701005", "name": "Composition du produit"},
				{"id": "700029", "name": "Correspondance"},
				{"id": "700046", "name": "Étiquette - RPD modifié (bilingue)"},
				{"id": "700047", "name": "Étiquette - RPD modifié (anglais)"},
				{"id": "700048", "name": "Étiquette - RPD modifié (français)"},
				{"id": "700049", "name": "Étiquette - Version antérieure du RPD (bilingue)"},
				{"id": "701000", "name": "Étiquette - Version antérieure du RPD (anglais)"},
				{"id": "701001", "name": "Étiquette - Version antérieure du RPD (français)"},
				{"id": "700026", "name": "FDS du composant (bilingue)"},
				{"id": "700027", "name": "FDS du composant (anglais)"},
				{"id": "700028", "name": "FDS du composant (français)"},
				{"id": "701006", "name": "FDS du produit - RPD modifié (bilingue)"},
				{"id": "701007", "name": "FDS du produit - RPD modifié (anglais)"},
				{"id": "701008", "name": "FDS du produit - RPD modifié (français)"},
				{"id": "701009", "name": "FDS du produit - Version antérieure du RPD (bilingue)"},
				{"id": "701010", "name": "FDS du produit - Version antérieure du RPD (anglais)"},
				{"id": "701011", "name": "FDS du produit - Version antérieure du RPD (français)"},
				{"id": "700030", "name": "Formulaire LPD - 2.1.1 – Demande de vérification de la conformité"},
				{"id": "700031", "name": "Formulaire LPD - 3.1.1 – Rapport d'inspection menée en vertu de la LPD interne"},
				{"id": "700032", "name": "Formulaire LPD - 3.2.1 – Reçu d'échantillon"},
				{"id": "700033", "name": "Formulaire LPD - 3.3.1 – Lettre d'avis d'inspection"},
				{"id": "700034", "name": "Formulaire LPD - 5.1.1 – Lettre des résultats d'inspection menée en vertu de la LPD"},
				{"id": "700035", "name": "Formulaire LPD - 5.1.2 – Demande de renseignements concernant une inspection"},
				{"id": "700036", "name": "Formulaire LPD - 5.1.3 – Lettre de réalisation d'une inspection satisfaisante en menée vertu de la LPD"},
				{"id": "700037", "name": "Formulaire LPD - 5.1.4 – Lettre de réalisation d'une inspection insatisfaisante menée en vertu de la LPD"},
				{"id": "700038", "name": "Formulaire LPD - 5.1.5 – Lettre de clôture d'une inspection menée en vertu de la LPD"},
				{"id": "700039", "name": "Formulaire LPD - 6.1.1 – Consentement volontaire à la destruction"},
				{"id": "700040", "name": "Formulaire LPD - 6.2.1 – Avis de saisie"},
				{"id": "700041", "name": "Formulaire LPD - 6.2.2 – Bordereau de saisie"},
				{"id": "700042", "name": "Formulaire LPD - 6.2.3 – Avis de mainlevée de saisie"},
				{"id": "700043", "name": "Formulaire LPD - 6.3.1 – Confiscation sur consentement"},
				{"id": "700044", "name": "Formulaire LPD - 6.3.2 – Destruction d'une chose saisie"},
				{"id": "700045", "name": "Formulaire LPD - 8.1.1 – Recommandation d'un ordre ministériel en vertu de la LPD"},
				{"id": "701003", "name": "Lettre d’avertissement"},
				{"id": "701002", "name": "Lettre de l'examen de la classification selon le RPD"},
				{"id": "700025", "name": "Plainte"}
			];
*/
			//WHMB form new IDs
			$scope.lstSubmitterType=[
				{"id": "574752", "name": "Employer"},
				{"id": "574751", "name": "Supplier"}
				];
			$scope.lstSubmitterTypeF=[
				{"id": "574752", "name": "Employeur"},
				{"id": "574751", "name": "Fournisseur"}
				];

			$scope.lstYesNo=[
				{"id": "1501", "name": "Yes"},
				{"id": "1502", "name": "No"}
				];
			$scope.lstYesNoF=[
				{"id": "1501", "name": "Oui"},
				{"id": "1502", "name": "Non"}
				];
			//????
			$scope.lstSubmitterAgent=[
				{"id": "51764", "name": "Agent"}
				];

			$scope.lstExemptionSubject=[
			   {"id": "594854", "contactType":0, "name": "Supplier or Employer: Chemical identity of a material or substance, or an ingredient of a hazardous product"},                
			   {"id": "594855", "contactType":0, "name": "Supplier or Employer: Concentration of an ingredient of a hazardous product"},
			   {"id": "594858", "contactType":0, "name": "Supplier or Employer: Name of a toxicological study that identifies a material or substance, or an ingredient of a hazardous product"},
			   {"id": "594856", "contactType":574752, "name": "Employer only: The product identifier, being its chemical name, common name, generic name, trade-name or brand name as reported below"},
			   {"id": "601865", "contactType":574752, "name": "Employer only: Information other than the product identifier that constitutes a means of identification"},
			   {"id": "594857", "contactType":574752, "name": "Employer only: Information that could be used to identify a supplier of a hazardous product"}
			   ]; 
		   $scope.lstExemptionSubjectF=[
			   {"id": "594854", "contactType":0, "name": "Fournisseur ou employeur: Dénomination chimique qui identifie une matière ou une substance, ou un ingrédient d’un produit dangereux"},                
			   {"id": "594855", "contactType":0, "name": "Fournisseur ou employeur: Concentration d'un ingrédient d'un produit dangereux"},
			   {"id": "594858", "contactType":0, "name": "Fournisseur ou employeur: Nom d’une étude toxicologique qui identifie une matière ou une substance, ou un ingrédient d’un produit dangereux"},
			   {"id": "594856", "contactType":574752, "name": "Employeur uniquement: L’identificateur du produit, c’est-à-dire la marque, la dénomination chimique ou l’appellation courante, commerciale ou générique d’un produit telle qu’indiquée ci-dessous"},
			   {"id": "601865", "contactType":574752, "name": "Employeur uniquement: Informations autres que l'identificateur de produit constituant un moyen d'identification"},
			   {"id": "594857", "contactType":574752, "name": "Employeur uniquement:  Informations pouvant être utilisées pour identifier le fournisseur d'un produit dangereux"}
			   ];

		   $scope.lstIngConditionE = [
			 {"id": "0", "name":"notClaimed", "text":"Not claimed"}, 
			 {"id": "1", "name":"chemicalIdentify", "text":"Chemical Name"}, 
			 {"id": "2", "name":"concentration", "text":"Concentration"}, 
			 {"id": "3", "name":"nameOfToxicologicalStudy", "text":"Name of a toxicological study"}
		   ];
		   $scope.lstIngConditionF = [
				 {"id": "0", "name":"notClaimed", "text":"Non réclamé"}, 
				 {"id": "1", "name":"chemicalIdentify", "text":"Identité chimique"}, 
				 {"id": "2", "name":"concentration", "text":"Concentration"}, 
				 {"id": "3", "name":"nameOfToxicologicalStudy", "text":"Nom d'une étude toxicologique"}
			   ];
		   //594896:new, 594897:refile
		   $scope.feeTable = [
			   {'type':'594896','value':[
				   ['1 to 15', 2158.97, 2217.26, 1079.49, 1108.63],
				   ['16 to 25', 479.78, 492.73, 239.89, 246.37],
				   ['26 and above', 239.88, 246.36, 119.94, 123.18]
			   ]},
			   {'type':'594897','value':[
				   ['1 to 15', 1727.18, 1773.81, 863.59, 886.91],
				   ['16 to 25', 383.82, 394.18, 191.91, 197.09],
				   ['26 and above', 191.91, 197.09, 95.96, 98.55]
			   ]}
		   ];
		   $scope.feeTableFr = [
			   {'type':'594896','value':[
				   ['1 à 15', 2158.97, 2217.26, 1079.49, 1108.63],
				   ['16 à 25', 479.78, 492.73, 239.89, 246.37],
				   ['26 et plus', 239.88, 246.36, 119.94, 123.18]
			   ]},
			   {'type':'594897','value':[
				   ['1 à 15', 1727.18, 1773.81, 863.59, 886.91],
				   ['16 à 25', 383.82, 394.18, 191.91, 197.09],
				   ['26 et plus', 191.91, 197.09, 95.96, 98.55]
			   ]}
		   ];
		    $scope.lstRange=[
		        {"id": "1", "name": "1 = 0.1 to 1%", "lower": "0.1", "upper":"1"},                
		        {"id": "2", "name": "2 = 0.5 to 1.5%", "lower": "0.5", "upper":"1.5"},                
		        {"id": "3", "name": "3 = 1 to 5%", "lower": "1", "upper":"5"}, 
		        {"id": "4", "name": "4 = 3 to 7%", "lower": "3", "upper":"7"}, 
		        {"id": "5", "name": "5 = 5 to 10%", "lower": "5","upper":"10"}, 
		        {"id": "6", "name": "6 = 7 to 13%", "lower": "7","upper":"13"}, 
		        {"id": "7", "name": "7 = 10 to 30%", "lower": "10","upper":"30"}, 
		        {"id": "7", "name": "7 = 15 to 40%", "lower": "15","upper":"40"}, 
		        {"id": "7", "name": "7 = 30 to 60%", "lower": "30","upper":"60"}, 
		        {"id": "7", "name": "7 = 45 to 70%", "lower": "45","upper":"70"}, 
		        {"id": "7", "name": "7 = 60 to 80%", "lower": "60","upper":"80"}, 
		        {"id": "7", "name": "7 = 65 to 85%", "lower": "65","upper":"85"}, 
		        {"id": "7", "name": "7 = 80 to 100%", "lower": "80","upper":"100"} 
		     ];
		    $scope.lstRangeF=[
		        {"id": "1", "name": "1 = 0.1 à 1%", "lower": "0.1", "upper":"1"},                
		        {"id": "2", "name": "2 = 0.5 à 1.5%", "lower": "0.5", "upper":"1.5"},                
		        {"id": "3", "name": "3 = 1 à 5%", "lower": "1", "upper":"5"}, 
		        {"id": "4", "name": "4 = 3 à 7%", "lower": "3", "upper":"7"}, 
		        {"id": "5", "name": "5 = 5 à 10%", "lower": "5","upper":"10"}, 
		        {"id": "6", "name": "6 = 7 à 13%", "lower": "7","upper":"13"}, 
		        {"id": "7", "name": "7 = 10 à 30%", "lower": "10","upper":"30"}, 
		        {"id": "7", "name": "7 = 15 à 40%", "lower": "15","upper":"40"}, 
		        {"id": "7", "name": "7 = 30 à 60%", "lower": "30","upper":"60"}, 
		        {"id": "7", "name": "7 = 45 à 70%", "lower": "45","upper":"70"}, 
		        {"id": "7", "name": "7 = 60 à 80%", "lower": "60","upper":"80"}, 
		        {"id": "7", "name": "7 = 65 à 85%", "lower": "65","upper":"85"}, 
		        {"id": "7", "name": "7 = 80 à 100%", "lower": "80","upper":"100"} 
		     ];
		     		     
		     $scope.lstReporterType= [
		         {"id": "51748", "name": "Distributor"},                
		         {"id": "51749", "name": "Importer"},
		         {"id": "51751", "name": "Manufacturer"},
		         {"id": "51747", "name": "Retailer"}
		      ];
		                          
		      $scope.lstReporterTypeF= [
		         {"id": "51747", "name": "Détaillant"},                
		         {"id": "51748", "name": "Distributeur"},
		         {"id": "51751", "name": "Fabricant"},
		         {"id": "51749", "name": "Importateur"}
		      ];
			$scope.lstPrdctSubstances = [
				{"id": "724001", "name": "Substance"},
				{"id": "724002", "name": "Mixture"}
			];
			$scope.lstPrdctSubstancesF = [
				{"id": "724001", "name": "Substance"},
				{"id": "724002", "name": "Mélange"}
			];
			$scope.lstIngrdntSubstances = [
				{"id": "0", "name": "The substance"},
				{"id": "1", "name": "An impurity, stabilizing solvent or stabilizing additive"}
			];
			$scope.lstIngrdntSubstancesF = [
				{"id": "0", "name": "La substance"},
				{"id": "1", "name": 'La substance, Une impureté, un solvant stabilisant, ou un additif stabilisant'}
			];
			$scope.agent = {};
			$scope.claims = {};
			$scope.addContact = function (claimIdx) {
				if(! $scope.claims.claim[claimIdx].contacts){
					$scope.claims.claim[claimIdx].contacts = {};
					$scope.claims.claim[claimIdx].contacts.contact = [];
				}
				$scope.claims.claim[claimIdx].contacts.contact.push({'address':'','city':'','email':'','organiztionName':'','lstCountry':'','personName':'','postalCode':'','telephoneNumber':''});
			};
			$scope.claims['claim'] = [{'lkpReportTypeId':'', 
										'subjectClaimExemptions':{
											'lkpCaseCategoryId':[]},
											'lkpHPRId':'',
										'product':{
											'industryProductIdentifier':'', 
											'otherProducts':{'otherProduct':[{}]}, 
											'prdctFunctions':{'lkpProductCategoryId':[]}, 
											'prdctForms':{'lkpProductCategoryId':[]}, 
											'ingredients':{
												'ingredient':[{"notClaimed":false, "chemicalIdentify":false,"concentration":false, "nameOfToxicologicalStudy":false,'substanceMixture':''}]},
											'lowerConcentration':0,
											'upperConcentration':0},
										'documents':{'document':[]},
										'documentError':'No Error'
										}];

			$scope.addClaim = function () {
				$scope.claimRegistryId = 'claimRegistry_' + $scope.$id++;

				$scope.claims.claim.push(
						{'lkpReportTypeId':'', 
							'subjectClaimExemptions':{
								'lkpCaseCategoryId':[]},
							'lkpHPRId':'',
							'product':{
								'otherProducts':{'otherProduct':[{}]}, 
								'productDescription':'', 
								'prdctFunctions':{'lkpProductCategoryId':[]}, 
								'prdctForms':{'lkpProductCategoryId':[]}, 
								'ingredients':{
									'ingredient':[{"notClaimed":false, "chemicalIdentify":false,"concentration":false, "nameOfToxicologicalStudy":false,'substanceMixture':''}]},
								'lowerConcentration':0,
								'upperConcentration':0 },
							'documents':{'document':[]},
							'documentError':'No Error'
							}
						);
				$scope.addNewElement = "claim_Type_";
				$scope.claimFileCheckingError.push([{'errorMessage':''}]);
				$scope.claimFileSuccessMessage.push({'successMessage':''});
				$scope.claimFilesRejected.push([{'filename':''}]);
				validateClaimDocType();
			};
			$scope.claimantTypeChange = function() {
				if($scope.submitter.lkpContactContextId == '574751'){
					var tempId = null;
					var idx = null;
					$scope.claims.claim.forEach(function(claim, index){
						tempId = claim.subjectClaimExemptions.lkpCaseCategoryId;
						if( tempId != undefined && tempId != null && Array.isArray(tempId)){
							$scope.lstExemptionSubject.forEach(function(subject, index){
								if ( subject.contactType != 0){
									idx = tempId.indexOf(subject.id);
									if ( idx > -1){
										tempId.splice(idx, 1);
									}
								}
							});
						}
					});
				}
			};
			$scope.deleteClaim = function (index) {
				$scope.claims.claim.splice(index, 1);

				var currentSize = $scope.claims.claim.length;

				// Set focus to the first element of the next other product name block.
				// If there is no next block, set focus on the "Add Claim" button.
				if (index == currentSize) {
					angular.element("#claim_addClaim").focus();
				} else {
					$timeout(function () {
						angular.element("#claim_addClaim_{{$index}}" + index).focus();
					});
				}
				$scope.updateSubmissionValues();
			};
				$scope.updateSubmissionValues = function(){
					$scope.submission.totalClaims = $scope.claims.claim.length;
					$scope.submission.totalOriginal = 0;
					$scope.submission.totalRefile = 0;
					$scope.submission.totalFee = 0;
					for(var i = 0; i < $scope.claims.claim.length; i++){
						if('594896' == $scope.claims.claim[i].lkpReportTypeId){
							$scope.submission.totalOriginal++;
							$scope.claims.claim[i].regulatoryIdentifier = '';
							$scope.claims.claim[i].assignCaseNo = '';
						} else if('594897' == $scope.claims.claim[i].lkpReportTypeId){
							$scope.submission.totalRefile++
							$scope.claims.claim[i].linkedCaseNo = $scope.claims.claim[i].assignCaseNo;
						}
					}
					var scale = 1;
					var level = 0;
					scale = $scope.submission.isSmallBusiness == 1501 ? 4 : 2;
					if($scope.submission.totalOriginal > 15 ){
						$scope.submission.totalFee = $scope.feeTable[0].value[0][scale] * 15;
						if($scope.submission.totalOriginal > 25 ){
							$scope.submission.totalFee += $scope.feeTable[0].value[1][scale] * 10;
							$scope.submission.totalFee += $scope.feeTable[0].value[2][scale] * ($scope.submission.totalOriginal - 25);
						} else {
							$scope.submission.totalFee += $scope.feeTable[0].value[1][scale] * ($scope.submission.totalOriginal - 15);
						}
					} else {
						$scope.submission.totalFee = $scope.feeTable[0].value[0][scale] * $scope.submission.totalOriginal;
					}
					if($scope.submission.totalRefile > 15){
						$scope.submission.totalFee += $scope.feeTable[1].value[0][scale] * 15;
						if($scope.submission.totalRefile > 25){
							$scope.submission.totalFee += $scope.feeTable[1].value[1][scale] * 10;
							$scope.submission.totalFee += $scope.feeTable[1].value[2][scale] * ($scope.submission.totalRefile - 25);
						} else {
							$scope.submission.totalFee += $scope.feeTable[1].value[1][scale] * ($scope.submission.totalRefile - 15);
						}
					} else {
						$scope.submission.totalFee += $scope.feeTable[1].value[0][scale] * $scope.submission.totalRefile
					}
					regErrorMsg = $scope.language == 'fr' ? 'Format non valide (ex, 00026547)' : 'Invalid Format(ex.00026547)';
					validateRegNum('validate-registry-number', regErrorMsg);
				}
				$scope.checkPoint = function(ele, value){
					console.log("check me");
				}
				$scope.substanceMixtureChanged = function(ele, value){
					var strs = $(ele)[0].id.split('_');
					var parentIdx = strs[strs.length-2];
					var index = strs[strs.length-1];
					$scope.claims.claim[parentIdx].product.ingredients.ingredient[index].substanceMixture = value;
				}
				$scope.toggleSingleCheckbox = function(element, value){
					if (value){
						commonCtrlMethods.populateObjectPropertyByValue(true,element, $scope);
					} else {
						commonCtrlMethods.populateObjectPropertyByValue(false,element, $scope);
					}
				}
				$scope.toggleClaimRadio = function(which, element, value){
					var id = jQuery(element).attr('id');
					var index = id.substring(id.lastIndexOf('_')+1);
					var claim = $scope.claims.claim[index];
					claim[which] = value;
				}
		      	$scope.toggleCheckboxes = function (item, index, names) {
		      		var list = $scope.claims.claim[index];
		      		var vars = names.split('.');
		      		if ( vars.length > 0){
		      			vars.forEach( function(child, index) {
		      				if(list[child] == null || typeof(list) == 'undefined' || ( index == vars.length -1 && ! Array.isArray(list[child]))){
		      					temp = [];
		      					if(list[child]){
		      						if(list[child].indexOf(',') > 0){
		      							temps = list[child].split(',');
		      							temps.forEach(function(item,index){
		      								temp.push(item);
		      							});
		      						} else {
			      						temp.push(list[child]);
		      						}
		      					}
		      					list[child] = temp;
		      				}
		      				list = list[child];
		      			});
		      			var idx = list.indexOf(item.id);
		      			if (idx > -1) {
				            list.splice(idx, 1);
				        } else {
					        list.push(item.id);
		      			}
		      		}
		        };
		        $scope.updateLowerUpperConcentration = function(pIdx){
		        	$scope.claims.claim[pIdx].product.lowerConcentration = 0;
		        	$scope.claims.claim[pIdx].product.upperConcentration = 0;
		        	for(var i = 0; i < $scope.claims.claim[pIdx].product.ingredients.ingredient.length; i++){
		        		if($scope.claims.claim[pIdx].product.ingredients.ingredient[i].lowerlimit){
		        			$scope.claims.claim[pIdx].product.lowerConcentration = $scope.claims.claim[pIdx].product.lowerConcentration * 1 + $scope.claims.claim[pIdx].product.ingredients.ingredient[i].lowerlimit * 1;
		        		} else if ($scope.claims.claim[pIdx].product.ingredients.ingredient[i].nominallimit){
		        			$scope.claims.claim[pIdx].product.lowerConcentration = $scope.claims.claim[pIdx].product.lowerConcentration * 1 + $scope.claims.claim[pIdx].product.ingredients.ingredient[i].nominallimit * 1;
		        		}
		        		if($scope.claims.claim[pIdx].product.ingredients.ingredient[i].upperlimit){
		        			$scope.claims.claim[pIdx].product.upperConcentration = $scope.claims.claim[pIdx].product.upperConcentration * 1 + $scope.claims.claim[pIdx].product.ingredients.ingredient[i].upperlimit * 1;
		        		} else if ($scope.claims.claim[pIdx].product.ingredients.ingredient[i].nominallimit){
		        			$scope.claims.claim[pIdx].product.upperConcentration = $scope.claims.claim[pIdx].product.upperConcentration * 1 + $scope.claims.claim[pIdx].product.ingredients.ingredient[i].nominallimit * 1;
		        		}
		        		if($scope.claims.claim[pIdx].product.ingredients.ingredient[i].lowerlimit == null){
		        			$scope.claims.claim[pIdx].product.ingredients.ingredient[i].lowerlimit = '';
		        		}
		        		if($scope.claims.claim[pIdx].product.ingredients.ingredient[i].nominallimit == null){
		        			$scope.claims.claim[pIdx].product.ingredients.ingredient[i].nominallimit = '';
		        		}
		        		if($scope.claims.claim[pIdx].product.ingredients.ingredient[i].upperlimit == null){
		        			$scope.claims.claim[pIdx].product.ingredients.ingredient[i].upperlimit = '';
		        		}
		        	}
		        	$scope.claims.claim[pIdx].product.lowerConcentration = Math.round($scope.claims.claim[pIdx].product.lowerConcentration*10000)/10000;
		        	$scope.claims.claim[pIdx].product.upperConcentration = Math.round($scope.claims.claim[pIdx].product.upperConcentration*10000)/10000;
		        };
		        $scope.checkLowUpperConcentration = function(pIdx, idx){
					var lower = $scope.claims.claim[pIdx].product.ingredients.ingredient[idx].lowerlimit;
					var upper = $scope.claims.claim[pIdx].product.ingredients.ingredient[idx].upperlimit;
					var result = false;
					$scope.lstRange.forEach(function(item){
						if(item['lower'] == lower && item['upper'] == upper){
							result = true;
						}
					})
					return result;
				}
		        $scope.formatRegNum = function (event, index, value){
		        	if(!isNaN(value)){
			        	var temp = 100000000 + value;
			        	$scope.claims.claim[index].regulatoryIdentifier = ("" + temp).substring(temp.length - 8);
		        	}
		        }

//			----------------------------START OF IMPORT/EXPORT FUNCTIONS---------------------------------------------------------------------------
			$scope.exportSections = [
				'form',
				'report',
				'submission',
				'submitter',
				'agent',
				'documents',
				'claims'
				];

			$scope.exportExclusions = [
				{'section': 'submitter', 'fields': [{'name':'lstCountry'},
					{'name':'otherCountry'},{'name':'lstProvince'},{'name':'lstState'},{'name':'hiddenProvinceRegion'},{'name':'region'}]},
				{'section': 'agent', 'fields': [{'name':'lstCountry'},
					{'name':'otherCountry'},{'name':'lstProvince'},{'name':'lstState'},{'name':'hiddenProvinceRegion'},{'name':'region'}]},
				{'section': 'form', 'fields': [{'name': 'instructions'}, {'name': 'assignCaseNo'}, {'name': 'submissionNo'},{'name':'formEnvironment'}]},
				{'section': 'documents.document', 'fields': [{'name': 'fileDataUrl'},{'name':'fileSize'}]},
				{'section': 'claims.claim', 'fields': [{'name': 'documentError'},{'name':'assignCaseNo'}]},
				{'section': 'claims.claim.product', 'fields':[{'name': 'upperConcentration_errorMessage'},{'name':'lowerConcentration_errorMessage'}]},
				{'section': 'claims.claim.documents.document', 'fields': [{'name': 'fileDataUrl'},{'name':'fileSize'}]},
				{'section': 'claims.claim.contacts.contact', 'fields': [{'name': 'lstCountry'},{'name':'lstProvince'},{'name':'lstState'}]}
				];


			$scope.nameSpace="http://www.hc-sc.gc.ca/schema/HPP-PPD-0001.08";    

			$scope.formDataChange = function() {
				$scope.saveHiddenFieldValues();
				commonCtrlMethods.updateFormSaveUrlNOTIEBrowser($scope.exportSections,
						$scope.exportExclusions,
						$scope.nameSpace, $scope)
			};
			$scope.formDataChangeIEBrowserOnly = function() {
				var areaObject;
				var formObject;
				var functionObject;

				if($scope.language=="en")
				{
					areaObject=$scope.areaProducts;
					formObject=$scope.formProducts;
					functionObject=$scope.functionProducts;
					exemptionSubjectListObject=$scope.exemptionSubjectList;    		 
				}
				else if($scope.language=="fr")
				{
					areaObject=$scope.areaProductsF;
					formObject=$scope.formProductsF;
					functionObject=$scope.functionProductsF;
					exemptionSubjectListObject=$scope.exemptionSubjectListF;    		 
				}
				//Check ingredient categories for any checked checkboxes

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
				var languageId;     	 	
				if ($scope.language == "en")
				{ 
					languageId = 512051;
					formIdentifier="HPP-PPD-0001.08";
					instructions = "To View this form please visit https://healthycanadians.gc.ca/apps/radar/HPP-PPD-0001.08.html and go to the final section to load the form.";
				} 
				else
				{  
					languageId = 512052;
					formIdentifier="HPP-PPD-0002.08";
					instructions = "Pour consulter ce formulaire, veuillez visiter https://canadiensensante.gc.ca/apps/radar/HPP-PPD-0002.08.html et allez à la dernière section pour charger le formulaire.";
				} 
				if($scope.submission.isThirdParty == '1501'){
					$scope.agent.lkpContactContextId= '51764';
				} else {
					$scope.agent.lkpContactContextId= '';
				}
				$scope.form.instructions=instructions;
				$scope.form.formIdentifier=formIdentifier;
				$scope.form.formLang=languageId;
				$scope.submission.prgrmId=6;
				$scope.submission.subjectDefId=1;
				$scope.submission.lkpSubmissionTypeId=639904;
				$scope.submission.lkpCaseTypeId=594895;
				$scope.report.lkpPurposeId=545629;
				//Fix for isGreaterLoss is zero cause the problem
				angular.forEach($scope.claims.claim, function(claim, key){
					if( claim.product.isGreaterLoss == 0){
						claim.product.isGreaterLoss = null;
					}
				});
				//Fix lpkContactContextId
				if($scope.submitter.lkpContactContextId){
					var find = false;
					angular.forEach($scope.lstReporterType, function(item){
						find = $scope.submitter.lkpContactContextId == item.id;
						if(find) return;
					});
					if(!find){
						$scope.submitter.lkpContactContextId = null;
					}
				}
				if($scope.agent && $scope.agent.lkpContactContextId){
					var find = false;
					angular.forEach($scope.lstReporterType, function(item){
						find = $scope.agent.lkpContactContextId == item.id;
						if(find) return;
					});
					if(!find){
						$scope.agent.lkpContactContextId = null;
					}
				}
			}

			$scope.importFormData = function() {
				var checkBoxArrays = [];
				commonCtrlMethods.formDataImport($scope,checkBoxArrays);
				validateClaimDocType();
			};

			$scope.clickAlertOk = function(){
				if($scope.skipTo != 0){
					focusOnElement('loadfile');
					angular.forEach($scope.claims.claim,function(claim, key){
						if(claim.product.prdctFunctions){
							var functions = claim.product.prdctFunctions.lkpProductCategoryId;
							var filteredFunctions = [];
							for(var j=0; j<functions && functions.length; j++){
								for(var i = 0; i<$scope.functionProducts.length; i++){
									if($scope.functionProducts[i].id == functions[j]){
										filteredFunctions.push(functions[j]);
									}
								}
							};
							claim.product.prdctFunctions.lkpProductCategoryId = filteredFunctions;
						}
						if(claim.product.prdctForms){
							var forms = claim.product.prdctForms.lkpProductCategoryId;
							var filteredForms = [];
							for(var j=0; j<forms && forms.length; j++){
								for(var i = 0; i<$scope.formProducts.length; i++){
									if($scope.formProducts[i].id == forms[j]){
										filteredForms.push(forms[j]);
									}
								}
							};
							claim.product.prdctForms.lkpProductCategoryId = filteredForms;
						}
					});
				} else {
					focusOnElement('submitterType');
				}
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
				$scope.claims.claim.forEach(function(claim, index){
					if(claim.product.ecoLoss != ''){
						requireDepends($('#claim_ecoLoss_'+index), 'claim_ecoGain_', 'claim_ecoGainFinancial_', 'claim_ecoGainYears_');
					}
					if(claim.product.ecoGain != ''){
						requireDepends($('#claim_ecoGain_'+index), 'claim_ecoLoss_', 'claim_ecoLossFinancial_', 'claim_ecoLossYears_');
					}
				});
				var whbmToday = new Date();
				whbmToday = whbmToday.toISOString().split('T')[0];

				$scope.submission.signatureDate = whbmToday;
			};

			$scope.exportModel = function () {
				$scope.saveHiddenFieldValues();
				var xmlDoc = commonCtrlMethods.submitFormData(
						$scope.exportSections,
						$scope.exportExclusions,
						$scope.nameSpace, $scope, $http);
			};

		    $scope.submitForm = function($event) {
				if(! $scope.submitter.provinceRegion){
					if($scope.submitter.lstCountry == 'Other'){
						$scope.submitter.provinceRegion = $scope.submitter.region
					} else if($scope.submitter.lstCountry == 'Canada'){
						$scope.submitter.provinceRegion = $scope.submitter.lstProvince;
					} else {
						$scope.submitter.provinceRegion = $scope.submitter.lstState;
					}
				}
				if(! $scope.agent.provinceRegion){
					if($scope.agent.lstCountry == 'Other'){
						$scope.agent.provinceRegion = $scope.agent.region
					} else if($scope.agent.lstCountry == 'Canada'){
						$scope.agent.provinceRegion = $scope.submitter.lstProvince;
					} else {
						$scope.agent.provinceRegion = $scope.agent.lstState;
					}
				}
		   	 	$("#hcform").data("validator").settings.submitHandler = function () {
					if($scope.submission.isThirdParty == '1502'){
						$scope.agent = {};
					}
		   	 		$scope.exportModel();
		   	 	};
		    };
		    $scope.IngConditionDisabled = function(p1,p2,p3,name){
		    	var x0 = $scope.claims.claim[p1].product.ingredients.ingredient[p2]['notClaimed'];
		    	var x1 = $scope.claims.claim[p1].product.ingredients.ingredient[p2]['chemicalIdentify'];
		    	var x2 = $scope.claims.claim[p1].product.ingredients.ingredient[p2]['concentration'];
		    	var x3 = $scope.claims.claim[p1].product.ingredients.ingredient[p2]['nameOfToxicologicalStudy'];
		    	if( !x0 && !x1 && !x2 && !x3){
		    		return false;
		    	}
		    	if(name != 'notClaimed' && x0 ){
		    		return true;
		    	} else if(name === 'notClaimed'){
		    		return x1 || x2 || x3;
		    	}
		    };
		    //Check claim document type
		    $scope.validateClaimDocs = function(){
				$scope.claims.claim.forEach(function(c){
					c.documents.document.forEach(function(doc){
						if(doc.lkpInfoResourceTypeId == "618917"){
							c.documentError = "";
							c.documentErrorVal = "618918";
							c.documents.document.forEach(function(d){
								if(d.lkpInfoResourceTypeId == "618918"){
									c.documentError = "No Error";
									$scope.$apply();
								}
							});
						} else if(doc.lkpInfoResourceTypeId == "618918"){
							c.documentError = "";
							c.documentErrorVal = "618917";
							c.documents.document.forEach(function(d){
								if(d.lkpInfoResourceTypeId == "618917"){
									c.documentError = "No Error";
									$scope.$apply();
								}
							});
						}
					})
				});
			}
		    //update the upper and lower limit range values based on  selected value from the range code drop down menu
			$scope.rangeChange = function(ingredient,range, pIdx, idx)
			{
				var ingredientVar = $filter('getIngredientRangeById')($scope.lstRange, range);
				if(ingredientVar!=null)
				{
					ingredient.lowerlimit=parseFloat(ingredientVar.lower);
					ingredient.upperlimit=parseFloat(ingredientVar.upper);
				}
				
			}
}]);
function validateMin100(groupClassName, language) {
	
	var language = $( "html" ).attr("lang");
	var minMsgEn="Invalid upper concentration values. Nominal value is used if upper concentration is blank. The total upper concentration for all the entered ingredients must be >=100%.";
	var minMsgFr="";
	
	var minMsg="";
	
	if(language=="en")
	{	
			minMsg=minMsgEn;
	}
	else if(language=="fr")
	{
			minMsg=minMsgFr;
	}		
	$.validator.addMethod("minValue100", function(value, element) {	
		if(language=="fr")
		{
			valueTmpMin=value.replace(/\,/g,".").replace(/\s+/g, '');
		}
		else if(language=="en")
		{
			valueTmpMin=value.replace(/\,/g,"").replace(/\s+/g, '');
		}
	    return this.optional(element) || valueTmpMin>=100; 
	}, minMsg);
	if(groupClassName=="min_value_100")
	{
		$("." + groupClassName).each(function () {
			$(this).rules('add', {				
				minValue100:true,					
			});
		});
	}
}

function validateSignature(){
	var language = $( "html" ).attr("lang");
	var minMsgEn="Please ensure that the name entered in the Contact Person field in Section 1 matches the name entered in the Signature field in the Declaration section.";
	var minMsgFr="Veuillez vous assurer que le nom saisi dans le champ Personne-ressource de la section 1 correspond au nom saisi dans le champ Signature de la section Déclaration.";
	var isThirdParty = $('#submission_isThirdParty').val();
	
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
        if($('#submission_isThirdParty').val() == '1501'){
        	return $('#agent_personName').val() == value;
        } else {
        	return $('#submitter_personName').val() == value;
        };
	}, minMsg);
	$(".submission_signature").each(function () {
		$(this).rules('add', {				
			matchContact:true,					
		});
	});

}

function validateUpperLimitMin(){
	var language = $( "html" ).attr("lang");
	var MsgEn="Upper limit value must be greater than or equal to lower limit value;";
	var MsgFr="La valeur limite supérieure doit être supérieure ou égale à la valeur limite inférieure;";
	
	var msg = "";

	if(language=="en")
	{	
			msg = MsgEn;
	}
	else if(language=="fr")
	{
			msg = MsgFr;
	}
	$.validator.addMethod("minValue", function(value, element) {
		if(value && !isNaN(parseFloat(value)) && isFinite(value)){
			var id = element.id;
			var suffix = id.substring(id.indexOf('_', id.indexOf('_')+1));
			var lowerValue = $("#ingredient_lowerlimit"+suffix).val();
	        return value/1 >= lowerValue;
		} else {
			return true;
		}
	}, msg);
	$(".upperLimitMinValue").each(function () {
		$(this).rules('add', {				
			minValue:true,					
		});
	});

}

function validateClaimDocType(){
	var language = $( "html" ).attr("lang");
	var MsgEn="The Safety Data Sheet and/or label in English and French – This field is required.";
	var MsgFr="La fiche de données de sécurité et/ou l’étiquette en français et en anglais – Ce champ est obligatoire.";
	var msgLst = {
			'0':{'val':0,'rel':'1,2', 'msgEn':'Component SDS (Bilingual)', 'msgFr':'FDS du composant (bilingue)'},
			'1':{'val':0,'rel':'2', 'msgEn':'Component SDS (French)', 'msgFr':'FDS du composant (français)'},
		    '2':{'val':0,'rel':'1', 'msgEn':'Component SDS (English)', 'msgFr':'FDS du composant (anglais)'},
		    '3':{'val':0,'rel':'4,5', 'msgEn':'Label - Amended HPR (Bilingual)', 'msgFr':'Étiquette - RPD modifié (bilingue)'},
		    '4':{'val':0,'rel':'5', 'msgEn':'Label - Amended HPR (French)', 'msgFr':'Étiquette - RPD modifié (français)'},
		    '5':{'val':0,'rel':'4', 'msgEn':'Label - Amended HPR (English)', 'msgFr':'Étiquette - RPD modifié (anglais)'},
		    '6':{'val':0,'rel':'7,8', 'msgEn':'Label - Former HPR (Bilingual)', 'msgFr':'Étiquette - Version antérieure du RPD (bilingue)'},
		   '7':{'val':0,'rel':'8', 'msgEn':'Label - Former HPR (French)', 'msgFr':'Étiquette - Version antérieure du RPD (français)'},
		   '8':{'val':0,'rel':'7', 'msgEn':'Label - Former HPR (English)', 'msgFr':'Étiquette - Version antérieure du RPD (anglais)'},
		   '11':{'val':0,'rel':'12,13', 'msgEn':'Product SDS - Amended HPR (Bilingual)', 'msgFr':'FDS du produit - RPD modifié (bilingue)'},
		   '12':{'val':0,'rel':'13', 'msgEn':'Product SDS - Amended HPR (French)', 'msgFr':'FDS du produit - RPD modifié (français)'},
		   '13':{'val':0,'rel':'12', 'msgEn':'Product SDS - Amended HPR (English)', 'msgFr':'FDS du produit - RPD modifié (anglais)'},
		   '14':{'val':0,'rel':'15,16', 'msgEn':'Product SDS - Former HPR (Bilingual)', 'msgFr':'FDS du produit - Version antérieure du RPD (bilingue)'},
		   '15':{'val':0,'rel':'16', 'msgEn':'Product SDS - Former HPR (French)', 'msgFr':'FDS du produit - Version antérieure du RPD (français)'},
		   '16':{'val':0,'rel':'15', 'msgEn':'Product SDS - Former HPR (English)', 'msgFr':'FDS du produit - Version antérieure du RPD (anglais)'}
			};
		var msgLstF = {
			'2':{'val':0,'rel':'3,4', 'msgEn':'Component SDS (Bilingual)', 'msgFr':'FDS du composant (bilingue)'},
			'3':{'val':0,'rel':'4', 'msgEn':'Component SDS (French)', 'msgFr':'FDS du composant (français)'},
		    '4':{'val':0,'rel':'3', 'msgEn':'Component SDS (English)', 'msgFr':'FDS du composant (anglais)'},
		    '5':{'val':0,'rel':'6,7', 'msgEn':'Label - Amended HPR (Bilingual)', 'msgFr':'Étiquette - RPD modifié (bilingue)'},
		    '6':{'val':0,'rel':'7', 'msgEn':'Label - Amended HPR (French)', 'msgFr':'Étiquette - RPD modifié (français)'},
		    '7':{'val':0,'rel':'6', 'msgEn':'Label - Amended HPR (English)', 'msgFr':'Étiquette - RPD modifié (anglais)'},
		    '8':{'val':0,'rel':'9,10', 'msgEn':'Label - Former HPR (Bilingual)', 'msgFr':'Étiquette - Version antérieure du RPD (bilingue)'},
		   '9':{'val':0,'rel':'10', 'msgEn':'Label - Former HPR (French)', 'msgFr':'Étiquette - Version antérieure du RPD (français)'},
		   '10':{'val':0,'rel':'9', 'msgEn':'Label - Former HPR (English)', 'msgFr':'Étiquette - Version antérieure du RPD (anglais)'},
		   '11':{'val':0,'rel':'12,13', 'msgEn':'Product SDS - Amended HPR (Bilingual)', 'msgFr':'FDS du produit - RPD modifié (bilingue)'},
		   '12':{'val':0,'rel':'13', 'msgEn':'Product SDS - Amended HPR (French)', 'msgFr':'FDS du produit - RPD modifié (français)'},
		   '13':{'val':0,'rel':'12', 'msgEn':'Product SDS - Amended HPR (English)', 'msgFr':'FDS du produit - RPD modifié (anglais)'},
		   '14':{'val':0,'rel':'15,16', 'msgEn':'Product SDS - Former HPR (Bilingual)', 'msgFr':'FDS du produit - Version antérieure du RPD (bilingue)'},
		   '15':{'val':0,'rel':'16', 'msgEn':'Product SDS - Former HPR (French)', 'msgFr':'FDS du produit - Version antérieure du RPD (français)'},
		   '16':{'val':0,'rel':'15', 'msgEn':'Product SDS - Former HPR (English)', 'msgFr':'FDS du produit - Version antérieure du RPD (anglais)'}
			};

	var msg = "";

	if(language=="en")
	{	
			msg = MsgEn;
	}
	else if(language=="fr")
	{
			msg = MsgFr;
	}
	$.validator.addMethod("missedDocType", function(value, element) {
		var id = element.id;
		var temps = id.split('_');
		var i = 0;
		var prefix_docId = 'document_documentType_' + temps[2] + '_';
		var check_doc_618917 = 0;
		var check_doc_618918 = 0;
		var doc_ele;
		angular.forEach(msgLst, function(item){
			item.val = 0;
		});
		angular.forEach(msgLstF, function(item){
			item.val = 0;
		});
		while( i < 50 ){
			check_doc = prefix_docId + i;
			doc_ele = document.getElementById(check_doc);
			if(doc_ele){
				check_val = doc_ele.value;
				if(language=="en"){
					if(['1','2','4','5','9','10','12','13','15','16'].includes(check_val) ){
						if(msgLst[msgLst[check_val].rel].val >0){
							msgLst[msgLst[check_val].rel].val--;
						} else {
							msgLst[check_val].val++;
						}
					} else if(['0','3','8','11','14'].inludes(check_val)){
						msgLstF[check_val].val++;
					}
				} else {
					if(['3','4','6',"7",'9','10','12','13','15','16'].includes(check_val) ){
						if(msgLstF[msgLstF[check_val].rel].val >0){
							msgLstF[msgLstF[check_val].rel].val--;
						} else {
							msgLstF[check_val].val++;
						}
					} 
					else if(['2','5','8','11','14'].includes(check_val)){
						msgLstF[check_val].val++;
					}
				}
				
			} else {
				break;
			}
			i++;
		}
		if(language == 'en'){
			angular.forEach(msgLst, function(item){
				if(item.val > 0){
					var relatedDocs = item.rel.split(',');
					if(relatedDocs.length > 1){
						msgLst[relatedDocs[0]].val = 0;
						msgLst[relatedDocs[1]].val = 0;
					} else {
						check_doc_618917++;
					}
				}
			});
		} else {
			angular.forEach(msgLstF, function(item){
				if(item.val > 0){
					var relatedDocs = item.rel.split(',');
					if(relatedDocs.length > 1){
						msgLstF[relatedDocs[0]].val = 0;
						msgLstF[relatedDocs[1]].val = 0;
					} else {
						check_doc_618917++;
					}
				}
			});
		}
		if(check_doc_618917 > 0){
			return false;
		} else {
			return true;
		}
	}, msg);
	$(".missedDocumentType").each(function () {
		$(this).rules('add', {				
			missedDocType:true,					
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
