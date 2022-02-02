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
    			  $scope.isAutoFill=false; 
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
        {"id": "50515", "name": "Asbestos"},
        {"id": "50516", "name": "Booster Seat"},
        {"id": "50517", "name": "Candles"},
        {"id": "50518", "name": "Carpets"},
        {"id": "50519", "name": "Carriages and Strollers"},
        {"id": "50522", "name": "Cellulose Insulation"},
        {"id": "50523", "name": "Charcoal"},
        {"id": "546572", "name": "Chemical Product"},
        {"id": "546573", "name": "Child Restraint System"},
        {"id": "50524", "name": "Children's Jewellery"},
        {"id": "50525", "name": "Children's Sleepwear"},       
        {"id": "50527", "name": "Cosmetics"},
        {"id": "50528", "name": "Cribs, Cradles and Bassinets"},
        {"id": "546574", "name": "Electrical"},
        {"id": "50529", "name": "Expansion Gates"},
        {"id": "50530", "name": "Face Protectors"},
        {"id": "50532", "name": "Glass Doors and Enclosures"},
        {"id": "50533", "name": "Glazed Ceramics or Glassware"},
        {"id": "50534", "name": "Hockey Helmets"},
        {"id": "50535", "name": "Infant Feeding Bottle Nipples"},
        {"id": "50536", "name": "Kettles"},
        {"id": "50537", "name": "Lead (Contact with Mouth)"},
        {"id": "50538", "name": "Lighters"},
        {"id": "50539", "name": "Matches"},
        {"id": "50540", "name": "Mattresses"},
        {"id": "50541", "name": "Pacifiers"},
        {"id": "50543", "name": "Playpens"},
        {"id": "50544", "name": "Science Education Sets"},
        {"id": "50545", "name": "Smoke/Fire Alarm/Detector"},
        {"id": "50546", "name": "Soda Bottles"},
        {"id": "50547", "name": "Surface Coating"},
        {"id": "50548", "name": "Tents"},
        {"id": "50549", "name": "Textile Flammability"},
        {"id": "50550", "name": "Toys"},
        {"id": "546575", "name": "Vinyl Toys"},
        {"id": "546576", "name": "Window Coverings"},
        {"id": "546577", "name": "Other-Not On This List"}
    ];
    
    $scope.lstProductTypesF = [
        {"id": "50545", "name": "Alarme ou détecteur de fumée ou d'incendie"},
        {"id": "50539", "name": "Allumettes"},
        {"id": "50515", "name": "Amiante"},
        {"id": "50529", "name": "Barrières extensibles"},
        {"id": "50524", "name": "Bijoux pour enfants"},
        {"id": "50517", "name": "Bougies"},
        {"id": "50536", "name": "Bouilloires"},
        {"id": "50546", "name": "Bouteilles de soda"},
        {"id": "50538", "name": "Briquets"},
        {"id": "50534", "name": "Casques de hockey"},
        {"id": "50533", "name": "Céramiques ou verre émaillés"},
        {"id": "50523", "name": "Charbon de bois"},
        {"id": "50527", "name": "Cosmétiques"},
        {"id": "546576", "name": "Couvre-fenêtres"},
        {"id": "546574", "name": "Électriques"},
        {"id": "546573", "name": "Ensemble de retenue d'enfant"},
        {"id": "50522", "name": "Isolant cellulosique"},
        {"id": "50550", "name": "Jouets"},
        {"id": "546575", "name": "Jouets en vinyle"},        
        {"id": "50519", "name": "Landaus et poussettes"},
        {"id": "50528", "name": "Lits d'enfant, berceaux et moïses"},
        {"id": "50540", "name": "Matelas"},
        {"id": "50544", "name": "Nécessaires d’expérience scientifique"},
        {"id": "50543", "name": "Parcs pour enfants"},
        {"id": "50537", "name": "Plomb (contact avec la bouche)"},
        {"id": "50532", "name": "Portes et enceintes de verre"},
        {"id": "546572", "name": "Produits chimiques"},
        {"id": "50530", "name": "Protecteurs faciaux "},
        {"id": "50547", "name": "Revêtements"},
        {"id": "50516", "name": "Siège d'appoint"},
        {"id": "50541", "name": "Sucettes"},
        {"id": "50518", "name": "Tapis"},
        {"id": "50548", "name": "Tentes"},
        {"id": "50535", "name": "Tétines de biberon"},
        {"id": "50549", "name": "Textile d'inflammabilité"},
        {"id": "50525", "name": "Vêtements de nuit pour enfants"},
        {"id": "546577", "name": "Autres - pas sur cette liste"}		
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
    
    $scope.lstIncidentType = [
        {"id": "52121", "name": "Death"},
        {"id": "52122", "name": "Serious Injury"},
        {"id": "52123", "name": "Injury"},
        {"id": "52124", "name": "Product Defect"},
        {"id": "52125", "name": "Incorrect/Insufficient Information"},
        {"id": "52126", "name": "Recall"},
        {"id": "52127", "name": "Property Damage"},
        {"id": "52128", "name": "Incident, No Injury"},
        {"id": "52129", "name": "Other"}
    ];

    $scope.lstIncidentTypeF = [
        {"id": "52121", "name": "Mort"},
        {"id": "52122", "name": "Blessure grave"},
        {"id": "52123", "name": "Blessure"},
        {"id": "52124", "name": "Défectuosité du produit"},
        {"id": "52125", "name": "Information inexacte ou insuffisante"},
        {"id": "52126", "name": "Rappel"},
        {"id": "52127", "name": "Dommages matériaux"},
        {"id": "52128", "name": "Incident sans dommage"},
        {"id": "52129", "name": "Autre"}
   ];
	
    $scope.lstInjury = [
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

    $scope.lstInjuryF = [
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
    
    $scope.lstTreatment = [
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
    
    $scope.lstTreatmentF = [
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
    
    $scope.lstBodyPart = [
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

    $scope.lstBodyPartF = [
        {"id": "51581", "name": "25-50% Du corps"},
        {"id": "51582", "name": "Toutes les parties du corps"},
        {"id": "51595", "name": "Bouche"},
        {"id": "51584", "name": "Bras"},        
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
        {"id": "51588", "name": "Visage (Y compris le contour des yeux, les paupières et le nez)"},
        {"id": "51597", "name": "Pas enregistré"}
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
    
    $scope.lstReleaseInfo = [
        {"id": "1501", "name": "Yes"},
        {"id": "1502", "name": "No"}
        
    ];
    
    $scope.lstReleaseInfoF = [
        {"id": "1501", "name": "Oui"},
        {"id": "1502", "name": "Non"}
    ];
   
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
	
    $scope.lstCorrectiveMeasure = [
        {"id": "1501", "name": "Yes"},
        {"id": "1502", "name": "No"}
    ];
    
    $scope.lstCorrectiveMeasureF = [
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