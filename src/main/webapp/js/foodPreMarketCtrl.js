var formApp = angular.module('hcFormApp', ['angularFileUpload','commonCtrl']);

//Watch for changes in the drop down menu for who is reporting on medical form
//empty section information based on reporter type drop menu selection
formApp.directive('checkReporterType', function() {
	return {
	    require: 'ngModel',
	    link: function(scope, ele, attrs, c) {
	    	scope.$watch(attrs.ngModel, function() {
	    		var thisElementVal = ele.val();
		        
	    		// if submitter is petitioner reset the petitioner section
		        if (thisElementVal == 531062)
		        {
		        	scope.petitioner = {};
		        	scope.petitioner.lkpContactContextId = '531062';
		        } 		     
	    	});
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

//watch for changes in the food type drop down menu.  
//Set the subject type drop down accordingly
formApp.directive('checkFoodType', function(){
	 return {
		    require: 'ngModel',
		    link: function(scope, ele, attrs, c) {
		      scope.$watch(attrs.ngModel, function() {
			    	var foodType = ele.val();
			    	var subjectTypeProduct="1";
			    	var subjecttTypeSubstance="2";

			    	if(scope.product==null)
			    	{
			    		scope.product={};			    		
			    	}
			    	if(foodType=='527061') 
					{
			    	 	scope.product.lkpProductTypeId=subjecttTypeSubstance;
			    	 	scope.submission.subjectDefId=subjecttTypeSubstance;
					}
					else if(foodType=='531125')
					{
					  	scope.product.lkpProductTypeId=subjectTypeProduct;
					  	scope.submission.subjectDefId=subjectTypeProduct;
					}
					else if(foodType=='531124')
					{
					  	scope.product.lkpProductTypeId=subjectTypeProduct;
					  	scope.submission.subjectDefId=subjectTypeProduct;
					}					
					else if(foodType=='665965')
					{
					  	scope.product.lkpProductTypeId=subjecttTypeSubstance;
					  	scope.submission.subjectDefId=subjecttTypeSubstance;
					}					
					else if(foodType=='570851')
					{
					  	scope.product.lkpProductTypeId=subjectTypeProduct;
					  	scope.submission.subjectDefId=subjectTypeProduct;
					}					
					else if(foodType=='550600')
					{
					  	scope.product.lkpProductTypeId=subjectTypeProduct;
					  	scope.submission.subjectDefId=subjectTypeProduct;
					}					
					else if(foodType=='669961')
					{
					  	scope.product.lkpProductTypeId=subjectTypeProduct;
					  	scope.submission.subjectDefId=subjectTypeProduct;
					}					
					else if(foodType=='707003')
					{
					  	scope.product.lkpProductTypeId=subjectTypeProduct;
					  	scope.submission.subjectDefId=subjectTypeProduct;
					}					
					else
					{
						scope.product.lkpProductTypeId="";
					}
		      });
		    }
		  }
	});

//watch for changes in the incident country drop down menu.  
//If selection is 'other' make the 'other country" field mandatory
formApp.directive('checkCountry', function(){
	 return {
		    require: 'ngModel',
		    link: function(scope, ele, attrs, c) {
		      scope.$watch(attrs.ngModel, function() {
			    	  var countryValue = ele.val();
		    	   var language = $("html").attr("lang");
			      	var lstCountriesObject;  
			      	var requiredMessage;
			      	if (language == "en") 
					{
			      		lstCountriesObject = scope.lstCountries;
			      		requiredMessage=scope.requiredMessageE;
			   	 	} 
					else 
					{	   	 		
						lstCountriesObject = scope.lstCountriesF;
						requiredMessage=scope.requiredMessageF;
			   	 	}
			      	if(countryValue=='Other' || countryValue=='Autre') 
			        {
			      		angular.element("#submitter_otherCountry").prop("required",true);
						angular.element("label[for='submitter_otherCountry'] strong").html(requiredMessage);
						if(!angular.element("label[for='submitter_otherCountry']").hasClass("required"))
						{
							angular.element("label[for='submitter_otherCountry']").addClass("required");
						}
						angular.element("#submitter_region").prop("required",true);
						angular.element("label[for='submitter_region'] strong").html(requiredMessage);
						if(!angular.element("label[for='submitter_region']").hasClass("required"))
						{
							angular.element("label[for='submitter_region']").addClass("required");
						}
			         }
			      	 else if(countryValue=='Canada') 
			         {
			      		angular.element("#submitter_lstProvince").prop("required",true);
						angular.element("label[for='submitter_lstProvince'] strong").html(requiredMessage);
						if(!angular.element("label[for='submitter_lstProvince']").hasClass("required"))
						{
							angular.element("label[for='submitter_lstProvince']").addClass("required");
						}						
			         }
			      	 else if(countryValue=='United States' || countryValue=='États-Unis') 
			         {
			      		angular.element("#submitter_lstState").prop("required",true);
						angular.element("label[for='submitter_lstState'] strong").html(requiredMessage);
						if(!angular.element("label[for='submitter_lstState']").hasClass("required"))
						{
							angular.element("label[for='submitter_lstState']").addClass("required");
						}						
			         }
		      });
		    }
		  }
	});

formApp.controller('hcFormCtrl', ['$scope', '$upload', '$filter', '$http', '$timeout', 'commonCtrlMethods', 
                         function ($scope, $upload, $filter, $http, $timeout, commonCtrlMethods) {
	
	//This is to watch the value changes for the totalFileSize scope variable that tracks the size of the total number of documents uploaded to the form
	//Uplon seeing a change, the number of documents needs to be evaluated.  Must have at least one document attached to the form.
	 $scope.$watch('totalFileSize', function( newValue, oldValue ){		   
		   angular.element("#document_size_temp").val(newValue.size);		  
		   if(newValue.size!=oldValue.size)
		   {
			   angular.element( "#document_size_temp").focus();
			   var numberOfDocs=$scope.documents.document.length;
				if(newValue.size==0)
				{
					angular.element("#admin_submitOption").focus();
				}
				else
				{
					numberOfDocs=numberOfDocs-1;
					$timeout(function () {		        		
						angular.element("#document_fileDataUrl_" + numberOfDocs).focus();
					});
				}

		   }			
		  }, true);
	
	$scope.isAutoFill=false; 
	$scope.isSubmitProcessing = false;
	var tempMap =commonCtrlMethods.retrieveUuid();
    $scope.uuidTemp=tempMap["uuid"];
	$scope.formIdTemp=tempMap["formId"];
	$scope.trackIdTemp=tempMap["trackId"];
	//new
	if(angular.element('#uuid').length)
	{
		commonCtrlMethods.retrieveDataAjaxXml($scope.uuidTemp,$scope.formIdTemp,$scope.trackIdTemp).then(function(data){
			var newDate;
	     		var jsonDoc = JSON.parse(JSON.stringify(data), function(key, value) {
	    			 if(value!=null && key.indexOf("Date") != -1 && value!=null) {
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
	    			//new
	    			angular.element('#uuid').remove();
	    			  $scope.isAutoFill=false; 
	    			angular.element('#report_lkpReportTypeId').focus();
	    		});
		}
	//----------------------------START FOOD LIST---------------------------------------------------------------------------
    $scope.lstFoodTypes = [
        {"id": "527061", "name": "Food Additives"},                
        {"id": "707003", "name": "Food Packaging Material"},
        {"id": "570851", "name": "Human Milk Fortifier"},
        {"id": "531125", "name": "Infant Formula"},
        {"id": "550600", "name": "New Infant Formula Ingredient"},
        {"id": "531124", "name": "Novel Foods"},
        {"id": "665965", "name": "Supplemented Foods"},
        {"id": "669961", "name": "Transparency Initiative"}
    ];
    
    $scope.lstFoodTypesF = [
        {"id": "527061", "name": "Additifs alimentaires"},        
        {"id": "665965", "name": "Aliments supplémentés"},
        {"id": "570851", "name": "Fortifiant pour lait humain"},
        {"id": "550600", "name": "Ingrédient nouveau dans une préparation pour nourrisson"},
        {"id": "669961", "name": "Initiative de transparence"},
        {"id": "707003", "name": "Matériau d’emballage alimentaire"},
        {"id": "531124", "name": "Nouveaux aliments"},
        {"id": "531125", "name": "Préparations pour nourrissons"}
    ];
    
    $scope.lstFdSubTypesAdditive = [
        {"id": "531056", "name": "New Food Additive"},                
        {"id": "527063", "name": "Extension of Use"},
        {"id": "675950", "name": "Food Enzyme"}
    ];
    
    $scope.lstFdSubTypesAdditiveF = [
        {"id": "531056", "name": "Additif alimentaire nouveau"},                
        {"id": "527063", "name": "Élargissement d'utilisation"},
        {"id": "675950", "name": "Enzyme alimentaire"}
    ];
    
    $scope.lstFdSubTypesFormula = [
        {"id": "531129", "name": "New Infant Formula"},
        {"id": "531130", "name": "Major Change"},
        {"id": "531131", "name": "Minor Change"},
        {"id": "555601", "name": "New Manufacturing Facility"}
    ];
	              
    $scope.lstFdSubTypesFormulaF = [
        {"id": "531129", "name": "Nouvelle préparation pour nourrisson"},                
        {"id": "531130", "name": "Changement majeur"},
        {"id": "531131", "name": "Changement mineur"},
        {"id": "555601", "name": "Nouvelle installation de fabrication"}
    ];
    
    $scope.lstFdSubTypesNovelFd = [
        {"id": "531128", "name": "New Novel Food"},
        {"id": "531127", "name": "Novel Process"},
        {"id": "671953", "name": "GMO-Retransformant"},
        {"id": "531126", "name": "Genetically Modified Organism (GMO)"}
    ]; 
	                                           
    $scope.lstFdSubTypesNovelFdF = [
        {"id": "531128", "name": "Produit nouveau"},                        
        {"id": "531127", "name": "Processus pour produits nouveaux"},
        {"id": "671953", "name": "OGM-Retransformant"},
        {"id": "531126", "name": "Organisme génétiquement modifié (OGM)"}
    ];
    
    $scope.lstFdSubTypesSupplement = [
        {"id": "665966", "name": "New Supplemental Ingredient"},                
        {"id": "665967", "name": "Modification to Supplemental Ingredient"},
        {"id": "665968", "name": "Food Category"}
    ];
    $scope.lstFdSubTypesSupplementF = [
        {"id": "665966", "name": "Nouvel ingrédient supplémentaire"},                
        {"id": "665967", "name": "Modification apportée à un ingrédient supplémentaire"},
        {"id": "665968", "name": "Catégorie d’aliments"}
    ];
    $scope.lstFdSubTypesNewFormula = [
        {"id": "550601", "name": "New Infant Formula Ingredient"}
	]
    $scope.lstFdSubTypesNewFormulaF = [
        {"id": "550601", "name": "Ingrédient nouveau dans une préparation pour nourrisson "}
	]
    $scope.lstFdSubTypesMilk = [
        {"id": "691005", "name": "New Human Milk Formula"},                
        {"id": "691006", "name": "Major Change"},                
        {"id": "691007", "name": "Minor Change"},                
        {"id": "690002", "name": "New Manufacturing Facility"}
	]
    $scope.lstFdSubTypesMilkF = [
        {"id": "691005", "name": "Nouvelle fortifiant pour lait human"},                
        {"id": "691006", "name": "Changement majeur"},                
        {"id": "691007", "name": "Changement mineur"},                
        {"id": "690002", "name": "Nouvelle installation de fabrication"}
	];
    $scope.lstFdSubTypesTransparent = [
        {"id": "669962", "name": "Gene-edited plant product"}
		];
    $scope.lstFdSubTypesTransparentF = [
        {"id": "669962", "name": "Produit végétal issu de l’édition génique"}
		];
    $scope.lstFdSubTypesPkgMtrl = [
        {"id": "707004", "name": "Finished Product"},
        {"id": "707005", "name": "Formulated Product"},
        {"id": "707006", "name": "Single Component"}
		];
    $scope.lstFdSubTypesPkgMtrlF = [
        {"id": "707006", "name": "Composant simple"},
        {"id": "707004", "name": "Produit fini"},
        {"id": "707005", "name": "Produit formulé"}
		];

    $scope.lstWhoAreYouFd= [                      
        {"id": "531063", "name": "Consultant"},        
        {"id": "531062", "name": "Petitioner"}
    ];
    
    $scope.lstWhoAreYouFdF= [                       
        {"id": "531063", "name": "Consultant"},        
        {"id": "531062", "name": "Demandeur"}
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
        {"id": "531067", "name": "Petitioner Response to Deficiency"},                
        {"id": "531068", "name": "Submission Package"}
    ];
    
    $scope.lstDocumentTypesFdF= [
        {"id": "531067", "name": "Réponse à une déficience"},                
        {"id": "531068", "name": "Soumission"}
    ];
    //----------------------------END OF LIST----------------------------------------------------------------------------------------
    
	//----------------------------START OF DOCUMENTS---------------------------------------------------------------------------
		//Note: the scope messages were passed in as parameters and not just commonCtrlMessages from commonCtrl.js because currently,
		//the messages are properly set based on language. 
	
		$scope.storeDocument = function (files) {			
			commonCtrlMethods.storeDocument(files,$scope.filesRejected,$scope.fileSuccessMessage,
		$scope.fileCheckingError,$scope.duplicationMsg,$scope.fileExtensionList,$scope.mimeTypeNotAcceptMsg,$scope.totalFileSize,
		$scope.singleFileSizeMaxExceedMsg,$scope.totalFileSizeMaxExceedMsg,$scope.fileUploadSuccessMsg,$scope.fileNameLengthExceedMsg,$scope.documents.document,commonCtrlMethods,$scope)

		$scope.noDocumentType="1";
//		$timeout(function () {var validator = $( "#hcform" ).validate();
//    		validator.element( "#document_size" );
// 		});
		}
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
				  																				  selectedfileSize,$scope.totalFileSizeMaxExceedMsg,'form_formIdentifierDisplay');	

//		$timeout(function () {var validator = $( "#hcform" ).validate();
//    		validator.element( "#document_size" );
//		});
		}
		$scope.deleteAllDocuments = function(){commonCtrlMethods.deleteAllDocuments($scope.documents.document,$scope.totalFileSize,
																					$scope.fileCheckingError,$scope.filesRejected,$scope.fileSuccessMessage,
																					'form_formIdentifierDisplay');	
//		$timeout(function () {var validator = $( "#hcform" ).validate();
//    		validator.element( "#document_size" );
//		});
		}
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
     
    //----------------------------START ADDING/REMOVING CONTACTS ---------------------------------------------------------------------------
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
        		angular.element("#contact_lkpContactContextId_" + index).focus();
        		
			});
        }
    };
    
    $scope.$on('ngRepeatFinishedContacts', function(event, args) {
    	// No need to apply "wb-init.wb-date" because there are no date types.
    	var language = $("html").attr("lang");
    	var errorMessage;
    	if (language == "fr") {
    		errorMessage = "Obligatoire si d'autre champs de cette section sont remplis.";
		}
		else {
			errorMessage = "Required if some fields in this section are filled.";
		}
    	
    	// Set focus on the first element of the newly contact block.
    	
    	// Note if there is only one contact block, don't set focus on its first element
    	// because this block is not added by the "Add" button.
    	if (args[0] != 0) {
       		if(!$scope.isAutoFill)
    		{
    			var language = $( "html" ).attr("lang");
    			validateEmail('emailValidation', language);
    		}
    		angular.element("#contact_lkpContactContextId_" + + args[0]).focus();
    		validateContactContext(args[0], errorMessage);
    	}
    });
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
    	var parentIndex=null;
		commonCtrlMethods.resetCountryRelatedFieldsNgRepeatSection(sectionLst, $scope, index,null, fieldsToEmpty);
    };
    
    $scope.populateObjectPropertyNgRepeatSection = function (sectionLst, index, fieldsToPopulate, fieldValueToAdd) {
    	var parentIndex =null;
    	commonCtrlMethods.populateObjectPropertyNgRepeatSection(sectionLst, $scope,index,parentIndex, fieldsToPopulate, fieldValueToAdd);
    };    
    $scope.copyText = function (val, nm) {
    	commonCtrlMethods.copyText(val, nm);    	
    };  
    // ----------------------------END OF CALLING COMMON FUNCTIONS--------------------------------------------------------------------------- 
	//START OF SUBMISSION AND FORM
	$scope.submission={};
	$scope.form={};
	$scope.report={}; 
	$scope.submitter={};
	$scope.petitioner={};
	//END OF SUBMISSION AND FORM
    
    // START OF CONFIRM BOX MESSAGES
	$scope.deleteContactMsg = "Contact";
	$scope.deleteContactMsgF ="le contact";
	// END OF CONFIRM BOX MESSAGES
    
    //----------------------------START OF IMPORT/EXPORT FUNCTIONS---------------------------------------------------------------------------
    $scope.exportSections = ['form',
                             'report',
            				 'submission',
            				 'submitter',
            				 'petitioner',  
            				 'contacts',           
            				 'product',
            				 'documents',
            				 'admin'];

    $scope.exportExclusions = [{'section': 'submitter', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name':'lstState'}, {'name': 'region'}]}, 
    	                       {'section': 'petitioner', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name':'lstState'}, {'name': 'region'}]}, 
    	                       {'section': 'contacts.contact', 'fields': [{'name':'lstCountry'}, {'name':'otherCountry'}, {'name':'lstProvince'}, {'name':'lstState'}, {'name':'region'}]},
                               {'section': 'form', 'fields': [{'name': 'instructions'}, {'name': 'assignCaseNo'}, {'name': 'submissionNo'},{'name':'formEnvironment'}]},
                               {'section': 'report', 'fields': [{'name': 'caseNo'}]},
                               {'section': 'documents.document', 'fields': [{'name': 'fileDataUrl'},{'name':'fileSize'}]},
              				   {'section': 'admin', 'fields': [{'name': 'submitOption'}]}];
    
    $scope.nameSpace="http://www.hc-sc.gc.ca/schema/FD-DA-0001.08";

    $scope.formDataChange = function() {
    	var language = $("html").attr("lang");    	
   	 	var reportPurposeObject;
   	 	$scope.saveHiddenFieldValues();
   	 	commonCtrlMethods.updateFormSaveUrlNOTIEBrowser($scope.exportSections,
	    									$scope.exportExclusions,
	    									$scope.nameSpace, $scope)
    };
    $scope.formDataChangeIEBrowserOnly = function() {
    	var language = $( "html" ).attr("lang");
    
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
     	var purposeId=545629;
     	if (language == "en")
     	{ 
     		languageId = 512051;
     		formIdentifier="FD-DA-0001.08";  
     		instructions = "To View this form please visit https://healthycanadians.gc.ca/apps/radar/FD-DA-0001.08.html and go to the final section to load the form.";
  	 	} 
     	else
     	{  
     		languageId = 512052;
     		formIdentifier="FD-DA-0002.08";
     		instructions = "Pour consulter ce formulaire, veuillez visiter https://canadiensensante.gc.ca/apps/radar/FD-DA-0002.08.html et allez à la dernière section pour charger le formulaire.";
  	 	}     
     	$scope.form.instructions=instructions;
     	$scope.form.formIdentifier=formIdentifier;
     	$scope.form.formLang=languageId;
     	$scope.submission.prgrmId=2;
     	$scope.submission.lkpSubmissionTypeId=1535;
     	$scope.report.lkpPurposeId=purposeId;
     	$scope.report.lkpReportTypeId=52386;
     	$scope.petitioner.lkpContactContextId=531062;
    }
    
    $scope.importFormData = function() {
    	commonCtrlMethods.formDataImport($scope);
    };

    $scope.exportModel = function () {
        var language = $("html").attr("lang");       
   	 	var reportPurposeObject;   	 	
   	 	$scope.saveHiddenFieldValues();
   	 	var xmlDoc = commonCtrlMethods.submitFormData($scope.exportSections,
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

function validateTotalNumberDocuments(groupClassName,errorMessage) {
	var value=$("#document_size_temp").val();	
	var valueInt=parseInt(value);

	$.validator.addMethod("testing", function(valueInt, element) {
		if(valueInt==0 || valueInt=="")
		{
			return false;
		}
		else
		{
			return true;
		}
	}, errorMessage);
	$("." + groupClassName).each(function () {
		$(this).rules('add', {	
			testing:true
		});
	});

}

function validateContactContext(index, errorMessage) {
	var contactContextId 	= "#contact_lkpContactContextId_" + index;
	var organizationName 	= "#contact_organizationName_" + index;
	var address 			= "#contact_address_" + index;
	var city 				= "#contact_city_" + index;
	var postalCode			= "#contact_postalCode_" + index;
	var lstCountry 			= "#contact_lstCountry_" + index;
	var website 			= "#contact_website_" + index;	
	var personName 			= "#contact_personName_" + index;
	var titleWithinOrg		= "#contact_titleWithinOrganization_" + index;
	var email 				= "#contact_email_" + index;
	var telphoneNumber 		= "#contact_telephoneNumber_" + index;
	var faxNumber 			= "#contact_faxNumber_" + index;
	
	$(contactContextId).each(function () {
		$(this).rules('add', {
			required: function(element) {
				return $(organizationName).val().length !== 0 ||
				       $(address).val().length !== 0 ||
				       $(city).val().length !== 0 ||
				       $(postalCode).val().length !== 0 ||
				       $(lstCountry).val().length !== 0 ||
				       $(website).val().length !== 0 ||
				       $(personName).val().length !== 0 ||
				       $(titleWithinOrg).val().length !== 0 ||
				       $(email).val().length !== 0 ||
				       $(telphoneNumber).val().length !== 0 ||
				       $(faxNumber).val().length !== 0;
			},
		    messages: {
		    	required: errorMessage
		    }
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