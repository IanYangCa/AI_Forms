var formApp = angular.module('hcFormApp', ['angularFileUpload','commonCtrl']);

formApp.directive('onFinishRenderAffectedPersons', function ($timeout) {
    return {
    	restrict: 'A',
    	link: function (scope, element, attr) {
    		if (scope.$last === true) {
    			$timeout(function () {
    				scope.$emit('ngRepeatFinishedAffectedPersons');
    			});
    		}
    	}
    }
});

formApp.controller('hcFormCtrl', ['$scope', '$upload','$filter','$http', '$timeout', 'commonCtrlMethods', 
                         function ($scope, $upload, $filter, $http, $timeout, commonCtrlMethods) {
	 
	
	//new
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
    			  else if(value!=null && (key.indexOf("lkp")!=-1 || key.indexOf("ageRange")!=-1))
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
    			  $scope.isAutoFill=true; 
    			angular.element('#report_lkpReportTypeId').focus();
    		});
	}

	 $scope.$on('$locationChangeStart', function( event ) {
	        var answer = confirm("Are you sure you want to leave this page?")
	        if (!answer) {
	            event.preventDefault();
	        }
	    });
	 // CONFIRM BOX MESSAGES
	$scope.deleteAffectedPersonMsg = "Affected Person";
	$scope.deleteAffectedPersonMsgF ="la personne affectée";
	
	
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
    
    $scope.lstProductTypes = [
        {"id": "1", "name": "Oven"},
        {"id": "2", "name": "Microwave"},
        {"id": "3", "name": "Cell Phone"},
        {"id": "4", "name": "Hoverboard"},
        {"id": "5", "name": "Battery Charger"},
        {"id": "6", "name": "E-bike"},
        {"id": "7", "name": "Hot Water Tank"},
        {"id": "8", "name": "Space Heater - Portable"},
        {"id": "9", "name": "Refrigerator"},
        {"id": "10", "name": "Freezer"},
        {"id": "11", "name": "Furnace"},       
        {"id": "12", "name": "Lamp"},
        {"id": "13", "name": "Fan"},
        {"id": "14", "name": "Clothes Dryer"},
        {"id": "15", "name": "Extension Cord/Power bar"},
        {"id": "16", "name": "Rags/Clothing"},
        {"id": "17", "name": "Luminaire/Light Fixture"},
        {"id": "18", "name": "Hair Dryer"},
        {"id": "19", "name": "Curling Iron"},
        {"id": "20", "name": "Other/Not listed"}
    ];
    
    $scope.lstProductTypesF = [
    	{"id": "1", "name": "Four"},
        {"id": "2", "name": "Four à micro-ondes"},
        {"id": "3", "name": "Téléphone portable"},
        {"id": "4", "name": "Planche gyroscopique"},
        {"id": "5", "name": "Chargeurs de piles/batteries"},
        {"id": "6", "name": "Vélo électrique"},
        {"id": "7", "name": "Ballon d’eau chaude"},
        {"id": "8", "name": "Radiateur électrique portatif"},
        {"id": "9", "name": "Réfrigérateur"},
        {"id": "10", "name": "Congélateur"},
        {"id": "11", "name": "Fourneau"},       
        {"id": "12", "name": "Climatiseur"},
        {"id": "13", "name": "Lampe"},
        {"id": "14", "name": "Ventilateur"},
        {"id": "15", "name": "Sécheuse de linge"},
        {"id": "16", "name": "Rallonge électrique/barre d’alimentation"},
        {"id": "17", "name": "Chiffons/Vêtements"},
        {"id": "18", "name": "Séchoir à cheveux"},
        {"id": "19", "name": "Fer à friser"},
        {"id": "20", "name": "Autre/Non répertorié, veuillez décrire le produit"}		
    ];
    
    $scope.lstSex = [
        {"id": "52392", "name": "Female"},
        {"id": "52393", "name": "Male"},
		{"id": "616902", "name": "Other"}
    ];
    
    $scope.lstSexF = [
        {"id": "52392", "name": "Femme"},
        {"id": "52393", "name": "Homme"},
		{"id": "616902", "name": "Autre"}
    ];
    
    $scope.lstIncidentNature = [
        {"id": "1", "name": "Fire"},
        {"id": "2", "name": "Smoke"},
        {"id": "3", "name": "Overheat"},
        {"id": "4", "name": "Shock/Electrocution"},
        {"id": "5", "name": "Gas Leak"},
        {"id": "6", "name": "Activated Smoke Alarm"},
        {"id": "7", "name": "Activated Carbon Monoxide Alarm"},
        {"id": "8", "name": "Carbon Monoxide Detected"},
        {"id": "9", "name": "Product Defect"},
        {"id": "10", "name": "Other/Not listed"}
    ];

    $scope.lstIncidentNatureF = [
    	{"id": "1", "name": "Feu"},
        {"id": "2", "name": "Fumée"},
        {"id": "3", "name": "Surchauffe"},
        {"id": "4", "name": "Choc/électrocution"},
        {"id": "5", "name": "Fuite de gaz"},
        {"id": "6", "name": "Détecteur de fumée activé"},
        {"id": "7", "name": "Avertisseur de monoxyde de carbone activé"},
        {"id": "8", "name": "Monoxyde de carbone détecté"},
        {"id": "9", "name": "Défaut du produit"},
        {"id": "10", "name": "Autre/Non répertorié"}
   ];
	
    $scope.lstCivilianInjury = [
        {"id": "1", "name": "Death"},
        {"id": "2", "name": "Serious - hospitalized and/or work absence"},
        {"id": "3", "name": "Minor - no hospitalization or work absence"},
        {"id": "4", "name": "None"},
        {"id": "5", "name": "Unknown"}
    ];

    $scope.lstCivilianInjuryF = [
    	{"id": "1", "name": "Décès"},
        {"id": "2", "name": "Blessure"},
        {"id": "3", "name": "Aucune"},
        {"id": "4", "name": "Inconnue"},
        {"id": "5", "name": "Blessure grave"}
    ];
    
    $scope.lstSecuredBy = [
        {"id": "1", "name": "Not Secured"},
        {"id": "2", "name": "Fire Dept. Investigator"},
        {"id": "3", "name": "Insurance Investigator"},
        {"id": "4", "name": "Insurance Comp./Adjuster"},
        {"id": "5", "name": "Police"},
        {"id": "10", "name": "Other"}
    ];
    
    $scope.lstSecuredByF = [
    	{"id": "1", "name": "Non sécurisé"},
        {"id": "2", "name": "Enquêteur des pompiers"},
        {"id": "3", "name": "Enquêteur de l’assurance"},
        {"id": "4", "name": "Compagnie d’assurance/expert"},
        {"id": "5", "name": "Police"},
        {"id": "10", "name": "Autre"}
    ];
    
    $scope.lstCertBody = [
        {"id": "1", "name": "CSA"},
        {"id": "2", "name": "UL or ULC"},
        {"id": "3", "name": "Intertek"},
        {"id": "4", "name": "TUV"},
        {"id": "5", "name": "TSSA"},
        {"id": "6", "name": "ICC"}
    ];

    $scope.lstCertBodyF = [
    	{"id": "1", "name": "Association canadienne de normalisation (CSA)"},
        {"id": "2", "name": "Underwrite Laboratories (UL) ou société à responsabilité illimitée (SRI)"},
        {"id": "3", "name": "Intertek"},
        {"id": "4", "name": "TUV (Technischer Uberwachungsverein)"},
        {"id": "5", "name": "Office des normes techniques et de la sécurité (TSSA)"},
        {"id": "6", "name": "International Code Council (ICC)"}
    ];
    
    $scope.lstDocumentTypes = [        
        {"id": "52023", "name": "Correspondence"},
        {"id": "52027", "name": "Distribution Records (S13)"},
        {"id": "52052", "name": "Image - Incident"},
        {"id": "52053", "name": "Image - Location"},
        {"id": "52054", "name": "Image - Product"},
        {"id": "52055", "name": "Import Information"},
        {"id": "52056", "name": "Incident Report - Consumer"},
        {"id": "52057", "name": "Incident Report - Industry"},
        {"id": "52060", "name": "Label - Marketplace"},
        {"id": "52061", "name": "Label - Text"},
        {"id": "52020", "name": "Product Advertisement"},
        {"id": "52069", "name": "Product Specifications"},
        {"id": "52070", "name": "Proof of Accreditation"},
        {"id": "52071", "name": "Proof of Certification"},
        {"id": "52072", "name": "Proof of Standards Compliance"},
        {"id": "52074", "name": "Recall - Foreign"},
        {"id": "52086", "name": "Storage Information"},
        {"id": "52087", "name": "Test data"},
        {"id": "52088", "name": "Transport Information"},
        {"id": "52089", "name": "Other Documents"}
    ];
    
    $scope.lstDocumentTypesF = [
        {"id": "52023", "name": "Correspondance"},
        {"id": "52087", "name": "Données d'essai"},
        {"id": "52027", "name": "Dossiers de distribution (S13)"},
        {"id": "52060", "name": "Étiquette - Marché"},
        {"id": "52061", "name": "Étiquette - Texte"},
        {"id": "52052", "name": "Image - Incident"},
        {"id": "52053", "name": "Image - Localisation"},
        {"id": "52054", "name": "Image - Produit"},
        {"id": "52086", "name": "Information sur le stockage"},
        {"id": "52088", "name": "Information sur le transport"},
        {"id": "52055", "name": "Information sur l'importation"},
        {"id": "52070", "name": "Preuve d'accréditation"},
        {"id": "52071", "name": "Preuve de certification"},
        {"id": "52072", "name": "Preuve de conformité aux normes"},
        {"id": "52020", "name": "Publicité sur le produit"},
        {"id": "52074", "name": "Rappel - Affaires Étrangères"},
        {"id": "52056", "name": "Rapport d'incident - Consommateur"},
        {"id": "52057", "name": "Rapport d'incident - Industrie"},
        {"id": "52069", "name": "Spécifications du produit"},
        {"id": "52089", "name": "Autres documents"}
    ];
    
    $scope.lstMarkIsOn = [
        {"id": "1", "name": "Product"},
        {"id": "2", "name": "Packaging"},
        {"id": "3", "name": "Literature"}
        
    ];
    
    $scope.lstMarkIsOnF = [
    	{"id": "1", "name": "Produit"},
        {"id": "2", "name": "Emballage"},
        {"id": "3", "name": "Documentation"}
    ];
    
    $scope.ageRanges=[
		 {'text':'Infant (0-2)','id':'1', 'isSelected':false},
		 {'text':'Children (3- 11 years of age)','id':'2', 'isSelected':false},
		 {'text':'Youth (12-17 years of age)','id':'3', 'isSelected':false},
		 {'text':'Adult (18-64 years of age)','id':'4', 'isSelected':false},	  
		 {'text':'Senior (65 years of age or older)','id':'5', 'isSelected':false}];
    
    $scope.injuryTypes=[
		 {'text':'Bone injury or fracture','id':'1', 'isSelected':false},
		 {'text':'Electric Shock','id':'2', 'isSelected':false},
		 {'text':'Injury to muscle, ligament or joints','id':'3', 'isSelected':false},
		 {'text':'Minor cuts, abrasion, bruises','id':'4', 'isSelected':false},
		 {'text':'Smoke Inhalation - asphyxia/respiratory condition','id':'5', 'isSelected':false}, 
		 {'text':'Wounds - Cut/laceration/puncture','id':'6', 'isSelected':false},
		 {'text':'CO poisoning','id':'7', 'isSelected':false},
		 {'text':'Burn/Scald','id':'8', 'isSelected':false},
		 {'text':'Head, neck, spine injury','id':'9', 'isSelected':false},
		 {'text':'Other/Not Stated','id':'10', 'isSelected':false}];
    
    $scope.ageRangesF=[
		 {'text':'Nourrissons','id':'1', 'isSelected':false},
		 {'text':'Enfants (entre 3 et 11 ans)','id':'2', 'isSelected':false},
		 {'text':'Jeunes','id':'3', 'isSelected':false},
		 {'text':'Adultes','id':'4', 'isSelected':false},	  
		 {'text':'Aînés','id':'5', 'isSelected':false}];
   
   $scope.injuryTypesF=[
		 {'text':'Lésion osseuse ou fracture','id':'1', 'isSelected':false},
		 {'text':'Brûlure/ébouillantage','id':'2', 'isSelected':false},
		 {'text':'Choc électrique','id':'3', 'isSelected':false},
		 {'text':'Blessure à la tête, au cou, à la colonne vertébrale','id':'4', 'isSelected':false},
		 {'text':'Blessure musculaire, ligamentaire ou articulaire','id':'5', 'isSelected':false}, 
		 {'text':'Coupures mineures, écorchures, ecchymoses','id':'6', 'isSelected':false},
		 {'text':'Inhalation de fumée — Asphyxie/condition respiratoire','id':'7', 'isSelected':false},
		 {'text':'Plaies — Coupure/lacération/perforation','id':'8', 'isSelected':false},
		 {'text':'Intoxication au monoxyde de carbone','id':'9', 'isSelected':false},
		 {'text':'Autre/Non répertorié','id':'10', 'isSelected':false}];
   
    // Industry
    
    
    $scope.lstReportPurposes = [
	    {"id": "545623", "name": "14(2) - Information regarding incident (Section 7 not required)"},
        {"id": "545624", "name": "14(3) - Manufacturer/Importer report (Section 7 required)"},
        {"id": "545627", "name": "Notification - evaluated as not an incident"}	    
    ];
	
    
	$scope.lstReportPurposesF = [
	    {"id": "545623", "name": "14(2) - Renseignements concernant un incident (section 7 n'est pas nécessaire)"},
        {"id": "545624", "name": "14(3) - Fabricant - importateur seulement : rapport (section 7 est requise)"},
        {"id": "545627", "name": "Déclaration - non-considéré comme un incident"}
	];
    
    $scope.lstProductFromWhom = [
        {"id": "51748", "name": "Distributor"},
        {"id": "51749", "name": "Importer"},
        {"id": "51751", "name": "Manufacturer"},
        {"id": "51747", "name": "Retailer"}
    ];
    
    $scope.lstProductFromWhomF = [
        {"id": "51747", "name": "Détaillant"},
        {"id": "51748", "name": "Distributeur"},
        {"id": "51751", "name": "Fabricant"},
        {"id": "51749", "name": "Importateur"}
    ];
    
    $scope.lstcbiClaim = [
        {"id": "1501", "name": "Yes"},
        {"id": "1502", "name": "No"}
    ];
	
    $scope.lstcbiClaimF = [
        {"id": "1501", "name": "Oui"},
        {"id": "1502", "name": "Non"}
    ]; 
	
    $scope.lstfireContained = [
        {"id": "1501", "name": "Yes"},
        {"id": "1502", "name": "No"}
    ];
    
    $scope.lstfireContainedF = [
        {"id": "1501", "name": "Oui"},
        {"id": "1502", "name": "Non"}
    ];
    
    $scope.lstpropertyDamage = [
        {"id": "1501", "name": "Yes"},
        {"id": "1502", "name": "No"}
    ];
    
    $scope.lstpropertyDamageF = [
        {"id": "1501", "name": "Oui"},
        {"id": "1502", "name": "Non"}
    ];
    
    $scope.lstcertMark = [
        {"id": "1501", "name": "Yes"},
        {"id": "1502", "name": "No"}
    ];
    
    $scope.lstcertMarkF = [
        {"id": "1501", "name": "Oui"},
        {"id": "1502", "name": "Non"}
    ];
    
    $scope.lstauthorization = [
        {"id": "1501", "name": "Yes"},
        {"id": "1502", "name": "No"}
    ];
    
    $scope.lstauthorizationF = [
        {"id": "1501", "name": "Oui"},
        {"id": "1502", "name": "Non"}
    ];
    
    $scope.lstReporterType = [
        {"id": "51748", "name": "Distributor"},
        {"id": "51749", "name": "Importer"},
        {"id": "51751", "name": "Manufacturer"},
        {"id": "51747", "name": "Retailer"}
    ];
    
    $scope.lstReporterTypeF = [
        {"id": "51747", "name": "Détaillant"},
        {"id": "51748", "name": "Distributeur"},
        {"id": "51751", "name": "Fabricant"},
        {"id": "51749", "name": "Importateur"}
    ];
    
    $scope.lstHowAwares = [
        {"id": "1182", "name": "Direct Experience"},
        {"id": "1183", "name": "Consumer Report"},
        {"id": "1184", "name": "Trade Report"},
        {"id": "1185", "name": "Internal Testing"},
        {"id": "1186", "name": "Health Canada Notice"},
        {"id": "1187", "name": "Other"}
    ];
    
    $scope.lstHowAwaresF = [
        {"id": "1186", "name": "Avis de Santé Canada"},
        {"id": "1182", "name": "Expérience directe"}, 
        {"id": "1185", "name": "Essais internes"},
        {"id": "1183", "name": "Rapports de consommateur"},
        {"id": "1184", "name": "Rapports commerciaux"},
        {"id": "1187", "name": "Autre"}
    ];
	//----------------------------END OF FORM INCIDENT FOR INDUSTRY AND CONSUMER---------------------------------------------------------------------------
    
    //----------------------------START OF HANDLING REPORT SECTION---------------------------------------------------------------------------
    
    $scope.report = {};
    
	// Populate the case number field with the value in the "assignCaseNo" field (if there is any) 
	// when the report type is "Update".
	// Reset it when the report type is "New".
    $scope.populateCaseNumber = function (value) {
    	if ((value != null) && (value == 52387)) {
    		// Report type: "Update".
    		$scope.report.caseNo = $scope.form.assignCaseNo;
    	} else {
    		// Report type: "New".
    		$scope.report.caseNo = "";
    	}
	};
	
	// Set the default value to the report type.
	$scope.report.lkpReportTypeId = $scope.lstReportTypes[0].id;
	//----------------------------END OF HANDLING REPORT SECTION---------------------------------------------------------------------------
	
	//----------------------------START OF DOCUMENTS---------------------------------------------------------------------------
	// Note: the scope messages were passed in as parameters and not just commonCtrlMessages from commonCtrl.js because currently,
	//       the messages are properly set based on language.  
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
			                                                  'subscribe_link');}

	$scope.deleteAllDocuments = function(){commonCtrlMethods.deleteAllDocuments($scope.documents.document,$scope.totalFileSize,
			                                                                    $scope.fileCheckingError,$scope.filesRejected,$scope.fileSuccessMessage,
																				'subscribe_link');}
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
    
    $scope.addAffectedPerson = function () {
    	var currentIndex = $scope.incident.affectedPersons.affectedPerson.length;
    	$scope.incident.affectedPersons.affectedPerson.push({});
        $scope.incident.totalAffectedPersons.size = currentIndex + 1;
    };
    
    $scope.deleteAffectedPerson = function (index) {
        $scope.incident.affectedPersons.affectedPerson.splice(index, 1);
        var currentSize = $scope.incident.affectedPersons.affectedPerson.length;
        $scope.incident.totalAffectedPersons.size = currentSize;
        
        // Set focus to the first element of the next affected person block.
        // If there is no next block, set focus on the "Add a Person" button.
        if (index == currentSize) {
        	angular.element("#affectedPerson_addPerson").focus();
        } else {
        	$timeout(function () {
        		angular.element("#affectedPerson_incidentExperiencedDate_" + index).focus();
			});
        }
    };
    
    $scope.resetAgeInMonthsAndYears = function (index) {
    	$scope.incident.affectedPersons.affectedPerson[index].ageYrs = '';
    	$scope.incident.affectedPersons.affectedPerson[index].ageMths = '';
    	$scope.incident.affectedPersons.affectedPerson[index].ageMths_temp = '';
    }
    
    $scope.populateAgeInMonths = function (type, value, index) {    	  	
    	if (type == 'year') {
    		$scope.incident.affectedPersons.affectedPerson[index].ageMths = value * 12;
    	} else if (type == 'month') {
    		$scope.incident.affectedPersons.affectedPerson[index].ageMths = value;
    	}
	};
    
    $scope.$on('ngRepeatFinishedAffectedPersons', function() {
    	$("input[type=date]").trigger("wb-init.wb-date");
    	
    	// Set focus on the first element of the newly added affected person block.
    	var indexOfLastElement =null;
    	if($scope.incident.totalAffectedPersons!=null)
    		{
    	var indexOfLastElement = $scope.incident.totalAffectedPersons.size - 1;
    		}
    	
    	// Note if there is only one element, don't set focus 
    	// because it is not added by the "Add" button.
    	if (indexOfLastElement != 0) {
    		angular.element("#affectedPerson_incidentExperiencedDate_" + indexOfLastElement).focus();
    	}
    	//Apply the validation again after an affected person is added.  Do not re-validate on first initial load because that is already
    	//covered by $(".wb-frmvld").on("wb-ready.wb-frmvld", function (event) { in html form
    	if($scope.incident.affectedPersons.affectedPerson.length>1 && !$scope.isAutoFill)
		{    	
    	   var language = $( "html" ).attr("lang");
    	    validateNumberYearCPS('age_validation_year_CPS',language);
    	    validateNumberMonth('age_validation_month_CPS',language);
    	    validateNumberAffectedPersons('numAffectedPers_validation_CPS',language);
		}
    });
    //----------------------------END OF AFFECTED PERSON---------------------------------------------------------------------------
	
    //START OF SUBMISSION, PRODUCTLABEL AND FORM
	$scope.submission={};
	$scope.form={};
	$scope.productLabel={};
	//END OF SUBMISSION, PRODUCTLABEL AND FORM
    
    //----------------------------START OF CALLING COMMON FUNCTIONS---------------------------------------------------------------------------
	$scope.populateObjectPropertyByValue= function (valueFrom, valueTo, index) {
    	if (index == 0) {
    		var caseSubTypeValue="";
    		 //Death
    		if(valueFrom=="52121")
			 {
    			 caseSubTypeValue="51619";
			 }
    		 //Serious Injury
			 else if(valueFrom=="52122")
			 {
				 caseSubTypeValue="51620";
			 }
    		 //Injury
			 else if(valueFrom=="52123")
			 {
				 caseSubTypeValue="51621";
			 }
    		 //Product Defect
			 else if(valueFrom=="52124")
			 {
				 caseSubTypeValue="51622";
			 }
    		 //Incorrect/Insufficient Information   		
			 else if(valueFrom=="52125")
			 {	
	             caseSubTypeValue="51623";
	         }
    		 //Recall   		
			 else if(valueFrom=="52126")
			 {	
	             caseSubTypeValue="51624";
	         }
    		 //Property Damage   		
			 else if(valueFrom=="52127")
			 {	
	             caseSubTypeValue="51625";
	         }
    		 //Incident, No Injury 		
			 else if(valueFrom=="52128")
			 {	
	             caseSubTypeValue="52457";
	         }
    		 //Other  		
			 else if(valueFrom=="52129")
			 {	
	             caseSubTypeValue="51626";
	         }
			 else 
			 {
				 caseSubTypeValue="";
			 }		
    		commonCtrlMethods.populateObjectPropertyByValue(caseSubTypeValue, valueTo, $scope);
    	}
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
    $scope.copyText = function (val, nm) {
    	commonCtrlMethods.copyText(val, nm);    	
    };
	//----------------------------END OF CALLING COMMON FUNCTIONS--------------------------------------------------------------------------- 
    
	//----------------------------START OF EXPORT FUNCTIONS---------------------------------------------------------------------------
    $scope.exportSections = ['form',
                             'report',
                             'submission',
                             'submitter',
                             'incident',
                             'product',
                             'productLabel',
                             'whereGotPrdct',
                             'measure',
                             'documents',
                             'admin'];

    $scope.exportExclusions = [{'section': 'submitter', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name':'lstState'}, {'name': 'region'}]}, 
                               {'section': 'incident.affectedPersons.affectedPerson','fields': [{'name': 'ageRange'}, {'name': 'ageYrs'}, {'name': 'ageMths_temp'}]}, 
                               {'section': 'incident', 'fields': [{'name': 'totalAffectedPersons'}]}, 
              				   {'section': 'productLabel', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name': 'lstState'}, {'name': 'region'}]}, 
              				   {'section': 'whereGotPrdct', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name': 'lstState'}, {'name': 'region'}]},
              				   {'section': 'form', 'fields': [{'name': 'instructions'}, {'name': 'assignCaseNo'}, {'name': 'submissionNo'},{'name':'formEnvironment'}]},
              				   {'section': 'documents.document', 'fields': [{'name': 'fileDataUrl'}, {'name':'fileSize'}]},
              				   {'section': 'admin', 'fields': [{'name': 'submitOption'}]}];
    
    $scope.nameSpace="http://www.hc-sc.gc.ca/schema/CPS-SPC-0003.08";
    
    $scope.repeatSections = [['incident','affectedPersons','affectedPerson']];

    $scope.formDataChange = function() {
    	var language = $( "html" ).attr("lang");   	 	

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
     	if (language == "en")
     	{ 
     		languageId = 512051;
     		formIdentifier="CPS-SPC-0003.08";
     		instructions = "To View this form please visit https://healthycanadians.gc.ca/apps/radar/CPS-SPC-0003.08.html and go to the final section to load the form.";
  	 	} 
     	else
     	{  
     		languageId = 512052;
     		formIdentifier="CPS-SPC-0004.08";
     		instructions = "Pour consulter ce formulaire, veuillez visiter https://canadiensensante.gc.ca/apps/radar/CPS-SPC-0004.08.html et allez à la dernière section pour charger le formulaire.";
  	 	} 
     $scope.form.instructions=instructions;
     $scope.form.formIdentifier=formIdentifier;
   	 $scope.form.formLang=languageId;
   	 $scope.submission.prgrmId=1;
   	 $scope.submission.lkpCaseTypeId=51604;
   	 $scope.submission.subjectDefId=1;
   	 $scope.submission.lkpSubmissionTypeId=1532;
   	 $scope.productLabel.lkpContactContextId=51765;
    }

    $scope.importFormData = function() {
    	commonCtrlMethods.formDataImport($scope);
    };

    $scope.exportModel = function () {
        var language = $("html").attr("lang");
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

function validateWhereGotPrdctContactContext(errorMessage) {
	$("#whereGotPrdct_lkpContactContextId").each(function () {
		$(this).rules('add', {
			required: function(element) {
				return $("#whereGotPrdct_acquiredProductDate").val().length !== 0 ||
				       $("#whereGotPrdct_organizationName").val().length !== 0 ||
				       $("#whereGotPrdct_address").val().length !== 0 ||
				       $("#whereGotPrdct_city").val().length !== 0 ||
				       $("#whereGotPrdct_postalCode").val().length !== 0 ||
				       $("#whereGotPrdct_lstCountry").val().length !== 0 ||
				       $("#whereGotPrdct_website").val().length !== 0 ||
				       $("#whereGotPrdct_personName").val().length !== 0 ||
				       $("#whereGotPrdct_titleWithinOrganization").val().length !== 0 ||
				       $("#whereGotPrdct_email").val().length !== 0 ||
				       $("#whereGotPrdct_telephoneNumber").val().length !== 0 ||
				       $("#whereGotPrdct_faxNumber").val().length !== 0 ||
				       $("#whereGotPrdct_quantityOfProduct").val().length !== 0 ||
				       $("#whereGotPrdct_countryOfOrigin").val().length !== 0 ||
				       $("#whereGotPrdct_productionBeginDate").val().length !== 0 ||
				       $("#whereGotPrdct_productionEndDate").val().length !== 0 ||
				       $("#whereGotPrdct_distributionBeginDate").val().length !== 0 ||
				       $("#whereGotPrdct_distributionEndDate").val().length !== 0 ||
				       $("#whereGotPrdct_retailSaleBeginDate").val().length !== 0 ||
				       $("#whereGotPrdct_retailSaleEndDate").val().length !== 0;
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