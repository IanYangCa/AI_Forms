var formApp = angular.module('hcFormApp', ['angularFileUpload','commonCtrl']);
formApp.directive('customAutofocus', function($timeout) {
	  return {
		    restrict: 'A',
		    link: function(scope, element, attrs) {
		        $timeout(function() {
		            element[0].focus();
		         }, 0);
		      }
		    };
});
formApp.directive('radioAutofocus', function($timeout) {
	  return {
		    restrict: 'A',
		    link: function(scope, element, attrs) {
		    	var id = angular.element(window.document.activeElement).attr('id');
		    	if(id){
			    	var lastUnderscore = id.lastIndexOf('_') + 1;
			    	var lastPart = id.substring(lastUnderscore);
			    	var isNum = isNaN(lastPart);
			    	var idStart = id;
			    	if(! isNum){
				    	idStart = id.substring(0,lastUnderscore);
				    	var idStart2 = idStart.substring(0,idStart.length-1);
				    	lastUnderscore = idStart2.lastIndexOf('_') + 1;
				    	lastPart = idStart2.substring(lastUnderscore);
				    	isNum = isNaN(lastPart);
				    	if(! isNum){
				    		idStart = idStart.substring(0,lastUnderscore);
				    	}
			    	}
			    	if(element[0].id.startsWith(idStart)){
				        $timeout(function() {
				            element[0].focus();
				         }, 0);
			    	}
		    	}
		      }
		    };
});
formApp.directive('commonSaveViewReportProdigy', function() {
	return{templateUrl:'formTemplates/HowToSaveAndViewProdigy.html'};
});
formApp.directive('setTextConsumProd2', function (commonCtrlMessages) {
		return {
			restrict: 'A',
			controller: function($scope) 
			{
				var language = $("html").attr("lang");
				$scope.deleteComponentTitle = "Component";
				$scope.informationBoxTitle = "Information";
				$scope.documentBoxTitle = "Document"; 
				if(language=="en")
				{
					$scope.formTitle="Consumer incident reporting form";
					$scope.submitTitleInsertVal="How to submit your Incident Report for Consumer"; //prodigy
					$scope.sectionNumber="- Section 9";
					$scope.uploadSideBtnMsg=" Consumer incident reporting form";
					$scope.howToViewFormHeader="Steps to upload a saved .hcxs consumer incident reporting form";
					$scope.howToSaveFormHeader="Saving your Incident Report for Consumer information";
					$scope.saveViewMainTitle1="Save a copy of your report";
					$scope.saveViewMainTitle2="How to view/edit your previous Incident Report for Consumer"; //prodigy
					$scope.howToViewFormMsg1='From a blank form webpage (use F5/refresh to clear current form and refresh the page).';
					$scope.howToViewFormMsg2='Use "Choose File/Browse" button to select previously saved .hcxs file.';
					$scope.howToViewFormMsg3='Use "Upload Information" button and previously saved information will appear on the form.';
					$scope.howToViewFormMsg4="Edit, save and submit the information.";
					$scope.howToViewFormMsg5="";
					$scope.howToViewFormMsg7='Ensure the online form is empty (does not contain information from another Incident Report for Consumer) BEFORE you upload your information file.';
					$scope.howToViewFormMsg8='In order for others to view OR edit the content of your Incident Report for Consumer, they must first find the online form on the Health Canada Website, view it on their browser, then upload the information file you forwarded to them.';
					$scope.formIdentifierVal="CPS-SPC-0001.08.C";
					$scope.lstSubmitOption=$scope.lstSubmitOptions;
					$scope.lstDocumentTypes=$scope.lstDocumentTypes;
					$scope.DocumentsTitle="Upload documents and photos";
					$scope.DocumentsSubText="More information, like photos of the incident or the product’s packaging, can help us identify the product and process your report."; //PRODigy
					$scope.howToSubmitSectionBulletMsg3="You will see a pop up displaying a confirmation that your submission was successful along with the assigned Case Number and Submission Number.";
					$scope.howToSubmitSectionBulletMsg4="Save the information entered on the online form on your computer once the Case Number and Submission Number are provided.  See section on 'How to save' for more details.";
					$scope.alertMsg1 = "Confirmation: The " + $scope.uploadSideBtnMsg + " information was uploaded onto the online form.";
				    $scope.alertMsg2 = "Warning: Unable to read the file selected for one of the following reasons:<br> • The file selected might be damaged<br> • You selected an Information file that is not an " + $scope.uploadSideBtnMsg + ". Please ensure the file selected is for online form with Form Identifier " +  $scope.formIdentifierVal + ".";
				    $scope.alertMsg3 = 'Warning: You clicked on "Upload Information". An ' + $scope.uploadSideBtnMsg + ' Information file must be selected before you attempt to upload one. <br><br>Please select a file using the "Choose file/Browse" button.';
				    $scope.title="Title";
				    $scope.documentInstructions = "Uploaded files must not be larger than 70Mb. We do not accept some file formats, such as .zip and .exe. If you cannot upload a file, please complete the form and e-mail us your files. Be sure to include the case or submission number. E-mail:";
					$scope.deleteComponentTitle = "Delete";
					$scope.alertCloseBtn = "OK";
					$scope.alertCloseBtnDesc = "Close window";
					$scope.deletePersonMsg = "Person";
					$scope.submitTitle = "Submit report";
					$scope.submitMsg = "Do you want to submit your report?";
					$scope.fileUploadButtonText = "Choose File";
					$scope.noFileChosen = "No file chosen";
					$scope.pdfFileName = "Consumer Incident Report_Case Number ";
				    $scope.documentInstructions = "Uploaded files must be smaller than 70Mb. We do not accept some file formats, such as .zip and .exe. If you cannot to upload a file, please complete the form and e-mail us your files. Be sure to include the case or submission number. E-mail:";
				}
				else if(language=="fr")
				{
					$scope.formTitle="Formulaire de rapport d’incident de consommateur";
					$scope.submitTitleInsertVal="Comment soumettre votre Rapport d\'incident pour consommateur - Section 9";
					$scope.uploadSideBtnMsg="Formulaire de rapport d’incident pour les consommateur";
					$scope.howToViewFormHeader="Étapes à suivre pour télécharger un rapport d’incident pour les consommateurs sauvegardé au format .hcxs";
					$scope.howToSaveFormHeader="Sauvegarder les renseignements de votre Rapport d'incident pour consommateur";
					$scope.saveViewMainTitle1='Comment sauvegarder votre Rapport d\'incident pour consommateur - Section 10';
					$scope.saveViewMainTitle2='Comment consulter ou modifier un Rapport d\'incident pour consommateur préalablement sauvegardé - Section 11';
					$scope.howToViewFormMsg1="À partir d’un formulaire vierge (cliquez sur F5/réactualiser pour effacer le formulaire actuel et rafraîchir la page).";
					$scope.howToViewFormMsg2="Utilisez le bouton « Choisir fichier/Parcourir » pour sélectionner le fichier .hcxs précédemment enregistré.";
					$scope.howToViewFormMsg3="Utilisez le bouton « Télécharger les renseignements » et les renseignements précédemment enregistrés apparaîtront sur le formulaire.";
					$scope.howToViewFormMsg4="Modifiez, enregistrez et soumettez les renseignements.";
					$scope.howToViewFormMsg5="";
					$scope.howToViewFormMsg7=' Assurez-vous que le formulaire en ligne soit vide (ne contienne pas de renseignements d\'un autre Rapport d\'incident pour consommateur) AVANT de télécharger les renseignements.';
					$scope.howToViewFormMsg8=' Pour permettre à d\'autre de consulter ou modifier le contenu de votre Rapport d\'incident pour consommateur, ils doivent d\'abord trouver le formulaire en ligne sur le site Web de Santé Canada, puis le visionnez dans leur navigateur, et enfin télécharger le fichier que vous leur avez fait parvenir.';
					$scope.formIdentifierVal="CPS-SPC-0002.08.C";
					$scope.lstSubmitOption=$scope.lstSubmitOptionsF;
					$scope.lstDocumentTypes=$scope.lstDocumentTypesF;
					$scope.DocumentsTitle="Téléverser des documents et des photos";
					$scope.DocumentsSubText="Ajouter toute information supplémentaire que vous désirez joindre au Rapport d'incident.";
					$scope.howToSubmitSectionBulletMsg3="Une fois le formulaire soumis avec succès, une fenêtre contextuelle s\'ouvrira et elle affichera la confirmation d\'envoi de la soumission ainsi que le Numéro de cas et le Numéro de soumission.";
					$scope.howToSubmitSectionBulletMsg4="Sauvegardez les renseignements de votre formulaire en ligne lorsque le Numéro de cas et le Numéro de soumission sont présents sur le formulaire. Veuillez consulter la section « Comment sauvegarder » pour de plus amples détails.";
					$scope.alertMsg1 = "Confirmation : Les renseignements du " + $scope.uploadSideBtnMsg + " ont été téléchargées dans le formulaire en ligne.";
				  	$scope.alertMsg2 = "Avertissement : Le fichier choisi ne peut être lu pour les raisons suivantes :<br>  • Le fichier est peut être endommagé <br> •  Vous avez sélectionné un fichier de renseignements qui n'est pas un pour un " + $scope.uploadSideBtnMsg + ". Veuillez-vous assurez que le fichier porte le Numéro de formulaire "+  $scope.formIdentifierVal+ ".";
				    $scope.alertMsg2_post = "";
				    $scope.alertMsg3 = "Avertissement : Vous avez cliqué sur « Télécharger les renseignements ». Un fichier de renseignements pour un "+ $scope.uploadSideBtnMsg + " doit être choisi avant que vous essayez d'en télécharger un dans le formulaire en ligne." +
				     		"<br><br>Veuillez choisir un fichier à l'aide du bouton « Choisir un fichier/Parcourir »";
				    $scope.title="Titre";
				    $scope.documentInstructions = "Les fichiers téléchargés doivent être moins de 70 Mo. Nous n'acceptons pas certains formats de fichiers, tels que .zip et .exe. Si vous ne parvenez pas à télécharger un fichier, veuillez remplir le formulaire et envoyez-nous vos fichiers par courriel. N'oubliez pas d'inclure le numéro de dossier ou de soumission. Courriel:"
						$scope.deleteComponentTitle = "Supprimer";
					$scope.alertCloseBtn = "D'accord";
					$scope.alertCloseBtnDesc = "Fermer la fenêtre";
					$scope.fileUploadButtonText = "Choisir fichier";
					$scope.selectProgramText= "Sélectionnez un type de document";
					$scope.selectProgramText= "Select Document Type";
					$scope.deletePersonMsgF = "Personne";
					$scope.submitTitle = "Soumettre le rapport";
					$scope.submitMsg = "Voulez-vous soumettre votre rapport?";
					$scope.chooseFileUpload="Choisir fichier";
					$scope.noFileChosen = "Aucun fichier choisi";
					$scope.pdfFileName = "Formulaire de rapport d’incident de consommateur - Numéro de cas ";
				    $scope.documentInstructions = "Les fichiers téléchargés ne doivent pas dépasser 70 Mo. Nous n'acceptons pas certains formats de fichiers, tels que .zip et .exe. Si vous ne parvenez pas à télécharger un fichier, veuillez remplir le formulaire et envoyez-nous vos fichiers par courriel. N'oubliez pas d'inclure le numéro de dossier ou de soumission. Courriel:"

				}
			}
		}
		});
formApp.directive('commonDocumentsMainPrdgy',function()
		{
			return{templateUrl:'formTemplates/DocumentsMainPrdgy.html'};
		});
formApp.directive('commonDocumentsMainPanelBodyPrdgy',function()
		{
			return{templateUrl:'formTemplates/DocumentsMain_PanelBodyPrdgy.html'};
		});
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

formApp.controller('hcFormCtrl', ['$scope', '$upload', '$filter', '$http', '$timeout', '$document', 'commonCtrlMethods', 
	function ($scope, $upload, $filter, $http, $timeout, $document, commonCtrlMethods) {
	$scope.isSubmitProcessing = false;
	var mapLstNo =commonCtrlMethods.retrieveCaseNoAndSubmissionNo();
	$scope.caseNoTemp=mapLstNo["caseNo"];
	$scope.formIdTemp=mapLstNo["formId"];
	$scope.language = $( "html" ).attr("lang");
	$scope.isNotStart = true;
	$scope.alertCloseBtn = $scope.language == 'fr' ? "D'accord" : 'Ok';
	$scope.alertCloseBtnDesc =  $scope.language == 'fr' ? 'Fermer la boîte de dialogue' : 'Close dialog box';
	$scope.delmsgTxtBeginning = $scope.language == 'fr' ? "Êtes-vous certain de vouloir enlever les renseignements pour" : "Are you sure you want to remove ";
	$scope.stepTitle = "";
	$scope.stepTitle1 = $scope.language == 'fr'? "Que s’est-il passé - " : "What happened - ";
	$scope.stepTitle2 = $scope.language == 'fr'? "Description du produit - " : "Product description - ";
	$scope.stepTitle3 = $scope.language == 'fr'? "Détails sur l’achat - " : "Purchase details - ";
	$scope.stepTitle4 = $scope.language == 'fr'? "Coordonnées - " : "Contact information - ";
	$scope.stepTitle5 = $scope.language == 'fr'? "Soumettre - " : "Submit - ";

	$scope.report = {};
	$scope.submission={};
	$scope.form={};
	$scope.start = '';
	$scope.submitter={}; 
	$scope.product={};
	$scope.productLabel={};
	$scope.whereGotPrdct={};

//	$scope.incident = {};
	$scope.affectedPersons = {};
	$scope.affectedPersons.affectedPerson = [];
//	$scope.affectedPersons.affectedPerson = [{"incidentDescription":"","incidentExperiencedDate":"","lkpGenderId":"","lkpBodyCategory":"", "lkpIncidentTypeId": "0", "lkpInjuryTypeId":"", "lkpTreatmentTypeId":""}];
//	$scope.incident.totalAffectedPersons = {};
//	$scope.incident.totalAffectedPersons.size = $scope.affectedPersons.affectedPerson.length;

	$scope.fileCheckingError=[{'errorMessage':''}];
	$scope.fileSuccessMessage={'successMessage':''};
	$scope.totalFileSize={'size':0};
	$scope.filesRejected=[{'filename':''}];
	
	$scope.documents={};
	$scope.documents.document=[];

	$scope.step1 = false;
	$scope.step2 = false;
	$scope.step3 = false;
	$scope.step4 = false;
	$scope.step5 = true;
	$scope.stepTrigger1 = false;
	$scope.stepTrigger2 = false;
	$scope.stepTrigger3 = false;
	$scope.stepTrigger4 = false;
	$scope.skipTo = 0;
	
	$document.title = $scope.formTitle;
	
	$scope.exportSections = ['form',
		'report',
		'submission',
		'submitter',
		'affectedPersons',
		'product',
		'productLabel',
		'whereGotPrdct',
		'documents',
		'admin'
		];
	$scope.exportExclusions = [{'section': 'submitter', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name':'lstState'}, {'name': 'region'}]}, 
		{'section': 'report', 'fields': [{'name': 'start'}]}, 
		{'section': 'affectedPersons.affectedPerson','fields': [{'name':'$$hashKey'}]}, 
		{'section': 'productLabel', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name': 'lstState'}, {'name': 'region'}]}, 
		{'section': 'whereGotPrdct', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name': 'lstState'}, {'name': 'region'}]},
		{'section': 'form', 'fields': [{'name': 'instructions'}, {'name': 'date'}, {'name': 'assignCaseNo'}, {'name': 'submissionNo'},{'name':'formEnvironment'}]},
		{'section': 'documents.document', 'fields': [{'name': 'fileDataUrl'}, {'name':'fileSize'}]},
		{'section': 'admin', 'fields': [{'name': 'submitOption'}]}];
	$scope.exportExclusionsPDF = [
		{'section': 'submitter', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name':'lstState'}, {'name': 'region'}]}, 
		{'section': 'report', 'fields': [{'name': 'start'}]}, 
		{'section': 'productLabel', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name': 'lstState'}, {'name': 'region'}]}, 
		{'section': 'whereGotPrdct', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name': 'lstState'}, {'name': 'region'}]},
		{'section': 'form', 'fields': [{'name': 'instructions'}, {'name': 'date'}, {'name':'formEnvironment'}]},
		{'section': 'documents.document', 'fields': [{'name': 'fileDataUrl'}, {'name':'fileSize'}]},
		{'section': 'admin', 'fields': [{'name': 'submitOption'}]}];

	$scope.nameSpace="http://www.hc-sc.gc.ca/schema/CPS-SPC-0001.08.C";

	$scope.repeatSections = [];

	$scope.lstGenders = [
		{"id": "52392", "name": "Female"},
		{"id": "52393", "name": "Male"},
		{"id": "616902", "name": "Other"}
	];
	$scope.lstGendersF = [
		{"id": "52392", "name": "Femme"},
		{"id": "52393", "name": "Homme"},
		{"id": "616902", "name": "Autre"}
	];
	
	$scope.lstRelationshipTypes = [
		{"id": "545696", "name": "My Child"},
		{"id": "546552", "name": "My parent, spouse or other relative"},
		{"id": "546553", "name": "Myself"},
		{"id": "545699", "name": "No Relationship"},
		{"id": "546551", "name": "Other"}
		];

	$scope.lstRelationshipTypesF = [
		{"id": "545696", "name": "Mon enfant"},
		{"id": "546552", "name": "Parenté, conjoint(e) ou autre membre de la famille"},
		{"id": "546553", "name": "Moi-même"},
		{"id": "545699", "name": "Aucun lien de famille"},
		{"id": "546551", "name": "Autre"}
		];

	$scope.lstIncidentType = [
		{"id": "52121", "name": "Death"},
		{"id": "52123", "name": "Injury"},
		{"id": "52128", "name": "No Injury"}
		];

	$scope.lstIncidentTypeF = [
		{"id": "52121", "name": "Mort"},
		{"id": "52123", "name": "Blessure"},
		{"id": "52128", "name": "Pas de blessure"}
		];

	$scope.lstInjury = [
		{"id":"52138", "name":"Bruise"},
		{"id":"52139", "name":"Burn"},
		{"id":"52141", "name":"Cut"},
		{"id":"511050", "name":"Irritation or allergic reaction"},
		{"id":"52153", "name":"Poisoning"},
		{"id":"52158", "name":"Other"},
		{"id":"640901", "name":"Unknown"}
		];

	$scope.lstInjuryF = [
		{"id":"52138", "name":"Ecchymose"},
		{"id":"52139", "name":"Brûlure"},
		{"id":"52141", "name":"Coupure"},
		{"id":"511050", "name":"Irritation ou réaction allergique"},
		{"id":"52153", "name":"Empoisonnement"},
		{"id":"52158", "name":"Autre"},
		{"id":"640901", "name":"Inconnu"}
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
		{"id": "52304", "name": "Service d’urgence"},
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
		{"id": "51581", "name": "Plusieurs parties du corps"},
		{"id": "51582", "name": "Toutes les parties du corps"},
		{"id": "51597", "name": "Inconnu"}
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
		{"id": "640904", "name": "Head", "part": "upperBody"},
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
		{"id": "640904", "name": "Tête", "part": "lowerBody"},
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
	
	$scope.lstNoInjury = [
		{"id": "52124", "name": "Product Defect"},
		{"id": "52127", "name": "Property Damage"},
		{"id": "52125", "name": "Incorrect/Insufficient Information"}
	];
	$scope.lstNoInjuryF = [
		{"id": "52124", "name": "Produit défectueux"},
		{"id": "52127", "name": "Dommage matériel"},
		{"id": "52125", "name": "Renseignements insuffisants/inexacts"}
	];
	
	$scope.lstReleaseInfo = [
		{"id": "1501", "name": "Yes"},
		{"id": "1502", "name": "No"}
		];

	$scope.lstReleaseInfoF = [
		{"id": "1501", "name": "Oui"},
		{"id": "1502", "name": "Non"}
		];

	$scope.lstStartFor = [
		{"id": "NEW", "name": "Submit a new report"},
		{"id": "UPDATE", "name": "Update a report"},
		{"id": "VIEW", "name": "View a read-only version of the report"}
	];
	$scope.lstStartForFr = [
		{"id": "NEW", "name": "Soumettre un nouveau rapport"},
		{"id": "UPDATE", "name": "Mettre à jour un rapport"},
		{"id": "VIEW", "name": "Afficher une version du rapport en lecture seule"}
	]

	$scope.lstIncidentReportedTo = [
		{"id": "52428", "name": "Manufacturer"},
		{"id": "52429", "name": "Retail store"},
		{"id": "52427", "name": "Did not report"}
		];

	$scope.lstIncidentReportedToF = [
		{"id": "52428", "name": "Fabricant"},
		{"id": "52429", "name": "Détaillant"},
		{"id": "52427", "name": "Pas signalé"}
		];

	$scope.lstAwarePrograms = [
		{"id": "949902", "name": "Health Canada or other federal websites or publications"},
		{"id": "937", "name": "Health Canada social media"},
		{"id": "941", "name": "Other governments (provincial/territorial, municipal)"},
		{"id": "939", "name": "Professional organization (e.g. fire fighter, health care)"},
		{"id": "940", "name": "Public events"},
		{"id": "949903", "name": "Peers, friends or family"},
		{"id": "938", "name": "Other news, social media and websites"}
		];

	$scope.lstAwareProgramsF = [
		{"id": "949902", "name": "Santé Canada ou sites Web et publications d’autres ministères"},
		{"id": "937", "name": "Réseaux sociaux de Santé Canada"},
		{"id": "941", "name": "Autres gouvernements (provinciaux/territoriaux/municipaux)"},
		{"id": "939", "name": "Organisation professionnelle (par exemple : pompiers, travailleurs de la santé)"},
		{"id": "940", "name": "Événements publics"},
		{"id": "949903", "name": "Pairs, amis ou famille"},
		{"id": "938", "name": "Autres médias sociaux ou sites Web"}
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

	$scope.lstProdNewUsed= [
	    {"id": "52397", "name": "Purchased new"},                
	    {"id": "640907", "name": "Purchased used"}
	];
	$scope.lstProdNewUsedF= [
	    {"id": "52397", "name": "Achat neuf"},                
	    {"id": "640907", "name": "Acheté utilise"}
	];
	$scope.lstDocumentTypesFd= [
	    {"id": "531067", "name": "Response to Deficiency"},                
	    {"id": "531068", "name": "Submission Package"}
	];

	$scope.canadaProvinces = {
			'A':{'en':'Newfoundland and Labrador','fr':'Terre-Neuve-et-Labrador'},
			'B':{'en':'Nova Scotia','fr':'Nouvelle-Écosse'},
			'C':{'en':'Prince Edward Island','fr':'Île-du-Prince-Édouard'},
			'E':{'en':'New Brunswick','fr':'Nouveau-Brunswick'},
			'G':{'en':'Quebec','fr':'Québec'}, 'H':{'en':'Quebec','fr':'Québec'}, 'J':{'en':'Quebec','fr':'Québec'},
			'K':{'en':'Ontario','fr':'Ontario'},'L':{'en':'Ontario','fr':'Ontario'},'M':{'en':'Ontario','fr':'Ontario'},'N':{'en':'Ontario','fr':'Ontario'}, 'P':{'en':'Ontario','fr':'Ontario'},
			'R':{'en':'Manitoba','fr':'Manitoba'},
			'S':{'en':'Saskatchewan','fr':'Saskatchewan'},
			'T':{'en':'Alberta','fr':'Alberta'},
			'V':{'en':'British Columbia','fr':'Colombie-Britannique'},
			'X':{'en':'Nunavut','fr':'Nunavut'},
			'Y':{'en':'Yukon','fr':'Yukon'}
			};
	$scope.usaStates = [
				{'from':35004, 'to':36925, 'en':'Alabama','fr':'Alabama'},
				{'from':99501, 'to':99950, 'en':'Alaska','fr':'Alaska'},
				{'from':85001, 'to':86556, 'en':'Arizona','fr':'Arizona'},
				{'from':71601, 'to':72959, 'en':'Arkansas','fr':'Arkansas'},
				{'from':90189, 'to':90189, 'en':'California','fr':'Californie'},
				{'from':90001, 'to':90103, 'en':'California','fr':'Californie'},
				{'from':90201, 'to':90202, 'en':'California','fr':'Californie'},
				{'from':90209, 'to':90213, 'en':'California','fr':'Californie'},
				{'from':90220, 'to':96162, 'en':'California','fr':'Californie'},
				{'from':80001, 'to':81658, 'en':'Colorado','fr':'Colorado'},
				{'from':06001, 'to':06928, 'en':'Conneticut','fr':'Conneticut'},
				{'from':19701, 'to':19980, 'en':'Deleware','fr':'Deleware'},
				{'from':96941, 'to':96944, 'en':'Federated States of Micronesia','fr':'États fédérés de Micronésie'},
				{'from':32003, 'to':34997, 'en':'Florida','fr':'Floride'},
				{'from':30002, 'to':31999, 'en':'Georgia','fr':'Géorgie'},
				{'from':39813, 'to':39901, 'en':'Georgia','fr':'Géorgie'},
				{'from':96910, 'to':96910, 'en':'Guam','fr':'Guam'},
				{'from':96931, 'to':96931, 'en':'Guam','fr':'Guam'},
				{'from':96701, 'to':96898, 'en':'Hawaii','fr':'Hawaï'},
				{'from':83201, 'to':83887, 'en':'Idaho','fr':'Idaho'},
				{'from':60001, 'to':62999, 'en':'Illinois','fr':''},
				{'from':46001, 'to':47997, 'en':'Indiana','fr':''},
				{'from':50001, 'to':52809, 'en':'Iowa','fr':''},
				{'from':66002, 'to':67954, 'en':'Kansas','fr':''},
				{'from':40003, 'to':42788, 'en':'Kentucky','fr':''},
				{'from':70001, 'to':71497, 'en':'Lousiana','fr':'Louisiane'},
				{'from':03901, 'to':04992, 'en':'Maine','fr':'Maine'},
				{'from':96950, 'to':96950, 'en':'Northern Mariana Islands','fr':'Îles Mariannes du Nord'},
				{'from':96960, 'to':96960, 'en':'Marshall Islands','fr':'Îles Marshall'},
				{'from':96970, 'to':96970, 'en':'Marshall Islands','fr':'Îles Marshall'},
				{'from':00801, 'to':00804, 'en':'Virgin Islands','fr':'Îles Vierges'},
				{'from':20588, 'to':21930, 'en':'Maryland','fr':'Maryland'},
				{'from':01001, 'to':02791, 'en':'Massachusetts','fr':'Massachusetts'},
				{'from':05501, 'to':05501, 'en':'Massachusetts','fr':'Massachusetts'},
				{'from':05544, 'to':05544, 'en':'Massachusetts','fr':'Massachusetts'},
				{'from':48001, 'to':49971, 'en':'Michigan','fr':'Michigan'},
				{'from':55001, 'to':56763, 'en':'Minnesota','fr':'Minnesota'},
				{'from':38601, 'to':39776, 'en':'Mississippi','fr':'Mississippi'},
				{'from':63001, 'to':65899, 'en':'Missouri','fr':'Missouri'},
				{'from':59001, 'to':59937, 'en':'Montana','fr':'Montana'},
				{'from':68001, 'to':69367, 'en':'Nebraska','fr':'Nebraska'},
				{'from':88901, 'to':89883, 'en':'Nevada','fr':'Nevada'},
				{'from':03031, 'to':03897, 'en':'New Hampshire','fr':'New Hampshire'},
				{'from':07001, 'to':08989, 'en':'New Jersey','fr':'New Jersey'},
				{'from':87001, 'to':88439, 'en':'New Mexico','fr':'Nouveau-Mexique'},
				{'from':00501, 'to':00544, 'en':'New York','fr':'New York'},
				{'from':06390, 'to':06390, 'en':'New York','fr':'New York'},
				{'from':10001, 'to':14925, 'en':'New York','fr':'New York'},
				{'from':27006, 'to':28909, 'en':'North Carolina','fr':'Caroline du Nord'},
				{'from':58001, 'to':58856, 'en':'North Dakota','fr':'Dakota du Nord'},
				{'from':43001, 'to':45999, 'en':'Ohio','fr':'Ohio'},
				{'from':73001, 'to':74966, 'en':'Oklahoma','fr':'Oklahoma'},
				{'from':97001, 'to':97920, 'en':'Oregon','fr':'Oregon'},
				{'from':15001, 'to':19640, 'en':'Pennsylvania','fr':'Pennsylvanie'},
				{'from':00601, 'to':00988, 'en':'Puerto Rico','fr':'Puerto Rico'},
				{'from':02801, 'to':02940, 'en':'Rhode Island','fr':'Rhode Island'},
				{'from':29001, 'to':29945, 'en':'South Carolina','fr':'Caroline du Sud'},
				{'from':57001, 'to':57799, 'en':'South Dakota','fr':'Dakota du Sud'},
				{'from':37010, 'to':38589, 'en':'Tennessee','fr':'Tennessee'},
				{'from':73301, 'to':79999, 'en':'Texas','fr':'Texas'},
				{'from':88510, 'to':88595, 'en':'Texas','fr':'Texas'},
				{'from':84001, 'to':84791, 'en':'Utah','fr':'Utah'},
				{'from':05001, 'to':05907, 'en':'Vermont','fr':'Vermont'},
				{'from':20101, 'to':24658, 'en':'Virginia','fr':'Virginie'},
				{'from':98001, 'to':99403, 'en':'Washington','fr':'Washington'},
				{'from':20001, 'to':20599, 'en':'District of Columbia','fr':'District de Colombie'},
				{'from':56901, 'to':56999, 'en':'District of Columbia','fr':'District de Colombie'},
				{'from':24701, 'to':26886, 'en':'West Virginia','fr':'Virginie-Occidentale'},
				{'from':53001, 'to':54990, 'en':'Wisconsin','fr':'Wisconsin'},
				{'from':82001, 'to':83414, 'en':'Wyoming ','fr':'Wyoming'}
	];
	$scope.$on('ngRepeatFinishedAffectedPersons', function() {
		$("input[type=date]").trigger("wb-init.wb-date");

		// Set focus on the first element of the newly added affected person block.
		var indexOfLastElement=null;
		indexOfLastElement = $scope.affectedPersons.affectedPerson.size - 1;
		// Note if there is only one element, don't set focus 
		// because it is not added by the "Add" button.
		if (indexOfLastElement != 0) {
			angular.element("#incident_incidentDescription_" + indexOfLastElement).focus();
		}
		//Apply the validation again after an affected person is added.  Do not re-validate on first initial load because that is already
		//covered by $(".wb-frmvld").on("wb-ready.wb-frmvld", function (event) { in html form
		if($scope.affectedPersons && $scope.affectedPersons.affectedPerson 
				&& $scope.affectedPersons.affectedPerson.length>1 
				&& !$scope.isAutoFill)
		{
			var language = $( "html" ).attr("lang");
			validateMaxDate('maxDate',language);
			for(var i=1; i<$scope.affectedPersons.affectedPerson.length;i++){
		 		$('#characterRemaining_'+i).attr('aria-hidden', false);
			}
		}
	});

	if(angular.element('#uuid').length)
	{
		console.log($('#uuid').html());
		var tempMap =commonCtrlMethods.retrieveUuid();
	    $scope.uuidTemp=tempMap["uuid"];
		$scope.formIdTemp=tempMap["formId"];
		$scope.trackIdTemp=tempMap["trackId"];
		$scope.start = 'VIEW';
		commonCtrlMethods.retrieveDataAjaxXml($scope.uuidTemp,$scope.formIdTemp,$scope.trackIdTemp).then(function(data){
			var newDate = "";
			var jsonDoc = JSON.parse(JSON.stringify(data), function(key, value) {
				if(value!=null && key.indexOf("Date") != -1  && value!=null) {
					newDate = new Date(value);
					if(Object.prototype.toString.call(newDate) == "[object Date]"){
						if(isNaN(newDate.getTime())){
							var convertedDate = new Date(value['year'],value['month'],value['day']);
							value = convertedDate;
						} else {
							var convertedDate = new Date(newDate.getUTCFullYear(), newDate.getUTCMonth(), newDate.getUTCDate());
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
		}).then(function(){
			angular.element('#uuid').remove();
			$scope.isAutoFill=false;
			angular.element('#submitterType').focus();
			$scope.internalUse = true;
			$scope.start = "UPDATE";
			$scope.isNotStart = false;
			$('#pdgform').removeClass('hide');
			$('#submitForm').removeClass('hide');
			$('#startReport').addClass('hide');
			$('.internalUse').each(function(index, element){
				$(element).addClass('hide');
			});
			$("#pdgform>fieldset.steps").each(function(index,element){
				if(index > 0)
					$(element).css("display", "block");
			});
		});

	}//end of if
	$scope.checkPoint = function(value){
		console.log("check me");
	}
	$scope.checkValueEq = function(v1, v2){
		return v1 == v2;
	}
	$scope.whereGotPrd = function(){
		$scope.whereGotPrdct.newUsedProd = "";
	}
	$scope.submitStart = function(){
   	 	$("#hcform").data("validator").settings.submitHandler = function () {
   			$('#startReport').addClass('hide');
			$('#viewNotice').addClass('hide');
			$('#updateNotice').addClass('hide');
   			initialProgressBar();
   			$scope.isNotStart = false;
   			if ( $scope.start == 'VIEW'){
   	   			$scope.isAutoFill = true;
   			} else {
   	   			$scope.isAutoFill = false;
   			}
   			$scope.setStepTitle($scope.stepTitle1);
   			$scope.$apply();
   			focusOnElement('wb-cont');
   	 	};
	}
	$scope.populateObjectProperty= function (valueFrom, valueTo) {
		commonCtrlMethods.populateObjectProperty(valueFrom, valueTo, $scope);
	};    
	$scope.populateRadioBtn = function(value, fieldToPath){
		commonCtrlMethods.populateObjectPropertyByValue(value, fieldToPath, $scope);
		var formStepId = fieldToPath.replaceAll('.', '_');
		
		var strongNode = $('#'+formStepId +'-error');
		if(strongNode){
			$(strongNode).remove();
		}
		if("start" == fieldToPath){
				if(value === "VIEW"){
					$('#desc_start_2').removeClass('hide');
					$('#desc_start_1').addClass('hide');
					$("#nextStep0").prop("disabled",true);
				} else {
					if(value==='UPDATE'){
						$('#desc_start_2').addClass('hide');
						$('#desc_start_1').removeClass('hide');
					} else {
						$('#desc_start_1').addClass('hide');
						$('#desc_start_2').addClass('hide');
					}
					$("#nextStep0").prop("disabled",false);
				}
		}
		$scope.$apply();
	}
	$scope.populateGenderRadioBtn = function(value, property, name){
		var last_ = name.lastIndexOf('_') + 1;
		var index = Number(name.substring(last_));
		$scope.affectedPersons.affectedPerson[index][property] = value;
		$scope.$apply();
	}
	$scope.populateYesNoRadioBtn = function(value, fieldToPath, elementId){
		commonCtrlMethods.populateObjectPropertyByValue(value, fieldToPath, $scope);
		$scope.$apply();
		var strongNode = $('#'+elementId+'-error');
		if(strongNode){
			$(strongNode).remove();
		}
	}
	$scope.populatePersonIncidentTypeByRadioBtn= function (valueFrom, valueTo, attrName) {
		var names = attrName.split('_');
		$scope.incidentPersonIdx = Number(names[names.length -1]);
		$scope.affectedPersons.affectedPerson[$scope.incidentPersonIdx].lkpIncidentTypeId = valueFrom;
		if(valueFrom != "52121" && valueFrom != "52123"){
			$scope.affectedPersons.affectedPerson[$scope.incidentPersonIdx]["lkpBodyCategory"] = "";
			$scope.affectedPersons.affectedPerson[$scope.incidentPersonIdx]["lkpInjuryTypeId"] = "";
			$scope.affectedPersons.affectedPerson[$scope.incidentPersonIdx]["lkpTreatmentTypeId"] = "";
		} else {
			$scope.affectedPersons.affectedPerson[$scope.incidentPersonIdx]["lkpNoInjuryId"] = "";
		} 
		if($scope.incidentPersonIdx == 0){
			if(valueFrom == '52121'){
				$scope.submission.lkpCaseSubtypeId = '51627';
			} else if(valueFrom == '52123'){
				$scope.submission.lkpCaseSubtypeId = '51629';
			} else {
				$scope.submission.lkpCaseSubtypeId = '52458';
			}
			
		}
		$scope.$apply();
	};
	$scope.populatePersonOtherTypeByRadioBtn = function (value, valueTo) {
		$scope.affectedPersons.affectedPerson[$scope.incidentPersonIdx][valueTo] = value;
		var strongNode = $('#affectedPerson_'+valueTo+'_'+$scope.incidentPersonIdx+'-error');
		if(strongNode){
			$(strongNode).remove();
		}
        $scope.$apply();
	};
	
	$scope.addAffectedPerson = function () {
		var currentIndex = $scope.affectedPersons.affectedPerson.length;
		if(currentIndex > 9){
			return;
		}
		$scope.affectedPersons.affectedPerson.push({"incidentDescription":"","incidentExperiencedDate":"","lkpBodyCategory":"", "lkpIncidentTypeId": "0", "lkpInjuryTypeId":"", "lkpTreatmentTypeId":""});
	};
	$scope.deleteAffectedPerson = function (index) {
		$scope.affectedPersons.affectedPerson.splice(index, 1);
		var currentSize = $scope.affectedPersons.affectedPerson.length;
		var myEl = document.getElementById('incident_incidentDescription_'+(index-1));
		var angularEl = angular.element(myEl);
		angularEl.focus();
	};

	$scope.component = '';
	$scope.componentIdx = '';
	$scope.fileSize = '';
	$scope.deleteComponentTitle = '';
	$scope.deleteComponentMsg = '';
	$scope.deleteComponent = function(component, index){
		$scope.component = component;
		$scope.componentIdx = index;
		if('person' == component){
			$scope.deleteComponentTitle = $scope.language == 'fr' ? $scope.deletePersonMsgF : $scope.deletePersonMsg ; 
			$scope.deleteComponentMsg = $scope.delmsgTxtBeginning + " " + $scope.deleteComponentTitle + " " + (index + 1) + '?';
		} else if ('document' == component){
			$scope.deleteComponentTitle = 'Document' ; 
			$scope.deleteComponentMsg = $scope.delmsgTxtBeginning + " " + $scope.deleteComponentTitle + " " + (index + 1) + '?';
		} else if ('allDocuments' == component){
			$scope.deleteComponentTitle = 'Documents' ; 
			$scope.deleteComponentMsg = $scope.delmsgTxtBeginning + " " + $scope.deleteComponentTitle + '?';
		}
//		$('#mid-screen').trigger('open.wb-overlay');
		wb.doc.trigger( "open.wb-lbx", [ [ { src: "#mid-screen", type: "inline"} ],true ]);
	}
	$scope.confirmDelComponent = function(){
		console.log("confirmed delete:" + $scope.component + " index:" + $scope.componentIdx + " parent index:" + $scope.componentPIdx);
		if('person' == $scope.component ){
			$scope.deleteAffectedPerson($scope.componentIdx);
			if($scope.componentIdx > 0){
				$scope.skipTo = "incident_incidentDescription_" + ($scope.componentIdx - 1);
			} else {
				$scope.skipTo = "incident_incidentDescription_0";
			}
			focusOnElement($scope.skipTo);
		} else if ('document' == $scope.component){
			$scope.deleteDocument($scope.componentIdx, $scope.documents.document[$scope.componentIdx].fileSize);
//			if($scope.componentIdx === $scope.documents.document.length){
//				$scope.skipTo = 'document_uploadButton';
//			} else {
//				$scope.skipTo = 'document_documentType_' + $scope.componentIdx;
//			}
//			focusOnElement($scope.skipTo);
		} else if ('allDocuments' == $scope.component){
			$scope.deleteAllDocuments();
			focusOnElement('document_uploadButton');
		} else if ('submit' == $scope.component){
			$('#waiting').removeClass('hide');
 			$scope.exportModel();
 			if(!$scope.internalUse){
 	   	 		$scope.setStepTitle($scope.stepTitle5);
 	   	 		gotoNext();
 	   	 		$(".step-indicator").hide();
	   	 		$("#all_steps_note").hide();
 	   			focusOnElement('wb-cont');
 			}
		} else {
			alert($scope.component);
		}
//		$('#mid-screen').trigger('open.wb-overlay');
		wb.doc.trigger( "open.wb-lbx", [ [ { src: "#mid-screen", type: "inline" } ],true ]);
	}
	$scope.deleteDocument = function(index,selectedfileSize){
		commonCtrlMethods.deleteDocument(index,$scope,$timeout,
			$scope.fileCheckingError,$scope.filesRejected,$scope.fileSuccessMessage,
			$scope.totalFileSize,$scope.documents.document,
			$scope.documents.document[index].fileSize,$scope.totalFileSizeMaxExceedMsg,
	'prodigy_document');
	};
	$scope.deleteAllDocuments = function(){
		commonCtrlMethods.deleteAllDocuments($scope.documents.document,$scope.totalFileSize,
			$scope.fileCheckingError,$scope.filesRejected,$scope.fileSuccessMessage,
	'document_uploadButton');
	};

	$scope.exportModel = function () {
		$scope.saveHiddenFieldValues();
		var xmlDoc = commonCtrlMethods.submitFormData(
				$scope.exportSections,
				$scope.exportExclusions,
				$scope.nameSpace, $scope, $http);
	};

    $scope.submitForm = function() {
   	 	$("#hcform").data("validator").settings.submitHandler = function () {
   	 		$scope.exportModel();
   	 	};
    };
    $scope.saveAsPdf = function() {
		$scope.saveHiddenFieldValues();
		var xmlDoc = commonCtrlMethods.downloadPdf(
				$scope.exportSections,
				$scope.exportExclusionsPDF,
				$scope.nameSpace, $scope, $http, $document);
    };
	$scope.saveHiddenFieldValues = function()
	{
		var formIdentifier="";
		var instructions="";
		var language = $("html").attr("lang");
		var languageId;     	 	
		if (language == "en")
		{ 
			languageId = 512051;
			formIdentifier="CPS-SPC-0001.08.C";
			instructions = "To View this form please visit https://healthycanadians.gc.ca/apps/radar/CPS-SPC-0001.08.C.html and go to the final section to load the form.";
		} 
		else
		{  
			languageId = 512052;
			formIdentifier="CPS-SPC-0002.08.C";
			instructions = "Pour consulter ce formulaire, veuillez visiter https://canadiensensante.gc.ca/apps/radar/CPS-SPC-0002.08.C.html et allez à la dernière section pour charger le formulaire.";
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
		$scope.report.lkpReportTypeId = $scope.report.caseNo && $scope.report.caseNo != '' ? '52387' : '52386';
	}
	$scope.populatePropertyByValue= function (value, valueTo) {
		commonCtrlMethods.populateObjectPropertyByValue(value, valueTo, $scope);
		var phase = this.$parent.$$phase;
		if(valueTo.endsWith("country")){
			var tempStrVal = valueTo.substring(0, valueTo.length-7);
			valueTo = tempStrVal + 'provinceRegion';
			commonCtrlMethods.populateObjectPropertyByValue('', valueTo, $scope);
			valueTo = tempStrVal + 'lstProvince';
			commonCtrlMethods.populateObjectPropertyByValue('', valueTo, $scope);
			valueTo = tempStrVal + 'lstState';
			commonCtrlMethods.populateObjectPropertyByValue('', valueTo, $scope);
			valueTo = tempStrVal + 'region';
			commonCtrlMethods.populateObjectPropertyByValue('', valueTo, $scope);
		}
		if(phase != '$apply' && phase != '$digest') {
			this.$parent.$apply();
		}
	};

	$scope.storeDocument = function (files) {
		$scope.noDocumentType="1";

		commonCtrlMethods.storeDocument(files,$scope.filesRejected,$scope.fileSuccessMessage,
			$scope.fileCheckingError,$scope.duplicationMsg,$scope.fileExtensionList,$scope.mimeTypeNotAcceptMsg,$scope.totalFileSize,
			$scope.singleFileSizeMaxExceedMsg,$scope.totalFileSizeMaxExceedMsg,$scope.fileUploadSuccessMsg,$scope.fileNameLengthExceedMsg,$scope.documents.document,commonCtrlMethods,$scope);
		
	};
	// End: handle adding/removing documents.
	$scope.documentLoadOk = function () {
		if($scope.skipTo != ''){
			$timeout(function(){$('#'+$scope.skipTo).focus()}, 200 );
		}
		console.log('document is ok');
	}
//----------------------------END OF DOCUMENTS---------------------------------------------------------------------------
	$scope.formDataChange = function() {
		if($scope.start == 'VIEW') return;
		var language = $( "html" ).attr("lang");

		$scope.saveHiddenFieldValues();
		for(var i = 0 ; i < $scope.affectedPersons.affectedPerson.length; i++){
			if($scope.affectedPersons.affectedPerson[i].lkpBodyPartId == undefined 
					|| $scope.affectedPersons.affectedPerson[i].lkpBodyPartId == null 
					|| $scope.affectedPersons.affectedPerson[i].lkpBodyPartId == ""){
				$scope.affectedPersons.affectedPerson[i].lkpBodyPartId = (angular.isNumber($scope.affectedPersons.affectedPerson[i].lkpBodyCategory) ? $scope.affectedPersons.affectedPerson[i].lkpBodyCategory : "");
			}
		}
		commonCtrlMethods.updateFormSaveUrlNOTIEBrowser($scope.exportSections,
				$scope.exportExclusions,
				$scope.nameSpace, $scope);
		
	};
	$scope.importFormData = function() {
		$scope.tempCaseNo = $scope.report.caseNo;
		$scope.firstLoadData = true;
		commonCtrlMethods.formDataImport($scope);
		if($scope.firstLoadData){
			$scope.firstLoadData = false;
			commonCtrlMethods.formDataImport($scope);
		}
	};

	$scope.saveAndOrShowDoc=function(href,filename)
	{
		return commonCtrlMethods.saveAndOrShowDocumentFireFoxChrome(href);
	};
	$scope.updateCountryProvince = function(part){
		var tempCode = angular.uppercase($scope[part]['postalCode']);
		if(validatePostalCode(tempCode) == 'CA'){
			commonCtrlMethods.populateObjectPropertyByValue("",part + '.region', $scope);
			commonCtrlMethods.populateObjectPropertyByValue('Canada',part + '.country', $scope);
			commonCtrlMethods.populateObjectPropertyByValue($scope.canadaProvinces[tempCode.substr(0,1)][$scope.language],part + '.lstProvince', $scope);
			commonCtrlMethods.populateObjectPropertyByValue("",part + '.lstState', $scope);
			commonCtrlMethods.populateObjectPropertyByValue($scope.canadaProvinces[tempCode.substr(0,1)][$scope.language],part + '.provinceRegion', $scope);
			return ;
		}
		if(validateZipCode(tempCode) == 'USA'){
			commonCtrlMethods.populateObjectPropertyByValue("",part + '.region', $scope);
			if($scope.language == 'fr'){
				commonCtrlMethods.populateObjectPropertyByValue('États-Unis',part + '.country', $scope);
			} else {
				commonCtrlMethods.populateObjectPropertyByValue('United States',part + '.country', $scope);
			}
			var zipcode = tempCode.substr(0,5);
			for(var i = 0; i < $scope.usaStates.length; i++){
				if(zipcode >= $scope.usaStates[i]['from'] && zipcode <= $scope.usaStates[i]['to']){
					commonCtrlMethods.populateObjectPropertyByValue("",part + '.lstProvince', $scope);
					commonCtrlMethods.populateObjectPropertyByValue($scope.usaStates[i][$scope.language],part + '.lstState', $scope);
					commonCtrlMethods.populateObjectPropertyByValue($scope.usaStates[i][$scope.language],part + '.provinceRegion', $scope);
					return;
				}
			}
		}
		commonCtrlMethods.populateObjectPropertyByValue("",part + '.lstProvince', $scope);
		commonCtrlMethods.populateObjectPropertyByValue("",part + '.lstState', $scope);
		commonCtrlMethods.populateObjectPropertyByValue($scope[part].region,part + '.provinceRegion', $scope);
		$scope[part].country = $scope.language == 'fr' ? 'Autre':'Other';
	};
	$scope.setStepTitle = function(title){
		$('#wb-cont').html(title + $scope.formTitle);
		$(document).prop('title', title + $scope.formTitle);
	}
	$scope.clickAlertOk = function(){
		if($scope.skipTo != 0){
			focusOnElement('loadfile');
		} else {
			focusOnElement('importFormData');
			$("#nextStep0").prop("disabled",false);
			//if update load file remove required from case_no
			if($scope.start == 'UPDATE'){
				$('label[for="report_caseNo"]').removeClass("required");
				$('label[for="report_caseNo"]>strong').html("");
				$('#report_caseNo').removeAttr("required");
			}
		}
	};
	$scope.updateDate = function(idx, preId, element, root){
		console.log('index:' + idx + " value:" + preId + ' element:' + element + ' root:' + root);
		var value = $('#'+preId+idx).val();
		var ymd = value.split('-');
		var elementPath = element.split('.');
		var target = $scope[root];
		for(i=0;i<elementPath.length-1;i++){
			target = target[elementPath[i]];
		}
		target[idx][elementPath[elementPath.length-1]] = new Date(ymd[0],ymd[1]-1,ymd[2]);
	};
	$scope.resetAgeInMonthsAndYears = function (index) {
		$scope.affectedPersons.affectedPerson[index].ageYrs = '';
		$scope.affectedPersons.affectedPerson[index].ageMths = '';
		$scope.affectedPersons.affectedPerson[index].ageMths_temp = '';
	};
	$scope.populateAgeInMonths = function (type, value, index) {    	
		if (type == 'year') {
			$scope.incident.affectedPersons.affectedPerson[index].ageMths = value * 12;
		} else if (type == 'month') {
			$scope.incident.affectedPersons.affectedPerson[index].ageMths = value;
		}
	};
	$scope.addAffectedPerson();

}]);


formApp.controller('prodigyStep1Ctrl', ['$scope', '$window', '$http', '$timeout', 'commonCtrlMethods', 
	function ($scope, $window, $http, $timeout, commonCtrlMethods) {
	$(document).title = $scope.$parent.stepTitle1 + $scope.$parent.formTitle;
	$scope.deleteComponentTitle = $scope.$parent.deleteComponentTitle;
    $scope.submitFormStep1 = function() {
    	if($("#hcformStep1").data("validator").settings.submitHandler == undefined){
       	 	$("#hcformStep1").data("validator").settings.submitHandler = function () {
	       	 	$scope.$parent.step1 = true;
	       	 	$scope.$parent.stepTrigger1 = true;
	       	 	$scope.$parent.setStepTitle($scope.$parent.stepTitle2);
       	 		gotoNext();
       			focusOnElement('wb-cont');
       			$window._gaq.push(['_trackEvent', 'Step1', 'Click', $scope.$parent.language]);
       	 	};
    	}
    	$scope.$parent.step1 = false;
    	return false;
    };
    $scope.submitForm1 = function() {
    	if($("#hcformStep1").data("validator").settings.submitHandler == undefined){
	   	 	$("#hcformStep1").data("validator").settings.submitHandler = function () {
	   	 		$scope.$parent.step1 = true;
	   	 	};
    	}
    	$scope.$parent.step1 = false;
    	return false;
    };

}]);

formApp.controller('prodigyStep2Ctrl', ['$scope', '$window', '$http', '$timeout', 'commonCtrlMethods', 
	function ($scope, $window, $http, $timeout, commonCtrlMethods) {
    $scope.submitFormStep2 = function() {
    	if($("#hcformStep2").data("validator").settings.submitHandler == undefined){
	    	$("#hcformStep2").data("validator").settings.submitHandler = function () {
	    		$scope.$parent.step2 = true;
	       	 	$scope.$parent.stepTrigger2 = true;
	   			$scope.$parent.setStepTitle($scope.$parent.stepTitle3);
	   	 		gotoNext();
	   			focusOnElement('wb-cont');
       			$window._gaq.push(['_trackEvent', 'Step2', 'Click', $scope.$parent.language]);
	   	 	};
    	} else if($scope.$parent.step2){
   			$scope.$parent.setStepTitle($scope.$parent.stepTitle3);
   			if(!$scope.$parent.stepTrigger2) gotoNext();
   			focusOnElement('wb-cont');
    	}
    	$scope.$parent.step2 = false;
    	return true;
    };
    $scope.submitForm2 = function() {
    	if($("#hcformStep2").data("validator").settings.submitHandler == undefined){
	   	 	$("#hcformStep2").data("validator").settings.submitHandler = function () {
	   	 	$scope.$parent.step2 = true;
	   	 		console.log("step2:"+$scope.step2);
	   	 	};
    	}
 		$scope.$parent.step2 = false;
    	return true;
    };
    $scope.gotoPrevious2 = function() {
		$scope.$parent.setStepTitle($scope.$parent.stepTitle1);
    	gotoPrevious();
		focusOnElement('wb-cont');
    };
}]);

formApp.controller('prodigyStep3Ctrl', ['$scope', '$window', '$http', '$timeout', 'commonCtrlMethods', 
	function ($scope, $window, $http, $timeout, commonCtrlMethods) {
    $scope.submitFormStep3 = function() {
    	if($("#hcformStep3").data("validator").settings.submitHandler == undefined){
	   	 	$("#hcformStep3").data("validator").settings.submitHandler = function () {
	   	 		$scope.$parent.step3 = true;
	       	 	$scope.$parent.stepTrigger3 = true;
	   			$scope.$parent.setStepTitle($scope.$parent.stepTitle4);
	   	 		gotoNext();
	   			focusOnElement('wb-cont');
       			$window._gaq.push(['_trackEvent', 'Step3', 'Click', $scope.$parent.language]);
	   			$scope.$parent.mywindow = $window;
	   	 	};
    	} else if($scope.$parent.step3){
   			$scope.$parent.setStepTitle($scope.$parent.stepTitle4);
   	 		if(!$scope.$parent.stepTrigger3) gotoNext();
   			focusOnElement('wb-cont');
    	}
    	$scope.$parent.step3 = false;
    	return false;
    };
    $scope.submitForm3 = function() {
    	if($("#hcformStep3").data("validator").settings.submitHandler == undefined){
	   	 	$("#hcformStep3").data("validator").settings.submitHandler = function () {
	   	 		$scope.$parent.step3 = true;
	   	 	};
    	}
    	$scope.$parent.step3 = false;
    	return false;
    };
    $scope.gotoPrevious3 = function() {
		$scope.$parent.setStepTitle($scope.$parent.stepTitle2);
    	gotoPrevious();
		focusOnElement('wb-cont');
    };

}]);

formApp.controller('prodigyStep4Ctrl', ['$scope', '$window', '$http', '$timeout', 'commonCtrlMethods', 
	function ($scope, $window, $http, $timeout, commonCtrlMethods) {
    $scope.submitFormStep4 = function() {
    	if($("#hcformStep4").data("validator").settings.submitHandler == undefined){
	   	 	$("#hcformStep4").data("validator").settings.submitHandler = function () {
	   	 		if($scope.$parent.step1 && $scope.$parent.step2 && $scope.$parent.step3){
	   	 			if($scope.$parent.start != 'VIEW'){
		   	 			$scope.exportModel();
	   	 			} else {
	   	       			$window._gaq.push(['_trackEvent', 'View', 'Click', $scope.$parent.language]);
	   	 			}
		   	 		$scope.$parent.step4 = true;
		       	 	$scope.$parent.stepTrigger4 = true;
		   	 		$scope.$parent.setStepTitle($scope.$parent.stepTitle5);
		   	 		gotoNext();
		   	 		$(".step-indicator").hide();
		   			focusOnElement('wb-cont');
	   	    	} else if($scope.$parent.step4){
	   	 			if($scope.$parent.start != 'VIEW'){
		   	 			$scope.exportModel();
	   	 			}
		   	 		$scope.$parent.setStepTitle($scope.$parent.stepTitle5);
		   	 		if(!$scope.$parent.stepTrigger4) gotoNext();
		   	 		$(".step-indicator").hide();
		   			focusOnElement('wb-cont');
	   	 		} else {
		   	 		$scope.$parent.informationBoxTitle = $scope.$parent.language == 'fr' ? "Avertissement" : "Warning";
					$scope.$parent.alertMsgs = [('Warning: ' + "Complete these step(s) first before you submit: ")];
					if(!$scope.$parent.step1){
						$scope.$parent.alertMsgs.push($scope.$parent.stepTitle1 + ' is not completed.')
					}
					if(!$scope.$parent.step2){
						$scope.$parent.alertMsgs.push($scope.$parent.stepTitle2 + ' is not completed.')
					}
					if(!$scope.$parent.step3){
						$scope.$parent.alertMsgs.push($scope.$parent.stepTitle3 + ' is not completed.')
					}
					wb.doc.trigger( "open.wb-lbx", [ [ { src: "#alertPopup", type: "inline" } ],true  ]);
	   	 		}
	   	 		
	   	 	};
    	} else if($scope.$parent.step4){
   	 			if($scope.$parent.start != 'VIEW'){
	   	 			$scope.exportModel();
   	 			}
	   	 		$scope.$parent.setStepTitle($scope.$parent.stepTitle5);
	   	 		if(!$scope.$parent.stepTrigger4) gotoNext();
	   	 		$(".step-indicator").hide();
	   			focusOnElement('wb-cont');
    	}
 		$scope.$parent.step4 = false;
    	return false;
    };
    $scope.submitForm4 = function() {
    	if($("#hcformStep4").data("validator").settings.submitHandler == undefined){
	   	 	$("#hcformStep4").data("validator").settings.submitHandler = function () {
	   	 		$scope.$parent.step4 = true;
	   	 	};
    	}
 		$scope.$parent.step4 = false;
    	return false;
    };
    $scope.gotoPrevious4 = function() {
		$scope.$parent.setStepTitle($scope.$parent.stepTitle3);
    	gotoPrevious();
		focusOnElement('wb-cont');
    };
	$scope.confirmSubmit = function(){
    	if($("#hcformStep4").data("validator").settings.submitHandler == undefined){
	   	 	$("#hcformStep4").data("validator").settings.submitHandler = function () {
	   	 		$scope.$parent.step4 = true;
				$scope.$parent.component = "submit";
				$scope.$parent.deleteComponentTitle = $scope.$parent.submitTitle ; 
				$scope.$parent.deleteComponentMsg = $scope.$parent.submitMsg;
				wb.doc.trigger( "open.wb-lbx", [ [ { src: "#mid-screen", type: "inline"} ],true ]);
	   	 	};
    	}
		$scope.$parent.component = "submit";
		$scope.$parent.deleteComponentTitle = $scope.$parent.submitTitle ; 
		$scope.$parent.deleteComponentMsg = $scope.$parent.submitMsg;
	};
}]);

//Postal code validation
function validatePostalCode(code){
	if( /^(?!.*[DFIOQU])[A-VXY][0-9][A-Z] ?[0-9][A-Z][0-9]$/.test(code)){
		return 'CA';
	}
	return 'OTHER';
}

//ZIP code validation
function validateZipCode(code){
	if( /(^\d{5}$)|(^\d{5}-\d{4}$)/.test(code)){
		return 'USA';
	}
	return 'OTHER';
}
function getScope(currentTab) {
	var ctrlName = '';
	switch (currentTab) {
	case 0:
		ctrlName = 'prodigyStep1Ctrl';
		break;
	case 1:
		ctrlName = 'prodigyStep2Ctrl';
		break;
	case 2:
		ctrlName = 'prodigyStep3Ctrl';
		break;
	case 3:
		ctrlName = 'prodigyStep4Ctrl';
		break;
	}

    var sel = 'fieldset[data-ng-controller="'+ ctrlName + '"]';
    var scope = angular.element(sel).scope();
    return scope;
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