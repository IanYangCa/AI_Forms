var formApp = angular.module('hcFormApp', ['angularFileUpload','commonCtrl']);

formApp.config([
	'$compileProvider',
	function($compileProvider) {  
		$compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|data):/);
	}
]);

// Detect change when the select drop down menu is chosen using cursor keys.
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
	controller: function($scope, commonCtrlLabels,commonCtrlMessages,commonCtrlArrays,commonCtrlDropDownListValues) {
			var language = $( "html" ).attr("lang");
			$scope.fileExtensionList=commonCtrlArrays.fileExtensionList;
				if(language=='en') {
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
				else if (language=='fr') {
					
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


formApp.controller('hcFormCtrl', ['$scope', '$upload','$filter','$http','commonCtrlMethods', function ($scope, $upload, $filter, $http, commonCtrlMethods) {

    $scope.$on('$locationChangeStart', function( event ) {
        var answer = confirm("Are you sure you want to leave this page?")
        if (!answer) {
            event.preventDefault();
        }
    });

	// Populate the case number field with the value in the "form.caseNo" field (if there is any)
	// when the report type is "Update".
	// Reset it when the report type is "New".
    $scope.populateCaseNumber = function (value) {
    	if ((value != null) && (value == 52387)) {
    		// Report type: "Update".
    		$scope.report.caseNo = $scope.form.caseNo;
    	} else {
    		// Report type: "New".
    		$scope.report.caseNo = "";
    	}
	};
	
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

    //----------------------------START OF AFFECTED PERSON---------------------------------------------------------------------------
	$scope.incident = {};	
    $scope.incident.affectedPersons = [{order: 0}];
    $scope.incident.totalAffectedPersons = {size: 1};
    
    $scope.addAffectedPerson = function () {
    	var currentIndex = $scope.incident.affectedPersons.length;
    	$scope.incident.affectedPersons.push({order:currentIndex});
        $scope.incident.totalAffectedPersons.size = currentIndex + 1;
    };
    
    $scope.deleteAffectedPerson = function (index) {
        $scope.incident.affectedPersons.splice(index, 1);
        
        var index, currentSize = $scope.incident.affectedPersons.length;
        for (index = 0; index < currentSize; index++) {
        	$scope.incident.affectedPersons[index].order = index;
        }
        
        $scope.incident.totalAffectedPersons.size = currentSize;
    };
    
    $scope.resetAgeInMonthsAndYears = function (index) {
    	$scope.incident.affectedPersons[index].ageYrs = '';
    	$scope.incident.affectedPersons[index].ageMths = '';
    }
    
    $scope.populateAgeInMonths = function (value, index) {
		$scope.incident.affectedPersons[index].ageMths = value * 12;
	};
    
    // Comment out. Seems useless now.
    //$scope.personCount = $scope.incident.affectedPersons.length;
    
    $scope.$on('ngRepeatFinished', function() {
    	$("input[type=date]").trigger("wb-init.wb-date");
    });
    //----------------------------END OF AFFECTED PERSON---------------------------------------------------------------------------
    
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
	//----------------------------END OF CALLING COMMON FUNCTIONS---------------------------------------------------------------------------
    
    //----------------------------START OF FORM INCIDENT FOR INDUSTRY AND CONSUMER---------------------------------------------------------------------------
	//----------------------------START OF FORM INCIDENT FOR INDUSTRY AND CONSUMER---------------------------------------------------------------------------
    $scope.lstReportTypes = [
        {"id": "52386", "name": "New"},
        {"id": "52387", "name": "Update"}
    ];
    
    $scope.lstReportTypesF = [
        {"id": "52386", "name": "Nouveau"},
        {"id": "52387", "name": "Mise à jour"}
    ];
    
    // Note the values in this array are stored in a alphabetical order based on english values
    $scope.reportPurposes = [
	    {"text":"14(2) - Information regarding incident (Section 7 not required)", 		"value":"518073", "isSelected":false},
        {"text":"14(3) - Manufacturer/Importer report (Section 7 required)", 			"value":"518074", "isSelected":false},
        {"text":"Notification - evaluated as not an incident", 							"value":"518075", "isSelected":false}];
	
    // Note the values in this array are stored in a alphabetical order based on french values
	$scope.reportPurposesF = [
	    {"text":"14(2) - Renseignements concernant un incident (section 7 n'est pas nécessaire)", 	"value":"518073", "isSelected":false},
	    {"text":"14(3) - Fabricant - importateur seulement : rapport (section 7 est requise)", 		"value":"518074", "isSelected":false},
	    {"text":"Déclaration - non-considéré comme un incident", 									"value":"518075", "isSelected":false}];
   
    $scope.lstProductTypes = [
           {"id": "52180", "name": "Asbestos"},
           {"id": "52181", "name": "Booster Seat"},
           {"id": "52182", "name": "Candle"},
           {"id": "52183", "name": "Carpet"},
           {"id": "52184", "name": "Carriage, Stroller"},
           {"id": "52185", "name": "Cellulose Insulation"},
           {"id": "52186", "name": "Charcoal"},
           {"id": "52187", "name": "Chemical Product"},
           {"id": "52188", "name": "Child Restraint System"},
           {"id": "52189", "name": "Children's Sleepwear"},
           {"id": "52190", "name": "Children's Jewellery"},
           {"id": "52191", "name": "Cosmetic"},	
           {"id": "52192", "name": "Crib, Cradle, Bassinet"},
           {"id": "52193", "name": "Electrical"},
           {"id": "52194", "name": "Expansion Gate"},	
           {"id": "52195", "name": "Face Protector"},	
           {"id": "52196", "name": "Glass Door or Enclosure"},
           {"id": "52197", "name": "Glazed Ceramics or Glassware"},
           {"id": "52198", "name": "Hockey Helmet"},
           {"id": "52199", "name": "Infant Feeding Bottle Nipples"},
           {"id": "52200", "name": "Kettles"},
           {"id": "52201", "name": "Lead (Contact with Mouth)"},
           {"id": "52202", "name": "Lighter"},
           {"id": "52203", "name": "Matches"},
           {"id": "52204", "name": "Mattress"},
           {"id": "52205", "name": "Pacifier"},
           {"id": "52206", "name": "Playpen"},
           {"id": "52207", "name": "Science Education Set"},
           {"id": "52208", "name": "Smoke/Fire Alarm/Detector"},
           {"id": "52209", "name": "Soda Bottle"},	
           {"id": "52210", "name": "Surface Coating"},		
           {"id": "52211", "name": "Tent"},	
           {"id": "52212", "name": "Textile"},
           {"id": "52213", "name": "Toy"},
           {"id": "52214", "name": "Vinyl Toy"},
           {"id": "52215", "name": "Window Covering"},
           {"id": "52216", "name": "Other-Not On This List"}		
    ];
    
    $scope.lstProductTypesF = [
           {"id": "52208", "name": "Alarme  ou  détecteur de fumée  ou  d'incendie"},                    
           {"id": "52203", "name": "Allumettes"},
           {"id": "52180", "name": "Amiante"},
           {"id": "52194", "name": "Barrières extensibles"},
           {"id": "52190", "name": "Bijoux pour enfants"},          
           {"id": "52182", "name": "Bougie"},
           {"id": "52200", "name": "Bouilloires"},
           {"id": "52209", "name": "Bouteille de soda"},
           {"id": "52202", "name": "Briquet"},
           {"id": "52198", "name": "Casque de hockey"},
           {"id": "52197", "name": "Céramiques ou verre émaillés"},
           {"id": "52186", "name": "Charbon de bois"},
           {"id": "52191", "name": "Cosmétique"},
           {"id": "52215", "name": "Couvre-fenètres"},
           {"id": "52193", "name": "Électriques"},
           {"id": "52188", "name": "Ensemble de retenue d'enfant"},
           {"id": "52185", "name": "Isolant cellulosique"},
           {"id": "52213", "name": "Jouet"},
           {"id": "52214", "name": "Jouets en vinyle"},
           {"id": "52207", "name": "Kit d'expérience scientifique"},
           {"id": "52184", "name": "Landaus, poussettes"},
           {"id": "52192", "name": "Lits d'enfant et berceaux"},
           {"id": "52204", "name": "Matelas"},
           {"id": "52206", "name": "Parcs pour enfants"},
           {"id": "52201", "name": "Plomb (contact avec la bouche)"},
           {"id": "52196", "name": "Portes contenant du verre"},
           {"id": "52187", "name": "Produits chimiques"},
           {"id": "52195", "name": "Protection du visage"},
           {"id": "52210", "name": "Revêtement de surface"},
           {"id": "52181", "name": "Siège d'appoint"}, 
           {"id": "52205", "name": "Sucette"},
           {"id": "52183", "name": "Tapis"},
           {"id": "52211", "name": "Tente"},
           {"id": "52199", "name": "Tétines de biberon"},
           {"id": "52212", "name": "Textile"},
           {"id": "52189", "name": "Vêtements de nuit pour enfants"},
           {"id": "52216", "name": "Autres - pas sur cette liste"}		
    ];
      
    $scope.lstSex= [
         {"id": "52392", "name": "Female"},                
         {"id": "52393", "name": "Male"}
    ];
    
    $scope.lstSexF= [
        {"id": "52392", "name": "Femme"},                
        {"id": "52393", "name": "Homme"}
    ];
    
    $scope.lstIncidentType= [
         {"id": "51619", "name": "Death"},                
         {"id": "51620", "name": "Serious Injury"},
         {"id": "51621", "name": "Injury"},
         {"id": "51622", "name": "Product Defect"},
         {"id": "51623", "name": "Incorrect/Insufficient Information"},
         {"id": "51624", "name": "Recall"},
         {"id": "51625", "name": "Property Damage"},
         {"id": "52457", "name": "Incident, No Injury"},
         {"id": "51626", "name": "Other"}
    ];

    $scope.lstIncidentTypeF= [
        {"id": "51619", "name": "Mort"},                
        {"id": "51620", "name": "Blessure grave"},
        {"id": "51621", "name": "Blessure"},
        {"id": "51622", "name": "Défectuosité du produit"},
        {"id": "51623", "name": "Information inexacte ou insuffisante"},
        {"id": "51624", "name": "Rappel"},
        {"id": "51625", "name": "Dommages matériaux"},
        {"id": "52457", "name": "Incident sans dommage"},
        {"id": "51626", "name": "Autre"}
    ];
	
    $scope.lstInjury= [
        {"id": "52135", "name": "No Injury"},                
        {"id": "52136", "name": "Amputation"},
        {"id": "52138", "name": "Bruise/Abrasion/Contusion/Pinching"},
        {"id": "52139", "name": "Burn/Scald"},
        {"id": "52151", "name": "Choking"},
        {"id": "52140", "name": "Concussion"},
        {"id": "52141", "name": "Cut/Laceration"},
        {"id": "52144", "name": "Dislocation"},
        {"id": "52145", "name": "Drowning"},
        {"id": "52146", "name": "Electric Shock"},
        {"id": "52137", "name": "Fracture"},
        {"id": "511050", "name": "Inflammation/Irritation/Dermatitis"},
        {"id": "52152", "name": "Ingested Object"},
        {"id": "52148", "name": "Internal Organ Injury"},
        {"id": "52147", "name": "Piercing/puncturing/penetration"},
        {"id": "52153", "name": "Poisoning"},
        {"id": "52157", "name": "Strain / Sprain"},
        {"id": "52149", "name": "Strangulation"},
        {"id": "511051", "name": "Suffocation"},
        {"id": "52158", "name": "Other/Not Stated"}
    ];

    $scope.lstInjuryF= [
       {"id": "52135", "name": "Aucune blessure"},      
       {"id": "52136", "name": "Amputation"},
       {"id": "52139", "name": "Brûlure, ébouillantement"},
       {"id": "52146", "name": "Choc électrique"},
       {"id": "52140", "name": "Commotion"},
       {"id": "52141", "name": "Coupure, lacération"},
       {"id": "52138", "name": "Ecchymose, éraflure, contusion, pincement"},       
       {"id": "52153", "name": "Empoisonnement"},
       {"id": "52151", "name": "Étouffement"},
       {"id": "52149", "name": "Étranglement"},
       {"id": "52157", "name": "Foulure, entorse"},
       {"id": "52137", "name": "Fracture"},
       {"id": "511050", "name": "Inflammation, irritation, dermatite"},
       {"id": "52148", "name": "Lésion d'organe interne"},
       {"id": "52144", "name": "Luxation"},
       {"id": "52145", "name": "Noyade"},      
       {"id": "52152", "name": "Objet ingéré"},      
       {"id": "52147", "name": "Perçage, perforation, pénétration"},     
       {"id": "511051", "name": "Suffocation"},
       {"id": "52158", "name": "Autre, non spécifié"}
    ];   
    
    $scope.lstTreatment= [
        {"id": "52299", "name": "None"},                
        {"id": "52300", "name": "First Aid"},
        {"id": "52301", "name": "Provincial Health Care Info Service"},
        {"id": "52302", "name": "Poison Control Centre"},
        {"id": "52303", "name": "Family Doctor"},
        {"id": "52304", "name": "Hospital-Emergency Room"},
        {"id": "52305", "name": "Hospital-Other"},
        {"id": "52306", "name": "Other Medical Professional"},
        {"id": "52307", "name": "Other"},
        {"id": "52308", "name": "Unknown"}
    ];
    
    $scope.lstTreatmentF= [
       {"id": "52299", "name": "Aucun"},
       {"id": "52305", "name": "Autre service d'un hôpital"},
       {"id": "52306", "name": "Autre professionnel de la santé"},
       {"id": "52302", "name": "Centre anti-poison"},
       {"id": "52303", "name": "Médecin de famille"},
       {"id": "52300", "name": "Premiers soins"},
       {"id": "52301", "name": "Service infosanté provincial"},
       {"id": "52304", "name": "Urgence d'un hôpital"},
       {"id": "52307", "name": "Autre"},
       {"id": "52308", "name": "Inconnu"}
    ];
      
    $scope.lstBodyPart= [
       {"id": "51581", "name": "25-50% of body"},
       {"id": "51582", "name": "All parts of the body"},
       {"id": "51583", "name": "Ankle"},
       {"id": "51584", "name": "Arm"},
       {"id": "51585", "name": "Ear"},
       {"id": "51586", "name": "Elbow"},
       {"id": "51587", "name": "Eyeball"},
       {"id": "51588", "name": "Face (including eyelid, eye area and nose)"},
       {"id": "51589", "name": "Finger"},
       {"id": "51590", "name": "Foot"},
       {"id": "51591", "name": "Hand"},
       {"id": "51592", "name": "Internal (use with aspiration and ingestion)"},
       {"id": "51593", "name": "Knee"},
       {"id": "51594", "name": "Leg"},
       {"id": "51595", "name": "Mouth"},
       {"id": "51596", "name": "Neck"},
       {"id": "51598", "name": "Pubic Region"},
       {"id": "51599", "name": "Shoulder (including clavicle, collarbone)"},
       {"id": "51600", "name": "Toe"},
       {"id": "51601", "name": "Trunk"},
       {"id": "51602", "name": "Wrist"},
       {"id": "51597", "name": "Not Recorded"}
    ];

    $scope.lstBodyPartF= [
       {"id": "51581", "name": "25-50% Du corps"},
       {"id": "51582", "name": "Toutes les parties du corps"},
       {"id": "51584", "name": "Bras"},
       {"id": "51595", "name": "Bouche"},
       {"id": "51583", "name": "Cheville"},
       {"id": "51596", "name": "Cou"},
       {"id": "51586", "name": "Coude"},
       {"id": "51589", "name": "Doigt"},
       {"id": "51599", "name": "Épaule (y compris la clavicule)"},
       {"id": "51593", "name": "Genou"},
       {"id": "51587", "name": "Globe oculaire"},
       {"id": "51592", "name": "Interne (à utiliser avec aspiration et ingestion)"},
       {"id": "51594", "name": "Jambe"},
       {"id": "51591", "name": "Main"},
       {"id": "51585", "name": "Oreille"},
       {"id": "51600", "name": "Orteil"},
       {"id": "51590", "name": "Pied"},
       {"id": "51602", "name": "Poignet"},
       {"id": "51598", "name": "Région pubienne"},
       {"id": "51601", "name": "Tronc"},
       {"id": "51588", "name": "Visage (Y compris le contour des yeux, les paupi�res et le nez)"},
       {"id": "51597", "name": "Pas enregistré"}
    ];
    
    $scope.lstDocumentTypes= [
       {"id": "52020", "name": "Advertisement"},                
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
       {"id": "52069", "name": "Product Specifications"},
       {"id": "52070", "name": "Proof of Accreditation"},
       {"id": "52071", "name": "Proof of Certification"},
       {"id": "52072", "name": "Proof of Standards Compliance"},
       {"id": "52074", "name": "Recall - Foreign"},
       {"id": "52086", "name": "Storage Information"},
       {"id": "52087", "name": "Test data"},
       {"id": "52088", "name": "Transport Information"},
       {"id": "52089", "name": "Other"}
   ];
                          
    $scope.lstDocumentTypesF= [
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
       {"id": "52020", "name": "Publicité"},
       {"id": "52074", "name": "Rappel - Affaires Étrangères"},
       {"id": "52056", "name": "Rapport d'incident - Consommateur"},
       {"id": "52057", "name": "Rapport d'incident - Industrie"},      
       {"id": "52069", "name": "Spécifications du produit"},
       {"id": "52089", "name": "Autre"}
    ];    
    
    $scope.lstReleaseInfo= [
      {"id": "52131", "name": "Yes"},
      {"id": "52132", "name": "No"},
      {"id": "52133", "name": "Not Assessed"}
    ]; 
                       
    $scope.lstReleaseInfoF= [
     {"id": "52131", "name": "Oui"},
     {"id": "52132", "name": "Non"},
     {"id": "52133", "name": "Non évaluée"}
    ];
   
    //Industry
    
    $scope.lstProductFromWhom= [
       {"id": "52431", "name": "Distributor"},                
       {"id": "52432", "name": "Importer"},
       {"id": "52433", "name": "Manufacturer"},
       {"id": "52430", "name": "Retailer"}
    ];
    
    $scope.lstProductFromWhomF= [
      {"id": "52430", "name": "Détaillant"},                
      {"id": "52431", "name": "Distributeur"},
      {"id": "52433", "name": "Fabricant"},
      {"id": "52432", "name": "Importateur"}
     
    ];
    
    $scope.lstcbiClaim= [
      {"id": "52390", "name": "Yes"},                
      {"id": "52391", "name": "No"}
    ];

    $scope.lstcbiClaimF= [
      {"id": "52390", "name": "Oui"},                
      {"id": "52391", "name": "Non"}
    ]; 

    $scope.lstCorrectiveMeasure= [
       {"id": "52394", "name": "Yes"},                
       {"id": "52395", "name": "No"}
    ];
    
    $scope.lstCorrectiveMeasureF= [
      {"id": "52394", "name": "Oui"},                
      {"id": "52395", "name": "Non"}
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
          
    $scope.lstHowAwares= [
       {"id": "1182", "name": "Direct Experience"},                
       {"id": "1183", "name": "Consumer Report"},
       {"id": "1184", "name": "Trade Report"},
       {"id": "1185", "name": "Internal Testing"},
       {"id": "1186", "name": "Health Canada Notice"},
       {"id": "1187", "name": "Other"}
    ];
   
    $scope.lstHowAwaresF= [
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
    
	// Populate the case number field with the value in the "form.caseNo" field (if there is any) 
	// when the report type is "Update".
	// Reset it when the report type is "New".
    $scope.populateCaseNumber = function (value) {
    	if ((value != null) && (value == 52387)) {
    		// Report type: "Update".
    		$scope.report.caseNo = $scope.form.caseNo;
    	} else {
    		// Report type: "New".
    		$scope.report.caseNo = "";
    	}
	};
	
	// Set the default value to the report type.
	$scope.report.catReportTypeId = $scope.lstReportTypes[0].id;
	
	// Need to do this to manually save the ids of the checkboxes to the model.
	$scope.report.reportPurpose = {};
	$scope.report.reportPurpose.catPurposeId = [];
	
	$scope.addCategoryForXml = function(object, objectCat) {	 	 
		$scope.addCategory(object, objectCat);
	}
		
	$scope.addCategory = function(object, objectCat) {
		angular.forEach(object, function(value, key) {
			if (value.isSelected) {	
				objectCat.push(value.value);
			}
    	});	
    }
	//----------------------------END OF HANDLING REPORT SECTION---------------------------------------------------------------------------
	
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

    //----------------------------START OF AFFECTED PERSON---------------------------------------------------------------------------
	$scope.incident = {};
	$scope.incident.affectedPersons = {};
    $scope.incident.affectedPersons.affectedPerson = [{order: 0}];
    $scope.incident.totalAffectedPersons = {size: 1};
    
    $scope.addAffectedPerson = function () {
    	var currentIndex = $scope.incident.affectedPersons.affectedPerson.length;
    	$scope.incident.affectedPersons.affectedPerson.push({order:currentIndex});
        $scope.incident.totalAffectedPersons.size = currentIndex + 1;
    };
    
    $scope.deleteAffectedPerson = function (index) {
        $scope.incident.affectedPersons.affectedPerson.splice(index, 1);
        
        var index, currentSize = $scope.incident.affectedPersons.length;
        for (index = 0; index < currentSize; index++) {
        	$scope.incident.affectedPersons.affectedPerson.order = index;
        }
        
        $scope.incident.totalAffectedPersons.size = currentSize;
    };
    
    $scope.resetAgeInMonthsAndYears = function (index) {
    	$scope.incident.affectedPersons.affectedPerson[index].ageYrs = '';
    	$scope.incident.affectedPersons.affectedPerson[index].ageMths = '';
    }
    
    $scope.populateAgeInMonths = function (value, index) {
		$scope.incident.affectedPersons.affectedPerson[index].ageMths = value * 12;
	};
    
    // Comment out. Seems useless now.
    //$scope.personCount = $scope.incident.affectedPersons.length;
    
    $scope.$on('ngRepeatFinished', function() {
    	$("input[type=date]").trigger("wb-init.wb-date");
    });
    //----------------------------END OF AFFECTED PERSON---------------------------------------------------------------------------
    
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
	//----------------------------END OF CALLING COMMON FUNCTIONS--------------------------------------------------------------------------- 
    
	//----------------------------START OF EXPORT FUNCTIONS---------------------------------------------------------------------------
    $scope.exportSections = [
            'form',
            'report',
            'submission',
            'submitter',
            'incident',
            'affectedPersons',
            'product',
            'productLabel',
            'whereGotPrdct',
            'measure',
            'documents',
            'admin'
        ];

    $scope.exportExclusions = [
        {'section': 'affectedPersons',  'field': '$$hashKey'},
        {'section': 'submitter', 'field': 'lstCountry'},
        {'section': 'submitter', 'field': 'otherCountry'},
        {'section': 'submitter', 'field': 'lstProvince'},
        {'section': 'submitter', 'field': 'lstState'},
        {'section': 'submitter', 'field': 'region'},
        {'section': 'productLabel', 'field': 'lstCountry'},
        {'section': 'productLabel', 'field': 'otherCountry'},
        {'section': 'productLabel', 'field': 'lstProvince'},
        {'section': 'productLabel', 'field': 'lstState'},
        {'section': 'productLabel', 'field': 'region'},
        {'section': 'whereGotPrdct', 'field': 'lstCountry'},
        {'section': 'whereGotPrdct', 'field': 'otherCountry'},
        {'section': 'whereGotPrdct', 'field': 'lstProvince'},
        {'section': 'whereGotPrdct', 'field': 'lstState'},
        {'section': 'whereGotPrdct', 'field': 'region'}
    ];

    $scope.nameSpace="http://www.hc-sc.gc.ca/schema/CPS-SPC-003-008";

    $scope.formDataChange = function() {
        commonCtrlMethods.updateFormSaveUrl($scope.exportSections,
            $scope.exportExclusions,
            $scope.nameSpace, $scope)
    };

    $scope.importFormData = function() {
        commonCtrlMethods.formDataImport($scope);
    };

    $scope.exportModel = function () {

            var xmlDoc = commonCtrlMethods.submitFormData(
                $scope.exportSections,
                $scope.exportExclusions,
                $scope.nameSpace, $scope, $http);
            alert(xmlDoc);

    };
    //----------------------------END OF EXPORT FUNCTIONS---------------------------------------------------------------------------
    
}]);

// JQuery validation function.
// Validate the case number: must be mandatory if the report type is "Update", and must be in the format of 
// YYYY-xxxxxx, ex. 2014-000001.
function validateCaseNumber(caseNoId, errorMessage) {
	$.validator.addMethod("caseNoRegex", function(value, element, regexpr) {
	    return this.optional(element) || regexpr.test(value);
	}, errorMessage);
	
	$("#" + caseNoId).each(function () {
		$(this).rules('add', {
			required: true,
			caseNoRegex: /^(19|20)\d{2}-\d{6}$/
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
};}