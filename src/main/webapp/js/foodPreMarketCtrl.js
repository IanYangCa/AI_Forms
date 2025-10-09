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
	$scope.repeatSections = [];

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
	    			  } else if(value!=null && key.indexOf("lkp")!=-1) {
	    				  if(value==0 || value=="0") {
  	    					  value=null;
  	    				  } else {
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
					$scope.callback();	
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
        {"id": "531126", "name": "Genetically Modified Organism (GMO)"},
		{"id": "671953", "name": "GMO-Retransformant"}
    ]; 
	                                           
    $scope.lstFdSubTypesNovelFdF = [
        {"id": "531128", "name": "Produit nouveau"},                        
        {"id": "531127", "name": "Processus pour produits nouveaux"},
        {"id": "531126", "name": "Organisme génétiquement modifié (OGM)"},
		{"id": "671953", "name": "OGM-Retransformant"}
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
        {"id": "691005", "name": "Nouvelle fortifiant pour lait humain"},                
        {"id": "691006", "name": "Changement majeur"},                
        {"id": "691007", "name": "Changement mineur"},                
        {"id": "690002", "name": "Nouvelle installation de fabrication"}
	];
    $scope.lstFdSubTypesTransparent = [
        {"id": "669962", "name": "Gene-Edited Plant Product"}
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
    $scope.lstPkgSubstrates = [
		{"id": "707028", "name": "Ionomers"},
		{"id": "707030", "name": "Papers"},
		{"id": "707031", "name": "Polyamides"},
		{"id": "707034", "name": "Polycarbonates"},
		{"id": "707032", "name": "Poly(ethylene-vinyl acetate)"},
		{"id": "707033", "name": "Poly(ethylene-vinyl alcohol)"},
		{"id": "707035", "name": "Polyethylenes"},
		{"id": "707036", "name": "Polypropylenes"},
		{"id": "707037", "name": "Polystyrenes"},
		{"id": "707038", "name": "Polyvinyl Alcohols"},
		{"id": "707039", "name": "Polyvinyl Chlorides"},
		{"id": "707040", "name": "Polyvinylidene Chlorides"},
		{"id": "707029", "name": "Other"}
	];
    $scope.lstPkgSubstratesF = [
		{"id": "707028", "name": "Ionomères"},                                 
		{"id": "707030", "name": "Papiers"},                                 
		{"id": "707031", "name": "Polyadmides"},
		{"id": "707034", "name": "Poly(éthylène-acétate de vinyle)"},                                 
		{"id": "707032", "name": "Poly(éthylène-alcool vinylique)"},
		{"id": "707033", "name": "Polycarbonates"},                                 
		{"id": "707035", "name": "Polyéthylènes"},
		{"id": "707036", "name": "Polypropylènes"},                                 
		{"id": "707037", "name": "Polystyrènes"},
		{"id": "707038", "name": "Alcools polyvinyliques"},                                 
		{"id": "707039", "name": "Chlorures de polyvinyle"},
		{"id": "707040", "name": "Chlorures de polyvinylidène"},
		{"id": "707029", "name": "Autre"}
	];
	$scope.lstPkgTechnicalEffects = [
		{"id": "707041", "name": "Antifog"},
		{"id": "707042", "name": "Antimicrobial"},
		{"id": "707043", "name": "Antislip"},
		{"id": "707044", "name": "Antistatic"},
		{"id": "707045", "name": "Catalyzer or Photoinitator"},
		{"id": "707046", "name": "Filler"},
		{"id": "707047", "name": "Impact Modifier"},
		{"id": "707048", "name": "Nucleating"},
		{"id": "708000", "name": "Pigment"},
		{"id": "708001", "name": "Plasticizer"},
		{"id": "708002", "name": "Processing Aid"},
		{"id": "708003", "name": "Release or Lubricant"},
		{"id": "708004", "name": "Stabilizer"},
		{"id": "708005", "name": "Ultraviolet Absorber"},
		{"id": "707049", "name": "Other"}
	];
	$scope.lstPkgTechnicalEffectsF = [
		{"id": "707041", "name": "Anti-buée"},
		{"id": "707042", "name": "Antimicrobien"},
		{"id": "707043", "name": "Antidérapant"},
		{"id": "707044", "name": "Antistatique"},
		{"id": "707045", "name": "Catalyseur ou photoinitiateur"},
		{"id": "707046", "name": "Charge"},
		{"id": "707047", "name": "Modificateur d'impact"},
		{"id": "707048", "name": "Nucléation"},
		{"id": "708000", "name": "Pigment"},
		{"id": "708001", "name": "Plastifiant"},
		{"id": "708002", "name": "Agent technologiques"},            
		{"id": "708003", "name": "Agent de démoulage ou lubrifiant"},
		{"id": "708004", "name": "Stabilisateur"},                   
		{"id": "708005", "name": "Absorbeur d'ultraviolets"},        
		{"id": "707049", "name": "Autre"}
	];
	$scope.lstPkgTypeOfFoods = [
		{"id": "708019", "name": "Acidic"},
		{"id": "708020", "name": "High Alcoholic"},
		{"id": "728000", "name": "Low Alcoholic"},
		{"id": "708021", "name": "Aqueous"},
		{"id": "708022", "name": "Fatty"},
		{"id": "708023", "name": "Infant Formula"},
		{"id": "708024", "name": "Novel Food"},
		{"id": "708025", "name": "Special Dietary Use"}
	];
	$scope.lstPkgTypeOfFoodsF = [
		{"id": "708019", "name": "Acide"},
		{"id": "708020", "name": "Forte teneur en alcool"},
		{"id": "728000", "name": "Faible teneur en alcool"},
		{"id": "708021", "name": "Aqueux"},
		{"id": "708022", "name": "Gras"},
		{"id": "708023", "name": "Les préparations pour nourrissons"},
		{"id": "708024", "name": "Nouvel aliment"},
		{"id": "708025", "name": "Usage diététique spécial"}       
	];
	$scope.lstPkgConditions = [
		{"id": "707015", "name": "Ambient Temperatures and Below"},
		{"id": "707016", "name": "Frozen Storage"},
		{"id": "707017", "name": "Holding Food During Cooking"},
		{"id": "707018", "name": "Hot Fill Temperatures up to 66ºC"},
		{"id": "707019", "name": "Hot Fill Over 66ºC"},
		{"id": "707020", "name": "Irradiation"},
		{"id": "707022", "name": "Refrigerated Temperature Conditions"},
		{"id": "707023", "name": "Temperatures up to 65.5ºC"},
		{"id": "707024", "name": "Temperatures up to 100ºC"},
		{"id": "707025", "name": "Temperatures up to 121ºC"},
		{"id": "707026", "name": "Temperatures Above 121ºC"},
		{"id": "707021", "name": "Other"}
	];
	$scope.lstPkgConditionsF = [
		{"id": "707015", "name": "Températures ambiantes et inférieures"},
		{"id": "707016", "name": "Entreposage congelé"},
		{"id": "707017", "name": "Maintient les aliments pendant la cuisson"},
		{"id": "707018", "name": "Températures de remplissage à chaud jusqu'à 66ºC"},
		{"id": "707019", "name": "Remplissage à chaud à plus de 66ºC"},
		{"id": "707020", "name": "Irradiation"},
		{"id": "707022", "name": "Conditions de température réfrigérée"},
		{"id": "707023", "name": "Températures jusqu'à 65,5ºC"},                     
		{"id": "707024", "name": "Températures jusqu'à 100ºC"},                      
		{"id": "707025", "name": "Températures jusqu'à 121ºC"},                      
		{"id": "707026", "name": "Températures supérieures à 121ºC"},                
		{"id": "707021", "name": "Autre"}
	];
	$scope.lstPkgContains = [
		{"id": "707027", "name": "Nanomaterial"},
		{"id": "723000", "name": "Recycled Material"}
	];
	$scope.lstPkgContainsF = [
		{"id": "707027", "name": "Nanomatériau"},
		{"id": "723000", "name": "Matériaux recyclés"}
	];
	$scope.lstTypeOfMaterial = [
		{"id": "708026", "name": "Glass"},
		{"id": "708027", "name": "Metal"},
		{"id": "708030", "name": "Paper or Paperboard"},
		{"id": "708031", "name": "Plastic"},
		{"id": "708029", "name": "Other"}
	];
	$scope.lstTypeOfMaterialF = [
		{"id": "708026", "name": "Verre"},
		{"id": "708027", "name": "Métal"},
		{"id": "708030", "name": "Papier ou carton"},
		{"id": "708031", "name": "Plastique"},
		{"id": "708029", "name": "Autre"}
	];
	$scope.lstTypeOfFinishedFormulated = [
		{"id": "708006", "name": "Adhesive"},
		{"id": "708007", "name": "Casing"},
		{"id": "708008", "name": "Coating"},
		{"id": "708009", "name": "Colour Concentrate or Masterbatch"},
		{"id": "708010", "name": "Container"},
		{"id": "708011", "name": "Film"},
		{"id": "708012", "name": "Gloves"},
		{"id": "708013", "name": "Laminated Material"},
		{"id": "708014", "name": "Netting"},
		{"id": "708016", "name": "Polymer or Resin"},
		{"id": "708017", "name": "Printing Ink"},
		{"id": "708018", "name": "Repeated Use"},
		{"id": "708015", "name": "Other"}
	];
	$scope.lstTypeOfFinishedFormulatedF = [
		{"id": "708006", "name": "Adhésif"},
		{"id": "708007", "name": "Boyau"},
		{"id": "708008", "name": "Revêtement"},
		{"id": "708009", "name": "Masterbach concentré de couleur"},
		{"id": "708010", "name": "Contenant"},
		{"id": "708011", "name": "Pellicule"},
		{"id": "708012", "name": "Gants"},
		{"id": "708013", "name": "Matériel laminé"},
		{"id": "708014", "name": "Filet"},
		{"id": "708016", "name": "Polymère ou résine"},             
		{"id": "708017", "name": "Encre d’imprimerie"},             
		{"id": "708018", "name": "Usage répété"},                   
		{"id": "708015", "name": "Autre"}                          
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
	$scope.ingredients = {};
	$scope.ingredients.ingredient = [{}];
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
            				 'ingredients',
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
		var SubstratesObject;
		var TechnicalEffectsObject;
		var FoodsObject;
		var ConditionsObject;
		var ContainsObject;
		var MaterialObject;
		var FinishedObject;
		 
		if(language=="en")
		{
		 	SubstratesObject=$scope.lstPkgSubstrates;
			TechnicalEffectsObject=$scope.lstPkgTechnicalEffects;    		 
		 	FoodsObject=$scope.lstPkgTypeOfFoods;
			ConditionsObject=$scope.lstPkgConditions;
			ContainsObject=$scope.lstPkgContains;
			MaterialObject=$scope.lstTypeOfMaterial;
			FinishedObject=$scope.lstTypeOfFinishedFormulated;
		}
		else if(language="fr")    	 {
			SubstratesObject=$scope.lstPkgSubstratesF;
			TechnicalEffectsObject=$scope.lstPkgTechnicalEffectsF;    		 
			FoodsObject=$scope.lstPkgTypeOfFoodsF;
			ConditionsObject=$scope.lstPkgConditionsF;
			ContainsObject=$scope.lstPkgContainsF;
			MaterialObject=$scope.lstTypeOfMaterialF;
			FinishedObject=$scope.lstTypeOfFinishedFormulatedF;
		}
		if(! $scope.product.pkgSubstrates) $scope.product.pkgSubstrates = {};
		$scope.product.pkgSubstrates.lkpCategoryId=[];
		if(!$scope.product.pkgTechnicalEffects ) $scope.product.pkgTechnicalEffects = {};
		$scope.product.pkgTechnicalEffects.lkpCategoryId=[];
		if(!$scope.product.pkgTypeOfFoods ) $scope.product.pkgTypeOfFoods = {};
		$scope.product.pkgTypeOfFoods.lkpCategoryId=[];
		if(!$scope.product.pkgContains) $scope.product.pkgContains = {};
		$scope.product.pkgContains.lkpCategoryId=[];
		if(!$scope.product.pkgConditions) $scope.product.pkgConditions = {};
		$scope.product.pkgConditions.lkpCategoryId=[];
		if(!$scope.product.typeOfMaterial) $scope.product.typeOfMaterial = {};
		$scope.product.typeOfMaterial.lkpCategoryId=[];
		if(!$scope.product.typeOfFinishedFormulated) $scope.product.typeOfFinishedFormulated = {};
		$scope.product.typeOfFinishedFormulated.lkpCategoryId=[];

		$scope.addCategoryForXml(SubstratesObject,$scope.product.pkgSubstrates.lkpCategoryId);
		$scope.addCategoryForXml(TechnicalEffectsObject,$scope.product.pkgTechnicalEffects.lkpCategoryId);
		$scope.addCategoryForXml(FoodsObject,$scope.product.pkgTypeOfFoods.lkpCategoryId);
		$scope.addCategoryForXml(ConditionsObject,$scope.product.pkgConditions.lkpCategoryId);
		$scope.addCategoryForXml(ContainsObject,$scope.product.pkgContains.lkpCategoryId);
		$scope.addCategoryForXml(MaterialObject,$scope.product.typeOfMaterial.lkpCategoryId);
		$scope.addCategoryForXml(FinishedObject,$scope.product.typeOfFinishedFormulated.lkpCategoryId);

		$scope.saveHiddenFieldValues();
   	 	commonCtrlMethods.updateFormSaveUrlNOTIEBrowser($scope.exportSections,
	    									$scope.exportExclusions,
	    									$scope.nameSpace, $scope)
    };
    $scope.formDataChangeIEBrowserOnly = function() {
    	var language = $( "html" ).attr("lang");
		var SubstratesObject;
		var TechnicalEffectsObject;
		var FoodsObject;
		var ConditionsObject;
		var ContainsObject;
		var MaterialObject;
		var FinishedObject;
		 
		if(language=="en")
		{
		 	SubstratesObject=$scope.lstPkgSubstrates;
			TechnicalEffectsObject=$scope.lstPkgTechnicalEffects;    		 
		 	FoodsObject=$scope.lstPkgTypeOfFoods;
			ConditionsObject=$scope.lstPkgConditions;
			ContainsObject=$scope.lstPkgContains;
			MaterialObject=$scope.lstTypeOfMaterial;
			FinishedObject=$scope.lstTypeOfFinishedFormulated;
		}
		else if(language="fr")    	 {
			SubstratesObject=$scope.lstPkgSubstratesF;
			TechnicalEffectsObject=$scope.lstPkgTechnicalEffectsF;    		 
			FoodsObject=$scope.lstPkgTypeOfFoodsF;
			ConditionsObject=$scope.lstPkgConditionsF;
			ContainsObject=$scope.lstPkgContainsF;
			MaterialObject=$scope.lstTypeOfMaterialF;
			FinishedObject=$scope.lstTypeOfFinishedFormulatedF;
		}
		$scope.product.pkgSubstrates.lkpCategoryId=[];
		$scope.product.pkgTechnicalEffects.lkpCategoryId=[];
		$scope.product.pkgTypeOfFoods.lkpCategoryId=[];
		$scope.product.pkgConditions.lkpCategoryId=[];
		$scope.product.pkgContains.lkpCategoryId=[];
		$scope.product.typeOfMaterial.lkpCategoryId=[];
		$scope.product.typeOfFinishedFormulated.lkpCategoryId=[];

		$scope.addCategoryForXml(SubstratesObject,$scope.product.pkgSubstrates.lkpCategoryId);
		$scope.addCategoryForXml(TechnicalEffectsObject,$scope.product.pkgTechnicalEffects.lkpCategoryId);
		$scope.addCategoryForXml(FoodsObject,$scope.product.pkgTypeOfFoods.lkpCategoryId);
		$scope.addCategoryForXml(ConditionsObject,$scope.product.pkgConditions.lkpCategoryId);
		$scope.addCategoryForXml(ContainsObject,$scope.product.pkgContains.lkpCategoryId);
		$scope.addCategoryForXml(MaterialObject,$scope.product.typeOfMaterial.lkpCategoryId);
		$scope.addCategoryForXml(FinishedObject,$scope.product.typeOfFinishedFormulated.lkpCategoryId);

    	$scope.saveHiddenFieldValues();
	    commonCtrlMethods.updateFormSaveUrlIEBrowserOnly($scope.exportSections,
	    									$scope.exportExclusions,
	    									$scope.nameSpace, $scope)
    };
	$scope.callback = function(){
		var language = $( "html" ).attr("lang");
		var SubstratesObject;
		var TechnicalEffectsObject;
		var FoodsObject;
		var ConditionsObject;
		var ContainsObject;
		var MaterialObject;
		var FinishedObject;
		 
		if(language=="en")
		{
		 	SubstratesObject=$scope.lstPkgSubstrates;
			TechnicalEffectsObject=$scope.lstPkgTechnicalEffects;    		 
		 	FoodsObject=$scope.lstPkgTypeOfFoods;
			ConditionsObject=$scope.lstPkgConditions;
			ContainsObject=$scope.lstPkgContains;
			MaterialObject=$scope.lstTypeOfMaterial;
			FinishedObject=$scope.lstTypeOfFinishedFormulated;
		}
		else if(language="fr")    	 {
			SubstratesObject=$scope.lstPkgSubstratesF;
			TechnicalEffectsObject=$scope.lstPkgTechnicalEffectsF;    		 
			FoodsObject=$scope.lstPkgTypeOfFoodsF;
			ConditionsObject=$scope.lstPkgConditionsF;
			ContainsObject=$scope.lstPkgContainsF;
			MaterialObject=$scope.lstTypeOfMaterialF;
			FinishedObject=$scope.lstTypeOfFinishedFormulatedF;
		}
//		$scope.product.pkgSubstrates.lkpCategoryId=[];
//		$scope.product.pkgTechnicalEffects.lkpCategoryId=[];
//		$scope.product.pkgTypeOfFoods.lkpCategoryId=[];
//		$scope.product.pkgConditions.lkpCategoryId=[];
//		$scope.product.pkgContains.lkpCategoryId=[];
//		$scope.product.typeOfMaterial.lkpCategoryId=[];
//		$scope.product.typeOfFinishedFormulated.lkpCategoryId=[];

		$scope.setDropdownChecked(SubstratesObject, $scope.product.pkgSubstrates);
		$scope.setDropdownChecked(TechnicalEffectsObject, $scope.product.pkgTechnicalEffects);
		$scope.setDropdownChecked(FoodsObject, $scope.product.pkgTypeOfFoods);
		$scope.setDropdownChecked(ConditionsObject, $scope.product.pkgConditions);
		$scope.setDropdownChecked(ContainsObject, $scope.product.pkgContains);
		$scope.setDropdownChecked(FinishedObject, $scope.product.typeOfFinishedFormulated);
		$scope.setDropdownChecked(MaterialObject, $scope.product.typeOfMaterial);
	}
	$scope.setDropdownChecked = function(dropdownLst, obj){
		var categoryIds = obj ? obj["lkpCategoryId"] : null;
		if(! categoryIds){
			angular.forEach(dropdownLst, function(item){
				item.isSelected = false;
			});
			return ;
		}
		angular.forEach(dropdownLst, function(item){
			if(categoryIds.indexOf(item.id) != -1){
				item.isSelected = true;
			} else {
				item.isSelected = false;
			}
		});
		obj["lkpCategoryId"] = categoryIds.split(",");
		
	}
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
		$scope.product = {};
    	commonCtrlMethods.formDataImport($scope);
    };

    $scope.exportModel = function () {
		var language = $("html").attr("lang");
		if(language=="en")
		{
		 	SubstratesObject=$scope.lstPkgSubstrates;
			TechnicalEffectsObject=$scope.lstPkgTechnicalEffects;    		 
		 	FoodsObject=$scope.lstPkgTypeOfFoods;
			ConditionsObject=$scope.lstPkgConditions;
			ContainsObject=$scope.lstPkgContains;
			MaterialObject=$scope.lstTypeOfMaterial;
			FinishedObject=$scope.lstTypeOfFinishedFormulated;
		}
		else if(language="fr")    	 {
			SubstratesObject=$scope.lstPkgSubstratesF;
			TechnicalEffectsObject=$scope.lstPkgTechnicalEffectsF;    		 
			FoodsObject=$scope.lstPkgTypeOfFoodsF;
			ConditionsObject=$scope.lstPkgConditionsF;
			ContainsObject=$scope.lstPkgContainsF;
			MaterialObject=$scope.lstTypeOfMaterialF;
			FinishedObject=$scope.lstTypeOfFinishedFormulatedF;
		}
		if(! $scope.product.pkgSubstrates) $scope.product.pkgSubstrates = {};
		$scope.product.pkgSubstrates.lkpCategoryId=[];
		if(! $scope.product.pkgTechnicalEffects) $scope.product.pkgTechnicalEffects = {};
		$scope.product.pkgTechnicalEffects.lkpCategoryId=[];
		if(! $scope.product.pkgTypeOfFoods) $scope.product.pkgTypeOfFoods = {};
		$scope.product.pkgTypeOfFoods.lkpCategoryId=[];
		if(! $scope.product.pkgConditions) $scope.product.pkgConditions = {};
		$scope.product.pkgConditions.lkpCategoryId=[];
		if(! $scope.product.pkgContains) $scope.product.pkgContains = {};
		$scope.product.pkgContains.lkpCategoryId=[];
		if(! $scope.product.typeOfMaterial) $scope.product.typeOfMaterial = {};
		$scope.product.typeOfMaterial.lkpCategoryId=[];
		if(! $scope.product.typeOfFinishedFormulated) $scope.product.typeOfFinishedFormulated = {};
		$scope.product.typeOfFinishedFormulated.lkpCategoryId=[];
		$scope.addCategoryForXml(SubstratesObject,$scope.product.pkgSubstrates.lkpCategoryId);
		$scope.addCategoryForXml(TechnicalEffectsObject,$scope.product.pkgTechnicalEffects.lkpCategoryId);
		$scope.addCategoryForXml(FoodsObject,$scope.product.pkgTypeOfFoods.lkpCategoryId);
		$scope.addCategoryForXml(ConditionsObject,$scope.product.pkgConditions.lkpCategoryId);
		$scope.addCategoryForXml(ContainsObject,$scope.product.pkgContains.lkpCategoryId);
		$scope.addCategoryForXml(MaterialObject,$scope.product.typeOfMaterial.lkpCategoryId);
		$scope.addCategoryForXml(FinishedObject,$scope.product.typeOfFinishedFormulated.lkpCategoryId);
   	 	$scope.saveHiddenFieldValues();
   	 	var xmlDoc = commonCtrlMethods.submitFormData($scope.exportSections,
        											  $scope.exportExclusions,
        											  $scope.nameSpace, $scope, $http);
    };
    
    $scope.submitForm = function() {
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
		    	 $scope.exportModel();
		  	 }
		 	
		  	event.preventDefault();
//   	 	$("#hcform").data("validator").settings.submitHandler = function () {
//   	 		$scope.exportModel();
//   	 	};
    };
    $scope.reportTypeChange = function (level){
		if(level == 0){
			$scope.submission.lkpCaseSubtypeId = "";
		}
		$scope.submitter={};
		$scope.petitioner={};
		$scope.ingredients = {};
		$scope.ingredients.ingredient = [{}];
		var temp = $scope.product.lkpProductTypeId;
		$scope.product = {};
		$scope.product.lkpProductTypeId = temp;
		$scope.callback();

/*		var language = $("html").attr("lang");
		if($scope.submission.lkpCaseTypeId == 707003){
			DocumentMainTitle = 'Documents - Section 6';
			submitTitleInsertVal = language == 'fr'?"Comment soumettre le formulaire d’application en ligne - Section 7":"How to Submit the Online Application Form - Section 7";
			saveViewMainTitle1 = language == 'fr'?"Comment sauvegarder le formulaire d’application en ligne - Section 8":"How to Save the Online Application Form - Section 8";
			saveViewMainTitle2 = language == 'fr'?"Comment visionner/modifier le formulaire d’application en ligne - Section 9":"How to View/Edit a Saved Online Application Form - Section 9";
		} else {
			DocumentMainTitle = 'Documents - Section 4';
			submitTitleInsertVal = language == 'fr'?"Comment soumettre le formulaire d’application en ligne - Section 5":"How to Submit the Online Application Form - Section 5";
			saveViewMainTitle1 = language == 'fr'?"Comment sauvegarder le formulaire d’application en ligne - Section 6":"How to Save the Online Application Form - Section 6";
			saveViewMainTitle2 = language == 'fr'?"Comment visionner/modifier le formulaire d’application en ligne - Section 7":"How to View/Edit a Saved Online Application Form - Section 7";
		}
		$('#DocumentsTitle').html(DocumentMainTitle);
		$('#submitTitleInsertVal').html(submitTitleInsertVal);
		$('#saveViewMainTitle1').html(saveViewMainTitle1);
		$('#saveViewMainTitle2').html(saveViewMainTitle2);
*/	}
    $scope.addIngredient = function () {
       $scope.ingredients.ingredient.push({'mayContain': '0'});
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
    //----------------------------END OF IMPORT/EXPORT FUNCTIONS---------------------------------------------------------------------------
  	$scope.toggleCheckboxes = function (items, index, names) {
  		var list = $scope[items];
  		var vars = names.split('.');
  		if ( vars.length > 0){
			var v =commonCtrlMethods.getLowestLevelObjectProperty($scope,names);
  			if(v == null || typeof(v) == 'undefined'){
				commonCtrlMethods.setLowestLevelObjectProperty($scope,names,[]);
				v =commonCtrlMethods.getLowestLevelObjectProperty($scope,names);
			}
			var p = v.indexOf(list[index].id);
			if(p > -1){
				v.split(p,1);
			} else {
				v.push(list[index].id);
			}
  		}
    };

	$scope.checkPoint = function(ele, value){
		console.log("check me");
	}
	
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
		var notificationType = $('#submission_lkpCaseTypeId').val();	

		// if notification type is discontinue sale by-pass validation
		if(notificationType != '707003'){
			return true;
		}

		var totalSum = 0;
		var upperLimits = $('.upperLimit_validation');
	
		let i = 0;
	
		while (i < upperLimits.length) {
			
			var valueTmpMin="";
	
			if(language=="fr")
			{
				valueTmpMin=upperLimits[i].value.replace(/\,/g,".").replace(/\s+/g, '');
			}
			else if(language=="en")
			{
				valueTmpMin=upperLimits[i].value.replace(/\,/g,"").replace(/\s+/g, '');
			}
			totalSum += parseFloat(valueTmpMin) || 0;
		    i++;
		}
		totalSum = totalSum.toFixed(6);
		$('.limitUpperErrorValidation').val(totalSum);
		return totalSum >= 100 ; 
	}, minMsg);
	
	$.validator.addMethod("maxValue100", function() {	
		var notificationType = $('#submission_lkpCaseTypeId').val();	

		// if notification type is discontinue sale by-pass validation
		if(notificationType != '707003'){
			return true;
		}

		var totalSum = 0;
		var lowerLimits = $('.lowerLimit_validation');
		var mayContains = $('.may_contain');
	
		let i = 0;
	
		while (i < lowerLimits.length) {
			
			var valueTmpMax="";
			if(!mayContains[i].checked){
				if(language=="fr") {
					valueTmpMax=lowerLimits[i].value.replace(/\,/g,".").replace(/\s+/g, '');
				} else {
					valueTmpMax=lowerLimits[i].value.replace(/\,/g,"").replace(/\s+/g, '');
				}
			}
			totalSum += parseFloat(valueTmpMax) || 0;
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