angular.module('commonCtrl', []);

// This is a fix to the issue of WET4 datapicker: 
// if you use the calendar to pick a date, the UI input will be populated, but 
// the angular model will not be updated.
angular.module('commonCtrl').directive('hcformDatepicker', function ($parse,$filter) {
    return function (scope, element, attrs) {
        var ngModel = $parse(attrs.ngModel);
        
        $(function() {
	        element.bind(
	        	"blur",
		        function() {
	        		var thisElementVal = element.val();
	        		var currentElement = angular.element("#" + element.attr("id"));
	                var currentScope = currentElement.scope();
	                
	                currentScope.$apply(function(){   
	                    var newDate = new Date(thisElementVal);
	                    var convertedDate = new Date(newDate.getUTCFullYear(), newDate.getUTCMonth(), newDate.getUTCDate());
	                    ngModel.assign(currentScope, convertedDate);
	                });
		        }
		    );
        });
    }
});

//This directive is used to replace text in the document, import/export and submit sections
//for those that are not common and are specific to a form
angular.module('commonCtrl').directive('setTextInd', function (commonCtrlMessages) {
return {
	restrict: 'A',
	link: function (scope, element, attr) {
		var language = $("html").attr("lang");
		var submitTitleInsertVal;
		var sectionNumber;
		var uploadSideBtnMsg;
		var howToViewFormHeader;
		var howToSaveFormHeader;
		var howToViewFormMsg1;
		var howToViewFormMsg7;
		var howToViewFormMsg8;
		var saveViewMainTitle1;
		if(language=="en")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertIND_en;
			sectionNumber="- Section 11";
			uploadSideBtnMsg="for Incident Report for Industry";
			howToViewFormHeader="Viewing Or Editing A Previously Saved Industry Report";
			howToSaveFormHeader="Saving your Industry Report Information";
			saveViewMainTitle1="How To Save Your Incident Report Or Edit A Previously Saved Industry Report - Section 11";
			howToViewFormMsg1='As the online form is not saved with the Industry Report\'s information, ensure that online form for the Incident Report for Industry is presented in your browser';
			howToViewFormMsg7='Ensure the online form is empty (does not contain information from another Industry Report) BEFORE you upload your information file';
			howToViewFormMsg8='In order for others to view OR edit the content of your Industry Report, they must first find the online form on the Health Canada Website, view it on their browser, then upload the information file you forwarded to them.';


		}
		else if(language=="fr")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertIND_fr;
			sectionNumber="- Section 11";
			uploadSideBtnMsg="for Incident Report for Industry";
			howToViewFormHeader="Consulter ou modifier les données d'un Rapport de l'industrie préalablement sauvegardé";
			howToSaveFormHeader="Sauvegarder les données de votre Rapport de l'industrie";
			saveViewMainTitle1='Comment sauvegarder votre Rapport d\'incident et modifier un Rapport d\'incident préalablement sauvegardé - Section 11';
			howToViewFormMsg1='Puisque le formulaire en ligne n\'est pas sauvegardé avec vos données, assurez-vous que le formulaire en ligne pour un Rapport d\'incident pour l\'industrie soit présenté dans votre navigateur.';
			howToViewFormMsg7=' Assurez-vous que le formulaire en ligne soit vide (ne contienne pas de données d\'un autre Rapport d\'incident) AVANT de télécharger les données.';
			howToViewFormMsg8=' Pour permettre à d\'autre de consulter ou modifier le contenu de votre Rapport d\'incident, ils doivent d\'abord trouver le formulaire en ligne sir le site Web de Santé Canada, puis le visionnez dans leur navigateur, et enfin télécharger le ficher que vous leur avez fait parvenir.';


		}
		scope.submitTitleInsert={'value':submitTitleInsertVal};
		scope.sectionNumber={'value':sectionNumber};	
		scope.uploadSideBtnMsg={'value':uploadSideBtnMsg};
		scope.howToViewFormHeader={'value':howToViewFormHeader};
		scope.howToSaveFormHeader={'value':howToSaveFormHeader};
		scope.saveViewMainTitle1={'value':saveViewMainTitle1};
		scope.howToViewFormMsg1={'value':howToViewFormMsg1};
		scope.howToViewFormMsg7={'value':howToViewFormMsg7};
		scope.howToViewFormMsg8={'value':howToViewFormMsg8};
	}
}
});

//This directive is used to replace text in the document, import/export and submit sections
//for those that are not cmmon and are specific to a form
angular.module('commonCtrl').directive('setTextConsum', function (commonCtrlMessages) {
return {
	restrict: 'A',
	link: function (scope, element, attr) {
		var language = $("html").attr("lang");
		var submitTitleInsertVal;
		var sectionNumber;
		var uploadSideBtnMsg;
		var howToViewFormHeader;
		var howToSaveFormHeader;
		var howToViewFormMsg1;
		var howToViewFormMsg7;
		var howToViewFormMsg8;
		var saveViewMainTitle1;
		if(language=="en")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertCOSUM_en;
			sectionNumber="- Section 10";
			uploadSideBtnMsg="for Incident Report for Consumer";
			howToViewFormHeader="Viewing Or Editing A Previously Saved Consumer Report";
			howToSaveFormHeader="Saving your Consumer Report Information";
			saveViewMainTitle1='How To Save Your Consumer Report Or Edit A Previously Saved Consumer Report - Section 10';
			howToViewFormMsg1='As the online form is not saved with the Consumer Report\'s information, ensure that online form for the Consumer Report is presented in your browser';
			howToViewFormMsg7='Ensure the online form is empty (does not contain information from another Consumer Report) BEFORE you upload your information file';
			howToViewFormMsg8='In order for others to view OR edit the content of your Consumer Report, they must first find the online form on the Health Canada Website, view it on their browser, then upload the information file you forwarded to them.';

		}
		else if(language=="fr")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertCOSUM_fr;
			sectionNumber="- Section 10";
			uploadSideBtnMsg="for Incident Report for Consumer";
			howToViewFormHeader="Consulter ou modifier les données d'un Rapport du Consummateur préalablement sauvegardé";
			howToSaveFormHeader="Sauvegarder les données de votre Rapport du consummateur";
			saveViewMainTitle1='Comment sauvegarder votre Rapport du Consummateur et modifier un Rapport du Consummateur préalablement sauvegardé - Section 10';
			howToViewFormMsg1='Puisque le formulaire en ligne n\'est pas sauvegardé avec vos données, assurez-vous que le formulaire en ligne pour un Rapport du Consummateur soit présenté dans votre navigateur.';
			howToViewFormMsg7=' Assurez-vous que le formulaire en ligne soit vide (ne contienne pas de données d\'un autre Rapport du Consummateur) AVANT de télécharger les données.';
			howToViewFormMsg8=' Pour permettre à d\'autre de consulter ou modifier le contenu de votre Rapport du Consummateur, ils doivent d\'abord trouver le formulaire en ligne sir le site Web de Santé Canada, puis le visionnez dans leur navigateur, et enfin télécharger le ficher que vous leur avez fait parvenir.';

		}
		scope.submitTitleInsert={'value':submitTitleInsertVal};
		scope.sectionNumber={'value':sectionNumber};
		scope.uploadSideBtnMsg={'value':uploadSideBtnMsg};
		scope.howToViewFormHeader={'value':howToViewFormHeader};
		scope.howToSaveFormHeader={'value':howToSaveFormHeader};
		scope.saveViewMainTitle1={'value':saveViewMainTitle1};
		scope.howToViewFormMsg1={'value':howToViewFormMsg1};
		scope.howToViewFormMsg7={'value':howToViewFormMsg7};
		scope.howToViewFormMsg8={'value':howToViewFormMsg8};
	}
}
});

//This directive is used to replace text in the document, import/export and submit sections
//for those that are not common and are specific to a form
angular.module('commonCtrl').directive('setTextTrans', function (commonCtrlMessages) {
return {
	restrict: 'A',
	link: function (scope, element, attr) {
		var language = $("html").attr("lang");
		var submitTitleInsertVal;
		var sectionNumber;
		var uploadSideBtnMsg;
		var howToViewFormHeader;
		var howToSaveFormHeader;
		var howToViewFormMsg1;
		var howToViewFormMsg7;
		var howToViewFormMsg8;
		var saveViewMainTitle1;
		if(language=="en")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertTRANS_en;
			sectionNumber="- Section 5";
			uploadSideBtnMsg="for Incident Report for Transport";
			howToViewFormHeader="Viewing Or Editing A Previously Saved Form for Additional Documents";
			howToSaveFormHeader="Saving your Form for Additional Documents Information";
			saveViewMainTitle1='How To Save Your Form for Additional Documents Report Or Edit A Previously Saved Form for Additional Documents Report - Section 5';
			howToViewFormMsg1='As the online form is not saved with the Form for Additional Documents Report\'s information, ensure that online form for the Form for Additional Documents Report for Industry is presented in your browser';
			howToViewFormMsg7='Ensure the online form is empty (does not contain information from another Form for Additional Documents Report) BEFORE you upload your information file';
			howToViewFormMsg8='In order for others to view OR edit the content of your Form for Additional Documents Report, they must first find the online form on the Health Canada Website, view it on their browser, then upload the information file you forwarded to them.';

		}
		else if(language=="fr")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertTRANS_fr;
			sectionNumber="- Section 5";
			uploadSideBtnMsg="for Incident Report for Transport";
			howToViewFormHeader="Consulter ou modifier les données d'un formulaire pour soumettre des documents additionnels préalablement sauvegardé";
			howToSaveFormHeader="Sauvegarder les données de votre Rapport d'un rapport pour soumettre des documents additionnels";
			saveViewMainTitle1="Comment sauvegarder votre Rapport d\'un formulaire pour soumettre des documents additionnels et modifier un Rapport d\'un formulaire pour soumettre des documents additionnels préalablement sauvegardé - Section 5";
			howToViewFormMsg1='Puisque le formulaire en ligne n\'est pas sauvegardé avec vos données, assurez-vous que le formulaire en ligne pour un Rapport d\'incident pour soumettre des documents additionnels soit présenté dans votre navigateur.';
			howToViewFormMsg7=' Assurez-vous que le formulaire en ligne soit vide (ne contienne pas de données d\'un autre Rapport pour soumettre des documents additionnels) AVANT de télécharger les données.';
			howToViewFormMsg8=' Pour permettre à d\'autre de consulter ou modifier le contenu de votre Rapport pour soumettre des documents additionnels, ils doivent d\'abord trouver le formulaire en ligne sir le site Web de Santé Canada, puis le visionnez dans leur navigateur, et enfin télécharger le ficher que vous leur avez fait parvenir.';

		}
		scope.submitTitleInsert={'value':submitTitleInsertVal};
		scope.sectionNumber={'value':sectionNumber};
		scope.uploadSideBtnMsg={'value':uploadSideBtnMsg};
		scope.howToViewFormHeader={'value':howToViewFormHeader};
		scope.howToSaveFormHeader={'value':howToSaveFormHeader};
		scope.saveViewMainTitle1={'value':saveViewMainTitle1};
		scope.howToViewFormMsg1={'value':howToViewFormMsg1};
		scope.howToViewFormMsg7={'value':howToViewFormMsg7};
		scope.howToViewFormMsg8={'value':howToViewFormMsg8};
	}
}
});

//This directive is used to replace text in the document, import/export and submit sections
//for those that are not common and are specific to a form
angular.module('commonCtrl').directive('setTextCos', function (commonCtrlMessages) {
return {
	restrict: 'A',
	link: function (scope, element, attr) {
		var language = $("html").attr("lang");
		var submitTitleInsertVal;
		var sectionNumber;
		var uploadSideBtnMsg;
		var howToViewFormHeader;
		var howToSaveFormHeader;
		var howToViewFormMsg1;
		var howToViewFormMsg7;
		var howToViewFormMsg8;
		var saveViewMainTitle1;
		if(language=="en")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertCOS_en;
			sectionNumber="- Section 8"; 
			uploadSideBtnMsg="for Incident Report for Cosmetic Notification";
			howToViewFormHeader="Viewing Or Editing A Previously Saved Cosmetic Report";
			howToSaveFormHeader="Saving your Cosmetic Notification Report Information";
			saveViewMainTitle1="How To Save Your Cosmetic Notification Report Or Edit A Previously Saved Cosmetic Notification Report - Section 8";
			howToViewFormMsg1='As the online form is not saved with the Cosmetic Notification Report\'s information, ensure that online form for the Cosmetic Notification Report is presented in your browser';
			howToViewFormMsg7='Ensure the online form is empty (does not contain information from another Cosmetic Notification Report) BEFORE you upload your information file';
			howToViewFormMsg8='In order for others to view OR edit the content of your Cosmetic Notification Report, they must first find the online form on the Health Canada Website, view it on their browser, then upload the information file you forwarded to them.';

		}
		else if(language=="fr")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertCOS_fr;
			sectionNumber="- Section 8";
			uploadSideBtnMsg="for Incident Report for Cosmetic";
			howToViewFormHeader="Consulter ou modifier les données d'un Rapport de Déclaration de cosmétique préalablement sauvegardé";
			howToSaveFormHeader="Sauvegarder les données de votre rapport de Déclaration de cosmétique";
			saveViewMainTitle1="Comment sauvegarder votre Rapport de Déclaration de cosmétique et modifier un Rapport de Déclaration de cosmétique préalablement sauvegardé - Section 8";
			howToViewFormMsg1='Puisque le formulaire en ligne n\'est pas sauvegardé avec vos données, assurez-vous que le formulaire en ligne pour un Rapport de Déclaration de cosmétique pour l\'industrie soit présenté dans votre navigateur.';
			howToViewFormMsg7=' Assurez-vous que le formulaire en ligne soit vide (ne contienne pas de données d\'un autre Rapport de Déclaration de cosmétique) AVANT de télécharger les données.';
			howToViewFormMsg8=' Pour permettre à d\'autre de consulter ou modifier le contenu de votre Rapport de Déclaration de cosmétique, ils doivent d\'abord trouver le formulaire en ligne sir le site Web de Santé Canada, puis le visionnez dans leur navigateur, et enfin télécharger le ficher que vous leur avez fait parvenir.';

		}
		scope.submitTitleInsert={'value':submitTitleInsertVal};
		scope.sectionNumber={'value':sectionNumber};
		scope.uploadSideBtnMsg={'value':uploadSideBtnMsg};
		scope.howToViewFormHeader={'value':howToViewFormHeader};
		scope.howToSaveFormHeader={'value':howToSaveFormHeader};
		scope.saveViewMainTitle1={'value':saveViewMainTitle1};
		scope.howToViewFormMsg1={'value':howToViewFormMsg1};
		scope.howToViewFormMsg7={'value':howToViewFormMsg7};
		scope.howToViewFormMsg8={'value':howToViewFormMsg8};
	}
}
});

//This directive is used to replace text in the document, import/export and submit sections
//for those that are not common and are specific to a form
angular.module('commonCtrl').directive('setTextFood', function (commonCtrlMessages) {
return {
	restrict: 'A',
	link: function (scope, element, attr) {
		var language = $("html").attr("lang");
		var submitTitleInsertVal;
		var sectionNumber;
		var uploadSideBtnMsg;
		var howToViewFormHeader;
		var howToSaveFormHeader;
		var howToViewFormMsg1;
		var howToViewFormMsg7;
		var howToViewFormMsg8;
		var saveViewMainTitle1;
		if(language=="en")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertFOOD_en;
			sectionNumber="- Section 7";
			uploadSideBtnMsg="for Incident Report for Food";
			howToViewFormHeader="Viewing Or Editing A Previously Saved Pre-Market Application for Food Products";
			howToSaveFormHeader="Saving your Pre-Market Application for Food Products  Report Information";
			saveViewMainTitle1='How To Save Your Pre-Market Application for Food Products Report Or Edit A Previously Saved Pre-Market Application for Food Products Report - Section 7';
			howToViewFormMsg1='As the online form is not saved with the Pre-Market Application for Food Products Report\'s information, ensure that online form for the Pre-Market Application for Food Products Report is presented in your browser';
			howToViewFormMsg7='Ensure the online form is empty (does not contain information from another Pre-Market Application for Food Products Report) BEFORE you upload your information file';
			howToViewFormMsg8='In order for others to view OR edit the content of your Pre-Market Application for Food Products Report, they must first find the online form on the Health Canada Website, view it on their browser, then upload the information file you forwarded to them.';

		}
		else if(language=="fr")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertFOOD_fr;
			sectionNumber="- Section 7";
			uploadSideBtnMsg="for Incident Report for Food";
			howToViewFormHeader="Consulter ou modifier les données d'une Demande d'approbation de certains produits alimentaires, avant la mise en marché préalablement sauvegardé";
			howToSaveFormHeader="Sauvegarder les données dd'une Demande d'approbation de certains produits alimentaires, avant la mise en marché";
			saveViewMainTitle1="Comment sauvegarder votre Rapport d\'une Demande d\'approbation de certains produits alimentaires et modifier un Rapport d\'une Demande d\'approbation de certains produits alimentaires préalablement sauvegardé - Section 7";
			howToViewFormMsg1='Puisque le formulaire en ligne n\'est pas sauvegardé avec vos données, assurez-vous que le formulaire en ligne pour un Rapport d\'une Demande d\'approbation de certains produits alimentaires soit présenté dans votre navigateur.';
			howToViewFormMsg7=' Assurez-vous que le formulaire en ligne soit vide (ne contienne pas de données d\'un autre Rapport d\'une Demande d\'approbation de certains produits alimentaires) AVANT de télécharger les données.';
			howToViewFormMsg8=' Pour permettre à d\'autre de consulter ou modifier le contenu de votre Rapport d\'une Demande d\'approbation de certains produits alimentaires, ils doivent d\'abord trouver le formulaire en ligne sir le site Web de Santé Canada, puis le visionnez dans leur navigateur, et enfin télécharger le ficher que vous leur avez fait parvenir.';

		}
		scope.submitTitleInsert={'value':submitTitleInsertVal};
		scope.sectionNumber={'value':sectionNumber};
		scope.uploadSideBtnMsg={'value':uploadSideBtnMsg};
		scope.howToViewFormHeader={'value':howToViewFormHeader};
		scope.howToSaveFormHeader={'value':howToSaveFormHeader};
		scope.saveViewMainTitle1={'value':saveViewMainTitle1};
		scope.howToViewFormMsg1={'value':howToViewFormMsg1};
		scope.howToViewFormMsg7={'value':howToViewFormMsg7};
		scope.howToViewFormMsg8={'value':howToViewFormMsg8};
	}
}
});

//This directive is used to replace text in the document, import/export and submit sections
//for those that are not common and are specific to a form
angular.module('commonCtrl').directive('setTextMan', function (commonCtrlMessages) {
return {
	restrict: 'A',
	link: function (scope, element, attr) {
		var language = $("html").attr("lang");
		var submitTitleInsertVal;
		var sectionNumber;
		var uploadSideBtnMsg;
		var howToViewFormHeader;
		var howToSaveFormHeader;
		var howToViewFormMsg1;
		var howToViewFormMsg7;
		var howToViewFormMsg8;
		var saveViewMainTitle1;
		if(language=="en")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertMAND_en;
			sectionNumber="";
			uploadSideBtnMsg="for Medical Device - Mandatory";
			howToViewFormHeader="Viewing Or Editing A Previously Saved Medical Device - Mandatory Report";
			howToSaveFormHeader="Saving your Medical Device - Mandatory Reporting Report Information";
			saveViewMainTitle1='How To Save Your Medical Device - Mandatory Reporting Report Report Or Edit A Previously Saved Medical Device - Mandatory Reporting Report Report';
			howToViewFormMsg1='As the online form is not saved with the Medical Device - Mandatory Reporting Report Report\'s information, ensure that online form for the Medical Device - Mandatory Reporting Report is presented in your browser';
			howToViewFormMsg7='Ensure the online form is empty (does not contain information from another Medical Device - Mandatory Reporting Report Report) BEFORE you upload your information file';
			howToViewFormMsg8='In order for others to view OR edit the content of your Medical Device - Mandatory Reporting Report Report, they must first find the online form on the Health Canada Website, view it on their browser, then upload the information file you forwarded to them.';

		}
		else if(language=="fr")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertMAND_fr;
			sectionNumber="";
			uploadSideBtnMsg="for Medical Device - Mandatory";
			howToViewFormHeader="Consulter ou modifier les données d'un Rapport pour rapporter les incidents liés aux instruments médicaux";
			howToSaveFormHeader="Sauvegarder les données de votre Rapport pour rapporter les incidents liés aux instruments médicaux";
			saveViewMainTitle1='Comment sauvegarder votre Rapport pour rapporter les incidents liés aux instruments médicaux et modifier un Rapport pour rapporter les incidents liés aux instruments médicaux préalablement sauvegardé';
			howToViewFormMsg1='Puisque le formulaire en ligne n\'est pas sauvegardé avec vos données, assurez-vous que le formulaire en ligne pour un Rapport pour rapporter les incidents liés aux instruments médicaux soit présenté dans votre navigateur.';
			howToViewFormMsg7=' Assurez-vous que le formulaire en ligne soit vide (ne contienne pas de données d\'un autre Rapport pour rapporter les incidents liés aux instruments médicaux) AVANT de télécharger les données.';
			howToViewFormMsg8=' Pour permettre à d\'autre de consulter ou modifier le contenu de votre Rapport pour rapporter les incidents liés aux instruments médicaux, ils doivent d\'abord trouver le formulaire en ligne sir le site Web de Santé Canada, puis le visionnez dans leur navigateur, et enfin télécharger le ficher que vous leur avez fait parvenir.';

		}
		scope.submitTitleInsert={'value':submitTitleInsertVal};
		scope.sectionNumber={'value':sectionNumber};
		scope.uploadSideBtnMsg={'value':uploadSideBtnMsg};
		scope.howToViewFormHeader={'value':howToViewFormHeader};
		scope.howToSaveFormHeader={'value':howToSaveFormHeader};
		scope.saveViewMainTitle1={'value':saveViewMainTitle1};
		scope.howToViewFormMsg1={'value':howToViewFormMsg1};
		scope.howToViewFormMsg7={'value':howToViewFormMsg7};
		scope.howToViewFormMsg8={'value':howToViewFormMsg8};
	}
}
});

//This directive is used to replace text in the document, import/export and submit sections
//for those that are not common and are specific to a form
angular.module('commonCtrl').directive('setTextRecall', function (commonCtrlMessages) {
return {
	restrict: 'A',
	link: function (scope, element, attr) {
		var language = $("html").attr("lang");
		var submitTitleInsertVal;
		var sectionNumber;
		var uploadSideBtnMsg;
		var howToViewFormHeader;
		var howToSaveFormHeader;
		var howToViewFormMsg1;
		var howToViewFormMsg7;
		var howToViewFormMsg8;
		var saveViewMainTitle1;
		if(language=="en")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertRECALL_en;
			sectionNumber="";
			uploadSideBtnMsg="for Medical Device - Recall";
			howToViewFormHeader="Viewing Or Editing A Previously Saved Medical Device - Recall Report";
			howToSaveFormHeader="Saving your Medical Device - Recall Report Information";
			saveViewMainTitle1='How To Save Your Medical Device - Recall Report Or Edit A Previously Saved Medical Device - Recall Report';
			howToViewFormMsg1='As the online form is not saved with the Medical Device - Recall Report\'s information, ensure that online form for the Medical Device - Recall Report is presented in your browser';
			howToViewFormMsg7='Ensure the online form is empty (does not contain information from another Medical Device - Recall Report) BEFORE you upload your information file';
			howToViewFormMsg8='In order for others to view OR edit the content of your Medical Device - Recall Report, they must first find the online form on the Health Canada Website, view it on their browser, then upload the information file you forwarded to them.';

		}
		else if(language=="fr")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertRECALL_fr;
			sectionNumber="";
			uploadSideBtnMsg="for Medical Device - Recall";
			howToViewFormHeader="Consulter ou modifier les données d'un Rapport de rappel les Instruments médicaux préalablement sauvegardé";
			howToSaveFormHeader="Sauvegarder les données de votre Rapport de rappel les Instruments médicaux";
			saveViewMainTitle1='Comment sauvegarder votre Rapport de rappel les Instruments médicaux et modifier un Rapport de rappel les Instruments médicaux préalablement sauvegardé';
			howToViewFormMsg1='Puisque le formulaire en ligne n\'est pas sauvegardé avec vos données, assurez-vous que le formulaire en ligne pour un Rapport de rappel les Instruments médicaux soit présenté dans votre navigateur.';
			howToViewFormMsg7=' Assurez-vous que le formulaire en ligne soit vide (ne contienne pas de données d\'un autre Rapport de rappel les Instruments médicaux) AVANT de télécharger les données.';
			howToViewFormMsg8=' Pour permettre à d\'autre de consulter ou modifier le contenu de votre Rapport de rappel les Instruments médicaux, ils doivent d\'abord trouver le formulaire en ligne sir le site Web de Santé Canada, puis le visionnez dans leur navigateur, et enfin télécharger le ficher que vous leur avez fait parvenir.';

		}
		scope.submitTitleInsert={'value':submitTitleInsertVal};
		scope.sectionNumber={'value':sectionNumber};
		scope.uploadSideBtnMsg={'value':uploadSideBtnMsg};
		scope.howToViewFormHeader={'value':howToViewFormHeader};
		scope.howToSaveFormHeader={'value':howToSaveFormHeader};
		scope.saveViewMainTitle1={'value':saveViewMainTitle1};
		scope.howToViewFormMsg1={'value':howToViewFormMsg1};
		scope.howToViewFormMsg7={'value':howToViewFormMsg7};
		scope.howToViewFormMsg8={'value':howToViewFormMsg8};
	}
}
});

//This directive is used to replace text in the document, import/export and submit sections
//for those that are not common and are specific to a form
angular.module('commonCtrl').directive('setTextVol', function (commonCtrlMessages) {
return {
	restrict: 'A',
	link: function (scope, element, attr) {
		var language = $("html").attr("lang");
		var submitTitleInsertVal;
		var sectionNumber;
		var uploadSideBtnMsg;
		var howToViewFormHeader;
		var howToSaveFormHeader;
		var howToViewFormMsg1;
		var howToViewFormMsg7;
		var howToViewFormMsg8;
		var saveViewMainTitle1;
		if(language=="en")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertVOL_en;
			sectionNumber="";
			uploadSideBtnMsg="for Medical Device - Complaint";
			howToViewFormHeader="Viewing Or Editing A Previously Saved Medical Device - Complaint Report";
			howToSaveFormHeader="Saving your Medical Device - Complaint Report Information";
			saveViewMainTitle1='How To Save Your Medical Device - Complaint Report Or Edit A Previously Saved Medical Device - Complaint Report';
			howToViewFormMsg1='As the online form is not saved with the Medical Device - Complaint Report\'s information, ensure that online form for the Medical Device - Complaint Report is presented in your browser';
			howToViewFormMsg7='Ensure the online form is empty (does not contain information from another Medical Device - Complaint Report) BEFORE you upload your information file';
			howToViewFormMsg8='In order for others to view OR edit the content of your Medical Device - Complaint Report, they must first find the online form on the Health Canada Website, view it on their browser, then upload the information file you forwarded to them.';

		}
		else if(language=="fr")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertVOL_fr;
			sectionNumber="";
			uploadSideBtnMsg="for Medical Device - Complaint";
			howToViewFormHeader="Consulter ou modifier les données d'un Rapport de plainte pour les Produits de santé préalablement sauvegardé";
			howToSaveFormHeader="Sauvegarder les données de votre Rapport de plainte pour les Produits de santé";
			saveViewMainTitle1='Comment sauvegarder votre Rapport de plainte pour les Produits de santé et modifier un Rapport de plainte pour les Produits de santé préalablement sauvegardé';
			howToViewFormMsg1='Puisque le formulaire en ligne n\'est pas sauvegardé avec vos données, assurez-vous que le formulaire en ligne pour un Rapport de plainte pour les Produits de santé soit présenté dans votre navigateur.';
			howToViewFormMsg7=' Assurez-vous que le formulaire en ligne soit vide (ne contienne pas de données d\'un autre Rapport d\'incident) AVANT de télécharger les données.';
			howToViewFormMsg8=' Pour permettre à d\'autre de consulter ou modifier le contenu de votre Rapport de plainte pour les Produits de santé, ils doivent d\'abord trouver le formulaire en ligne sir le site Web de Santé Canada, puis le visionnez dans leur navigateur, et enfin télécharger le ficher que vous leur avez fait parvenir.';

		}
		scope.submitTitleInsert={'value':submitTitleInsertVal};
		scope.sectionNumber={'value':sectionNumber};
		scope.uploadSideBtnMsg={'value':uploadSideBtnMsg};
		scope.howToViewFormHeader={'value':howToViewFormHeader};
		scope.howToSaveFormHeader={'value':howToSaveFormHeader};
		scope.saveViewMainTitle1={'value':saveViewMainTitle1};
		scope.howToViewFormMsg1={'value':howToViewFormMsg1};
		scope.howToViewFormMsg7={'value':howToViewFormMsg7};
		scope.howToViewFormMsg8={'value':howToViewFormMsg8};
		
	}
}
});


angular.module('commonCtrl').directive('commonSubmitOnlineIncidentReport', function() {
	return{templateUrl:'howToSubmitOnlineOption1a.html'};
});
angular.module('commonCtrl').directive('commonSubmitOnlineMedicalReport', function() {
	return{templateUrl:'howToSubmitOnlineOption1b.html'};
});
angular.module('commonCtrl').directive('commonSubmitOnlineExplanation', function() {
	return{templateUrl:'howToSubmitOptionExplanationAndButton.html'};
});
angular.module('commonCtrl').directive('commonSubmitPrint', function() {
	return{templateUrl:'howToSubmitPrintOption.html'};
});
angular.module('commonCtrl').directive('commonSaveReport', function() {
	return{templateUrl:'saveReportCommon.html'};
});
angular.module('commonCtrl').directive('commonViewReport', function() {
	return{templateUrl:'viewOrEditReport.html'};
});
angular.module('commonCtrl').directive('commonSaveViewReportMain', function() {
	return{templateUrl:'saveViewReportMain.html'};
});
angular.module('commonCtrl').directive('commonAttachDocument', function() {
	return{templateUrl:'attachingDocument.html'};
});
angular.module('commonCtrl').directive('commonDocumentsNotAccepted', function() {
	return{templateUrl:'DocumentsNotAccepted.html'};
});
angular.module('commonCtrl').directive('commonDocumentSize', function() {
	return{templateUrl:'DocumentSize.html'};
});
angular.module('commonCtrl').directive('commonRemoveDocument', function() {
	return{templateUrl:'RemovingDocument.html'};
});




angular.module('commonCtrl').directive('commonMessageDisplay', function() {
	return {	
	restrict: 'A',
	controller: function($scope, commonCtrlLabels,commonCtrlMessages,commonCtrlArrays,commonCtrlDropDownListValues) 
		{
		$scope.formEnvironment = "DEV";
		//A style color of green identifies the environment to be Training
		//A style color of yellow identifies the environment to be Development or CATE or TEST or PRODUCTIOn
		$scope.formEnvironmentstyleColor ="background-color:yellow";
			var language = $( "html" ).attr("lang"); 		
			$scope.fileExtensionList=commonCtrlArrays.fileExtensionList;
				if(language=='en')
				{
					$scope.duplicationMsg=commonCtrlMessages.duplicationMsg_en;
					$scope.mimeTypeNotAcceptMsg=commonCtrlMessages.mimeTypeNotAcceptMsg_en;
					$scope.totalFileSizeMaxExceedMsg=commonCtrlMessages.totalFileSizeMaxExceedMsg_en;
					$scope.singleFileSizeMaxExceedMsg=commonCtrlMessages.singleFileSizeMaxExceedMsg_en;
					$scope.fileNameLengthExceedMsg=commonCtrlMessages.fileNameLengthExceedMsg_en;
					$scope.fileUploadSuccessMsg=commonCtrlMessages.fileUploadSuccessMsg_en;
					
					$scope.numFileUploadMsg=commonCtrlLabels.numFileUploadMsg_en;
					$scope.totalFileSizeUploadMsg=commonCtrlLabels.totalFileSizeUploadMsg_en;
					$scope.maximumFileSizeMsg=commonCtrlLabels.maximumFileSizeMsg_en;
					$scope.rejectedFilesMsg=commonCtrlLabels.rejectedFilesMsg_en;
					$scope.fileNameMsg=commonCtrlLabels.fileNameMsg_en;
					$scope.documentType = commonCtrlLabels.documentType_en;
					$scope.title = commonCtrlLabels.title_en;
					$scope.docTypeReminderMsg = commonCtrlLabels.docTypeReminderMsg_en;
					
					$scope.lstCountries=commonCtrlDropDownListValues.lstCountries;
					$scope.lstProvinces=commonCtrlDropDownListValues.lstProvinces;
					$scope.lstStates=commonCtrlDropDownListValues.lstStates;
					$scope.lstSubmitOptions=commonCtrlDropDownListValues.lstSubmitOptions;
					$scope.lstAgeRange=commonCtrlDropDownListValues.lstAgeRange;
				
					 // CONFIRM BOX MESSAGES
					$scope.deleteDocumentMsg = "document";
					$scope.deleteAllDocumentsMsg ="documents";
					
					$scope.submitTitleInsertCOS=commonCtrlMessages.submitTitleInsertCOS_en;
					$scope.submitTitleInsertIND=commonCtrlMessages.submitTitleInsertIND_en;
					$scope.submitTitleInsertCOSUM=commonCtrlMessages.submitTitleInsertCOSUM_en;
					$scope.submitTitleInsertFOOD=commonCtrlMessages.submitTitleInsertFOOD_en;
					$scope.submitTitleInsertTRANS=	commonCtrlMessages.submitTitleInsertTRANS_en;
					$scope.submitTitleInsertMAND=commonCtrlMessages.submitTitleInsertMAND_en;
					$scope.submitTitleInsertRECALL=commonCtrlMessages.submitTitleInsertRECALL_en;
					$scope.submitTitleInsertVOL=commonCtrlMessages.submitTitleInsertVOL_en;
					
					
					$scope.caseAndSbmssnNoMsgIncidentForms=commonCtrlMessages.caseAndSbmssnNoMsgIncidentForms_en;	
					$scope.caseAndSbmssnNoMsgMedicalForms=commonCtrlMessages.caseAndSbmssnNoMsgMedicalForms_en;
					
					$scope.howToSubmitSectionBulletMsg1=commonCtrlMessages.howToSubmitSectionBulletMsg1_en;
					$scope.howToSubmitSectionBulletMsg2=commonCtrlMessages.howToSubmitSectionBulletMsg2_en;
					$scope.howToSubmitSectionBulletMsg3=commonCtrlMessages.howToSubmitSectionBulletMsg3_en;
					$scope.howToSubmitSectionBulletMsg4=commonCtrlMessages.howToSubmitSectionBulletMsg4_en;
					
					$scope.submitProceedBtn=commonCtrlLabels.submitProceedBtn_en;
					$scope.caseNumberTextBox=commonCtrlLabels.caseNumberTextBox_en;
					$scope.submissionNumberTextBox=commonCtrlLabels.submissionNumberTextBox_en;
					
			//		$scope.howToViewFormMsg1=commonCtrlMessages.howToViewFormMsg1_en;
					$scope.howToViewFormMsg2=commonCtrlMessages.howToViewFormMsg2_en;
					$scope.howToViewFormMsg3=commonCtrlMessages.howToViewFormMsg3_en;
					$scope.howToViewFormMsg4=commonCtrlMessages.howToViewFormMsg4_en;
					$scope.howToViewFormMsg5=commonCtrlMessages.howToViewFormMsg5_en;
					$scope.howToViewFormMsg6=commonCtrlMessages.howToViewFormMsg6_en;
				//	$scope.howToViewFormMsg7=commonCtrlMessages.howToViewFormMsg7_en;
			//		$scope.howToViewFormMsg8=commonCtrlMessages.howToViewFormMsg8_en;
					
					$scope.howToSaveFormMsg1=commonCtrlMessages.howToSaveFormMsg1_en;
					$scope.howToSaveFormMsg1a="";
					$scope.howToSaveFormMsg2=commonCtrlMessages.howToSaveFormMsg2_en;
					$scope.howToSaveFormMsg3=commonCtrlMessages.howToSaveFormMsg3_en;
					$scope.howToSaveFormMsg4=commonCtrlMessages.howToSaveFormMsg4_en;
					$scope.howToSaveFormMsg5=commonCtrlMessages.howToSaveFormMsg5_en;
					$scope.howToSaveFormMsg6=commonCtrlMessages.howToSaveFormMsg6_en;
					$scope.howToSaveFormLinkMsg=commonCtrlMessages.howToSaveFormLinkMsg_en;
					$scope.howToViewformButton=commonCtrlMessages.howToViewformButton_en;
					
					$scope.TIPSMsg=commonCtrlMessages.TIPSMsg_en;
					//$scope.howToViewFormHeader=commonCtrlMessages.howToViewFormHeader_en;
					//$scope.howToSaveFormHeader=commonCtrlMessages.howToSaveFormHeader_en;
					$scope.informationTextMsg=commonCtrlMessages.informationTextMsg_en;
					$scope.reportTextMsg=commonCtrlMessages.reportTextMsg_en;
					
					$scope.saveViewMainMsg=commonCtrlMessages.saveViewMainMsg_en;
//					$scope.saveViewMainTitle1=commonCtrlMessages.saveViewMainTitle1_en;
//					$scope.saveViewMainTitle2=commonCtrlMessages.saveViewMainTitle2_en;					
			
					$scope.printOption1=commonCtrlMessages.printOption1_en;
					$scope.printOptionAddress1=commonCtrlMessages.printOptionAddress1_en;
					$scope.printOptionAddress2=commonCtrlMessages.printOptionAddress2_en;
					$scope.printOptionAddress3=commonCtrlMessages.printOptionAddress3_en;
					$scope.printOptionAddress4=commonCtrlMessages.printOptionAddress4_en;
					$scope.printOptionAddress5=commonCtrlMessages.printOptionAddress5_en;
					$scope.printOptionAddress6=commonCtrlMessages.printOptionAddress6_en;
					$scope.printOptionAddress7=commonCtrlMessages.printOptionAddress7_en;

				
				}
				else if (language=='fr')
				{
					$scope.duplicationMsg=commonCtrlMessages.duplicationMsg_fr;
					$scope.mimeTypeNotAcceptMsg=commonCtrlMessages.mimeTypeNotAcceptMsg_fr;
					$scope.totalFileSizeMaxExceedMsg=commonCtrlMessages.totalFileSizeMaxExceedMsg_fr;
					$scope.singleFileSizeMaxExceedMsg=commonCtrlMessages.singleFileSizeMaxExceedMsg_fr;
					$scope.fileNameLengthExceedMsg=commonCtrlMessages.fileNameLengthExceedMsg_fr;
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
					$scope.docTypeReminderMsgF = commonCtrlLabels.docTypeReminderMsg_fr;
					
					// CONFIRM BOX MESSAGES
					$scope.deleteDocumentMsg = "document (fr)";
					$scope.deleteAllDocumentsMsg ="documents (fr)";
					
					$scope.submitTitleInsertCOS=commonCtrlMessages.submitTitleInsertCOS_fr;
					$scope.submitTitleInsertIND=commonCtrlMessages.submitTitleInsertIND_fr;
					$scope.submitTitleInsertCOSUM=commonCtrlMessages.submitTitleInsertCOSUM_fr;
					$scope.submitTitleInsertFOOD=commonCtrlMessages.submitTitleInsertFOOD_fr;
					$scope.submitTitleInsertTRANS=commonCtrlMessages.submitTitleInsertTRANS_fr;
					$scope.submitTitleInsertMAND=commonCtrlMessages.submitTitleInsertMAND_fr;
					$scope.submitTitleInsertRECALL=commonCtrlMessages.submitTitleInsertRECALL_fr;
					$scope.submitTitleInsertVOL=commonCtrlMessages.submitTitleInsertVOL_fr;

					$scope.caseAndSbmssnNoMsgIncidentForms=commonCtrlMessages.caseAndSbmssnNoMsgIncidentForms_fr;	
					$scope.caseAndSbmssnNoMsgMedicalForms=commonCtrlMessages.caseAndSbmssnNoMsgMedicalForms_fr;
					
					$scope.howToSubmitSectionBulletMsg1=commonCtrlMessages.howToSubmitSectionBulletMsg1_fr;
					$scope.howToSubmitSectionBulletMsg2=commonCtrlMessages.howToSubmitSectionBulletMsg2_fr;
					$scope.howToSubmitSectionBulletMsg3=commonCtrlMessages.howToSubmitSectionBulletMsg3_fr;
					$scope.howToSubmitSectionBulletMsg4=commonCtrlMessages.howToSubmitSectionBulletMsg4_fr;
					
			
				$scope.submitProceedBtn=commonCtrlLabels.submitProceedBtn_fr;				
				$scope.caseNumberTextBox=commonCtrlLabels.caseNumberTextBox_fr;
				$scope.submissionNumberTextBox=commonCtrlLabels.submissionNumberTextBox_fr;
				
			//	$scope.howToViewFormMsg1=commonCtrlMessages.howToViewFormMsg1_fr;
				$scope.howToViewFormMsg2=commonCtrlMessages.howToViewFormMsg2_fr;
				$scope.howToViewFormMsg3=commonCtrlMessages.howToViewFormMsg3_fr;
				$scope.howToViewFormMsg4=commonCtrlMessages.howToViewFormMsg4_fr;
				$scope.howToViewFormMsg5=commonCtrlMessages.howToViewFormMsg5_fr;
				$scope.howToViewFormMsg6=commonCtrlMessages.howToViewFormMsg6_fr;
			//	$scope.howToViewFormMsg7=commonCtrlMessages.howToViewFormMsg7_fr;
			//	$scope.howToViewFormMsg8=commonCtrlMessages.howToViewFormMsg8_fr;
				
				$scope.howToSaveFormMsg1=commonCtrlMessages.howToSaveFormMsg1_fr;
				$scope.howToSaveFormMsg1a=commonCtrlMessages.howToSaveFormMsg1a_fr;
				$scope.howToSaveFormMsg2=commonCtrlMessages.howToSaveFormMsg2_fr;
				$scope.howToSaveFormMsg3=commonCtrlMessages.howToSaveFormMsg3_fr;
				$scope.howToSaveFormMsg4=commonCtrlMessages.howToSaveFormMsg4_fr;
				$scope.howToSaveFormMsg5=commonCtrlMessages.howToSaveFormMsg5_fr;
				$scope.howToSaveFormMsg6=commonCtrlMessages.howToSaveFormMsg6_fr;
				$scope.howToSaveFormLinkMsg=commonCtrlMessages.howToSaveFormLinkMsg_fr;
				$scope.howToViewformButton=commonCtrlMessages.howToViewformButton_fr;
	
				$scope.TIPSMsg=commonCtrlMessages.TIPSMsg_fr;
//				$scope.howToViewFormHeader=commonCtrlMessages.howToViewFormHeader_fr;
//				$scope.howToSaveFormHeader=commonCtrlMessages.howToSaveFormHeader_fr;
				$scope.informationTextMsg=commonCtrlMessages.informationTextMsg_fr;

				$scope.reportTextMsg=commonCtrlMessages.reportTextMsg_fr;
				$scope.informationTextMsg=commonCtrlMessages.informationTextMsg_fr;
				
				$scope.saveViewMainMsg=commonCtrlMessages.saveViewMainMsg_fr;
//				$scope.saveViewMainTitle1=commonCtrlMessages.saveViewMainTitle1_fr;
//				$scope.saveViewMainTitle2=commonCtrlMessages.saveViewMainTitle2_fr;
				
				$scope.printOption1=commonCtrlMessages.printOption1_fr;
				$scope.printOptionAddress1=commonCtrlMessages.printOptionAddress1_fr;
				$scope.printOptionAddress2=commonCtrlMessages.printOptionAddress2_fr;
				$scope.printOptionAddress3=commonCtrlMessages.printOptionAddress3_fr;
				$scope.printOptionAddress4=commonCtrlMessages.printOptionAddress4_fr;
				$scope.printOptionAddress5=commonCtrlMessages.printOptionAddress5_fr;
				$scope.printOptionAddress6=commonCtrlMessages.printOptionAddress6_fr;
				$scope.printOptionAddress7=commonCtrlMessages.printOptionAddress7_fr;
				}
	   		}
		};
	});

angular.module('commonCtrl').config( [
                 '$compileProvider',
                 function( $compileProvider )
                 {  
               	    $compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|data):/);
                 }
             ]);

//--- Detect change when the select drop down menu is chosen using cursor keys
angular.module('commonCtrl').directive("select", function() {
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

//angular.module('commonCtrl').directive('onFinishRender', function ($timeout) {
//    return {
//    	restrict: 'A',
//    	link: function (scope, element, attr) {
//    		if (scope.$last === true) {
//    			$timeout(function () {
//    				scope.$emit('ngRepeatFinished');
//    			});
//    		}
//    	}
//    }
//});

//Open a confirm dialogue box.  Call the window.confirm method to format the confirm box and to add buttons
//This method will capture the clicking action of the "yes" button to activate the delete method.
//The default "no" button from the confirm  box will be use to cancel the box.
angular.module('commonCtrl').directive('ngConfirmBox', [                                                       
function() {                   	
	return {
		link: function(scope, element, attr) {                                    	 
			element.bind('click',function() {    	 
				var messageTextBeginning;
				var messageTextRemoveAll;
				var msg = "";
				var textForUnder = "";
				var textForAnd = "";
				var messageTextNote;
				var numberText;
				//This is the value retrieved from the attribute ng-confirm-box in the button tag for remove all and remove single objects
				//(e.g. document,{{$index+1}}
				var confirmClicktxt = attr.ngConfirmBox;													
				//Retrieve attribute value and then split the string to store specified message text values.
				//Text value at array position 0 is the type of object (e.g. document, affectedPerson)
				//Text value at array position 1 is the index value of object (e.g 1,2,3)
				//Note: scope.$eval() function is used to convert $index into the number value of the index
				var parentArray = confirmClicktxt.split(",");
														 
				var language = $( "html" ).attr("lang");	
				if(language=='en')
				{
					messageTextBeginning="Are you sure you want to remove ";
					messageTextRemoveAll="ALL the";
					textForUnder="under";
					messageTextNotePart1="Note that";
					messageTextNotePart2="information associated to the";
					messageTextNotePart3=" selected will also be removed.";
					textForAnd="and";
					numberText="#";
				}
				else if(language=='fr')
				{
					messageTextBeginning="Êtes-vous certain de vouloir enlever les données pour";
					messageTextRemoveAll="TOUS les";
					textForUnder="apparaissant sous";
					messageTextNotePart1=" Lorsque les données pour un ";
					messageTextNotePart2="sont enlevées, les données pour toutes ";
					messageTextNotePart3="s" + " associées sont aussi enlevées.";
					textForAnd="et";
					numberText=" numéro ";
				}	
				
				//Section has a sub section and that sub section has a sub section
				if(parentArray.length>1)
				{
					msg = messageTextBeginning;
					var childArray={};
					for(var j=0; j<parentArray.length; j++)
					{
						var childArray = parentArray[j].split(":");
						if(j<parentArray.length-1)
						{
							textForUnder=textForUnder;
						}
						else
						{
							textForUnder="";
						}
						msg=msg + " " + childArray[0] + numberText + scope.$eval(childArray[1]) + " " + textForUnder + " ";
					}
					msg = msg + "?";
				}
				else
				{
					//If the input has the structure {{deleteDeviceMsg}}:{{$parent.$index+1}} or {{deleteImporterMsg}}:{{$index + 1}}
					//Section only has one sub section
					var childArray= parentArray[0].split(":");											
					if(childArray.length>1)
					{ 
						var grandchildrenArray = childArray[0].split(";");
						//This if statement is used to accomodate an additional message.  If a parent section is removed then all subsections contained
						//within will be removed as well.  
						if(grandchildrenArray.length>1)
						{
							var textForAndTemp = textForAnd;
							msg = messageTextBeginning+ " " + grandchildrenArray[0] +numberText+ childArray[1]+ "?";
							//This for loop will accomodate a message structure like device;organization:index+1
							//where device is the parent section, organization is a subsection and index is the parent index
							msg = msg + "<br>"+messageTextNotePart1; 
							for(var k=1; k<grandchildrenArray.length; k++)
							{	
								if(k<grandchildrenArray.length-1 && k!=grandchildrenArray.length-2)
								{									
									textForAndTemp=",";
								}
								else if(k==grandchildrenArray.length-1)
								{
									textForAndTemp="";
								}
								else
								{
									textForAndTemp=textForAnd;
								}
								msg = msg + " " + grandchildrenArray[k].replace("l'", "") + " " + textForAndTemp;
							}
							msg = msg + " " + messageTextNotePart2 + " " + grandchildrenArray[0].replace("l'", "")  + messageTextNotePart3 ;
						}
						else
						{
							msg = messageTextBeginning+ " " + childArray[0]+numberText+ scope.$eval(childArray[1])+ "?";
						}
					}
					//If the input has the structure documents
					//Message for remove all of the specified objects (e.g. remove all documents)
					else
					{
						msg = messageTextBeginning+ " " + messageTextRemoveAll+" "+ parentArray[0]+ "?";
					}
				}
				var clickAction = attr.confirmClick;
				//Format window.confirm pop up box
				window.confirm(msg);
				//Check if the yes button from the dialog box has been clicked
				//If clicked set buttonClicked status to true
				$("#yesBtn").click(function()
				{
					scope.$eval(clickAction);
					scope.$apply();
					return false;
				});
        	    $("#noBtn").click(function()
        	    {
        		    element.focus();
                    return false;
        	    });
				//Set focus on yes button when tab or shift tab keys are clicked. 
				$("#noBtn").keydown(function(e) {
					var code = e.keyCode || e.which;
					if (code == '9') {
						$('#yesBtn').focus();
						return false;
					}
				});
				//Set focus on no button  when tab or shift tab keys are clicked. 
				$("#yesBtn").keydown(function(e) {
					var code = e.keyCode || e.which;
					if (code == '9') {
						$('#noBtn').focus();
						return false;
					}
				});
			});
		}//link
	};
}
]);
 
angular.module('commonCtrl').factory('commonCtrlDropDownListValues', function () {
	
	return {		 
		lstCountries : [
	      {"id": "Canada", "name": "Canada"},                
	      {"id": "United States", "name": "United States"},
	      {"id": "Other", "name": "Other"}
	    ], 
		lstCountriesF : [
			{"id": "Canada", "name": "Canada"},                
			{"id": "États-Unis", "name": "États-Unis"},
			{"id": "Autre", "name": "Autre"}
		], 
		lstProvinces : [
	      {"id": "Alberta", "name": "Alberta"},                
	      {"id": "British Columbia", "name": "British Columbia"},
	      {"id": "Manitoba", "name": "Manitoba"},
	      {"id": "New Brunswick", "name": "New Brunswick"},
	      {"id": "Newfoundland and Labrador", "name": "Newfoundland and Labrador"},
	      {"id": "Northwest Territories", "name": "Northwest Territories"},
	      {"id": "Nova Scotia", "name": "Nova Scotia"},
	      {"id": "Nunavut", "name": "Nunavut"},
	      {"id": "Ontario", "name": "Ontario"},
	      {"id": "Prince Edward Island", "name": "Prince Edward Island"},
	      {"id": "Quebec", "name": "Quebec"},
	      {"id": "Saskatchewan", "name": "Saskatchewan"},           
	      {"id": "Yukon", "name": "Yukon"}
	    ], 
      	lstProvincesF : [
	     {"id": "Alberta", "name": "Alberta"},                
	     {"id": "Colombie-Britannique", "name": "Colombie-Britannique"},
	     {"id": "Île-du-Prince-Édouard", "name": "Île-du-Prince-Édouard"},
	     {"id": "Manitoba", "name": "Manitoba"},
	     {"id": "Nouveau-Brunswick", "name": "Nouveau-Brunswick"},
	     {"id": "Nouvelle-Écosse", "name": "Nouvelle-Écosse"},
	     {"id": "Nunavut", "name": "Nunavut"},          
	     {"id": "Ontario", "name": "Ontario"},
	     {"id": "Québec", "name": "Québec"},
	     {"id": "Saskatchewan", "name": "Saskatchewan"},
	     {"id": "Terre-Neuve-et-Labrador", "name": "Terre-Neuve-et-Labrador"},
	     {"id": "Territoires du Nord-Ouest", "name": "Territoires du Nord-Ouest"},                   
	     {"id": "Yukon", "name": "Yukon"}
	    ], 
	    lstStates: [
	      {"id": "Alabama", "name": "Alabama"},                
	      {"id": "Alaska", "name": "Alaska"},
	      {"id": "Arizona", "name": "Arizona"},
	      {"id": "Arkansas", "name": "Arkansas"},
	      {"id": "California", "name": "California"},
	      {"id": "Colorado", "name": "Colorado"},
	      {"id": "Connecticut", "name": "Connecticut"},
	      {"id": "Delaware", "name": "Delaware"},
	      {"id": "Florida", "name": "Florida"},
	      {"id": "Georgia", "name": "Georgia"},
	      {"id": "Hawaii", "name": "Hawaii"},
	      {"id": "Idaho", "name": "Idaho"},
	      {"id": "Illinois", "name": "Illinois"},           
	      {"id": "Indiana", "name": "Indiana"},
	      {"id": "Iowa", "name": "Iowa"},
	      {"id": "Kansas", "name": "Kansas"},
	      {"id": "Kentucky", "name": "Kentucky"},
	      {"id": "Louisiana", "name": "Louisiana"},
	      {"id": "Maine", "name": "Maine"},
	      {"id": "Maryland", "name": "Maryland"},
	      {"id": "Massachusetts", "name": "Massachusetts"},
	      {"id": "Michigan", "name": "Michigan"},
	      {"id": "Minnesota", "name": "Minnesota"},
	      {"id": "Mississippi", "name": "Mississippi"},
	      {"id": "Missouri", "name": "Missouri"},
	      {"id": "Montana", "name": "Montana"},
	      {"id": "Nebraska", "name": "Nebraska"},
	      {"id": "Nevada", "name": "Nevada"},
	      {"id": "New Hampshire", "name": "New Hampshire"},
	      {"id": "New Jersey", "name": "New Jersey"},           
	      {"id": "New Mexico", "name": "New Mexico"},
	      {"id": "New York", "name": "New York"},
	      {"id": "North Carolina", "name": "North Carolina"},
	      {"id": "North Dakota", "name": "North Dakota"},
	      {"id": "Ohio", "name": "Ohio"},
	      {"id": "Oklahoma", "name": "Oklahoma"},
	      {"id": "Oregon", "name": "Oregon"},
	      {"id": "Pennsylvania", "name": "Pennsylvania"},
	      {"id": "Rhode Island", "name": "Rhode Island"},
	      {"id": "South Carolina", "name": "South Carolina"},
	      {"id": "South Dakota", "name": "South Dakota"},
	      {"id": "Tennessee", "name": "Tennessee"},
	      {"id": "Texas", "name": "Texas"},
	      {"id": "Utah", "name": "Utah"},
	      {"id": "Vermont", "name": "Vermont"},
	      {"id": "Virginia", "name": "Virginia"},
	      {"id": "Washington", "name": "Washington"},
	      {"id": "West Virginia", "name": "West Virginia"},
	      {"id": "Wisconsin", "name": "Wisconsin"},
	      {"id": "Wyoming", "name": "Wyoming"}
      ], 
      lstStatesF : [
       {"id": "Alabama", "name": "Alabama"},                
       {"id": "Alaska", "name": "Alaska"},
       {"id": "Arizona", "name": "Arizona"},
       {"id": "Arkansas", "name": "Arkansas"},
       {"id": "Californie", "name": "Californie"},
       {"id": "Caroline du Nord", "name": "Caroline du Nord"},
       {"id": "Caroline du Sud", "name": "Caroline du Sud"},
       {"id": "Colorado", "name": "Colorado"},
       {"id": "Connecticut", "name": "Connecticut"},
       {"id": "Dakota du Nord", "name": "Dakota du Nord"},
       {"id": "Dakota du Sud", "name": "Dakota du Sud"},
       {"id": "Delaware", "name": "Delaware"},
       {"id": "Floride", "name": "Floride"},           
       {"id": "Géorgie", "name": "Géorgie"},
       {"id": "Hawaï", "name": "Hawaï"},
       {"id": "Idaho", "name": "Idaho"},
       {"id": "Illinois", "name": "Illinois"},
       {"id": "Indiana", "name": "Indiana"},
       {"id": "Iowa", "name": "Iowa"},
       {"id": "Kansas", "name": "Kansas"},
       {"id": "Kentucky", "name": "Kentucky"},
       {"id": "Louisiane", "name": "Louisiane"},
       {"id": "Maine", "name": "Maine"},
       {"id": "Maryland", "name": "Maryland"},
       {"id": "Massachusetts", "name": "Massachusetts"},
       {"id": "Michigan", "name": "Michigan"},
       {"id": "Minnesota", "name": "Minnesota"},
       {"id": "Mississippi", "name": "Mississippi"}, 
       {"id": "Missouri", "name": "Missouri"},
       {"id": "Montana", "name": "Montana"},
       {"id": "Nebraska", "name": "Nebraska"},
       {"id": "Nevada", "name": "Nevada"},           
       {"id": "New Hampshire", "name": "New Hampshire"},
       {"id": "New Jersey", "name": "New Jersey"},
       {"id": "New York", "name": "New York"},
       {"id": "Nouveau-Mexique", "name": "Nouveau-Mexique"},
       {"id": "Ohio", "name": "Ohio"},
       {"id": "Oklahoma", "name": "Oklahoma"},
       {"id": "Oregon", "name": "Oregon"},
       {"id": "Pennsylvanie", "name": "Pennsylvanie"},
       {"id": "Rhode Island", "name": "Rhode Island"},
       {"id": "Tennessee", "name": "Tennessee"},
       {"id": "Texas", "name": "Texas"},
       {"id": "Utah", "name": "Utah"},
       {"id": "Vermont", "name": "Vermont"},
       {"id": "Virginie", "name": "Virginie"},
       {"id": "Virginie-Occidentale", "name": "Virginie-Occidentale"},
       {"id": "Washington", "name": "Washington"},
       {"id": "Wisconsin", "name": "Wisconsin"},
       {"id": "Wyoming", "name": "Wyoming"}
       ], 
	 	lstSubmitOptions : [	                   
	    {"id": "2", "name": "Print and submit by post."},   
	    {"id": "0", "name": "Submit online."}
	   ], 
	   lstSubmitOptionsF : [	                 
	   {"id": "2", "name": "Imprimez-le et envoyez-le par courrier."},   
	   {"id": "0", "name": "Soumettez-le en ligne."}
	   ], 
	   lstAgeRange: [
	   {"id": "1", "name": "2 years old and less"},                
	   {"id": "2", "name": "More than 2 years old"}
	    ], 
	   lstAgeRangeF:[
	   {"id": "1", "name": "2 ans et moins"},                
	   {"id": "2", "name": "Plus de 2 ans"}
	   ]
	};
});

angular.module('commonCtrl').factory('commonCtrlMethods', function ($http) {
		return {
			retrieveCaseNoAndSubmissionNo:function()
			{
				var caseNo="";
				var submissionNo="";
				var formId="";
				var mapLst = {}

				if(angular.element('#caseNoSubmissionNo').length)
					{
					var caseNoSubmissionNo=null;
					caseNoSubmissionNo=angular.element('#caseNoSubmissionNo').html();
					if(caseNoSubmissionNo!=null)
						{
						var arrayStr = caseNoSubmissionNo.toString().split(":");
						var caseNo=arrayStr[0];
						var formId=arrayStr[1];	
					mapLst['caseNo']=caseNo;
			    	mapLst['formId']=formId;
						}
					}
				return mapLst;
			},
			retrieveUuid:function()
			{
				var uuid="";
				var mapLst = {}
					
				if(angular.element('#uuid').length)
					{		
					uuid=angular.element('#uuid').html();
					var uuidFormIdStr= uuid.split(":");
						mapLst['uuid']=uuidFormIdStr[0];
					mapLst['formId']=uuidFormIdStr[1];
					mapLst['trackId']=uuidFormIdStr[2];
					}
				return mapLst;
			},
			retrieveDataAjaxDatabase:function(caseNo,formId)
			{
				
				var promise =$http.get("./JsonObjectDocRetrieval?caseNo="+caseNo+"&formId=" +formId).then(function (response) {
			        // The then function here is an opportunity to modify the response
			        console.log(response);
			        // The return value gets picked up by the then in the controller.
			        return response.data;
			      });
			      // Return the promise to the controller
			      return promise;
			},
			retrieveDataAjaxXml:function(uuid,formId,trackId)
			{
				console.log("uuid" + uuid + "formId" + formId);
				var promise =$http.get("./JsonObjectDocRetrieval1?uuid="+uuid+"&formId="+formId+"&trackId="+trackId).then(function (response) {
			        // The then function here is an opportunity to modify the response
			        console.log(response);
			        // The return value gets picked up by the then in the controller.
			        return response.data;
			      });
			      // Return the promise to the controller
			      return promise;
			},
			storeDocument : function (files,filesRejected,fileSuccessMessage,fileCheckingError,duplicationMsg,fileExtensionList,mimeTypeNotAcceptMsg,totalFileSize,
					singleFileSizeMaxExceedMsg,totalFileSizeMaxExceedMsg,fileUploadSuccessMsg,fileNameLengthExceedMsg,documents,commonCtrlMethods,scope) {	
				if (files && files.length) 
				{ 		      	    
					//store list of rejcted files
					filesRejected.splice(1);
					//store list of error messages for rejected files
					fileCheckingError.splice(1);
					//store success message
					fileSuccessMessage={'successMessage':''};
				    $(files).each(function () {	     			
							var reader = new FileReader();
							var filename=this.name;
							var size = this.size;
							var type=this.type;
							var isMatch=false;		
							var errorMessage="";
						var	isFileRejected=false;
							fileCheckingError.splice(1);
							//Check for filename length
							isMatch =commonCtrlMethods.checkFileNameLength(filename);
							errorMessage=fileNameLengthExceedMsg;
							if(isMatch)
							{
								//stores a list of file error messages
								fileCheckingError.push({'errorMessage':errorMessage});
								filesRejected.push({'filename':filename+ ' (' +size/1000+ 'KB)'});
							};						
							
							//Check for duplicate files
							isMatch =commonCtrlMethods.checkDuplicateFiles(filename,documents);
							errorMessage=duplicationMsg;
							if(isMatch)
							{
								//stores a list of file error messages
								fileCheckingError.push({'errorMessage':errorMessage});
								filesRejected.push({'filename':filename+ ' (' +size/1000+ 'KB)'});
							};
							//Check for mimetype 
							isMatch = commonCtrlMethods.checkMimeType(filename,fileExtensionList);
							errorMessage=mimeTypeNotAcceptMsg;
							if(isMatch)
							{
								//stores a list of file error messages
								fileCheckingError.push({'errorMessage':errorMessage});
								filesRejected.push({'filename':filename+ ' (' +size/1000+ 'KB)'});
							}
							//Check for single file size and total file size of alll uploaded files
							var isSizeMaxExceed = commonCtrlMethods.checkTotalSize(size,filename,totalFileSize);
							if(isSizeMaxExceed==1)
							{
								//stores a list of file error messages
								fileCheckingError.push({'errorMessage':singleFileSizeMaxExceedMsg});
								filesRejected.push({'filename':filename+ ' (' +size/1000+ 'KB)'});
							}
							else if(isSizeMaxExceed==2)
							{
								//stores a list of file error messages
								fileCheckingError.push({'errorMessage':totalFileSizeMaxExceedMsg});
								filesRejected.push({'filename':filename+ ' (' +size/1000+ 'KB)'});
							}
						
						isFileRejected =commonCtrlMethods.storeRejectedFilenames(filesRejected,filename,size);
						//Process file and store as dataURL into documents array
						if(!isFileRejected)
						{	
							//Use fileReader to load the file and store into documents array
							commonCtrlMethods.processFile(commonCtrlMethods,reader,filename,size,documents,duplicationMsg,fileCheckingError,totalFileSize,fileSuccessMessage,fileUploadSuccessMsg,filesRejected,scope);

							//Use fileReader to read as a dataURL
							reader.readAsDataURL(this); 
						}
					});
					
				} 
			},
			processFile : function(commonCtrlMethods,reader,filename,size,documents,duplicationMsg,fileCheckingError,totalFileSize,fileSuccessMessage,fileUploadSuccessMsg,filesRejected,scope)
			{    	
			var isFileRejected=false;
			    	//Use fileReader to load the file and store into documents array
			        reader.onload = function(e)
			        {
			        	//Check for duplicate files based on data url.  This will compare file content
			        	var isMatch =commonCtrlMethods.checkDuplicateFilesDataURL(e,documents);
			        	var errorMessage =duplicationMsg; 
			        	if(isMatch)
						{
							fileCheckingError.push({'errorMessage':errorMessage});
							filesRejected.push({'filename':filename+ ' (' +size/1000+ 'KB)'});
						}  

						isFileRejected =commonCtrlMethods.storeRejectedFilenames(filesRejected,filename,size);
						if(!isFileRejected)
				      	{
			        		totalFileSize.size=totalFileSize.size+ size;
			        		fileSuccessMessage.successMessage=fileUploadSuccessMsg;
							scope.$apply(function () {documents.push({'fileName':filename,'fileDataUrl':e.target.result,'lkpInfoResourceTypeId': '','infoResourceTitle':'','fileSize':size }); 	
					    	
							});
				      	}
			        	else
			        	{	
			        		//Stores a list of rejected files
			        		scope.$apply(function () {filesRejected;});			        		
						}
				    }    	
			},
			//Store list of rejected filenames
			storeRejectedFilenames: function (filesRejected,filename,size)
			{
				var isFileRejectedBool=false;
			//angular array for rejected files
						angular.forEach(filesRejected, function(value, key) 
						{						   	
							if(value.filename==filename+ ' (' +size/1000+ 'KB)')
							{
								return isFileRejectedBool=true;
							}
						 });	
						return isFileRejectedBool;
						//end 
			},
			//Delete document from document array
			deleteDocument : function (index,scope,timeout,
					                   fileCheckingError,filesRejected,fileSuccessMessage,totalFileSize,documents,selectedFileSize,totalFileSizeMaxExceedMsg,
					                   idOfFirstElementInNextSection)
			{    	 
			    	fileCheckingError.splice(1);
			    	filesRejected.splice(1); 
			    	fileSuccessMessage={'successMessage':''};
			        var totalFileSizeTemp =totalFileSize.size;
			        var totalFileSizeNew= totalFileSizeTemp - selectedFileSize;
			        totalFileSize.size =totalFileSizeNew;
			      	if(totalFileSize.size>70000000)
				    {
				      	fileCheckingError.push({'errorMessage':totalFileSizeMaxExceedMsg});
				      	 totalFileSize.size =totalFileSizeTemp;
				    }
			        documents.splice(index, 1);
			        
			        var currentNumberOfFiles = scope.documents.document.length;

			        // Set focus on the appropriate element.
			        // If the document block to be removed is in the middles of the documents section,
			        // set focus on the first element of the next document block.
			        // If the document block is at the end of the documents section, and
			        // if there is no next document block, set focus on the subscribe link in the next section.
			        // If only document block is left, set focus on the remove all documents button.
			        if (index == currentNumberOfFiles) {
			        	if (currentNumberOfFiles != 0) {
			        
				        	angular.element("#remove_all_documents").focus();
			        	} else {
			        		
			        		angular.element("#" + idOfFirstElementInNextSection).focus();
			        	}
			        } else {
			        	timeout(function () {
			        		
			        		angular.element("#document_fileDataUrl_" + index).focus();
						});
			        }
			        
			    
			},
			//delete all documents from the docuemnt array
			deleteAllDocuments : function(documents,totalFileSize,fileCheckingError,filesRejected,fileSuccessMessage,idOfFirstElementInNextSection)
			{  
				angular.forEach(documents, function(value, key) 
				{						   	
					documents.splice(key);						    

				 });
			    	totalFileSize.size= 0;
			    	fileCheckingError.splice(1);
			    	filesRejected.splice(1); 
			    	fileSuccessMessage={'successMessage':''};
			  
		    	// Set focus on the subscribe link in the next section.
		    	angular.element("#" + idOfFirstElementInNextSection).focus();	
		    	
			},
//			validateTotalDocumentsUploadedSize: function()
//			{
//				
//		    	if(angular.element("document_size")!==undefined)
//				{
//		    		var validator = $( "#hcform" ).validate();
//		    		validator.element( "#document_size" );
//				}
//			},
			checkFileNameLength:function(filename)
			{
				var isMatch=false;
				var maxLength = 128;
				//angular.forEach(documents, function(value, key) {
				//    if(value.fileName.length>maxLength)
				if(filename.length>maxLength)
				    {		      	   		
				    	return isMatch=true;
					}
			   // });
				return isMatch;
			},			
			//Check for duplicate files based on data url which compares file content
			checkDuplicateFilesDataURL:function(e,documents)
			{
				var isMatch=false;
				angular.forEach(documents, function(value, key) 
				{
				    if(value.fileDataUrl==e.target.result)
				    {	
				       	return isMatch=true;
				    }
			    });
				return isMatch;
			},
			//check for duplicate files based on filename
			checkDuplicateFiles: function(filename,documents)
			{
			    var isMatch=false;
				angular.forEach(documents, function(value, key) {
				    if(value.fileName==filename)
				    {		      	   		
				    	return isMatch=true;
					}
			    });
				return isMatch;
			},
			//Check for mimetype based on existing list of not accepted mime types
			checkMimeType:function(filename,fileExtensionList)
			{	
				var isMatch=false;
				angular.forEach(fileExtensionList, function(value, key) 
				{
			  		if(filename!='')
			  		{
				  		var extArr = value.ext.split(",");
				  		var index = filename.indexOf('.');
				  		var filenameExt = filename.slice(index+1);
				  		$(extArr).each(function()
				  		{
				  			if(filenameExt.toUpperCase()==(this))
				  			{	  			
							return isMatch=true;
				  			}
				  		});
			  		}
				});		  
				return isMatch;
			},
			//Check for single file and total size of all uploade files.
			checkTotalSize:function(size,filename,totalFileSize)
			{
				//To specify that the file size of single file is greater than 6 mb set numResult to 1
				//To specify that the file size of the total files uploaded is greater than 100mb set numResult to 2
				var isSizeExceeded =false; 				
				if(size>6000000)
				{
					return 1;
				}
				else if(totalFileSize.size+ size>100000000)
				{
					return 2;
				}
			},
			// Help function that searches the object by the path, and return the property of the last level.
			// Note: obj is a Javascript object, path is a string in the form of "a.b.c" (length is unknown).
			getLowestLevelObjectProperty: function(obj, path) {
				var arr  = path.split('.');
				
				if (typeof arr == "undefined" || arr == null)
					return '';
		    	
		    	var runner = obj;
		        for (var i = 0, max = arr.length-1; i < max; ++i ) {
		           // Make sure the key exists.
		           runner[arr[i]] = runner[arr[i]] || {};
		           // Move one level deeper.
		           runner = runner[arr[i]];
		        }

		        // Return the property in the last level.
		        return runner[arr[arr.length-1]];
			},
			// Help function that searches the object by the path, and set the property of the last level by the passed value.
			// Note: obj is a Javascript object, path is a string in the form of "a.b.c" (length is unknown).
			setLowestLevelObjectProperty: function(obj, path, value) {
				var arr  = path.split('.');
				
				if (typeof arr == "undefined" || arr == null)
					return;
		    	
		    	var runner = obj;
		        for (var i = 0, max = arr.length-1; i < max; ++i ) {
		           // Make sure the key exists.
		           runner[arr[i]] = runner[arr[i]] || {};
		           // Move one level deeper.
		           runner = runner[arr[i]];
		        }

		        // Set the value in the last level.
		        runner[arr[arr.length-1]] = value;
			},
			// Handles populating the scope variable by the passing value.
		    // Note: value is a primitive value, fieldToPath is the path string used to search the scope, and 
			// in the form of "a.b.c"  (length is unknown).
		    populateObjectPropertyByValue:function(value, fieldToPath, scope) {
		    	this.setLowestLevelObjectProperty(scope, fieldToPath, value);
		    },
		    // Handles populating one scope variable by another scope variable.
		    // Note: fieldFromPath, fieldToPath are path strings used to search the scope, and 
		    // in the form of "a.b.c" (length is unknown).
		    populateObjectProperty: function(fieldFromPath, fieldToPath, scope) {
		    	var value = this.getLowestLevelObjectProperty(scope, fieldFromPath);
		        this.setLowestLevelObjectProperty(scope, fieldToPath, value);
			},
			// A specialized version of populateObjectProperty just to
			// handle populating the hidden country field by the other country field.
			// This method needs to consider the value of the lstCountry field.
		    // Note: all passed parameters are strings in the form of "a.b.c"  (length is unknown).
		    populateCounty: function(lstCountryPath, otherCountryPath, hiddenCountryPath, scope) {
		    	var lstCountryValue = this.getLowestLevelObjectProperty(scope, lstCountryPath);
		    	var otherCountryValue = this.getLowestLevelObjectProperty(scope, otherCountryPath);
		    	
		    	if (lstCountryValue == 'Other' ||  lstCountryValue == 'Autre') {
		    		this.setLowestLevelObjectProperty(scope, hiddenCountryPath, otherCountryValue);
    			}
			},
			// Reset related fields when the lstCountry field changes.
		    // Note: all passed parameters are strings in the form of "a.b.c"  (length is unknown).
		    resetCountryRelatedFields: function(otherCountryPath, lstProvincePath, lstStatePath, regionPath, hiddenProvinceRegionPath, scope) {				
		    	this.setLowestLevelObjectProperty(scope, otherCountryPath, '');
		    	this.setLowestLevelObjectProperty(scope, lstProvincePath, '');
		    	this.setLowestLevelObjectProperty(scope, lstStatePath, '');
		    	this.setLowestLevelObjectProperty(scope, regionPath, '');
		    	this.setLowestLevelObjectProperty(scope, hiddenProvinceRegionPath, '');
			},
			resetCountryRelatedFieldsNgRepeatSection: function (sectionLst,scope,index,parentIndex, fieldsToEmpty) 
			{
				var sectionsArr = sectionLst.split("."); 
				var fieldsToEmptyArr = fieldsToEmpty.split(".");
				var section= scope[sectionsArr[0]];
				var counter=0;
				sectionsArr[0]="";
				section =this.retrieveLastSectionInSectionList(sectionsArr,section, index, parentIndex);				
				$(section).each(function()
				 {
					var outerThis = this;					 
						$(fieldsToEmptyArr).each(function()
						{
							outerThis[this]="";
						});
				 });
			},		
			populateObjectPropertyNgRepeatSection:function(sectionLst,scope,index,parentIndex,fieldsToPopulate,fieldValueToAdd)
			{
				var sectionsArr = sectionLst.split(".");
				var fieldsToPopulateArr = fieldsToPopulate.split(".");
				var counter=0;	
				var section= scope[sectionsArr[0]];
				sectionsArr[0]="";		
				section =this.retrieveLastSectionInSectionList(sectionsArr,section, index, parentIndex);
				//Removes the fields from the found single section object
				$(section).each(function()
				 {
					var outerThis = this;
						$(fieldsToPopulateArr).each(function()
						{
							outerThis[this]=fieldValueToAdd;
						});
				 });
			},	
			//Data Export Functions
			submitFormData: function(sections, exclusions, nameSpace, scope, http) {
				var language = $("html").attr("lang");
		     	var alertMsg1, alertMsg2, alertMsg3;
		     	if (language == "en") { 
		     		alertMsg1 = "Online submission was successful, Your submission has been assigned Case Number: ";
		     		alertMsg2 = " and Submission Number: ";
		     		alertMsg3="Online submission failed. We are experiencing technical difficulties at the moment, please try again later.";
		  	 	} else	{  
		  	 		alertMsg1 = "La soumission en ligne est un succès,le Nº de cas assigné est :";
		  	 		alertMsg2 = " et le Nº de soumission assigné est : ";
		  	 		alertMsg3="La soumission en-ligne a échouée. Nous éprouvons des difficultés techniques pour le moment, veuillez ré-essayer plus tard.";
		  	 	}
		     	
				var formData = {};
				var arrayLength;
				if (!!sections) {
					arrayLength = sections.length;
					for (var i = 0; i < arrayLength; i++) {
						formData[sections[i]] = angular.copy(scope[sections[i]]);
					}
				}
				//working remove excluded tags
				if (!!exclusions) {
					arrayLength = exclusions.length;
					for (var i = 0; i < arrayLength; i++) {
						var fields = exclusions[i].fields;
						var sectionLst = exclusions[i].section;
					 	var sectionsArr = sectionLst.split('.');
					 	var section= formData[sectionsArr[0]];
					 	//Retrieve reference to last secton in section string
					 	sectionsArr[0]="";
						//sectionsArr.slice(0,1);
						
					 	section =this.retrieveLastSectionInSectionListExport(sectionsArr,section,fields);
					}
				}
				var x2js = new X2JS();
				var formDataCopy = angular.copy(formData);
				reverseArrays(formDataCopy);
				stripBlanks(formDataCopy);
				var xmlDoc = x2js.json2xml_str(formDataCopy);
				xmlDoc = "<?xml version=\"1.0\" encoding=\"UTF-8\"?><package xmlns=\"" + nameSpace + "\">" + xmlDoc + "</package>";

				//var serviceEndPoint = 'http://10.148.181.188:8081/external-server/services/rest/submitXMLForm';
                //var serviceEndPoint = 'http://10.224.4.21:8082/external/services/rest/submitXMLForm';
                var serviceEndPoint = radar_submission_endpoint;

				var boundary = '--13758877493679251113282846'

				var formData = boundary + '\r\n';
				formData += 'Content-Disposition: form-data; name="formid"\r\n';
				formData += '\r\n';
				formData += scope.form.formIdentifier + "_" + scope.formEnvironment + '\r\n';

				formData += boundary + '\r\n';
				formData += 'Content-Disposition: form-data; name="report"; filename="report"\r\n';
				formData += 'Content-Type: application/octet-stream\r\n';
				formData += '\r\n';
				formData += xmlDoc + '\r\n';
				var documents = scope.documents.document;
				for(var i = 0; i < documents.length; i++) {
					var document = documents[i];
					formData += boundary + '\r\n';
					//"filename*=UTF-8''%e4%b8%96%e7%95%8c%e3%83%bc%e3%83%95%e3%82%a1%e3%82%a4%e3%83%ab.txt"
					formData += 'Content-Disposition: form-data; name="attachments"; filename*=UTF-8\'\'' + encodeURIComponent(document.fileName) + '\r\n';
					formData += 'Content-Type: application/octet-stream\r\n';
					formData += 'Content-Transfer-Encoding: base64\r\n';
					formData += '\r\n';
					var dataBlock = document.fileDataUrl;
					formData += dataBlock.substring(dataBlock.search("base64,")+7) + '\r\n';
				}
				formData += boundary + '--\r\n';
				formData += '\r\n';
				
				//console.log(formData);
				//alert(formData);

				http({
					method: 'POST',
					url: serviceEndPoint,
					headers: {
						'Content-Type': 'multipart/form-data; boundary=13758877493679251113282846',
						'Content-Length': formData.length

					},
					data: formData,
					transformRequest: function (data) {
						return data;
					}
				}).success(function (data, status, headers, config) {
					var caseNo = data.caseNumber;
					var submissionNo = data.submissionNumber;
					var form = {'assignCaseNo': caseNo, 'submissionNo': submissionNo};
					scope.form = form;
					alert(alertMsg1 + caseNo + alertMsg2 + submissionNo + ".");
				}).error(function (data, status, headers, config, scope) {
					alert(alertMsg3 + status + ".");
				});
			}, 
			updateFormSaveUrl: function(sections, exclusions, nameSpace, scope) {
				var formData = {};
				var arrayLength;
				if (!!sections) {
					arrayLength = sections.length;
					for (var i = 0; i < arrayLength; i++) {
						formData[sections[i]] = scope[sections[i]];
					}
				}
				formData["totalFileSize"]=scope["totalFileSize"];
                var preBuffer = JSON.stringify(formData);
                var encodedBuffer = utf8_to_b64(preBuffer);
				scope.exportLink = "data:application/json;base64," + encodedBuffer;
			},
			//Retrieves the selected section object
			retrieveLastSectionInSectionList:function(sectionsArr,section,index,parentIndex)
			{
				var indexArray =[];
				if(parentIndex!=undefined && index!=undefined)
				{	
				indexArray.push(index);	
				indexArray.push(parentIndex);							
				}
				else if(parentIndex==undefined && index!=undefined)
				{
					indexArray.push(index);					
				}
				var indexStr;
				var i=0;
				$(sectionsArr).each(function()
				{	
					if(this!=undefined && this!="")
					{
					 	subSection = section[this];
						section = subSection;
						if($.isArray(section))
						{	
							var counter=0;
							indexStr = indexArray.pop();							
							//retrieve the index to find specific array object							
							$(section).each(function()
							{
								if(counter==indexStr)
								{								
									 section=this;
								}
								counter++;
							});
						}							
					}		
				});
				return section;
			},
			retrieveLastSectionInSectionListExport:function(sectionsArr,section, fields)
			{
				//only used to access other methods
				var accessMethodThis = this; 				
				var arrayLength = sectionsArr.length;
				var counter=1;	
				var isArray=false;
				var tempVar;
				var tempArray1;
				var subSection;
				$(sectionsArr).each(function()
				{					
					if(this!=undefined && this!="")
					{
						var outerThis = this;
						if(!isArray)
						{
							subSection = section[this];
							section=subSection;
						}
						else
						{		
							 tempArray1=[];
							$(section).each(function()
							{							
								if(counter==arrayLength)
								{
									accessMethodThis.removeFieldsFromSection(this[outerThis],fields);
								}
								else
								{ 
									tempVar = this[outerThis];
									tempArray1.push(tempVar);
								}								
							});
							section=tempArray1;
						}
						if($.isArray(section) && counter!=arrayLength)
						{	tempArray1=[];
							$(section).each(function()
							{	
								tempVar=this;								
								tempArray1.push(tempVar);
							});	
							section=tempArray1;
							isArray=true;
						}			
					}	
					if(counter==arrayLength || arrayLength==1)
					{
						accessMethodThis.removeFieldsFromSection(section,fields);
					}
					counter++
				});
				//return section;
			},
			removeFieldsFromSection: function(section,fields)
			{
				$(section).each(function()						
				{
					var outerThis = this; 					
					//Remove fields from the scope object
					$(fields).each(function()
					{
						delete outerThis[this.name];
					});
				});	
			},
			updateCheckBoxValue: function(scope, checkBoxArrays)
			{				
				if (!!checkBoxArrays) {
					var language = $("html").attr("lang");
					
					for (var i = 0; i < checkBoxArrays.length; i++) {
						var fields = checkBoxArrays[i].fields;
						var sectionLst = checkBoxArrays[i].section;
						
						var scopeArrayName;
						if (language == "en") {
							scopeArrayName = checkBoxArrays[i].scopeArrayE;
						} else {
							scopeArrayName = checkBoxArrays[i].scopeArrayF;
						}
						
					 	var sectionsArr = sectionLst.split('.');
					 	var section = scope[sectionsArr[0]];
					 	var subSection;
					 	sectionsArr[0] = "";
					 	
						// Retrieve scope section based on section string e.g (report.reportPurpose)
					 	section = this.retrieveLastSectionInSectionList(sectionsArr, section, null, null);
					 	
						// Retrieve list of fields to updated (set is isSelected to true)				
						// Retrieve reference to checkbox and set isSelected to true
						var scopeArray = scope[scopeArrayName];
						$(fields).each(function() {
							var idList = section[this.name];

							$(scopeArray).each(function() {
								var outerThis = this;
								
								// Loop through array of retreived list of selected ids
								$(idList).each(function() {
									if (outerThis.id == this) {
										outerThis.isSelected = true;
									}
								});
							});
						});
					}
				}
				scope.$apply();
			},
			formDataImport: function(scope, checkBoxArrays) {
				var language = $("html").attr("lang");
		     	var alertMsg1, alertMsg2, alertMsg3;
		     	if (language == "en") {
		     		alertMsg1 = "The Incident Report for Industry information was uploaded onto the online form";
		     		alertMsg2 = "Unable to read the file selected for one of the following reasons:<br> • The file selected might be damaged<br> • You selected an Information file that is not an Incident Report for Industry. Please ensure the file selected is for online form with Form Identifier" +  scope["form"].formIdentifier;
		     		alertMsg3 = "You clicked on 'Upload Information'. An Incident Report for Industry Information file must be selected before you attempt to upload one. <br><br>Please select a file using the 'Browse' button.";
		  	 	} else	{  
		  	 		alertMsg1 = "Les données du Rapport d'incident pour l'industrie ont été téléchargées dans le formulaire en ligne.";
		  	 		alertMsg2 = "Le fichier choisi ne peut être lu pour les raisons suivantes :<br>  • Le fichier est peut être endommagé <br> •  Vous avez sélectionné un fichier de données qui n'est pas un pour un Rapport d'incident pour l'industrie. Veuillez-vous assurez que le fichier porte le Nº de formulaire"+  scope["form"].formIdentifier;
		     		alertMsg3 = "Vous avez cliqué sur « Téléchargez les données ». Un fichier de données pour un Rapport d'incident pour l'industrie doit être choisi avant que vous essayez d'en télécharger un dans le formulaire en ligne." +
		     		"<br><br>Veuillez choisir un fichier à l'aide du bouton « Parcourir »";
		  	 	}

				var fileControl = document.getElementById("loadfile");
				var file = fileControl.files[0];
				var thisTemp = this;			

				if(!!file) {
					var reader = new FileReader();
					reader.onload = function() {
							var jsonBuffer = reader.result;
							try{
	                            var jsonDoc = JSON.parse(jsonBuffer, function(key, value) {
	                                if(key.indexOf("Date") != -1) {
	                                    value = new Date(value);
	                                }
	                                return value;
	                            });
							
                            
                        scope.$apply(function () {
                        	
                            //Set repeat blocks
                            for (var name in scope.repeatSections) {
                                var sectionNames = scope.repeatSections[name];
                                var repeater = getArbitraryProperty(scope, sectionNames);
                                var newData = getArbitraryProperty(jsonDoc, sectionNames);
                                repeater.splice(0,repeater.length);
                                for (var item in newData) {
                                    var tyco = newData[item];
                                    repeater.push(newData[item]);
                                }
                            }
                        })

                        scope.$digest();

                        scope.$apply(function () {

                            //Load data
							for (var name in jsonDoc) {
                                if(jsonDoc.hasOwnProperty(name)) {
                                    scope[name] = jsonDoc[name];
                                }
                            }
						})

						thisTemp.updateCheckBoxValue(scope, checkBoxArrays);
						alert(alertMsg1);
							}catch(e){
						        alert(alertMsg2); //error in the above string(in this case,yes)!
							}
					}

					reader.onerror = function() {
						alert(alertMsg2);
					}
					reader.readAsText(file);
					
				} else {
					alert(alertMsg3);
				}
			},
			exportAngularModel: function(sections, exclusions, nameSpace, scope) {
				var formData = {};
				var arrayLength;
				if (!!sections) {
					arrayLength = sections.length;
					for (var i = 0; i < arrayLength; i++) {
						formData[sections[i]] = angular.copy(scope[sections[i]]);
					}
				}
				//working remove excluded tags
				if (!!exclusions) {
					arrayLength = exclusions.length;
					for (var i = 0; i < arrayLength; i++) {
						var fields = exclusions[i].fields;
						var sectionLst = exclusions[i].section;
					 	var sectionsArr = sectionLst.split('.');
					 	var section= formData[sectionsArr[0]];
					 	var subSection;
					 	var counter=0;
						//Retrieve reference to last secton in section string
					 	sectionsArr[0]="";					 	
					 	section =this.retrieveLastSectionInSectionList(sectionsArr,section,null, null);
					 	//Retrieve list of fields to remove
					 	this.removeFieldsFromSection(section,fields);
					}
				}
			

				var x2js = new X2JS();
				var formDataCopy = angular.copy(formData);
				reverseArrays(formDataCopy);
				var xmlDoc = x2js.json2xml_str(formDataCopy);
				xmlDoc = "<?xml version=\"1.0\" encoding=\"UTF-8\"?><package xmlns=\"" + nameSpace + "\">" + xmlDoc + "</package>";
				return xmlDoc;
			
			}
		}
});

angular.module('commonCtrl').factory('commonCtrlMessages', function () {
	return{
		duplicationMsg_en : 'Warning: The document you attempted to attached is a duplicate of a document already attached to your online form.	The document was not attached.',
		mimeTypeNotAcceptMsg_en : 'Warning: The document you attempted to attached has a format that we do not accept. \n	The document was not attached.',
		totalFileSizeMaxExceedMsg_en : 'Warning: The cumulative total size of the documents attached to the online submission is above 70Mb.',
		singleFileSizeMaxExceedMsg_en :'****Single file size limit has occured.  File(s) have not been uploaded. Single file cannot be greater than 6MB   ****',
		fileNameLengthExceedMsg_en : 'Warning: The document you attempted to attached has a file name (File name and file extension) that is more that 128 characters.The document was not attached.',
		fileUploadSuccessMsg_en:'Confirmation: The document selected was attached sucessfully to the online form.',		
		
		duplicationMsg_fr : 'Avertissement : Le document que vous avez tenté d"ajouter est un double d"un document déjà ajouté au formulaire en ligne. Le document n"a pas été ajouté.',
		mimeTypeNotAcceptMsg_fr : 'Avertissement : Le document que vous avez tenté d"ajouter n"a pas un format qui est accepté.<br>	Le document n"a pas été ajouté.',
		totalFileSizeMaxExceedMsg_fr : 'Avertissement : Le cummulatif de la taille des fichiers ajoutés au formulaire en ligne dépasse les 70 Mo.',
		singleFileSizeMaxExceedMsg_fr :'Avertissement : Le document que vous avez tenté d"ajouter a un nom de fichier (nom et extension de fichier) qui dépasse 128 caractères.	Le document n"a pas été ajouté.',
		fileNameLengthExceedMsg_fr : '****Nombre maximum de caractères atteint pour le nom du fichier.  Fichier(s) ne peut pas être téléchargé(s). Un nom de fichier ne peut avoir plus de 128 caractères. **** (fr)',
		fileUploadSuccessMsg_fr:'Confirmation: Le document sélectionné a été ajouté avec succès au formulaire en ligne.',
			
		submitTitleInsertCOS_en :'Cosmetic Notification',
	submitTitleInsertIND_en :'Industry',
	submitTitleInsertCOSUM_en :'Consumer',
	submitTitleInsertFOOD_en :'Pre-Market Application for Food Products',
	submitTitleInsertTRANS_en:'Additional documents submission',
	submitTitleInsertMAND_en:'Medical Devices - Mandatory reporting',
	submitTitleInsertRECALL_en:'Medical Devices - Complainant',
	submitTitleInsertVOL_en:'Medical Devices - Voluntary',
	
	caseAndSbmssnNoMsgIncidentForms_en:'The case and submission numbers are assigned by Health Canada when you submit the form online.',	
	caseAndSbmssnNoMsgMedicalForms_en:'The Case Number and Submission Number are assigned by Health Canada when you submit the form online.  A case Number will be attributed to each Device identified in this online form.  The Case Number will be added next to the Device name.',
	

	
	submitTitleInsertCOS_fr:'Cosmetic Notification (fr)',
	submitTitleInsertIND_fr:'Industry (fr)',
	submitTitleInsertCOSUM_fr:'Consumer (fr)',
	submitTitleInsertFOOD_fr:'Pre-Market Application for Food Products (fr)',
	submitTitleInsertTRANS_fr:'Additional documents submission (fr)',
	submitTitleInsertMAND_fr:'Medical Devices - Mandatory reporting (fr)',
	submitTitleInsertRECALL_fr:'Medical Devices - Complainant (fr)',
	submitTitleInsertVOL_fr:'Medical Devices - Volontaire (fr)',
	
	caseAndSbmssnNoMsgIncidentForms_fr:'Les Nº de cas et le Nº de soumission sont assignés par Santé Canada quand vous soumettez le formulaire en ligne.',	
	caseAndSbmssnNoMsgMedicalForms_fr:'The Case Number and Submission Number are assigned by Health Canada when you submit the form online.  A case Number will be attributed to each Device identified in this online form.  The Case Number will be added next to the Device name.(fr)',

	howToSubmitSectionBulletMsg1_en:'Click the "Proceed to Submit" button below.',
	howToSubmitSectionBulletMsg2_en:'The mandatory fields indentified on the online form and size limit of 70 Mb will be verified automatically.',
	howToSubmitSectionBulletMsg3_en:'You will see a pop up displaying a confirmation that your submission was successful along with the assigned Case Number and Submission Number.',
	howToSubmitSectionBulletMsg4_en:'Save the information entered on the online form on your computer once the Case Number and Submission Number are provided.  See section on "How to save" for more details',
	
	howToSubmitSectionBulletMsg1_fr:'Cliquez sur le bouton « Procéder à la soumission » ci-dessous.',
	howToSubmitSectionBulletMsg2_fr:'Les champs obligatoires identifiés sur le formulaire en ligne et la taille maximum du fichier (70 Mo) seront automatiquement vérifiés.',
	howToSubmitSectionBulletMsg3_fr:'Une fois le formulaire soumis avec succès, une fenêtre contextuelle s\'ouvrira et elle affichera la confirmation d\'envoi de la soumission ainsi que le Nº de cas et le Nº de soumission.',
	howToSubmitSectionBulletMsg4_fr:'Sauvegardez les données de votre Rapport d\'incident lorsque le Nº de cas et le Nº de soumission sont présents sur le formulaire. Veuillez consulter la section « Comment sauvegarder » pour de plus amples détails.',
	
//	howToViewFormHeader_en:'Viewing Or Editing A Previously Saved',
//	howToViewFormMsg1_en:'As the online form is not saved with the Incident Report"s information, ensure that online form for the Incident Report for Industry is presented in your browser',
	howToViewFormMsg2_en:'Select the information file you previously saved on your computer, using the "Browse" button below.',
	howToViewFormMsg3_en:'The file name of the selected file will be displayed at the right of the "Browse" button.',
	howToViewFormMsg4_en:'Next, click on the "Upload Information" button below.',
	howToViewFormMsg5_en:'The information previously saved will be presented in the online form.',
	howToViewFormMsg6_en:'If you edit the information, and you wish to submit it, please see section on "How to submit" for more details',
//	howToViewFormMsg7_en:'Ensure the online form is empty (does not contain information from another Incident Report) BEFORE you upload your information file.',
//	howToViewFormMsg8_en:'In order for others to view OR edit the content of your Incident Report, they must first find the online form on the Health Canada Website, view it on their browser, then upload the information file your forwarded to them',
	howToViewformButton_en:' Upload Information',
	
//	howToViewFormHeader_fr:'Consulter ou modifier les données d\'un Rapport d\'incident  préalablement sauvegardé',
//	howToViewFormMsg1_fr:'Puisque le formulaire en ligne n\'est pas sauvegardé avec vos données, assurez-vous que le formulaire en ligne pour un Rapport d\'incident pour l\'industrie soit présenté dans votre navigateur.',
	howToViewFormMsg2_fr:'Sélectionnez le fichier de données préalablement sauvegardé en utilisant le bouton « Parcourir » ci-dessous.',
	howToViewFormMsg3_fr:' Le nom de fichier qui a été choisi sera présenté à la droite du bouton « Parcourir ».',
	howToViewFormMsg4_fr:'Puis, cliquez sur le bouton « Télécharger les données »  ci-dessous.',
	howToViewFormMsg5_fr:'Les données préalablement sauvegardées seront présentées dans le formulaire en ligne.',
	howToViewFormMsg6_fr:' Si vous modifiez les données et désirez les soumettre, veuillez consulter la section « Comment soumettre » pour de plus amples détails.',
//	howToViewFormMsg7_fr:' Assurez-vous que le formulaire en ligne soit vide (ne contienne pas de données d\'un autre Rapport d\'incident) AVANT de télécharger les données.',
//	howToViewFormMsg8_fr:' Pour permettre à d\'autre de consulter ou modifier le contenu de votre Rapport d\'incident, ils doivent d\'abord trouver le formulaire en ligne sir le site Web de Santé Canada, puis le visionnez dans leur navigateur, et enfin télécharger le ficher que vous leur avez fait parvenir.',
	howToViewformButton_fr:'Télécharger les données',
	
	howToSaveFormMsg1_en:'To save your online form information on your computer, right click on',
	howToSaveFormMsg2_en:'From the pop-up menu presented, left click on option "Save as...',
	howToSaveFormMsg3_en:'Using the "Save As" pop-up window now presented, choose where your online form"s information can b e saved on your computer. The file extension used is ".hcxs"',
	howToSaveFormMsg4_en:'You can save your information on your computer at any point while you are filling in the online form. You can come back to complete your submission at a later time',
	howToSaveFormMsg5_en:'Save AFTER the Case Number and Submission Number are provided. Rename your file to include the Case Number and Submission Number.',
	howToSaveFormMsg6_en:'To make it easier to find your file later you can also include the Product Name in the file name.',
	howToSaveFormLinkMsg_en:'Download online form information',
	
	howToSaveFormHeader_fr:'Saving Your Incident Report Information(fr)',
	howToSaveFormMsg1_fr:'Cliquez à droite sur',
	howToSaveFormMsg1a_fr:' pour sauvegarder les données de votre formulaire en ligne sur votre ordinateur. ',
	howToSaveFormMsg2_fr:'Du menu contextuel, cliquez à gauche sur « Enregistrer sous... »',
	howToSaveFormMsg3_fr:' De la fenêtre contextuelle « Enregistrer sous... » sélectionner l’emplacement sur votre ordinateur où vous désirez sauvegarder les données entrées sur votre formulaire en ligne. L\'extension de fichier est « .hcxs ».',
	howToSaveFormMsg4_fr:'Vous pouvez sauvegarder l\'information entrée dans le formulaire en ligne sur votre ordinateur en tout temps et y revenir plus tard pour terminer la soumission.',
	howToSaveFormMsg5_fr:'Sauvegardez APRÈS avoir reçu le Nº de cas et le Nº de soumission. Renommez votre fichier pour y inclure le Nº de cas et le Nº de soumission.',
	howToSaveFormMsg6_fr:'Pour retrouver votre fichier plus facilement vous pouvez aussi utiliser le nom du produit dans le nom du fichier.',
	howToSaveFormLinkMsg_fr:'Téléversez l\'information entrée dans le formulaire en ligne',
	reportTextMsg_en:'Report',
	reportTextMsg_fr:'Rapport',
	informationTextMsg_en:'Information',
	informationTextMsg_fr:'Information',
	TIPSMsg_en:'TIPS',
	TIPSMsg_fr:'ASTUCES',
	
	saveViewMainMsg_en:'Only the information entered using this online form will be saved.  The online form itself will not be saved with your information. Later on, to view or edit the saved information, you will need to return to the web, to this online form then upload your information into it.',
	saveViewMainMsg_fr:'Seules les données que vous saisissez en utilisant ce formulaire en ligne peuvent être sauvegardées. Le formulaire ne peut être sauvegardé avec vos données. Plus tard, si vous désirez consulter les données sauvegardées, vous devrez revenir sur la page Web où le formulaire en ligne est présenté et l\'utiliser pour y télécharger les données.',

	
	printOption1_en:'To print this Incident Report you must use your browser (Internet Explorer, Google Chrome, etc.)  print options.',
	printOptionAddress1_en:'Mail/courier the printed report to:',
	printOptionAddress2_en:'Incident Report - Consumer Product Safety Directorate',
	printOptionAddress3_en:'Health Canada',
	printOptionAddress4_en:'269 Laurier Avenue West',
	printOptionAddress5_en:'Ottawa, ON, Canada,',
	printOptionAddress6_en:'K1A 0K9',
	printOptionAddress7_en:'Address Locator:  4909A',
	
	printOption1_fr:'Imprimez le Rapport d\'incident à l’aide de l\’option d’impression de votre navigateur internet Explorer, Google Chrome, etc.',
	printOptionAddress1_fr:'Envoyez-le par courrier ou messagerie à :',
	printOptionAddress2_fr:'Rapport d\'incident - Direction de la sécurité des produits de consommation',
	printOptionAddress3_fr:'Santé Canada,',
	printOptionAddress4_fr:'269 Avenue Laurier Ouest',
	printOptionAddress5_fr:'Ottawa (Ontario), Canada',
	printOptionAddress6_fr:'K1A 0K9',
	printOptionAddress7_fr:'Address Locator:Indice de l\'adresse : 4909A',
		
	
	};
});
	
angular.module('commonCtrl').factory('commonCtrlLabels', function () {
	return{	
		numFileUploadMsg_en :'Number of attached documents: ',
		totalFileSizeUploadMsg_en:'Cumulative total size of attached documents is: ',
		maximumFileSizeMsg_en:'(Maximum is: 70MB)',
		rejectedFilesMsg_en:'Rejected Files: ',
		fileNameMsg_en:'Filename',
		documentType_en:'Document Type',
		title_en:'Title',
		docTypeReminderMsg_en:'Reminder',

		numFileUploadMsg_fr :'Nombre de fichiers téléchargés :',
		totalFileSizeUploadMsg_fr:'Taille des fichiers téléchargés :',
		maximumFileSizeMsg_fr:'(Taille maximale permise 70 Mo)',
		rejectedFilesMsg_fr:'Fichiers rejetés : ',
		fileNameMsg_fr:'Nom de fichier',
		documentType_fr:'Type de document ',
		title_fr:'Titre ',
		docTypeReminderMsg_fr:'Rappel',
			
			submitProceedBtn_en:'Proceed to Submit',
			caseNumberTextBox_en:'Case Number',
			submissionNumberTextBox_en:'Submission Number',
			
			submitProceedBtn_fr:'Proceed to Submit(fr)',
			caseNumberTextBox_fr:'Case Number(fr)',
			submissionNumberTextBox_fr:'Submission Number(fr)',
	};
});

angular.module('commonCtrl').factory('commonCtrlArrays', function () {
	return{	
   
		fileExtensionList:[
    {'ext': '7Z,7ZIP,??,?Q,A,ACE,ADZ,AIN,ALX,ALZ,APK,APP,APZ,AR,ARC,ARJ,ASWCS,ATN,BA,BH'}, 
    {'ext': 'BIX,BM,BOO,BUNDLF,BZ,BZ2,BZIP,BZIP2,CAR,CBR,CBZ,CEB,CP9,CPGZ,CPIO,CPT,DAR,DD,DEB,DGC'}, 
    {'ext': 'DIST,EFW,EMZ,EX_,F,GCA,GZ,GZI,GZIP,HBC,HBC2,HBE,HKI,HKI1,HKI2,IIO,HKI3,ICE,IPK,J'}, 
    {'ext': 'JGZ,KGB, LBR,LHA,LQR,LZ,LZH,LZM,LZMA,LZO,LZX,MINT,MPKG,MZP,NAR,NSIS,OB$,PACKAGE,PAQ7,PAQ8'}, 
    {'ext': 'PAR2,PARTIMG,PEA,PI$,PIM,PIT,PIZ,PKG,PROPDESC,PTH,PUP,PWA,PZIP,QDA,QL$,RAR,RK,RNC,RPM,RTE'}, 
    {'ext': 'RZ,RZS,S7Z,SBU,SEA,SEG1,SEN,SFARK,SHAR,SIS,SISX,SIT,SITX,SQX,TAF,TAR,TAR.GZ,TBZ2,TGZ,TLZ'}, 
    {'ext': 'TLZMA,UC2,UHA,UU,VOL,VSI,WBA,WIM,WOT,XEF,XEZ,XMCDZ,XPI,Z,ZO1,ZIP,ZIPX,ZOO,ZPI,ZZ,_B,BAT,EXE,SH}'
    	 }]

	};
});

function X2JS(v){var q="1.1.5";v=v||{};h();r();function h(){if(v.escapeMode===undefined){v.escapeMode=true;}v.attributePrefix=v.attributePrefix||"_";v.arrayAccessForm=v.arrayAccessForm||"none";v.emptyNodeForm=v.emptyNodeForm||"text";if(v.enableToStringFunc===undefined){v.enableToStringFunc=true;}v.arrayAccessFormPaths=v.arrayAccessFormPaths||[];if(v.skipEmptyTextNodesForObj===undefined){v.skipEmptyTextNodesForObj=true;}if(v.stripWhitespaces===undefined){v.stripWhitespaces=true;}v.datetimeAccessFormPaths=v.datetimeAccessFormPaths||[];}var g={ELEMENT_NODE:1,TEXT_NODE:3,CDATA_SECTION_NODE:4,COMMENT_NODE:8,DOCUMENT_NODE:9};function r(){function x(z){var y=String(z);if(y.length===1){y="0"+y;}return y;}if(typeof String.prototype.trim!=="function"){String.prototype.trim=function(){return this.replace(/^\s+|^\n+|(\s|\n)+$/g,"");};}if(typeof Date.prototype.toISOString!=="function"){Date.prototype.toISOString=function(){return this.getUTCFullYear()+"-"+x(this.getUTCMonth()+1)+"-"+x(this.getUTCDate())+"T"+x(this.getUTCHours())+":"+x(this.getUTCMinutes())+":"+x(this.getUTCSeconds())+"."+String((this.getUTCMilliseconds()/1000).toFixed(3)).slice(2,5)+"Z";};}}function t(x){var y=x.localName;if(y==null){y=x.baseName;}if(y==null||y==""){y=x.nodeName;}return y;}function o(x){return x.prefix;}function p(x){if(typeof(x)=="string"){return x.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;").replace(/\//g,"&#x2F;");}else{return x;}}function j(x){return x.replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#x27;/g,"'").replace(/&#x2F;/g,"/");}function l(B,y,A){switch(v.arrayAccessForm){case"property":if(!(B[y] instanceof Array)){B[y+"_asArray"]=[B[y]];}else{B[y+"_asArray"]=B[y];}break;}if(!(B[y] instanceof Array)&&v.arrayAccessFormPaths.length>0){var x=0;for(;x<v.arrayAccessFormPaths.length;x++){var z=v.arrayAccessFormPaths[x];if(typeof z==="string"){if(z==A){break;}}else{if(z instanceof RegExp){if(z.test(A)){break;}}else{if(typeof z==="function"){if(z(B,y,A)){break;}}}}}if(x!=v.arrayAccessFormPaths.length){B[y]=[B[y]];}}}function a(C){var A=C.split(/[-T:+Z]/g);var B=new Date(A[0],A[1]-1,A[2]);var z=A[5].split(".");B.setHours(A[3],A[4],z[0]);if(z.length>1){B.setMilliseconds(z[1]);}if(A[6]&&A[7]){var y=A[6]*60+Number(A[7]);var x=/\d\d-\d\d:\d\d$/.test(C)?"-":"+";y=0+(x=="-"?-1*y:y);B.setMinutes(B.getMinutes()-y-B.getTimezoneOffset());}else{if(C.indexOf("Z",C.length-1)!==-1){B=new Date(Date.UTC(B.getFullYear(),B.getMonth(),B.getDate(),B.getHours(),B.getMinutes(),B.getSeconds(),B.getMilliseconds()));}}return B;}function n(A,y,z){if(v.datetimeAccessFormPaths.length>0){var B=z.split(".#")[0];var x=0;for(;x<v.datetimeAccessFormPaths.length;x++){var C=v.datetimeAccessFormPaths[x];if(typeof C==="string"){if(C==B){break;}}else{if(C instanceof RegExp){if(C.test(B)){break;}}else{if(typeof C==="function"){if(C(obj,y,B)){break;}}}}}if(x!=v.datetimeAccessFormPaths.length){return a(A);}else{return A;}}else{return A;}}function w(z,E){if(z.nodeType==g.DOCUMENT_NODE){var F=new Object;var x=z.childNodes;for(var G=0;G<x.length;G++){var y=x.item(G);if(y.nodeType==g.ELEMENT_NODE){var D=t(y);F[D]=w(y,D);}}return F;}else{if(z.nodeType==g.ELEMENT_NODE){var F=new Object;F.__cnt=0;var x=z.childNodes;for(var G=0;G<x.length;G++){var y=x.item(G);var D=t(y);if(y.nodeType!=g.COMMENT_NODE){F.__cnt++;if(F[D]==null){F[D]=w(y,E+"."+D);l(F,D,E+"."+D);}else{if(F[D]!=null){if(!(F[D] instanceof Array)){F[D]=[F[D]];l(F,D,E+"."+D);}}(F[D])[F[D].length]=w(y,E+"."+D);}}}for(var A=0;A<z.attributes.length;A++){var B=z.attributes.item(A);F.__cnt++;F[v.attributePrefix+B.name]=B.value;}var C=o(z);if(C!=null&&C!=""){F.__cnt++;F.__prefix=C;}if(F["#text"]!=null){F.__text=F["#text"];if(F.__text instanceof Array){F.__text=F.__text.join("\n");}if(v.escapeMode){F.__text=j(F.__text);}if(v.stripWhitespaces){F.__text=F.__text.trim();}delete F["#text"];if(v.arrayAccessForm=="property"){delete F["#text_asArray"];}F.__text=n(F.__text,D,E+"."+D);}if(F["#cdata-section"]!=null){F.__cdata=F["#cdata-section"];delete F["#cdata-section"];if(v.arrayAccessForm=="property"){delete F["#cdata-section_asArray"];}}if(F.__cnt==1&&F.__text!=null){F=F.__text;}else{if(F.__cnt==0&&v.emptyNodeForm=="text"){F="";}else{if(F.__cnt>1&&F.__text!=null&&v.skipEmptyTextNodesForObj){if((v.stripWhitespaces&&F.__text=="")||(F.__text.trim()=="")){delete F.__text;}}}}delete F.__cnt;if(v.enableToStringFunc&&(F.__text!=null||F.__cdata!=null)){F.toString=function(){return(this.__text!=null?this.__text:"")+(this.__cdata!=null?this.__cdata:"");};}return F;}else{if(z.nodeType==g.TEXT_NODE||z.nodeType==g.CDATA_SECTION_NODE){return z.nodeValue;}}}}function m(E,B,D,y){var A="<"+((E!=null&&E.__prefix!=null)?(E.__prefix+":"):"")+B;if(D!=null){for(var C=0;C<D.length;C++){var z=D[C];var x=E[z];if(v.escapeMode){x=p(x);}A+=" "+z.substr(v.attributePrefix.length)+"='"+x+"'";}}if(!y){A+=">";}else{A+="/>";}return A;}function i(y,x){return"</"+(y.__prefix!=null?(y.__prefix+":"):"")+x+">";}function s(y,x){return y.indexOf(x,y.length-x.length)!==-1;}function u(y,x){if((v.arrayAccessForm=="property"&&s(x.toString(),("_asArray")))||x.toString().indexOf(v.attributePrefix)==0||x.toString().indexOf("__")==0||(y[x] instanceof Function)){return true;}else{return false;}}function k(z){var y=0;if(z instanceof Object){for(var x in z){if(u(z,x)){continue;}y++;}}return y;}function b(z){var y=[];if(z instanceof Object){for(var x in z){if(x.toString().indexOf("__")==-1&&x.toString().indexOf(v.attributePrefix)==0){y.push(x);}}}return y;}function f(y){var x="";if(y.__cdata!=null){x+="<![CDATA["+y.__cdata+"]]>";}if(y.__text!=null){if(v.escapeMode){x+=p(y.__text);}else{x+=y.__text;}}return x;}function c(y){var x="";if(y instanceof Object){x+=f(y);}else{if(y!=null){if(v.escapeMode){x+=p(y);}else{x+=y;}}}return x;}function e(z,B,A){var x="";if(z.length==0){x+=m(z,B,A,true);}else{for(var y=0;y<z.length;y++){x+=m(z[y],B,b(z[y]),false);x+=d(z[y]);x+=i(z[y],B);}}return x;}function d(D){var x="";var B=k(D);if(B>0){for(var A in D){if(u(D,A)){continue;}var z=D[A];var C=b(z);if(z==null||z==undefined){x+=m(z,A,C,true);}else{if(z instanceof Object){if(z instanceof Array){x+=e(z,A,C);}else{if(z instanceof Date){x+=m(z,A,C,false);x+=z.toISOString();x+=i(z,A);}else{var y=k(z);if(y>0||z.__text!=null||z.__cdata!=null){x+=m(z,A,C,false);x+=d(z);x+=i(z,A);}else{x+=m(z,A,C,true);}}}}else{x+=m(z,A,C,false);x+=c(z);x+=i(z,A);}}}}x+=c(D);return x;}this.parseXmlString=function(z){var B=window.ActiveXObject||"ActiveXObject" in window;if(z===undefined){return null;}var A;if(window.DOMParser){var C=new window.DOMParser();var x=null;if(!B){try{x=C.parseFromString("INVALID","text/xml").childNodes[0].namespaceURI;}catch(y){x=null;}}try{A=C.parseFromString(z,"text/xml");if(x!=null&&A.getElementsByTagNameNS(x,"parsererror").length>0){A=null;}}catch(y){A=null;}}else{if(z.indexOf("<?")==0){z=z.substr(z.indexOf("?>")+2);}A=new ActiveXObject("Microsoft.XMLDOM");A.async="false";A.loadXML(z);}return A;};this.asArray=function(x){if(x instanceof Array){return x;}else{return[x];}};this.toXmlDateTime=function(x){if(x instanceof Date){return x.toISOString();}else{if(typeof(x)==="number"){return new Date(x).toISOString();}else{return null;}}};this.asDateTime=function(x){if(typeof(x)=="string"){return a(x);}else{return x;}};this.xml2json=function(x){return w(x);};this.xml_str2json=function(x){var y=this.parseXmlString(x);if(y!=null){return this.xml2json(y);}else{return null;}};this.json2xml_str=function(x){return d(x);};this.json2xml=function(y){var x=this.json2xml_str(y);return this.parseXmlString(x);};this.getVersion=function(){return q;};}

//Reverses the order of arrays to adjust for XMl conversion process
function reverseArrays(target) {
	if(target) {
		for(var property in target) {
            if(property!=target) {
                reverseArrays(property);
                if (property instanceof Array) {
                    property.reverse();
                }
            }
		}
	}
}

//Removes elements with blank values
function stripBlanks(target) {
	if(target) {
        for(var property in target) {
            if(target.hasOwnProperty(property)) {
                var value = target[property];
//				console.log("Property:" + property);
//				if(property == "organization" || property == "organizations") {
//					console.log("BRAVO 1");
//				}

                if(value instanceof Object) {
                    stripBlanks(value);
                    if(Object.getOwnPropertyNames(value) .length == 0) {
                        delete target[property];
                    }
                }

                if(value instanceof Array) {
                    if(value.length == 0) {
//						console.log("Zero length:" + property);
                        delete target[property];
                    } else {
                        for (var i = 0; i < value.length; i++) {
							if(value[i] == undefined) {
								delete target[property];
							} else {
								stripBlanks(value[i]);
							}
                        }
					}
                }

                if (value instanceof Date) {
                    var day = ("0" + value.getDate()).slice(-2);
                    var month = ("0" + (value.getMonth() + 1)).slice(-2);
                    var year = value.getFullYear();
                    target[property] = year + "-" + month + "-" + day;
                }

                if(value == undefined || value == null || value === "") {
//					console.log("Undefined:" + property);
                    delete target[property];
                }
            }
		}
	}
}

// JQuery validation function.
// Validate that at least field in a group is required.
function validateGroup(groupClassName, errorMessage) {

	$("." + groupClassName).each(function () {	
        $(this).rules('add', {
            require_from_group: [1, "." + groupClassName],
            messages: {
                require_from_group: errorMessage
            }        	
        });
    });
}

//JQuery validation function.
//Validate the case number: must be mandatory if the report type is "Update", and must be in the format of 
//YYYY-xxxxxx, ex. 2014-000001.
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

//Format window.alert pop up box
window.alert= function (msg) {
	createCustomAlert(msg);		
    return msg;
};

//Format window.confirm pop up box
window.confirm= function (msg) {
	createCustomConfirm(msg);	 
    return msg;
};

function createCustomAlert(txt) {
	d = document;
	var TITLE="MESSAGE  ";
	var BUTTON_TEXT_NO = "okay";	
	if(d.getElementById("dialoxBox")) return;

	mObj = d.getElementsByTagName("body")[0].appendChild(d.createElement("div"));
	mObj.id = "dialoxBox";
	mObj.style.height = d.documentElement.scrollHeight + "px";
	alertObj = mObj.appendChild(d.createElement("div"));
	alertObj.id = "boxMsg";
	if(d.all && !window.opera) alertObj.style.top = document.documentElement.scrollTop + "px";
	alertObj.style.left = (d.documentElement.scrollWidth - alertObj.offsetWidth)/2 + "px";
	alertObj.style.visiblity="visible";
	h1 = alertObj.appendChild(d.createElement("h1"));
	h1.appendChild(d.createTextNode(TITLE));
	msg = alertObj.appendChild(d.createElement("p"));	
	msg.innerHTML = txt;
	btn = alertObj.appendChild(d.createElement("a"));
	btn.id = "noBtn";
	btn.appendChild(d.createTextNode(BUTTON_TEXT_NO));
	btn.href = "#";
	btn.focus();
	btn.onclick = function() { removeCustomAlert(); return false};
	alertObj.style.display = "block";
};

function createCustomConfirm(txt) {
	var language = $( "html" ).attr("lang");
	var BUTTON_TEXT_NO;
	var BUTTON_TEXT_YES;
	var TITLE;
	
		if(language=='en')
		{
			BUTTON_TEXT_YES="yes";	
			BUTTON_TEXT_NO="no";
			TITLE="MESSAGE";
		}
		else if(language=='fr')
		{
			TITLE="MESSAGE";
			BUTTON_TEXT_YES="oui";	
			BUTTON_TEXT_NO="non";
		}
d = document;

if(d.getElementById("dialoxBox")) return;

mObj = d.getElementsByTagName("body")[0].appendChild(d.createElement("div"));
mObj.id = "dialoxBox";
mObj.style.height = d.documentElement.scrollHeight + "px";
alertObj = mObj.appendChild(d.createElement("div"));
alertObj.id = "boxMsg";
if(d.all && !window.opera) alertObj.style.top = document.documentElement.scrollTop + "px";
alertObj.style.left = (d.documentElement.scrollWidth - alertObj.offsetWidth)/2 + "px";
alertObj.style.visiblity="visible";
h1 = alertObj.appendChild(d.createElement("h1"));
h1.appendChild(d.createTextNode(TITLE));
msg = alertObj.appendChild(d.createElement("p"));	
msg.innerHTML = txt;
btn = alertObj.appendChild(d.createElement("a"));
btn.id = "yesBtn";
btn.appendChild(d.createTextNode(BUTTON_TEXT_YES));
btn.href = "#";
btn.focus();
//Important to close 
btn.onclick = function() { removeCustomAlert();};
btn = alertObj.appendChild(d.createElement("a"));
btn.id = "noBtn";
btn.appendChild(d.createTextNode(BUTTON_TEXT_NO));
btn.href = "#";
btn.focus();
btn.onclick = function() {removeCustomAlert();return false}; 
alertObj.style.display = "block";
};

function removeCustomAlert() {
	document.getElementsByTagName("body")[0].removeChild(document.getElementById("dialoxBox")); 
};

function getArbitraryProperty(target, propertyName) {
    var buffer = target;
    for(var nameId in propertyName) {
        buffer = buffer[propertyName[nameId]];
    }
    return buffer;
}

function utf8_to_b64(str) {
    return window.btoa(unescape(encodeURIComponent(str)));
}

function b64_to_utf8(str) {
    return decodeURIComponent(escape(window.atob(str)));
}
