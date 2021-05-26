var formApp = angular.module('hcFormApp', ['angularFileUpload','commonCtrl']);

formApp.directive('onFinishRenderAffectedPersons', function ($timeout) {
	return {
		restrict: 'A',
		link: function (scope, element, attr) {
			if (scope.$last === true) {
				$timeout(function () {
					scope.$emit('ngRepeatFinishedAffectedPersons', [scope.$index]);
				});
			}
		}
	}
});

formApp.controller('hcFormCtrl', ['$scope', '$upload', '$filter', '$http', '$timeout', 'commonCtrlMethods', 
	function ($scope, $upload, $filter, $http, $timeout, commonCtrlMethods) {
	$scope.isAutoFill=false;
	//new
	var tempMap =commonCtrlMethods.retrieveUuid();
	$scope.uuidTemp=tempMap["uuid"];
	$scope.formIdTemp=tempMap["formId"];
	$scope.trackIdTemp=tempMap["trackId"];
//	new
	if(angular.element('#uuid').length)
	{

		commonCtrlMethods.retrieveDataAjaxXml($scope.uuidTemp,$scope.formIdTemp,$scope.trackIdTemp).then(function(data){
			var newDate;
			var jsonDoc = JSON.parse(JSON.stringify(data), function(key, value) {
				if(key.indexOf("Date") != -1 && value!=null) {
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
		{"id": "545672", "name": "Not Report"},
		{"id": "616902", "name": "Other"},
		{"id": "545671", "name": "Unknown"}
		];

	$scope.lstSexF = [
		{"id": "52392", "name": "Femme"},
		{"id": "52393", "name": "Homme"},
		{"id": "545672", "name": "Non déclaré"},
		{"id": "616902", "name": "Autre"},
		{"id": "545671", "name": "Inconnu"}
		];

	$scope.lstIncidentType = [
		{"id": "52121", "name": "Death"},
		{"id": "52128", "name": "No Injury"},
		{"id": "52125", "name": "Incorrect/Insufficient Information"},
		{"id": "52123", "name": "Injury"},
		{"id": "52124", "name": "Product Defect"},
		{"id": "52127", "name": "Property Damage"},
		{"id": "52126", "name": "Recall"}
		];

	$scope.lstIncidentTypeF = [
		{"id": "52121", "name": "Mort"},
		{"id": "52128", "name": "Incident sans dommage"},
		{"id": "52125", "name": "Information inexacte ou insuffisante"},
		{"id": "52123", "name": "Blessure"},
		{"id": "52124", "name": "Défectuosité du produit"},
		{"id": "52127", "name": "Dommages matériaux"},
		{"id": "52126", "name": "Rappel"}
		];

	$scope.lstInjury = [
		{"id":"52138", "name":"Bruise"},
		{"id":"52139", "name":"Burn"},
		{"id":"52141", "name":"Cut"},
		{"id":"511050", "name":"Irritation or allergic reaction"},
		{"id":"52158", "name":"Other"},
		{"id":"52153", "name":"Poisoning"},
		{"id":"640901", "name":"Unknown"}
		];

	$scope.lstInjuryF = [
		{"id":"52138", "name":"Ecchymose"},
		{"id":"52139", "name":"Brûlure"},
		{"id":"52141", "name":"Coupe"},
		{"id":"511050", "name":"Irritation ou réaction allergique"},
		{"id":"52158", "name":"Autre  ou  non spécifié"},
		{"id":"52153", "name":"Empoisonnement"},
		{"id":"640901", "name":"Inconnue"}
		];

	$scope.lstTreatment = [
		{"id": "52303", "name": "Family Doctor"},
		{"id": "52300", "name": "First aid or over the counter drugs"},
		{"id": "52304", "name": "Emergency Department"},
		{"id": "52305", "name": "Hospital Admission"},
		{"id": "52299", "name": "None"},
		{"id": "52307", "name": "Other"},
		{"id": "52308", "name": "Unknown"}
		];

	$scope.lstTreatmentF = [
		{"id": "52303", "name": "Médecin de famille"},
		{"id": "52300", "name": "Premiers soins ou médicaments en vente libre"},
		{"id": "52304", "name": "Département d'urgence"},
		{"id": "52305", "name": "Admission à l'hôpital"},
		{"id": "52299", "name": "Aucun"},
		{"id": "52307", "name": "Autre"},
		{"id": "52308", "name": "Inconnu"}
		];

	$scope.lstBodyCategory = [
		{"id": "640902", "name": "Upper body"},
		{"id": "640903", "name": "Lower body"},
		{"id": "51592", "name": "Internal"},
		{"id": "51581", "name": "Multiple parts of the body"},
		{"id": "51582", "name": "All parts of the body"},
		{"id": "51597", "name": "Unknown"}
	];
	$scope.lstBodyCategoryF = [
		{"id": "640902", "name": "Haut du corps"},
		{"id": "640903", "name": "Bas du corps"},
		{"id": "51592", "name": "Interne"},
		{"id": "51581", "name": "Multiples parties du corps"},
		{"id": "51582", "name": "Toutes les parties du corps"},
		{"id": "51597", "name": "Pas enregistré"}
	];
	$scope.lstBodyPart = [
		{"id": "51583", "name": "Ankle", "part": "lowerBody"},
		{"id": "51584", "name": "Arm", "part": "upperBody"},
		{"id": "51585", "name": "Ear", "part": "upperBody"},
		{"id": "51586", "name": "Elbow", "part": "upperBody"},
		{"id": "51587", "name": "Eyeball", "part": "upperBody"},
		{"id": "51588", "name": "Face", "part": "upperBody"},
		{"id": "51589", "name": "Finger", "part": "upperBody"},
		{"id": "51590", "name": "Foot", "part": "lowerBody"},
		{"id": "51591", "name": "Hand", "part": "upperBody"},
		{"id": "51593", "name": "Knee", "part": "lowerBody"},
		{"id": "51594", "name": "Leg", "part": "lowerBody"},
		{"id": "51595", "name": "Mouth", "part": "upperBody"},
		{"id": "51596", "name": "Neck", "part": "upperBody"},
		{"id": "51598", "name": "Pubic Region", "part": "lowerBody"},
		{"id": "51599", "name": "Shoulder", "part": "upperBody"},
		{"id": "51600", "name": "Toe", "part": "lowerBody"},
		{"id": "51601", "name": "Trunk", "part": "upperBody"},
		{"id": "51602", "name": "Wrist", "part": "upperBody"}

		];

	$scope.lstBodyPartF = [
		{"id": "51583", "name": "Cheville", "part": "lowerBody"},
		{"id": "51584", "name": "Bras", "part": "upperBody"},        
		{"id": "51585", "name": "Oreille", "part": "upperBody"},
		{"id": "51586", "name": "Coude", "part": "upperBody"},
		{"id": "51587", "name": "Globe oculaire", "part": "upperBody"},
		{"id": "51588", "name": "Visage", "part": "upperBody"},
		{"id": "51589", "name": "Doigt", "part": "upperBody"},
		{"id": "51590", "name": "Pied", "part": "lowerBody"},
		{"id": "51591", "name": "Main", "part": "lowerBody"},
		{"id": "51593", "name": "Genou", "part": "lowerBody"},
		{"id": "51594", "name": "Jambe", "part": "lowerBody"},
		{"id": "51595", "name": "Bouche", "part": "upperBody"},
		{"id": "51596", "name": "Cou", "part": "upperBody"},
		{"id": "51598", "name": "Région pubienne", "part": "lowerBody"},
		{"id": "51599", "name": "Épaule", "part": "upperBody"},
		{"id": "51600", "name": "Orteil", "part": "lowerBody"},
		{"id": "51601", "name": "Tronc", "part": "upperBody"},
		{"id": "51602", "name": "Poignet", "part": "upperBody"}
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

	// Consumer

	$scope.lstRelationshipTypes = [
		{"id": "545696", "name": "My Child"},
		{"id": "545699", "name": "No Relationship"},
		{"id": "546551", "name": "Other"},
		{"id": "546552", "name": "My parent, spouse or other relative"},
		{"id": "546553", "name": "Myself"}
		];

	$scope.lstRelationshipTypesF = [
		{"id": "545696", "name": "Mon enfant"},
		{"id": "545699", "name": "Aucune relation"},
		{"id": "546551", "name": "Autre"},
		{"id": "546552", "name": "Mon parent, conjoint, ou autre personne apparentée"},
		{"id": "546554", "name": "Déposant"}
		];

	$scope.lstPrdctFrmWhmConsumer = [
		{"id":"640905", "name":"Online"},
		{"id":"640906", "name":"In-person"},
		{"id":"52400", "name":"Received as a gift or promotional item"},
		{"id":"52402", "name":"Other"}
		];

	$scope.lstPrdctFrmWhmConsumerF = [
		{"id":"640905", "name":"En ligne"},
		{"id":"640906", "name":"En personne"},
		{"id":"52400", "name":"Reçu comme cadeau ou article promotionnel"},
		{"id":"52402", "name":"Autre"},
		];

	$scope.lstAwarePrograms = [
		{"id": "941", "name": "Other"},
		{"id": "937", "name": "Health Canada Website"},
		{"id": "939", "name": "Health Care Professional"},
		{"id": "938", "name": "Other Web Search"},
		{"id": "940", "name": "Public Promotion e.g. Teddybear Picnic"}
		];

	$scope.lstAwareProgramsF = [
		{"id": "941", "name": "Autre"},
		{"id": "937", "name": "Site Web de Santé Canada"},
		{"id": "939", "name": "Professionnel de la santé"},
		{"id": "938", "name": "Recherche sur un autre site Web"},
		{"id": "940", "name": "Activité de promotion publique"}
		];

	$scope.lstIncidentReportedTo = [
		{"id": "52427", "name": "No"},
		{"id": "52428", "name": "Yes - Manufacturer"},
		{"id": "52429", "name": "Yes - Retail store"}
		];

	$scope.lstIncidentReportedToF = [
		{"id": "52427", "name": "Non"},
		{"id": "52428", "name": "Oui - Fabricant"},
		{"id": "52429", "name": "Oui - Détaillant"}
		];
	$scope.lstDocumentTypesFd= [
	    {"id": "531067", "name": "Response to Deficiency"},                
	    {"id": "531068", "name": "Submission Package"}
	];
	$scope.lstProdNewUsed= [
	    {"id": "52397", "name": "Purchased new"},                
	    {"id": "640907", "name": "Purchased used"}
	];
	$scope.lstProdNewUsedF= [
	    {"id": "52397", "name": "Achat neuf"},                
	    {"id": "640907", "name": "Acheté utilise"}
	];
	$scope.lstPreferredMethods= [
	    {"id": "email", "name": "Email"},                
	    {"id": "phone", "name": "Telephone"}
	];
	$scope.lstPreferredMethodsF= [
	    {"id": "email", "name": "Courriel"},                
	    {"id": "phone", "name": "Nº de téléphone (inclure l'indicatif régional)"}
	];
	
	//----------------------------END OF FORM INCIDENT FOR INDUSTRY AND CONSUMER---------------------------------------------------------------------------

	//----------------------------START OF HANDLING REPORT SECTION---------------------------------------------------------------------------
	$scope.report = {};

	//$scope.report.lkpPurposeId=purposeId;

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


	// Set the default value to the report type and purpose.
	$scope.report.lkpReportTypeId = $scope.lstReportTypes[0].id;

	//----------------------------END OF HANDLING REPORT SECTION---------------------------------------------------------------------------

	//----------------------------START OF DOCUMENTS---------------------------------------------------------------------------
	// Note: the scope messages were passed in as parameters and not just commonCtrlMessages from commonCtrl.js because currently,
	//		 the messages are properly set based on language.   
	$scope.storeDocument = function (files) {commonCtrlMethods.storeDocument(files,$scope.filesRejected,$scope.fileSuccessMessage,
			$scope.fileCheckingError,$scope.duplicationMsg,$scope.fileExtensionList,$scope.mimeTypeNotAcceptMsg,$scope.totalFileSize,
			$scope.singleFileSizeMaxExceedMsg,$scope.totalFileSizeMaxExceedMsg,$scope.fileUploadSuccessMsg,$scope.fileNameLengthExceedMsg,$scope.documents.document,commonCtrlMethods,$scope);};

			$scope.noDocumentType="1";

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
					'admin_lkpHowAwareIncdtId');}

			$scope.deleteAllDocuments = function(){commonCtrlMethods.deleteAllDocuments($scope.documents.document, $scope.totalFileSize,
					$scope.fileCheckingError,$scope.filesRejected,$scope.fileSuccessMessage,
					'admin_lkpHowAwareIncdtId');}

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
			$scope.incident.affectedPersons.affectedPerson = [{"lkpBodyCategory":"", "lkpIncidentTypeId": "", "lkpInjuryTypeId":"", "lkpTreamentTypeId":""}];
			$scope.incident.totalAffectedPersons = {};
			$scope.incident.totalAffectedPersons.size = $scope.incident.affectedPersons.affectedPerson.length;

			$scope.addAffectedPerson = function () {
				var currentIndex = $scope.incident.affectedPersons.affectedPerson.length;
				$scope.incident.affectedPersons.affectedPerson.push({"lkpBodyCategory":"", "lkpIncidentTypeId": "", "lkpInjuryTypeId":"", "lkpTreamentTypeId":""});
//				$scope.incident.totalAffectedPersons.size = currentIndex + 1;
			};

			$scope.deleteAffectedPerson = function (index) {
				$scope.incident.affectedPersons.affectedPerson.splice(index, 1);
				var currentSize = $scope.incident.affectedPersons.affectedPerson.length;
//				$scope.incident.totalAffectedPersons.size = currentSize;

//				$scope.incident.totalAffectedPersons.size = currentSize;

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
				var indexOfLastElement=null;
				if($scope.incident.totalAffectedPersons!=null)
				{
					indexOfLastElement = $scope.incident.totalAffectedPersons.size - 1;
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

			//START OF SUBMISSION,FORM,SUBMITTER AND PRODUCTLABEL
			$scope.submission={};
			$scope.form={};
			$scope.submitter={}; 
			$scope.productLabel={};
			$scope.whereGotPrdct={};
			//END OF SUBMISSIONSUBMISSION,FORM,SUBMITTER AND PRODUCTLABEL

			//----------------------------START OF CALLING COMMON FUNCTIONS---------------------------------------------------------------------------
			$scope.populatePersonIncidentTypeByRadioBtn= function (valueFrom, valueTo, attrName) {
				var names = attrName.split('_');
				$scope.incidentPersonIdx = Number(names[names.length -1]);
				$scope.incident.affectedPersons.affectedPerson[$scope.incidentPersonIdx].lkpIncidentTypeId = valueFrom;
				if(valueFrom != "52121" && valueFrom != "52123"){
					$scope.incident.affectedPersons.affectedPerson[$scope.incidentPersonIdx]["lkpBodyCategory"] = "";
					$scope.incident.affectedPersons.affectedPerson[$scope.incidentPersonIdx]["lkpInjuryTypeId"] = "";
					$scope.incident.affectedPersons.affectedPerson[$scope.incidentPersonIdx]["lkpTreatmentTypeId"] = "";
				}
				if ($scope.incidentPersonIdx == 0) {
					var caseSubTypeValue="";
					//Death
					if(valueFrom=="52121")
					{
						caseSubTypeValue="51627";
					}
					//Serious Injury
					else if(valueFrom=="52122")
					{
						caseSubTypeValue="51628";
					}
					//Injury
					else if(valueFrom=="52123")
					{
						caseSubTypeValue="51629";
					}
					//Product Defect
					else if(valueFrom=="52124")
					{
						caseSubTypeValue="51630";
					}
					//Incorrect/Insufficient Information   		
					else if(valueFrom=="52125")
					{	
						caseSubTypeValue="51631";
					}
					//Recall   		
					else if(valueFrom=="52126")
					{	
						caseSubTypeValue="51632";
					}
					//Property Damage   		
					else if(valueFrom=="52127")
					{	
						caseSubTypeValue="51633";
					}
					//Incident, No Injury 		
					else if(valueFrom=="52128")
					{	
						caseSubTypeValue="52458";
					}
					//Other  		
					else if(valueFrom=="52129")
					{	
						caseSubTypeValue="51634";
					}
					else 
					{
						caseSubTypeValue="";
					}		
					commonCtrlMethods.populateObjectPropertyByValue(caseSubTypeValue, valueTo, $scope);
					$scope.$apply();
				}
			};
			$scope.populatePersonOtherTypeByRadioBtn = function (value, valueTo) {
				$scope.incident.affectedPersons.affectedPerson[$scope.incidentPersonIdx][valueTo] = value;
				$scope.$apply();
			};
			$scope.populateObjectProperty= function (valueFrom, valueTo) {
				commonCtrlMethods.populateObjectProperty(valueFrom, valueTo, $scope);
			};
			$scope.populatePropertyByValue= function (value, valueTo) {
				commonCtrlMethods.populateObjectPropertyByValue(value, valueTo, $scope);
				$scope.$apply();
			};

			$scope.populateCounty= function (lstCountry, otherCountry, hiddenCountry) {
				commonCtrlMethods.populateCounty(lstCountry, otherCountry, hiddenCountry, $scope);
			};

			$scope.resetCountryRelatedFields= function (otherCountry, lstProvince, lstState, region, hiddenProvinceRegion) {
				commonCtrlMethods.resetCountryRelatedFields(otherCountry, lstProvince, lstState, region, hiddenProvinceRegion, $scope);
			};    
			$scope.copyText = function (val, nm) {
				commonCtrlMethods.copyText(val, nm);    	
			};
			//----------------------------END OF CALLING COMMON FUNCTIONS--------------------------------------------------------------------------- 

			//----------------------------START OF IMPORT/EXPORT FUNCTIONS---------------------------------------------------------------------------
			$scope.exportSections = ['form',
				'report',
				'submission',
				'submitter',
				'incident',
				'product',
				'productLabel',
				'whereGotPrdct',
				'documents',
				'admin'
				];

			$scope.exportExclusions = [{'section': 'submitter', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name':'lstState'}, {'name': 'region'}]}, 
				{'section': 'incident.affectedPersons.affectedPerson','fields': [{'name': 'ageRange'}, {'name': 'ageYrs'}, {'name': 'ageMths_temp'}]}, 
				{'section': 'incident', 'fields': [{'name': 'totalAffectedPersons'}]}, 
				{'section': 'productLabel', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name': 'lstState'}, {'name': 'region'}]}, 
				{'section': 'whereGotPrdct', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name': 'lstState'}, {'name': 'region'}]},
				{'section': 'form', 'fields': [{'name': 'instructions'}, {'name': 'assignCaseNo'}, {'name': 'submissionNo'},{'name':'formEnvironment'}]},
				{'section': 'documents.document', 'fields': [{'name': 'fileDataUrl'}, {'name':'fileSize'}]},
				{'section': 'admin', 'fields': [{'name': 'submitOption'}]}];

			$scope.nameSpace="http://www.hc-sc.gc.ca/schema/CPS-SPC-0003.08.B";

			$scope.repeatSections = [['incident','affectedPersons','affectedPerson']];

			$scope.formDataChange = function() {
				var language = $( "html" ).attr("lang");

				$scope.saveHiddenFieldValues();
				for(var i = 0 ; i < $scope.incident.affectedPersons.affectedPerson.length; i++){
					if($scope.incident.affectedPersons.affectedPerson[i].lkpBodyPartId == undefined 
							|| $scope.incident.affectedPersons.affectedPerson[i].lkpBodyPartId == null 
							|| $scope.incident.affectedPersons.affectedPerson[i].lkpBodyPartId == ""){
						$scope.incident.affectedPersons.affectedPerson[i].lkpBodyPartId = (angular.isNumber($scope.incident.affectedPersons.affectedPerson[i].lkpBodyCategory) ? $scope.incident.affectedPersons.affectedPerson[i].lkpBodyCategory : "");
					}
				}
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
					formIdentifier="CPS-SPC-0003.08.B";
					instructions = "To View this form please visit https://healthycanadians.gc.ca/apps/radar/CPS-SPC-0003.08.B.html and go to the final section to load the form.";
				} 
				else
				{  
					languageId = 512052;
					formIdentifier="CPS-SPC-0004.08.B";
					instructions = "Pour consulter ce formulaire, veuillez visiter https://canadiensensante.gc.ca/apps/radar/CPS-SPC-0004.08.B.html et allez à la dernière section pour charger le formulaire.";
				}
				$scope.form.instructions=instructions;
				$scope.form.formIdentifier=formIdentifier;
				$scope.form.formLang=languageId;
				$scope.submission.prgrmId=1;
				$scope.submission.lkpCaseTypeId=51605;
				$scope.submission.subjectDefId=1; 
				$scope.submission.lkpSubmissionTypeId=1531;
				$scope.report.lkpPurposeId=545629;
				$scope.submitter.lkpContactContextId=51746;
				$scope.productLabel.lkpContactContextId=51765;
			}

			$scope.importFormData = function() {
				commonCtrlMethods.formDataImport($scope);
			};

			$scope.exportModel = function () {
				var language = $( "html" ).attr("lang");       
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

$scope.checkValue = function(x,y,z){
	console.log(x);
}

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
				$("#whereGotPrdct_email").val().length !== 0 ||
				$("#whereGotPrdct_telephoneNumber").val().length !== 0 ||
				$("#whereGotPrdct_faxNumber").val().length !== 0;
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