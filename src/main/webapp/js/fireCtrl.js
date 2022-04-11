var formApp = angular.module('hcFormApp', ['angularFileUpload','commonCtrl']);

formApp.directive('onFinishRenderListingMarks', function ($timeout) {
    return {
    	restrict: 'A',
    	link: function (scope, element, attr) {
    		if (scope.$last === true) {
    			$timeout(function () {
    				scope.$emit('ngRepeatFinishedListingMarks', [scope.$index]);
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
	$scope.language = $( "html" ).attr("lang");
	$scope.addNewElement = '';
	$scope.alertCloseBtn = $scope.language == 'fr' ? "D'accord" : 'Ok';
	$scope.alertCloseBtnDesc =  $scope.language == 'fr' ? 'Fermer la boîte de dialogue' : 'Close dialog box';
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
    			  else if(value!=null && (key.indexOf("lkp")!=-1 || key.indexOf("ageRangeId")!=-1))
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
	$scope.deleteListingMarkInfo = "Listing mark information";
	$scope.deleteListingMarkInfoF ="Informations sur la marque de l'annonce";
	
	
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
        {"id": "657960", "name": "Oven"},
        {"id": "657961", "name": "Microwave"},
        {"id": "657962", "name": "Cell Phone"},
        {"id": "657963", "name": "Hoverboard"},
        {"id": "657964", "name": "Battery Charger"},
        {"id": "657965", "name": "E-bike"},
        {"id": "657966", "name": "Hot Water Tank"},
        {"id": "657967", "name": "Space Heater - Portable"},
        {"id": "657968", "name": "Refrigerator"},
        {"id": "657969", "name": "Freezer"},
        {"id": "657970", "name": "Furnace"},
        {"id": "657971", "name": "Air Conditioner"}, 
        {"id": "657972", "name": "Lamp"},
        {"id": "657973", "name": "Fan"},
        {"id": "14", "name": "Clothes Dryer"},
        {"id": "657975", "name": "Extension Cord/Power bar"},
        {"id": "657976", "name": "Rags/Clothing"},
        {"id": "657978", "name": "Luminaire/Light Fixture"},
        {"id": "657977", "name": "Hair Dryer"},
        {"id": "657980", "name": "Curling Iron"},
        {"id": "546577", "name": "Other/Not listed"}
    ];
    
    $scope.lstProductTypesF = [
    	{"id": "657960", "name": "Four"},
        {"id": "657961", "name": "Four à micro-ondes"},
        {"id": "657962", "name": "Téléphone portable"},
        {"id": "657963", "name": "Planche gyroscopique"},
        {"id": "657964", "name": "Chargeurs de piles/batteries"},
        {"id": "657965", "name": "Vélo électrique"},
        {"id": "657966", "name": "Ballon d’eau chaude"},
        {"id": "657967", "name": "Radiateur électrique portatif"},
        {"id": "657968", "name": "Réfrigérateur"},
        {"id": "657969", "name": "Congélateur"},
        {"id": "657970", "name": "Fourneau"},       
        {"id": "657971", "name": "Climatiseur"},
        {"id": "657972", "name": "Lampe"},
        {"id": "657973", "name": "Ventilateur"},
        {"id": "15", "name": "Sécheuse de linge"},
        {"id": "657975", "name": "Rallonge électrique/barre d’alimentation"},
        {"id": "657976", "name": "Chiffons/Vêtements"},
        {"id": "657977", "name": "Séchoir à cheveux"},
        {"id": "657980", "name": "Fer à friser"},
        {"id": "546577", "name": "Autre/Non répertorié, veuillez décrire le produit"}		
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
        {"id": "655976", "name": "Fire"},
        {"id": "655977", "name": "Smoke"},
        {"id": "655978", "name": "Overheat"},
        {"id": "655979", "name": "Shock/Electrocution"},
        {"id": "655980", "name": "Gas Leak"},
        {"id": "655981", "name": "Activated Smoke Alarm"},
        {"id": "655982", "name": "Activated Carbon Monoxide Alarm"},
        {"id": "655983", "name": "Carbon Monoxide Detected"},
        {"id": "655984", "name": "Product Defect"},
        {"id": "655985", "name": "Other/Not listed"}
    ];

    $scope.lstIncidentNatureF = [
    	{"id": "655976", "name": "Feu"},
        {"id": "655977", "name": "Fumée"},
        {"id": "655978", "name": "Surchauffe"},
        {"id": "655979", "name": "Choc/électrocution"},
        {"id": "655980", "name": "Fuite de gaz"},
        {"id": "655981", "name": "Détecteur de fumée activé"},
        {"id": "655982", "name": "Avertisseur de monoxyde de carbone activé"},
        {"id": "655983", "name": "Monoxyde de carbone détecté"},
        {"id": "655984", "name": "Défaut du produit"},
        {"id": "655985", "name": "Autre/Non répertorié"}
   ];
	
    $scope.lstCivilianInjury = [
        {"id": "655987", "name": "Death"},
        {"id": "655989", "name": "Serious - hospitalized and/or work absence"},
        {"id": "655990", "name": "Minor - no hospitalization or work absence"},
        {"id": "655991", "name": "Unknown"},
        {"id": "655992", "name": "None"}
    ];

    $scope.lstCivilianInjuryF = [
    	{"id": "655987", "name": "Décès"},
        {"id": "655989", "name": "Blessure"},
        {"id": "655990", "name": "Blessure grave"},
        {"id": "655991", "name": "Inconnue"},
        {"id": "655992", "name": "Aucune"}
        
    ];
    
    $scope.lstSecuredBy = [
        {"id": "656959", "name": "Not Secured"},
        {"id": "656954", "name": "Fire Dept. Investigator"},
        {"id": "656955", "name": "Insurance Investigator"},
        {"id": "656956", "name": "Insurance Comp./Adjuster"},
        {"id": "656957", "name": "Police"},
        {"id": "656958", "name": "Other"}
    ];
    
    $scope.lstSecuredByF = [
    	{"id": "656959", "name": "Non sécurisé"},
        {"id": "656954", "name": "Enquêteur des pompiers"},
        {"id": "656955", "name": "Enquêteur de l’assurance"},
        {"id": "656956", "name": "Compagnie d’assurance/expert"},
        {"id": "656957", "name": "Police"},
        {"id": "656958", "name": "Autre"}
    ];
    
    $scope.lstCertBody = [
        {"id": "657953", "name": "Canadian Standards Association (CSA)", "lang":"en"},
        {"id": "657954", "name": "Underwrite Laboratories (UL) or Unlimited Liability Corporation (ULC)", "lang":"en"},
        {"id": "657955", "name": "Intertek (ETL)", "lang":"en"},
        {"id": "657956", "name": "TUV Sud (Technischer Uberwachungsverein)", "lang":"en"},
        {"id": "657957", "name": "TUV Rheinland (Technischer Uberwachungsverein)", "lang":"en"},
        {"id": "657958", "name": "International Code Council (ICC)", "lang":"en"},
        {"id": "657959", "name": "Others (TBD)", "lang":"en"}
        
    ];
    
    $scope.lstCertBodyF = [
    	{"id": "657953", "name": "Association canadienne de normalisation (Groupe CSA)", "lang":"fr"},
        {"id": "657954", "name": "Société à responsabilité illimitée (SRI)", "lang":"fr"},
        {"id": "657955", "name": "Intertek (ETL)", "lang":"en"},
        {"id": "657956", "name": "TUV Sud (Technischer Uberwachungsverein)", "lang":"en"},
        {"id": "657957", "name": "TUV Rheinland (Technischer Uberwachungsverein)", "lang":"en"},
        {"id": "657958", "name": "International Code Council (CIC)", "lang":"en"},
        {"id": "657959", "name": "Autres (à déterminer)", "lang":"fr"}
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
        {"id": "657982", "name": "Product"},
        {"id": "657983", "name": "Packaging"},
        {"id": "657984", "name": "Literature"}
        
    ];
    
    $scope.lstMarkIsOnF = [
    	{"id": "657982", "name": "Produit"},
        {"id": "657983", "name": "Emballage"},
        {"id": "657984", "name": "Documentation"}
    ];
    
    $scope.ageRanges=[
		 {'text':'Infant (0-2)','id':'655993', 'isSelected':false},
		 {'text':'Children (3- 11 years of age)','id':'655994', 'isSelected':false},
		 {'text':'Youth (12-17 years of age)','id':'655995', 'isSelected':false},
		 {'text':'Adult (18-64 years of age)','id':'655996', 'isSelected':false},	  
		 {'text':'Senior (65 years of age or older)','id':'655997', 'isSelected':false}];
    
    $scope.injuryTypes=[
		 {'text':'Fracture','id':'562893', 'isSelected':false},
		 {'text':'Electric Shock','id':'562891', 'isSelected':false},
		 {'text':'Injury to muscle, ligament or joints','id':'655999', 'isSelected':false},
		 {'text':'Minor cuts, abrasion, bruises','id':'656951', 'isSelected':false},
		 {'text':'Smoke Inhalation - asphyxia/respiratory condition','id':'656950', 'isSelected':false}, 
		 {'text':'Wounds - Cut/laceration/puncture','id':'562890', 'isSelected':false},
		 {'text':'CO poisoning','id':'656952', 'isSelected':false},
		 {'text':'Burn/Scald','id':'562889', 'isSelected':false},
		 {'text':'Head, neck, spine injury','id':'655998', 'isSelected':false},
		 {'text':'Other/Not Stated','id':'562896', 'isSelected':false}];
    
    $scope.ageRangesF=[
		 {'text':'Nourrissons','id':'655993', 'isSelected':false},
		 {'text':'Enfants (entre 3 et 11 ans)','id':'655994', 'isSelected':false},
		 {'text':'Jeunes','id':'655995', 'isSelected':false},
		 {'text':'Adultes','id':'655996', 'isSelected':false},	  
		 {'text':'Aînés','id':'655997', 'isSelected':false}];
   
   $scope.injuryTypesF=[
		 {'text':'Lésion osseuse ou fracture','id':'562893', 'isSelected':false},
		 {'text':'Brûlure/ébouillantage','id':'562889', 'isSelected':false},
		 {'text':'Choc électrique','id':'562891', 'isSelected':false},
		 {'text':'Blessure à la tête, au cou, à la colonne vertébrale','id':'655998', 'isSelected':false},
		 {'text':'Coupures mineures, écorchures, ecchymoses','id':'656951', 'isSelected':false},
		 {'text':'Inhalation de fumée — Asphyxie/condition respiratoire','id':'656950', 'isSelected':false},
		 {'text':'Plaies — Coupure/lacération/perforation','id':'562890', 'isSelected':false},
		 {'text':'Intoxication au monoxyde de carbone','id':'656952', 'isSelected':false},
		 {'text':'Autre/Non répertorié','id':'562896', 'isSelected':false}];
   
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
        {"id": "1502", "name": "No"},
        {"id": "1503", "name": "Not Applicable"}
    ];
    
    $scope.lstfireContainedF = [
        {"id": "1501", "name": "Oui"},
        {"id": "1502", "name": "Non"},
        {"id": "1503", "name": "Ne s'applique pas"}
    ];
    
    $scope.lstpropertyDamage = [
        {"id": "1501", "name": "Yes"},
        {"id": "1502", "name": "No"},
        {"id": "1503", "name": "Not Applicable"}
    ];
    
    $scope.lstpropertyDamageF = [
        {"id": "1501", "name": "Oui"},
        {"id": "1502", "name": "Non"},
        {"id": "1503", "name": "Ne s'applique pas"}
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
    		angular.element("#document_documentType_0").focus();
    	}
    	

		$scope.messageTextBeginning = $scope.language == 'fr' ? "Êtes-vous certain de vouloir enlever les renseignements pour" : "Are you sure you want to remove ";
		$scope.component = '';
		$scope.componentIdx = '';
		$scope.componentPIdx = '';
		$scope.deleteComponentTitle = "Document";
		$scope.deleteComponentMsg = '';
		
		$scope.isAutoFillForDocumentType=false;
    	
    });
    
    
    $scope.messageTextBeginning = $scope.language == 'fr' ? "Êtes-vous certain de vouloir enlever les renseignements pour" : "Are you sure you want to remove ";
	$scope.component = '';
	$scope.componentIdx = '';
	$scope.componentPIdx = '';
	$scope.deleteComponentTitle = '';
	$scope.deleteComponentMsg = '';
	$scope.deleteComponent = function(component, index, pIndex, fileSize){
		$scope.component = component;
		$scope.componentIdx = index;
		$scope.componentPIdx = pIndex;
		$scope.fileSize = fileSize;
		//console.log("delete:" + component + " index:" + index + " parent index:" + pIndex);
		if ('document' == component){
			$scope.deleteComponentTitle = 'Document' ; 
			$scope.deleteComponentMsg = $scope.messageTextBeginning + " " + $scope.deleteComponentTitle + " " + (index + 1) + '?';
		} else if ('allDocuments' == component){
			$scope.deleteComponentTitle = 'Documents' ; 
			$scope.deleteComponentMsg = $scope.messageTextBeginning + " " + $scope.deleteComponentTitle + '?';
		} else if ('certificationMark' == component){
			$scope.deleteComponentTitle = $scope.language == 'fr' ? $scope.deleteListingMarkInfoF : $scope.deleteListingMarkInfo ; 
			$scope.deleteComponentMsg = $scope.messageTextBeginning + " " + $scope.deleteComponentTitle + " " + (index + 1) + '?';
		}
//		$('#mid-screen').trigger('open.wb-overlay');
		wb.doc.trigger( "open.wb-lbx", [ [ { src: "#mid-screen", type: "inline"} ],true ]);
	};


	$scope.confirmDelComponent = function(){
		console.log("confirmed delete:" + $scope.component + " index:" + $scope.componentIdx + " parent index:" + $scope.componentPIdx +" filesize:" + $scope.fileSize);
	
		if ('document' == $scope.component){
			$scope.deleteDocument($scope.componentIdx, $scope.fileSize);
			if($scope.componentIdx === $scope.documents.document.length){
				$scope.skipTo = 'document_uploadButton';
			} else {
				$scope.skipTo = 'document_documentType_' + $scope.componentPIdx;
			}
			focusOnElement($scope.skipTo);
		} else if ('allDocuments' == $scope.component){
			$scope.deleteAllDocuments();
			focusOnElement('document_uploadButton');
		} else if ('certificationMark' == $scope.component){
			$scope.deleteCertificationMark($scope.componentIdx);
			if($scope.componentIdx === $scope.productLabel.certificationMarks.certificationMark.length){
				$scope.skipTo = 'certificationMark_addMark';
			} else {
				$scope.skipTo = 'certificationMark_certificationBody_' + $scope.componentIdx;
			}
			focusOnElement($scope.skipTo);
		} 
	};
    
    
	// End: handle adding/removing documents.
	
   //----------------------------END OF DOCUMENTS---------------------------------------------------------------------------
	
  //----------------------------START OF INCIDENT---------------------------------------------------------------------------
	$scope.incident={};
	$scope.incident.ageRanges={};
	$scope.incident.ageRanges.ageRangeId=[];
	$scope.incident.injuryTypes={};
	$scope.incident.injuryTypes.injuryType=[];
	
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
	
  //----------------------------END OF INCIDENT-----------------------------------------------------------------------------
    
  //----------------------------START OF LISTING MARK INFORMATION---------------------------------------------------------------------------
	$scope.productLabel = {};
	$scope.productLabel.certificationMarks = {};
    $scope.productLabel.certificationMarks.certificationMark = [{}];
    $scope.productLabel.totalcertificationMarks = {size: 1};
    
    $scope.addCertificationMark = function () {
    	var currentIndex = $scope.productLabel.certificationMarks.certificationMark.length;
    	$scope.productLabel.certificationMarks.certificationMark.push({});
        $scope.productLabel.totalcertificationMarks.size = currentIndex + 1;
    };
    
    $scope.deleteCertificationMark = function (index) {
        $scope.productLabel.certificationMarks.certificationMark.splice(index, 1);
        var currentSize = $scope.productLabel.certificationMarks.certificationMark.length;
        $scope.productLabel.totalcertificationMarks.size = currentSize;
        
        // Set focus to the first element of the next affected person block.
        // If there is no next block, set focus on the "Add a Person" button.
        if (index == currentSize) {
        	angular.element("#certificationMark_addMark").focus();
        } else {
        	$timeout(function () {
        		angular.element("#certificationMark_certificationBody_" + currentIndex).focus();
			});
        }
    };
    
    $scope.$on('ngRepeatFinishedListingMarks', function() {

		// Set focus on the first element of the newly added listing marks.
		var indexOfLastElement=null;
		if($scope.productLabel.totalcertificationMarks!=null)
		{
			indexOfLastElement = $scope.productLabel.totalcertificationMarks.size - 1;
		}
		// Note if there is only one element, don't set focus 
		if (indexOfLastElement != 0) {
			angular.element("#certificationMark_certificationBody_" + indexOfLastElement).focus();
		}
	});
    
    //----------------------------END OF LISTING MARK INFORMATION---------------------------------------------------------------------------
	
    //START OF SUBMISSION, PRODUCTLABEL AND FORM
	$scope.submission={};
	$scope.form={};
	$scope.incident={};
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
	//----------------------------END OF CALLING COMMON FUNCTIONS--------------------------------------------------------------------------- 
    
	//----------------------------START OF EXPORT FUNCTIONS---------------------------------------------------------------------------
    $scope.exportSections = ['form',
                             'report',
                             'submission',
                             'submitter',
                             'incident',
                             'product',
                             'productLabel',
                             'documents'];

    $scope.exportExclusions = [{'section': 'submitter', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name':'lstState'}, {'name': 'region'}]}, 
                               {'section': 'productLabel.totalcertificationMarks','fields': [{'name': 'size'}]},
              				   {'section': 'productLabel', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name': 'lstState'}, {'name': 'region'}]}, 
              				   {'section': 'whereGotPrdct', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name': 'lstState'}, {'name': 'region'}]},
              				   {'section': 'form', 'fields': [{'name': 'instructions'}, {'name': 'assignCaseNo'}, {'name': 'submissionNo'},{'name':'formEnvironment'}]},
              				   {'section': 'documents.document', 'fields': [{'name': 'fileDataUrl'}, {'name':'fileSize'}]},
              				   {'section': 'admin', 'fields': [{'name': 'submitOption'}]}];
    
    $scope.nameSpace="http://www.hc-sc.gc.ca/schema/CPS-SPC-0009.08";
    
    $scope.repeatSections = [['productLabel','certificationMarks','certificationMark']];

    $scope.formDataChange = function() {
    	var language = $("html").attr("lang");
    	var agesObject;
    	var injuryTypeObject;
 	 
    	if(language=="en")
    	{
    		agesObject=$scope.ageRanges;
    		injuryTypeObject=$scope.injuryTypes
		}
		else if(language=="fr")
		{
			agesObject=$scope.ageRangesF;
    		injuryTypeObject=$scope.injuryTypesF
		}
		//Check ingredient categories for any checked checkboxes
		 
		//Empty previous values from array in order to store the new values.
    	$scope.incident.ageRanges={};
    	$scope.incident.ageRanges.ageRangeId=[];
    	$scope.incident.injuryTypes={};
    	$scope.incident.injuryTypes.injuryType=[];
    	$scope.addCategoryForXml(agesObject,$scope.incident.ageRanges.ageRangeId);
    	$scope.addCategoryForXml(injuryTypeObject,$scope.incident.injuryTypes.injuryType);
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
     		$scope.loadAreaFormFunctionChkbx($scope["incident"],$scope.ageRanges);
     		languageId = 512051;
     		formIdentifier="CPS-SPC-0009.08";
     		instructions = "To View this form please visit https://healthycanadians.gc.ca/apps/radar/CPS-SPC-0009.08.html and go to the final section to load the form.";
  	 	} 
     	else
     	{  
     		$scope.loadAreaFormFunctionChkbx($scope["incident"],$scope.ageRangesF);
     		languageId = 512052;
     		formIdentifier="CPS-SPC-0010.08";
     		instructions = "Pour consulter ce formulaire, veuillez visiter https://canadiensensante.gc.ca/apps/radar/CPS-SPC-0010.08.html et allez à la dernière section pour charger le formulaire.";
  	 	} 
     $scope.form.instructions=instructions;
     $scope.form.formIdentifier=formIdentifier;
   	 $scope.form.formLang=languageId;
   	 $scope.submission.prgrmId=1;
   	 $scope.submission.lkpCaseTypeId=51605;
   	 $scope.submission.subjectDefId=1;
   	 $scope.submission.lkpSubmissionTypeId=1531;
    }

    $scope.importFormData = function() {
    	
    	var checkBoxArrays = 
			[ {'section': 'incident.ageRanges', 'fields': {'name':'ageRangeId'},'scopeArrayE': 'ageRanges', 'scopeArrayF':'ageRangesF'}
			 ,{'section': 'incident.injuryTypes', 'fields': {'name':'injuryType'},'scopeArrayE': 'injuryTypes', 'scopeArrayF':'injuryTypesF'}
			];
	
        commonCtrlMethods.formDataImport($scope,checkBoxArrays);
    };

    $scope.exportModel = function () {
    	var language = $("html").attr("lang");
    	var agesObject;
    	var injuryTypeObject;
 	 
    	if(language=="en")
    	{
    		agesObject=$scope.ageRanges;
    		injuryTypeObject=$scope.injuryTypes
		}
		else if(language=="fr")
		{
			agesObject=$scope.ageRangesF;
    		injuryTypeObject=$scope.injuryTypesF
		}
		//Check ingredient categories for any checked checkboxes
		 
		//Empty previous values from array in order to store the new values.
    	$scope.incident.ageRanges={};
    	$scope.incident.ageRanges.ageRangeId=[];
    	$scope.incident.injuryTypes={};
    	$scope.incident.injuryTypes.injuryType=[];
    	$scope.addCategoryForXml(agesObject,$scope.incident.ageRanges.ageRangeId);
    	$scope.addCategoryForXml(injuryTypeObject,$scope.incident.injuryTypes.injuryType);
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