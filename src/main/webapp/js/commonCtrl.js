angular.module('commonCtrl', ['monospaced.elastic']); 

//This method is for Firefox and Chrome
angular.module('commonCtrl').directive('clickDefaultDocumentSection', [

	function() {
    return {
   	 retrict:'A',
      link: function($scope, $ele,$attr) {
 	  var confirmClicktxt = $attr.clickDefaultDocumentSection;
	        var arr=[];
	     	 arr=confirmClicktxt.split("::");      
	        var href=arr[0];
	        var filename=arr[1];
	        var index=arr[2];
	      var downloadLink= $scope.saveAndOrShowDoc(href,filename);
	       $attr.$set('href',downloadLink);
      }
};
}
]);
//THis method is only for IE browsers
angular.module('commonCtrl').directive('preventRightClickDefaultSaveReport', [

                                    function() {
                                        return {
                                            restrict: 'A',
                                            link: function($scope, $ele) {
                                            	 $ele.bind('keypress', function(e) {
                                         			if(e.keyCode==13){
                                         				  e.preventDefault();
                                                          $scope.formDataChangeIEBrowserOnly();
                                         			}
                                            	 });	
                                            	 $ele.bind('mousedown', function(e){
                                            		  e.preventDefault();
                                                      $scope.formDataChangeIEBrowserOnly();
                                          		  });
                                                $ele.bind("contextmenu", function(e) {
                                                    e.preventDefault();
                                                   $scope.formDataChangeIEBrowserOnly();
                                                });                                                
                                            }
                                        };
                                    }
                                ]);
//This method is only for IE browsers
angular.module('commonCtrl').directive('preventRightClickDefaultDocumentSection', [
       function() {
         return {
        	 retrict:'A',
           link: function($scope, $ele,$attr) {
        	   $ele.bind('keypress', function(e) {
        			if(e.keyCode==13){
        				var isShow=true;
        				  e.preventDefault();
                          var confirmClicktxt = $attr.preventRightClickDefaultDocumentSection;
                          var arr=[];
                       	   arr=confirmClicktxt.split("::");                                                                                           
                          var href=arr[0];
                          var filename=arr[1];
                           $scope.saveAndOrShowDocIEBrowser(href,filename,isShow);
        			}
        	   });
        	   $ele.bind('mousedown', function(e){
        		   var isShow=true;
        		   e.preventDefault();
       var confirmClicktxt = $attr.preventRightClickDefaultDocumentSection;
                   var arr=[];
                	   arr=confirmClicktxt.split("::");                                                                                           
                   var href=arr[0];
                   var filename=arr[1];

               	
                    $scope.saveAndOrShowDocIEBrowser(href,filename,isShow);
        		  });

            $ele.bind("contextmenu", function(e) {                                                                                        	 
            	var isShow=true;
             e.preventDefault();
             var confirmClicktxt = $attr.preventRightClickDefaultDocumentSection;
             var arr=[];
          	 arr=confirmClicktxt.split("::");      
             var href=arr[0];
             var filename=arr[1];
              $scope.saveAndOrShowDocIEBrowser(href,filename,isShow);
              });
           }
 };
 }
 ]);

angular.module('commonCtrl').directive('onFinishRenderDocuments', function ($timeout) {
    return {
    	restrict: 'A',
    	link: function (scope, element, attr) {
    		if (scope.$last === true) {
    			$timeout(function () {
    				scope.$emit('ngRepeatFinishedDocuments', [scope.$index]);
    			});
    		}
    	}
    }
});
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
	        		var currentElement = document.getElementById(element.attr("id"));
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
	controller: function($scope) 
	{
		var language = $("html").attr("lang");
		if(language=="en")
		{
			$scope.formTitle="Consumer Product Incident Report - Form for Industry";
			$scope.submitTitleInsertVal="How to submit your Incident Report for Industry - Section 10";
			$scope.sectionNumber="- Section 11";
			$scope.uploadSideBtnMsg="Incident Report for Industry";
			$scope.howToViewFormHeader="Viewing or editing a previously saved Incident Report for Industry";
			$scope.howToSaveFormHeader="Saving your Incident Report for Industry information";
			$scope.saveViewMainTitle1="How to save your Incident Report for Industry - Section 11";
			$scope.saveViewMainTitle2="How to view/edit your previous Incident Report for Industry - Section 12";
			$scope.howToViewFormMsg1='From a blank form webpage (use F5/refresh to clear current form and refresh the page).';
			$scope.howToViewFormMsg7='Ensure the online form is empty (does not contain information from another Incident Report for Industry) BEFORE you upload your information file.';
			$scope.howToViewFormMsg8='In order for others to view OR edit the content of your Incident Report for Industry, they must first find the online form on the Health Canada Website, view it on their browser, then upload the information file you forwarded to them.';
			$scope.formIdentifierVal="CPS-SPC-0003.08";
			$scope.lstSubmitOption=$scope.lstSubmitOptions;
			$scope.lstDocumentTypes=$scope.lstDocumentTypes;
			$scope.DocumentsTitle="Documents and pictures - Section 8";
			$scope.DocumentsSubText="Add any additional information you wish to include in the Incident Report.";
			//$scope.howToSaveFormMsg5="Save AFTER the Case Number and Submission Number are provided. Rename your file to include the Case Number and Submission Number.";
			$scope.howToSubmitSectionBulletMsg3="You will see a pop up displaying a confirmation that your submission was successful along with the assigned Case Number and Submission Number.";
			$scope.howToSubmitSectionBulletMsg4="Save the information entered on the online form on your computer once the Case Number and Submission Number are provided.  See section on 'How to save' for more details.";
			$scope.alertMsg1 = "Confirmation: The " + $scope.uploadSideBtnMsg + " information was uploaded onto the online form.";
		    $scope.alertMsg2 = "Warning: Unable to read the file selected for one of the following reasons:<br> • The file selected might be damaged<br> • You selected an Information file that is not an " + $scope.uploadSideBtnMsg + ". Please ensure the file selected is for online form with following Form Titles ";
		    $scope.alertMsg2_post = "";
		    $scope.alertMsg3 = 'Warning: You clicked on "Upload Information". An ' + $scope.uploadSideBtnMsg + ' Information file must be selected before you attempt to upload one. <br><br>Please select a file using the "Browse" button.';
		    $scope.title="Title";
			$scope.howToSaveFormMsgMain2='We also recommend that you save a readable copy of your form (e.g. "Print to PDF" from the webpage) should you wish to share the ' + formList['CPS-SPC-0003.08'].formName + ' with third parties.';

		}
		else if(language=="fr")
		{
			$scope.formTitle="Rapport d'incident concernant un produit de consommation - Formulaire à l'intention de l'industrie";
			$scope.submitTitleInsertVal="Comment soumettre votre Rapport d'incident pour l'industrie - Section 10";
			$scope.sectionNumber="- Section 11";
			$scope.uploadSideBtnMsg="Rapport d'incident pour l'industrie";
			$scope.howToViewFormHeader="Consulter ou modifier les renseignements d'un Rapport d'incident pour l'industrie préalablement sauvegardé";
			$scope.howToSaveFormHeader="Sauvegarder les renseignements de votre Rapport d'incident pour l'industrie";
			$scope.saveViewMainTitle1='Comment sauvegarder votre Rapport d\'incident pour l\'industrie - Section 11';
			$scope.saveViewMainTitle2='Comment consulter ou modifier un Rapport d\'incident pour l\'industrie préalablement sauvegardé - Section 12';
			$scope.howToViewFormMsg1='À partir d\'un formulaire vierge de la page Web (tapez F5 ou Actualiser pour vider le formulaire et rafraîchir la page).';
			$scope.howToViewFormMsg7=' Assurez-vous que le formulaire en ligne soit vide (ne contienne pas de renseignements d\'un autre Rapport d\'incident) AVANT de télécharger les renseignements.';
			$scope.howToViewFormMsg8=' Pour permettre à d\'autre de consulter ou modifier le contenu de votre Rapport d\'incident pour l\'industrie, ils doivent d\'abord trouver le formulaire en ligne sur le site Web de Santé Canada, puis le visionnez dans leur navigateur, et enfin télécharger le fichier que vous leur avez fait parvenir.';
			$scope.formIdentifierVal="CPS-SPC-0004.08";
			$scope.lstSubmitOption=$scope.lstSubmitOptionsF;
			$scope.lstDocumentTypes=$scope.lstDocumentTypesF;
			$scope.DocumentsTitle="Documents et images - Section 8";
			$scope.DocumentsSubText="Ajouter toute information supplémentaire que vous désirez joindre au Rapport d'incident.";
		//	$scope.howToSaveFormMsg5="Sauvegardez APRÈS avoir reçu le Numéro de cas et le Numéro de soumission. Renommez votre fichier pour y inclure le Numéro de cas et le Numéro de soumission.";
			$scope.howToSubmitSectionBulletMsg3="Une fois le formulaire soumis avec succès, une fenêtre contextuelle s\'ouvrira et elle affichera la confirmation d\'envoi de la soumission ainsi que le Numéro de cas et le Numéro de soumission.";
			$scope.howToSubmitSectionBulletMsg4="Sauvegardez les renseignements de votre formulaire en ligne lorsque le Numéro de cas et le Numéro de soumission sont présents sur le formulaire. Veuillez consulter la section « Comment sauvegarder » pour de plus amples détails.";
			$scope.alertMsg1 = "Confirmation : Les renseignements du " + $scope.uploadSideBtnMsg + " ont été téléchargées dans le formulaire en ligne.";
		  	$scope.alertMsg2 = "Avertissement : Le fichier choisi ne peut être lu pour les raisons suivantes :<br>  • Le fichier est peut être endommagé <br> • Vous avez sélectionné un fichier de renseignement qui n'est pas un " + $scope.uploadSideBtnMsg + ". Veuillez vous assurer que le fichier sélectionné est pour le formulaire en ligne soit ";
		    $scope.alertMsg2_post = "";
		    $scope.alertMsg3 = "Avertissement : Vous avez cliqué sur « Télécharger les renseignements ». Un fichier de renseignements pour un "+ $scope.uploadSideBtnMsg + " doit être choisi avant que vous essayez d'en télécharger un dans le formulaire en ligne." +
		     		"<br><br>Veuillez choisir un fichier à l'aide du bouton « Parcourir »";
		    $scope.title="Titre";
			$scope.howToSaveFormMsgMain2='Nous vous recommandons également d’enregistrer une copie lisible de votre formulaire (p. ex. « Imprimer au format PDF » à partir de la page Web) si vous souhaitez partager votre ' + formList['CPS-SPC-0004.08'].formName + ' avec des tiers.';
		}
	}
}
});

//This directive is used to replace text in the document, import/export and submit sections
//for those that are not cmmon and are specific to a form
angular.module('commonCtrl').directive('setTextConsum', function (commonCtrlMessages) {
return {
	restrict: 'A',
	controller: function($scope) 
	{
		var language = $("html").attr("lang");
		if(language=="en")
		{
			$scope.formTitle="Cosmetic or Consumer Product Incident Report - Form for Consumer";
			$scope.submitTitleInsertVal="How to submit your Incident Report for Consumer - Section 9";
			$scope.sectionNumber="- Section 9";
			$scope.uploadSideBtnMsg="Incident Report for Consumer";
			$scope.howToViewFormHeader="Viewing or editing a previously saved Incident Report for Consumer";
			$scope.howToSaveFormHeader="Saving your Incident Report for Consumer information";
			//$scope.saveViewMainTitle1='How to save your Incident Report for Consumer or edit a previously saved Incident Report for Consumer - Section 10';
			$scope.saveViewMainTitle1="How to save your Incident Report for Consumer - Section 10";
			$scope.saveViewMainTitle2="How to view/edit your previous Incident Report for Consumer - Section 11";
			
			$scope.howToViewFormMsg1='From a blank form webpage (use F5/refresh to clear current form and refresh the page).';
			$scope.howToViewFormMsg7='Ensure the online form is empty (does not contain information from another Incident Report for Consumer) BEFORE you upload your information file.';
			$scope.howToViewFormMsg8='In order for others to view OR edit the content of your Incident Report for Consumer, they must first find the online form on the Health Canada Website, view it on their browser, then upload the information file you forwarded to them.';
			$scope.formIdentifierVal="CPS-SPC-0001.08";
			$scope.lstSubmitOption=$scope.lstSubmitOptions;
			$scope.lstDocumentTypes=$scope.lstDocumentTypes;
			$scope.DocumentsTitle="Documents and pictures - Section 7";
			$scope.DocumentsSubText="Add any additional information you wish to include in the Incident Report.";
		//	$scope.howToSaveFormMsg5="Save AFTER the Case Number and Submission Number are provided. Rename your file to include the Case Number and Submission Number.";
			$scope.howToSubmitSectionBulletMsg3="You will see a pop up displaying a confirmation that your submission was successful along with the assigned Case Number and Submission Number.";
			$scope.howToSubmitSectionBulletMsg4="Save the information entered on the online form on your computer once the Case Number and Submission Number are provided.  See section on 'How to save' for more details.";
			$scope.alertMsg1 = "Confirmation: The " + $scope.uploadSideBtnMsg + " information was uploaded onto the online form.";
		    $scope.alertMsg2 = "Warning: Unable to read the file selected for one of the following reasons:<br> • The file selected might be damaged<br> • You selected an Information file that is not an " + $scope.uploadSideBtnMsg + ". Please ensure the file selected is for online form with following Form Titles ";
		    $scope.alertMsg2_post = "";
		    $scope.alertMsg3 = 'Warning: You clicked on "Upload Information". An ' + $scope.uploadSideBtnMsg + ' Information file must be selected before you attempt to upload one. <br><br>Please select a file using the "Browse" button.';
		    $scope.title="Title";
			$scope.howToSaveFormMsgMain2='We also recommend that you save a readable copy of your form (e.g. "Print to PDF" from the webpage) should you wish to share the ' + formList['CPS-SPC-0001.08'].formName + ' with third parties.';
		}
		else if(language=="fr")
		{
			$scope.formTitle="Rapport d'incident concernant un produit de consommation ou un produit cosmétique - Formulaire à l'intention des consommateurs";
			$scope.submitTitleInsertVal="Comment soumettre votre Rapport d\'incident pour consommateur - Section 9";
			$scope.sectionNumber="- Section 9";
			$scope.uploadSideBtnMsg="Rapport d\'incident pour consommateur";
			$scope.howToViewFormHeader="Consulter ou modifier les renseignements d'un Rapport d\'incident pour consommateur préalablement sauvegardé";
			$scope.howToSaveFormHeader="Sauvegarder les renseignements de votre Rapport d'incident pour consommateur";
			$scope.saveViewMainTitle1='Comment sauvegarder votre Rapport d\'incident pour consommateur - Section 10';
			$scope.saveViewMainTitle2='Comment consulter ou modifier un Rapport d\'incident pour consommateur préalablement sauvegardé - Section 11';
			$scope.howToViewFormMsg1='À partir d\'un formulaire vierge de la page Web (tapez F5 ou Actualiser pour vider le formulaire et rafraîchir la page).';
			$scope.howToViewFormMsg7=' Assurez-vous que le formulaire en ligne soit vide (ne contienne pas de renseignements d\'un autre Rapport d\'incident pour consommateur) AVANT de télécharger les renseignements.';
			$scope.howToViewFormMsg8=' Pour permettre à d\'autre de consulter ou modifier le contenu de votre Rapport d\'incident pour consommateur, ils doivent d\'abord trouver le formulaire en ligne sur le site Web de Santé Canada, puis le visionnez dans leur navigateur, et enfin télécharger le fichier que vous leur avez fait parvenir.';
			$scope.formIdentifierVal="CPS-SPC-0002.08";
			$scope.lstSubmitOption=$scope.lstSubmitOptionsF;
			$scope.lstDocumentTypes=$scope.lstDocumentTypesF;
			$scope.DocumentsTitle="Documents et images - Section 7";
			$scope.DocumentsSubText="Ajouter toute information supplémentaire que vous désirez joindre au Rapport d'incident.";
		//	$scope.howToSaveFormMsg5="Sauvegardez APRÈS avoir reçu le Numéro de cas et le Numéro de soumission. Renommez votre fichier pour y inclure le Numéro de cas et le Numéro de soumission.";
			$scope.howToSubmitSectionBulletMsg3="Une fois le formulaire soumis avec succès, une fenêtre contextuelle s\'ouvrira et elle affichera la confirmation d\'envoi de la soumission ainsi que le Numéro de cas et le Numéro de soumission.";
			$scope.howToSubmitSectionBulletMsg4="Sauvegardez les renseignements de votre formulaire en ligne lorsque le Numéro de cas et le Numéro de soumission sont présents sur le formulaire. Veuillez consulter la section « Comment sauvegarder » pour de plus amples détails.";
			$scope.alertMsg1 = "Confirmation : Les renseignements du " + $scope.uploadSideBtnMsg + " ont été téléchargées dans le formulaire en ligne.";
		  	$scope.alertMsg2 = "Avertissement : Le fichier choisi ne peut être lu pour les raisons suivantes :<br>  • Le fichier est peut être endommagé <br> • Vous avez sélectionné un fichier de renseignement qui n'est pas un " + $scope.uploadSideBtnMsg + ". Veuillez vous assurer que le fichier sélectionné est pour le formulaire en ligne soit "
		    $scope.alertMsg2_post = "";
		    $scope.alertMsg3 = "Avertissement : Vous avez cliqué sur « Télécharger les renseignements ». Un fichier de renseignements pour un "+ $scope.uploadSideBtnMsg + " doit être choisi avant que vous essayez d'en télécharger un dans le formulaire en ligne." +
		     		"<br><br>Veuillez choisir un fichier à l'aide du bouton « Parcourir »";
		    $scope.title="Titre";
			$scope.howToSaveFormMsgMain2='Nous vous recommandons également d’enregistrer une copie lisible de votre formulaire (p. ex. « Imprimer au format PDF » à partir de la page Web) si vous souhaitez partager votre ' + formList['CPS-SPC-0002.08'].formName + ' avec des tiers.';
		}
	}
}
});
angular.module('commonCtrl').directive('setTextConsumProd', function (commonCtrlMessages) {
return {
	restrict: 'A',
	controller: function($scope) 
	{
		var language = $("html").attr("lang");
		if(language=="en")
		{
			$scope.formTitle="PRODigy Form Phase I English";
			$scope.submitTitleInsertVal="How to submit your Incident Report for Consumer"; //prodigy
			$scope.sectionNumber="- Section 9";
			$scope.uploadSideBtnMsg="Incident Report for Consumer";
			$scope.howToViewFormHeader="Viewing or editing a previously saved Incident Report for Consumer";
			$scope.howToSaveFormHeader="Saving your Incident Report for Consumer information";
			//$scope.saveViewMainTitle1='How to save your Incident Report for Consumer or edit a previously saved Incident Report for Consumer - Section 10';
			$scope.saveViewMainTitle1="Save a copy of your report";
			$scope.saveViewMainTitle2="How to view/edit your previous Incident Report for Consumer"; //prodigy
			
			$scope.howToViewFormMsg1='From a blank form webpage (use F5/refresh to clear current form and refresh the page).';
			$scope.howToViewFormMsg7='Ensure the online form is empty (does not contain information from another Incident Report for Consumer) BEFORE you upload your information file.';
			$scope.howToViewFormMsg8='In order for others to view OR edit the content of your Incident Report for Consumer, they must first find the online form on the Health Canada Website, view it on their browser, then upload the information file you forwarded to them.';
			$scope.formIdentifierVal="CPS-SPC-0003.08.B";
			$scope.lstSubmitOption=$scope.lstSubmitOptions;
			$scope.lstDocumentTypes=$scope.lstDocumentTypes;
			$scope.DocumentsTitle="Upload documents and photos";
			$scope.DocumentsSubText="More information, like photos of the incident or the product’s packaging, can help us identify the product and process your report."; //PRODigy
		    //$scope.howToSaveFormMsg5="Save AFTER the Case Number and Submission Number are provided. Rename your file to include the Case Number and Submission Number.";
			$scope.howToSubmitSectionBulletMsg3="You will see a pop up displaying a confirmation that your submission was successful along with the assigned Case Number and Submission Number.";
			$scope.howToSubmitSectionBulletMsg4="Save the information entered on the online form on your computer once the Case Number and Submission Number are provided.  See section on 'How to save' for more details.";
			$scope.alertMsg1 = "Confirmation: The " + $scope.uploadSideBtnMsg + " information was uploaded onto the online form.";
		    $scope.alertMsg2 = "Warning: Unable to read the file selected for one of the following reasons:<br> • The file selected might be damaged<br> • You selected an Information file that is not an " + $scope.uploadSideBtnMsg + ". Please ensure the file selected is for online form with Form Identifier " +  $scope.formIdentifierVal + ".";
		    $scope.alertMsg2_post = "";
		    $scope.alertMsg3 = 'Warning: You clicked on "Upload Information". An ' + $scope.uploadSideBtnMsg + ' Information file must be selected before you attempt to upload one. <br><br>Please select a file using the "Browse" button.';
		    $scope.title="Title";
		    $scope.documentInstructions = "Uploaded files must not be larger than 70Mb. We do not accept some file formats, such as .zip and .exe. If you cannot to upload a file, please complete the form and e-mail us your files. Be sure to include the case or submission number. E-mail:";
		}
		else if(language=="fr")
		{
			$scope.formTitle="Rapport d'incident concernant un produit de consommation ou un produit cosmétique - Formulaire à l'intention des consommateurs";
			$scope.submitTitleInsertVal="Comment soumettre votre Rapport d\'incident pour consommateur - Section 9";
			$scope.sectionNumber="- Section 9";
			$scope.uploadSideBtnMsg="Rapport d\'incident pour consommateur";
			$scope.howToViewFormHeader="Consulter ou modifier les renseignements d'un Rapport d\'incident pour consommateur préalablement sauvegardé";
			$scope.howToSaveFormHeader="Sauvegarder les renseignements de votre Rapport d'incident pour consommateur";
			$scope.saveViewMainTitle1='Comment sauvegarder votre Rapport d\'incident pour consommateur - Section 10';
			$scope.saveViewMainTitle2='Comment consulter ou modifier un Rapport d\'incident pour consommateur préalablement sauvegardé - Section 11';
			$scope.howToViewFormMsg1='À partir d\'un formulaire vierge de la page Web (tapez F5 ou Actualiser pour vider le formulaire et rafraîchir la page).';
			$scope.howToViewFormMsg7=' Assurez-vous que le formulaire en ligne soit vide (ne contienne pas de renseignements d\'un autre Rapport d\'incident pour consommateur) AVANT de télécharger les renseignements.';
			$scope.howToViewFormMsg8=' Pour permettre à d\'autre de consulter ou modifier le contenu de votre Rapport d\'incident pour consommateur, ils doivent d\'abord trouver le formulaire en ligne sur le site Web de Santé Canada, puis le visionnez dans leur navigateur, et enfin télécharger le fichier que vous leur avez fait parvenir.';
			$scope.formIdentifierVal="CPS-SPC-0004.08.B";
			$scope.lstSubmitOption=$scope.lstSubmitOptionsF;
			$scope.lstDocumentTypes=$scope.lstDocumentTypesF;
			$scope.DocumentsTitle="Documents et images - Section 7";
			$scope.DocumentsSubText="Ajouter toute information supplémentaire que vous désirez joindre au Rapport d'incident.";
		//	$scope.howToSaveFormMsg5="Sauvegardez APRÈS avoir reçu le Numéro de cas et le Numéro de soumission. Renommez votre fichier pour y inclure le Numéro de cas et le Numéro de soumission.";
			$scope.howToSubmitSectionBulletMsg3="Une fois le formulaire soumis avec succès, une fenêtre contextuelle s\'ouvrira et elle affichera la confirmation d\'envoi de la soumission ainsi que le Numéro de cas et le Numéro de soumission.";
			$scope.howToSubmitSectionBulletMsg4="Sauvegardez les renseignements de votre formulaire en ligne lorsque le Numéro de cas et le Numéro de soumission sont présents sur le formulaire. Veuillez consulter la section « Comment sauvegarder » pour de plus amples détails.";
			$scope.alertMsg1 = "Confirmation : Les renseignements du " + $scope.uploadSideBtnMsg + " ont été téléchargées dans le formulaire en ligne.";
		  	$scope.alertMsg2 = "Avertissement : Le fichier choisi ne peut être lu pour les raisons suivantes :<br>  • Le fichier est peut être endommagé <br> •  Vous avez sélectionné un fichier de renseignements qui n'est pas un pour un " + $scope.uploadSideBtnMsg + ". Veuillez-vous assurez que le fichier porte le Numéro de formulaire "+  $scope.formIdentifierVal+ ".";
		    $scope.alertMsg2_post = "";
		    $scope.alertMsg3 = "Avertissement : Vous avez cliqué sur « Télécharger les renseignements ». Un fichier de renseignements pour un "+ $scope.uploadSideBtnMsg + " doit être choisi avant que vous essayez d'en télécharger un dans le formulaire en ligne." +
		     		"<br><br>Veuillez choisir un fichier à l'aide du bouton « Parcourir »";
		    $scope.title="Titre";
		    $scope.documentInstructions = "Les fichiers téléchargés ne doivent pas dépasser 70 Mo. Nous n'acceptons pas certains formats de fichiers, tels que .zip et .exe. Si vous ne parvenez pas à télécharger un fichier, veuillez remplir le formulaire et envoyez-nous vos fichiers par courriel. N'oubliez pas d'inclure le numéro de dossier ou de soumission. Courriel:"
		}
	}
}
});

//This directive is used to replace text in the document, import/export and submit sections
//for those that are not common and are specific to a form
angular.module('commonCtrl').directive('setTextTrans', function (commonCtrlMessages) {
return {
	restrict: 'A',
	controller: function($scope) 
	{
		var language = $("html").attr("lang");
		
		if(language=="en")
		{
			$scope.formTitle="Form for Submitting Additional Documents to Health Canada";
			$scope.submitTitleInsertVal="How to Submit the Transport Form - Section 4";
			$scope.sectionNumber="- Section 4";
			$scope.uploadSideBtnMsg="Transport Form for Submitting Additional Documents to Health Canada";
			$scope.howToViewFormHeader="Viewing or Editing a Saved Transport Form";
			$scope.howToSaveFormHeader="Saving the Transport Form";
			//$scope.saveViewMainTitle1='How to save your Form for Submitting Additional Documents or edit a previously saved Form for Submitting Additional Documents - Section 5';
			$scope.saveViewMainTitle1="How to Save the Transport Form - Section 5";
			$scope.saveViewMainTitle2="How to View/Edit a Saved Transport Form - Section 6";
			$scope.howToViewFormMsg1='Open a blank form webpage (use F5/refresh to clear current form and refresh the page).';
			$scope.howToViewFormMsg7='Ensure the online form is empty (does not contain information from another Form for Submitting Additional Documents) BEFORE you upload your information file.';
			$scope.howToViewFormMsg8='In order for others to view OR edit the content of your Form for Submitting Additional Documents, they must first find the online form on the Health Canada Website, view it on their browser, then upload the information file you forwarded to them.';
			$scope.formIdentifierVal="HCT-TSC-0001.08";
			$scope.lstSubmitOption=$scope.lstSubmitOptions;
			$scope.lstDocumentTypes=$scope.lstDocumentTypesTransport;
			$scope.lstDocumentTypesP=$scope.lstDocumentTypesProductSafety;
			$scope.lstDocumentTypesF=$scope.lstDocumentTypesFood;
			$scope.lstDocumentTypesHP=$scope.lstDocumentTypesHealthProducts;
			$scope.lstDocumentTypesWHMPPrimary=$scope.lstDocumentTypesHazardousProductsPrimary;
			$scope.lstDocumentTypesWHMPSecondaryClaim=$scope.lstDocumentTypesWHMBClaim;
			$scope.lstDocumentTypesWHMPSecondaryInspection=$scope.lstDocumentTypesWHMBInspection;
			$scope.documentTypeAssistText="To display the Document Type list ensure a Programme is selected first.";
			$scope.DocumentsTitle="Documents - Section 3";
			$scope.DocumentsSubText="Add required documents. At least one document is required. Consult the guide for the document title naming conventions.";
		//	$scope.howToSaveFormMsg5="Save AFTER the Case Number and Submission Number are provided. Rename your file to include the Case Number and Submission Number.";
			$scope.howToSubmitSectionBulletMsg3="You will see a pop-up displaying a confirmation that your submission was successful along with the assigned Case Number and Submission Number.";
			$scope.howToSubmitSectionBulletMsg4="Save the information entered on the form on your computer once the Case Number and Submission Number are provided. See Section 5 on 'How to save' for more details.";
			$scope.alertMsg1 = "Confirmation: The " + $scope.uploadSideBtnMsg + " information was uploaded onto the online form.";
		    $scope.alertMsg2 = "Warning: Unable to read the file selected for one of the following reasons:<br> • The file selected might be damaged<br> • You selected an Information file that is not a " + $scope.uploadSideBtnMsg + ". Please ensure the file selected is for online form with following Form Titles ";
		    $scope.alertMsg2_post = "";
		    $scope.alertMsg3 = 'Warning: You clicked on "Upload Information". A ' + $scope.uploadSideBtnMsg + ' Information file must be selected before you attempt to upload one. <br><br>Please select a file using the "Browse" button.';
		    $scope.title="Title";
		    $scope.documentAttachBullet1Trans='Select a Programme first.';
			$scope.documentAttachBullet2Trans='Click on the "Browse"/"Choose Files" button to select one or many documents.';
			$scope.documentAttachBullet3Trans='Select a document type from the drop-down list for each document.';
			$scope.documentAttachBullet4Trans='Give each document a title that appropriately describes its content.';
			$scope.howToSaveFormMsgMain2='We also recommend that you save a readable copy of your form (e.g. "Print to PDF" from the webpage) should you wish to share the ' + formList['HCT-TSC-0001.08'].formName + ' with third parties.';
		}
		else if(language=="fr")
		{
			$scope.formTitle="Formulaire pour soumettre des documents additionnels à Santé Canada";
			$scope.submitTitleInsertVal="Comment soumettre le formulaire pour soumettre des documents additionnels - Section 4";
			$scope.sectionNumber="- Section 4";
			$scope.uploadSideBtnMsg="Formulaire pour soumettre des documents additionnels à Santé Canada";
			$scope.howToViewFormHeader="Visionner ou modifier le formulaire pour soumettre des documents additionnels sauvegardé";
			$scope.howToSaveFormHeader="Sauvegarder le formulaire pour soumettre des documents additionnels";
			$scope.saveViewMainTitle1="Comment sauvegarder le formulaire pour soumettre des documents additionnels - Section 5";
			$scope.saveViewMainTitle2="Comment visionner/modifier le formulaire pour soumettre des documents additionnels sauvegardé - Section 6";
			$scope.howToViewFormMsg1='À partir d\'un formulaire vierge de la page Web (tapez F5 ou Actualiser pour vider le formulaire et rafraîchir la page).';
			$scope.howToViewFormMsg7=' Assurez-vous que le formulaire en ligne soit vide (ne contienne pas de renseignements d\'un autre Formulaire pour soumettre des documents additionnels) AVANT de télécharger les renseignements.';
			$scope.howToViewFormMsg8=' Pour permettre à d\'autre de consulter ou modifier le contenu de votre Formulaire pour soumettre des documents additionnels, ils doivent d\'abord trouver le formulaire en ligne sur le site Web de Santé Canada, puis le visionnez dans leur navigateur, et enfin télécharger le fichier que vous leur avez fait parvenir.';
			$scope.formIdentifierVal="HCT-TSC-0002.08";
			$scope.lstSubmitOption=$scope.lstSubmitOptionsF;
			$scope.lstDocumentTypes=$scope.lstDocumentTypesTransportF;
			$scope.lstDocumentTypesP=$scope.lstDocumentTypesProductSafetyF;
			$scope.lstDocumentTypesF=$scope.lstDocumentTypesFoodF;
			$scope.lstDocumentTypesHP=$scope.lstDocumentTypesHealthProductsF;
			$scope.lstDocumentTypesWHMPPrimary=$scope.lstDocumentTypesHazardousProductsPrimaryF;
			$scope.lstDocumentTypesWHMPSecondaryClaim=$scope.lstDocumentTypesWHMBClaimF;
			$scope.lstDocumentTypesWHMPSecondaryInspection=$scope.lstDocumentTypesWHMBInspectionF;
			$scope.documentTypeAssistText="Pour afficher la liste Type de document assurez-vous d'avoir sélectionné un Programme.";
			$scope.DocumentsTitle="Documents - Section 3";
			$scope.DocumentsSubText="Ajoutez les documents requis. Au moins un document est exigé. Pour de plus amples renseignements, veuillez consulter le document d’orientation.";
			//$scope.howToSaveFormMsg5="Sauvegardez APRÈS avoir reçu le Numéro de cas et le Numéro de soumission. Renommez votre fichier pour y inclure le Numéro de cas et le Numéro de soumission.";
			$scope.howToSubmitSectionBulletMsg3="Une fois le formulaire soumis avec succès, une fenêtre contextuelle s\'ouvrira et elle affichera la confirmation d\'envoi de la soumission ainsi que le Numéro de cas et le Numéro de soumission.";
			$scope.howToSubmitSectionBulletMsg4="Une fois que le Numéro de cas et le Numéro de soumission vous sont fournis, sauvegardez les renseignements de votre formulaire pour soumettre des documents additionnels en ligne sur votre ordinateur. Pour de plus amples détails, veuillez consulter la section 5 « Comment sauvegarder ».";
			$scope.alertMsg1 = "Confirmation : Les renseignements du " + $scope.uploadSideBtnMsg + " ont été téléchargées dans le formulaire en ligne.";
		  	$scope.alertMsg2 = "Avertissement : Le fichier choisi ne peut être lu pour les raisons suivantes :<br>  • Le fichier est peut être endommagé <br> • Vous avez sélectionné un fichier de renseignement qui n'est pas un " + $scope.uploadSideBtnMsg + ". Veuillez vous assurer que le fichier sélectionné est pour le formulaire en ligne soit ";
		    $scope.alertMsg2_post = "";
		    $scope.alertMsg3 = "Avertissement : Vous avez cliqué sur « Télécharger les renseignements ». Un fichier de renseignements pour un "+ $scope.uploadSideBtnMsg + " doit être choisi avant que vous essayez d'en télécharger un dans le formulaire en ligne." +
		     		"<br><br>Veuillez choisir un fichier à l'aide du bouton « Parcourir »";
		    $scope.title="Titre";
			$scope.documentAttachBullet1Trans='Sélectionnez d\'abord un programme.';
			$scope.documentAttachBullet2Trans='Cliquez sur le bouton « Parcourir » ou « Sélect. fichiers » pour sélectionner un ou plusieurs documents. ';
			$scope.documentAttachBullet3Trans='Pour chaque document, sélectionnez un type de document du menu déroulant.';
			$scope.documentAttachBullet4Trans='Donnez au document un titre qui décrit de façon approprié son contenu.';
			$scope.howToSaveFormMsgMain2='Nous vous recommandons également d’enregistrer une copie lisible de votre formulaire (p. ex. « Imprimer au format PDF » à partir de la page Web) si vous souhaitez partager votre ' + formList['HCT-TSC-0002.08'].formName + ' avec des tiers.';
		}
	}
}
});

//This directive is used to replace text in the document, import/export and submit sections
//for those that are not common and are specific to a form
angular.module('commonCtrl').directive('setTextEnq', function (commonCtrlMessages) {
	return {
		restrict: 'A',
		controller: function($scope) 
		{
			var language = $("html").attr("lang");

			if(language=="en")
			{
				$scope.formTitle="Enquiry Form";
				$scope.submitTitleInsertVal="How to submit your Enquiry - Section 5";
				$scope.sectionNumber="- Section 5";
				$scope.uploadSideBtnMsg="Enquiry Form";
				$scope.howToViewFormHeader="Viewing or editing a previously saved Enquiry Form";
				$scope.howToSaveFormHeader="Saving your Enquiry Form";
				//$scope.saveViewMainTitle1='How to save your Form for Submitting Additional Documents or edit a previously saved Form for Submitting Additional Documents - Section 5';
				$scope.saveViewMainTitle1="How to save your Enquiry Form - Section 6";
				$scope.saveViewMainTitle2="How to view/edit your previous Enquiry Form - Section 7";
				$scope.howToViewFormMsg1='From a blank form webpage (use F5/refresh to clear current form and refresh the page).';
				$scope.howToViewFormMsg7='Ensure the online form is empty (does not contain information from another Form for Submitting Additional Documents) BEFORE you upload your information file.';
				$scope.howToViewFormMsg8='In order for others to view OR edit the content of your Form for Submitting Additional Documents, they must first find the online form on the Health Canada Website, view it on their browser, then upload the information file you forwarded to them.';
				$scope.formIdentifierVal="HCE-ESC-0001.08";
				$scope.lstSubmitOption=$scope.lstSubmitOptions;
				$scope.lstDocumentTypes=$scope.lstDocumentTypesTransport;
				$scope.lstDocumentTypesP=$scope.lstDocumentTypesProductSafety;
				$scope.lstDocumentTypesF=$scope.lstDocumentTypesFood;
				$scope.lstDocumentTypesHP=$scope.lstDocumentTypesHealthProducts;
				$scope.lstDocumentTypesWHMP=$scope.lstDocumentTypesHazardousProducts;
				$scope.documentTypeAssistText="To display the Document Type list ensure a Programme is selected first.";
				$scope.DocumentsTitle="Documents and pictures - Section 4";
				$scope.DocumentsSubText="You may upload any additional supporting documentation or images related to your enquiry below, if applicable.";
				//	$scope.howToSaveFormMsg5="Save AFTER the Case Number and Submission Number are provided. Rename your file to include the Case Number and Submission Number.";
				$scope.howToSubmitSectionBulletMsg3="You will see a pop up displaying a confirmation that your submission was successful along with the assigned Case Number and Submission Number.";
				$scope.howToSubmitSectionBulletMsg4="Save the information entered on the online form on your computer once the Case Number and Submission Number are provided.  See section on 'How to save' for more details.";
				$scope.alertMsg1 = "Confirmation: The " + $scope.uploadSideBtnMsg + " information was uploaded onto the online form.";
				$scope.alertMsg2 = "Warning: Unable to read the file selected for one of the following reasons:<br> <ul><li>The file selected might be damaged</li><li>You selected an Information file that is not a " + $scope.uploadSideBtnMsg + ". Please ensure the file selected is for online form with Form Titles "
			    $scope.alertMsg2_post = "</li></ul>";
				$scope.alertMsg3 = 'Warning: You clicked on "Upload Information". A ' + $scope.uploadSideBtnMsg + ' Information file must be selected before you attempt to upload one. <br><br>Please select a file using the "Browse" button.';
				$scope.title="Title";
				$scope.documentAttachBullet1Trans='Select a Programme first.';
				$scope.documentAttachBullet2Trans='Click on the "Browse"/"Choose Files" button to select one or many documents.';
				$scope.documentAttachBullet3Trans='Give each document a title and select a document type from the drop-down list.';
				$scope.documentBoxTitle = 'Document';
				$scope.howToSaveFormMsgMain1='You can save a copy of your form in the .HCXS file format (default). The .HCXS file is proprietary to Health Canada intended to save the information inputted into the form, not the actual form itself, and cannot be accessed outside the form. The .HCXS files can only be viewed by uploading them into Section 7 of a blank form.';
				$scope.howToSaveFormMsgMain2='Health Canada recommends you save a PDF version of your form (e.g. "Print to PDF" from the webpage) as this format will allow you to recall and see the information as it was entered into the form without having to access the information again via the online form. In addition, should you wish, you could share the PDF version of the form with third parties.';
				$scope.howToSaveFormMsgMain3='As you must use the Case and Submission number(s) when communicating with Health Canada about your file, it is a good idea to include either of them/one of them in the file name when saving your form.';
				
			}
			else if(language=="fr")
			{
				$scope.formTitle="Formulaire d'requête";
				$scope.submitTitleInsertVal="Comment soumettre votre formulaire d'requête - Section 5";
				$scope.sectionNumber="- Section 5";
				$scope.uploadSideBtnMsg="Formulaire d'requête";
				$scope.howToViewFormHeader="Consulter ou modifier un formulaire d'requête";
				$scope.howToSaveFormHeader="Sauvegarder les renseignements de votre demande d'information";
				$scope.saveViewMainTitle1="Comment sauvegarder votre formulaire d'requête - Section 6";
				$scope.saveViewMainTitle2="Comment consulter ou modifier un formulaire d'requête - Section 7";
				$scope.howToViewFormMsg1='À partir d\'un formulaire vierge de la page Web (tapez F5 ou Actualiser pour vider le formulaire et rafraîchir la page).';
				$scope.howToViewFormMsg7=' Assurez-vous que le formulaire en ligne soit vide (ne contienne pas de renseignements d\'un autre formulaire pour soumettre des documents additionnels) AVANT de télécharger les renseignements.';
				$scope.howToViewFormMsg8=' Pour permettre à d\'autre de consulter ou modifier le contenu de votre formulaire pour soumettre des documents additionnels, ils doivent d\'abord trouver le formulaire en ligne sur le site Web de Santé Canada, puis le visionnez dans leur navigateur, et enfin télécharger le fichier que vous leur avez fait parvenir.';
				$scope.formIdentifierVal="HCE-ESC-0002.08";
				$scope.lstSubmitOption=$scope.lstSubmitOptionsF;
				$scope.lstDocumentTypes=$scope.lstDocumentTypesTransportF;
				$scope.lstDocumentTypesP=$scope.lstDocumentTypesProductSafetyF;
				$scope.lstDocumentTypesF=$scope.lstDocumentTypesFoodF;
				$scope.lstDocumentTypesHP=$scope.lstDocumentTypesHealthProductsF;
				$scope.lstDocumentTypesWHMP=$scope.lstDocumentTypesHazardousProductsF;
				$scope.documentTypeAssistText="Pour afficher la liste Type de document assurez-vous d'avoir sélectionné un Programme.";
				$scope.DocumentsTitle="Documents et images - Section 4";
				$scope.DocumentsSubText="Vous pouvez télécharger ci-dessous toute documentation ou image supplémentaire liée à votre demande, le cas échéant.";
				//$scope.howToSaveFormMsg5="Sauvegardez APRÈS avoir reçu le Numéro de cas et le Numéro de soumission. Renommez votre fichier pour y inclure le Numéro de cas et le Numéro de soumission.";
				$scope.howToSubmitSectionBulletMsg3="Une fois le formulaire soumis avec succès, une fenêtre contextuelle s\'ouvrira et elle affichera la confirmation d\'envoi de la soumission ainsi que le numéro de cas et le numéro de soumission.";
				$scope.howToSubmitSectionBulletMsg4="Sauvegardez les renseignements de votre formulaire en ligne lorsque le numéro de cas et le numéro de soumission sont présents sur le formulaire. Veuillez consulter la section « Comment sauvegarder » pour de plus amples détails.";
				$scope.alertMsg1 = "Confirmation : Les renseignements du " + $scope.uploadSideBtnMsg + " ont été téléchargées dans le formulaire en ligne.";
			  	$scope.alertMsg2 = "Avertissement : Le fichier choisi ne peut être lu pour les raisons suivantes :<br> <ul><li>Le fichier est peut être endommagé </li><li> Vous avez sélectionné un fichier de renseignement qui n'est pas un " + $scope.uploadSideBtnMsg + ". Veuillez vous assurer que le fichier sélectionné est pour le formulaire en ligne soit ";
			    $scope.alertMsg2_post = "</li></ul>";
				$scope.alertMsg3 = "Avertissement : Vous avez cliqué sur « Télécharger les renseignements ». Un fichier de renseignements pour un "+ $scope.uploadSideBtnMsg + " doit être choisi avant que vous essayez d'en télécharger un dans le formulaire en ligne." +
				"<br><br>Veuillez choisir un fichier à l'aide du bouton « Parcourir »";
				$scope.title="Titre";
				$scope.documentAttachBullet1Trans='Sélectionnez d\'abord un programme.';
				$scope.documentAttachBullet2Trans='Cliquez sur le bouton « Parcourir » ou « Sélect. fichiers » pour sélectionner un ou plusieurs documents. ';
				$scope.documentAttachBullet3Trans='Veuillez nommer le document de même que sélectionner un type de document du menu déroulant.';
				$scope.documentBoxTitle = 'Document';
				$scope.howToSaveFormMsgMain1="Vous pouvez enregistrer une copie de votre formulaire au format de fichier .HCXS (par défaut). Le fichier .HCXS appartient à Santé Canada et vise à sauvegarder l’information saisi dans le formulaire, et non le formulaire lui-même, et ne peut pas être consulté en dehors du formulaire. Les fichiers .HCXS ne peuvent être consultés qu’en les téléchargeant dans la section 7 d’un formulaire vierge.";
				$scope.howToSaveFormMsgMain2="Santé Canada vous recommande de sauvegarder une version PDF de votre formulaire (p. ex., « Imprimer en format PDF » à partir de la page Web), car ce format vous permettra de vous rappeler et de voir l’information comme elle a été entrée dans le formulaire sans avoir à accéder de nouveau à l’information au moyen du formulaire en ligne. De plus, si vous le souhaitez, vous pouvez partager la version PDF du formulaire avec des tiers.";
				$scope.howToSaveFormMsgMain3="Comme vous devez utiliser le(s) numéro(s) de cas et de soumission lorsque vous communiquez avec Santé Canada au sujet de votre dossier, il est judicieux d’inclure l’un ou l’autre dans le nom du fichier lors de la sauvegarde de votre formulaire.";
			}
		}
	}
});

//This directive is used to replace text in the document, import/export and submit sections
//for those that are not common and are specific to a form
angular.module('commonCtrl').directive('setTextCos', function (commonCtrlMessages) {
return {
	restrict: 'A',
	controller: function($scope) 
	{
		var language = $("html").attr("lang");
		
		if(language=="en")
		{
			$scope.formTitle="Cosmetic Notification Form";
			$scope.submitTitleInsertVal="How to submit your Cosmetic Notification Form - Section 8";
			$scope.sectionNumber="- Section 8"; 
			
			$scope.acknowledgeLabel1="I hereby declare that all the information I am submitting is, to the best of my knowledge, true, accurate, current, and complete.";
			$scope.acknowledgeLabel2="I understand that providing false or incomplete information may result in the Cosmetic Notification Form not being processed, which can result in compliance and enforcement actions.";
			$scope.signatureLabel="Signature (first name and last name)"

			$scope.uploadSideBtnMsg="Cosmetic Notification Form";
			$scope.howToViewFormHeader="Viewing or editing a previously saved Cosmetic Notification Form";
			$scope.howToSaveFormHeader="Saving your Cosmetic Notification Form information";
		//	$scope.saveViewMainTitle1="How to save your Cosmetic Notification Form or edit a previously saved Cosmetic Notification Form - Section 8";
			$scope.saveViewMainTitle1="How to save your Cosmetic Notification Form - Section 7";
			$scope.saveViewMainTitle2="How to view/edit your previous Cosmetic Notification Form - Section 9";
			$scope.howToViewFormMsg1='From a blank form webpage (use F5/refresh to clear current form and refresh the page).';
			$scope.howToViewFormMsg7='Ensure the online form is empty (does not contain information from another Cosmetic Notification Form) BEFORE you upload your information file.';
			$scope.howToViewFormMsg8='In order for others to view OR edit the content of your Cosmetic Notification Form, they must first find the online form on the Health Canada Website, view it on their browser, then upload the information file you forwarded to them.';
			$scope.formIdentifierVal="CPS-SPC-0007.08";
			$scope.lstSubmitOption=$scope.lstSubmitOptions;
			$scope.lstDocumentTypes=$scope.lstDocumentTypesCosme;
			$scope.DocumentsTitle="Documents and pictures - Section 6";
			$scope.DocumentsSubText="Use this section to submit product labels, evidence of safety, or any other documents relevant to this product, if applicable.  Refer to the Guidance Document <a href='https://www.canada.ca/en/health-canada/services/consumer-product-safety/cosmetics/notification-cosmetics/guidance-document-complete-cosmetic-notification-form.html#6' target='_blank'>Guide for Cosmetic Notifications</a> for more information.";
		//	$scope.howToSaveFormMsg5="Save AFTER the Case Number and Submission Number are provided. Rename your file to include the Case Number and Submission Number.";
			$scope.howToSubmitSectionBulletMsg3="You will see a pop up displaying a confirmation that your submission was successful along with the assigned Case Number and Submission Number.";
			$scope.howToSubmitSectionBulletMsg4="Save the information entered on the online form on your computer once the Case Number and Submission Number are provided.  See section on 'How to save' for more details.";
			$scope.alertMsg1 = "Confirmation: The " + $scope.uploadSideBtnMsg + " information was uploaded onto the online form.";
		    $scope.alertMsg2 = "Warning: Unable to read the file selected for one of the following reasons:<br> • The file selected might be damaged<br> • You selected an Information file that is not a " + $scope.uploadSideBtnMsg + ". Please ensure the file selected is for online form with following Form Titles ";
		    $scope.alertMsg2_post = "";
		    $scope.alertMsg3 = 'Warning: You clicked on "Upload Information". A ' + $scope.uploadSideBtnMsg + ' Information file must be selected before you attempt to upload one. <br><br>Please select a file using the "Browse" button.';
		    $scope.title="Title";
			$scope.howToSaveFormMsgMain2='We also recommend that you save a readable copy of your form (e.g. "Print to PDF" from the webpage) should you wish to share the ' + formList['CPS-SPC-0007.08'].formName + ' with third parties.';
		    $scope.howToSaveFormMsgMain1 = "<b>You must save a copy of your form in the .HCXS file format (default). You will need this copy in order to submit an amendment or to discontinue the sale of the product to comply with the relevant regulatory requirements. The .HCXS file is proprietary to Health Canada intended to save the information inputted into the form, not the actual form itself, and cannot be accessed outside the form. The .HCXS files can only be viewed by uploading them into Section 9 of a blank form.</b>";
		    $scope.howToSaveFormMsgMain2 = "Please note that if you do not save a copy of the .HCXS file, you will be required to manually re-enter the information when submitting an amendment or a discontinuation of sale for the product.";
		    $scope.howToSaveFormMsgMain3 = 'Health Canada recommends you save a PDF version of your form (e.g. "Print to PDF" from the webpage) as this format will allow you to recall and see the information as it was entered into the form without having to access the information again via the online form. In addition, should you wish, you could share the PDF version of the form with third parties.';
		    $scope.howToSaveFormMsgMain4 = "As you must use the Case and Submission number(s) when communicating with Health Canada about your file, it is a good idea to include either of them/one of them in the file name when saving your form.";
		}
		else if(language=="fr")
		{
			$scope.formTitle="Déclaration de cosmétique - Formulaire";
			$scope.submitTitleInsertVal="Comment soumettre votre Déclaration de cosmétique - Section 8";
			$scope.sectionNumber="- Section 8";

			$scope.acknowledgeLabel1="Je déclare par la présente que toutes les informations que je soumets sont, au meilleur de mes connaissances, vraies, exactes, à jour et complètes.";
			$scope.acknowledgeLabel2="Je comprends que le fait de soumettre des informations fausses ou incomplètes peut faire en sorte que le formulaire de déclaration de cosmétique ne soit pas traité, ce qui peut entraîner des mesures de conformité et d’application de la loi.";
			$scope.signatureLabel="Signature (prénom et nom)";


			$scope.uploadSideBtnMsg="Déclaration de cosmétique";
			$scope.howToViewFormHeader="Consulter ou modifier les renseignements d\'une Déclaration de cosmétique préalablement sauvegardée";
			$scope.howToSaveFormHeader="Sauvegarder les renseignements de votre Déclaration de cosmétique";
			$scope.saveViewMainTitle1="Comment sauvegarder votre Déclaration de cosmétique - Section 7";
			$scope.saveViewMainTitle2="Comment consulter ou modifier une Déclaration de cosmétique préalablement sauvegardée - Section 9";
			$scope.howToViewFormMsg1='À partir d\'un formulaire vierge de la page Web (tapez F5 ou Actualiser pour vider le formulaire et rafraîchir la page).';
			$scope.howToViewFormMsg7=' Assurez-vous que le formulaire en ligne soit vide (ne contienne pas de renseignements d\'un autre formulaire de Déclaration de cosmétique) AVANT de télécharger les renseignements.';
			$scope.howToViewFormMsg8=' Pour permettre à d\'autre de consulter ou modifier le contenu de votre Déclaration de cosmétique, ils doivent d\'abord trouver le formulaire en ligne sur le site Web de Santé Canada, puis le visionnez dans leur navigateur, et enfin télécharger le fichier que vous leur avez fait parvenir.';
			$scope.formIdentifierVal="CPS-SPC-0008.08";
			$scope.lstSubmitOption=$scope.lstSubmitOptionsF;
			$scope.lstDocumentTypes=$scope.lstDocumentTypesCosmeF;
			$scope.DocumentsTitle="Documents et images - Section 6";
			$scope.DocumentsSubText="Utilisez cette section pour joindre une copie des étiquettes du produit, des preuves de sécurité ou autres documents pertinents pour ce produit, s’il y a lieu. Pour en savoir plus, consultez le document d’orientation <a href='https://www.canada.ca/fr/sante-canada/services/securite-produits-consommation/cosmetiques/declaration-produits-cosmetiques/document-reference-comment-remplir-formulaire-declaration-cosmetiques.html#6' target='_blank'>Guide pour les déclarations des cosmétiques</a>. ";
		//	$scope.howToSaveFormMsg5="Sauvegardez APRÈS avoir reçu le Numéro de cas et le Numéro de soumission. Renommez votre fichier pour y inclure le Numéro de cas et le Numéro de soumission.";
			$scope.howToSubmitSectionBulletMsg3="Une fois le formulaire soumis avec succès, une fenêtre contextuelle s\'ouvrira et elle affichera la confirmation d\'envoi de la soumission ainsi que le Numéro de cas et le Numéro de soumission.";
			$scope.howToSubmitSectionBulletMsg4="Sauvegardez les renseignements de votre formulaire en ligne lorsque le Numéro de cas et le Numéro de soumission sont présents sur le formulaire. Veuillez consulter la section « Comment sauvegarder » pour de plus amples détails.";
			$scope.alertMsg1 = "Confirmation : Les renseignements de la " + $scope.uploadSideBtnMsg + " ont été téléchargées dans le formulaire en ligne.";
		  	$scope.alertMsg2 = "Avertissement : Le fichier choisi ne peut être lu pour les raisons suivantes :<br>  • Le fichier est peut être endommagé <br> • Vous avez sélectionné un fichier de renseignement qui n'est pas un " + $scope.uploadSideBtnMsg + ". Veuillez vous assurer que le fichier sélectionné est pour le formulaire en ligne soit ";
		    $scope.alertMsg2_post = "";
		    $scope.alertMsg3 = "Avertissement : Vous avez cliqué sur « Télécharger les renseignements ». Un fichier de renseignements pour une "+ $scope.uploadSideBtnMsg + " doit être choisi avant que vous essayez d'en télécharger un dans le formulaire en ligne." +
		     		"<br><br>Veuillez choisir un fichier à l'aide du bouton « Parcourir »";
		    $scope.title="Titre";
			$scope.howToSaveFormMsgMain2='Nous vous recommandons également d’enregistrer une copie lisible de votre formulaire (p. ex. « Imprimer au format PDF » à partir de la page Web) si vous souhaitez partager votre ' + formList['CPS-SPC-0008.08'].formName + ' avec des tiers.';
			$scope.howToSaveFormMsgMain1 = "<b>Vous devez enregistrer une copie de votre formulaire au format de fichier .HCXS (par défaut). Vous aurez besoin de cette copie pour soumettre une modification ou un arrêt de la vente pour vous conformer aux exigences réglementaires pertinentes. Le fichier .HCXS appartient à Santé Canada et vise à sauvegarder l’information saisi dans le formulaire, et non le formulaire lui-même, et ne peut pas être consulté en dehors du formulaire. Les fichiers .HCXS ne peuvent être consultés qu’en les téléchargeant dans la section 9 d’un formulaire vierge. </b>";
			$scope.howToSaveFormMsgMain2 = "Veuillez noter que si vous ne sauvegardez pas une copie du fichier .HCXS, vous devrez manuellement saisir à nouveau les informations lorsque vous soumettez une modification ou un arrêt de vente pour le produit.";
			$scope.howToSaveFormMsgMain3 = "Santé Canada vous recommande de sauvegarder une version PDF de votre formulaire (p. ex., « Imprimer en format PDF » à partir de la page Web), car ce format vous permettra de vous rappeler et de voir l’information comme elle a été entrée dans le formulaire sans avoir à accéder de nouveau à l’information au moyen du formulaire en ligne. De plus, si vous le souhaitez, vous pouvez partager la version PDF du formulaire avec des tiers. ";
			$scope.howToSaveFormMsgMain4 = "Comme vous devez utiliser le(s) numéro(s) de cas et de soumission lorsque vous communiquez avec Santé Canada au sujet de votre dossier, il est judicieux d’inclure l’un ou l’autre dans le nom du fichier lors de la sauvegarde de votre formulaire.";
		}
	}
}
});

//This directive is used to replace text in the document, import/export and submit sections
//for those that are not common and are specific to a form
angular.module('commonCtrl').directive('setTextFire', function (commonCtrlMessages) {
return {
	restrict: 'A',
	controller: function($scope) 
	{
		var language = $("html").attr("lang");
		if(language=="en")
		{
			$scope.formTitle="Consumer Product Fire & Safety Authority Incident Reporting";
			$scope.submitTitleInsertVal="How to submit your Incident Report for Consumer Product Fire & Safety Authority - Section 7";
			$scope.sectionNumber="";
			$scope.uploadSideBtnMsg="Incident Report for Consumer Product Fire & Safety Authority";
			$scope.howToViewFormHeader="Viewing or editing a Consumer Product Fire & Safety Authority Report";
			$scope.howToSaveFormHeader="Saving your Consumer Product Fire & Safety Authority Report information";
			$scope.saveViewMainTitle1="How to save your Consumer Product Fire & Safety Authority Report - Section 8";
			$scope.saveViewMainTitle2="How to view/edit your previous Consumer Product Fire & Safety Authority Report - Section 9";
			$scope.howToViewFormMsg1='From a blank form webpage (use F5/refresh to clear current form and refresh the page).';
			$scope.howToViewFormMsg7='Ensure the online form is empty (does not contain information from another Incident Report for Consumer Product Fire & Safety Authority) BEFORE you upload your information file.';
			$scope.howToViewFormMsg8='In order for others to view OR edit the content of your Consumer Product Fire & Safety Authority Report, they must first find the online form on the Health Canada Website, view it on their browser, then upload the information file you forwarded to them.';
			$scope.formIdentifierVal="CPS-SPC-0009.08";
			$scope.lstSubmitOption=$scope.lstSubmitOptions;
			$scope.lstDocumentTypes=$scope.lstDocumentTypes;
			$scope.DocumentsTitle="Supplemental Information - Section 5";
			$scope.DocumentsSubText="Add any files you wish to include in the Incident Report, including photos.";
			$scope.documentBoxTitle="Documents";
			//$scope.howToSaveFormMsg5="Save AFTER the Case Number and Submission Number are provided. Rename your file to include the Case Number and Submission Number.";
			$scope.howToSubmitSectionBulletMsg3="You will see a pop up displaying a confirmation that your submission was successful along with the assigned Case Number and Submission Number.";
			$scope.howToSubmitSectionBulletMsg4="Save the information entered on the online form on your computer once the Case Number and Submission Number are provided.  See section on 'How to save' for more details.";
			$scope.alertMsg1 = "Confirmation: The " + $scope.uploadSideBtnMsg + " information was uploaded onto the online form.";
		    $scope.alertMsg2 = "Warning: Unable to read the file selected for one of the following reasons:<br> • The file selected might be damaged<br> • You selected an Information file that is not an " + $scope.uploadSideBtnMsg + ". Please ensure the file selected is for online form with following Form Titles ";
		    $scope.alertMsg2_post = "";
		    $scope.alertMsg3 = 'Warning: You clicked on "Upload Information". An ' + $scope.uploadSideBtnMsg + ' Information file must be selected before you attempt to upload one. <br><br>Please select a file using the "Browse" button.';
		    $scope.title="Title";
			$scope.howToSaveFormMsgMain2='We also recommend that you save a readable copy of your form (e.g. "Print to PDF" from the webpage) should you wish to share the ' + formList['CPS-SPC-0009.08'].formName + ' with third parties.';
			
		}
		else if(language=="fr")
		{
			$scope.formTitle="Rapports d’incidents liés à des produits de consommation auprès de l’Autorité de sécurité-incendie";
			$scope.submitTitleInsertVal="Comment soumettre votre Rapport d'incident pour des produits de consommation - autorités de sécurité et services d’incendie - Section 7";
			$scope.sectionNumber="- Section 11";
			$scope.uploadSideBtnMsg="Rapport d'incident pour des produits de consommation auprès de l’Autorité de sécurité-incendie";
			$scope.howToViewFormHeader="Consulter ou modifier les renseignements d'un Rapport d'incident pour des produits de consommation auprès de l’Autorité de sécurité-incendie";
			$scope.howToSaveFormHeader="Sauvegarder les renseignements de votre Rapport d'incident pour des produits de consommation auprès de l’Autorité de sécurité-incendie";
			$scope.saveViewMainTitle1="Comment sauvegarder votre Rapport d'incident pour des produits de consommation - autorités de sécurité et services d’incendie - Section 8";
			$scope.saveViewMainTitle2="Comment consulter ou modifier un Rapport d'incident pour des produits de consommation - autorités de sécurité et services d’incendie - Section 9";
			$scope.howToViewFormMsg1='À partir d\'un formulaire vierge de la page Web (tapez F5 ou Actualiser pour vider le formulaire et rafraîchir la page).';
			$scope.howToViewFormMsg7=' Assurez-vous que le formulaire en ligne soit vide (ne contienne pas de renseignements d\'un autre Rapport d\'incident) AVANT de télécharger les renseignements.';
			$scope.howToViewFormMsg8=' Pour permettre à d\'autre de consulter ou modifier le contenu de votre Rapport d\'incident pour des produits de consommation auprès de l’Autorité de sécurité-incendie, ils doivent d\'abord trouver le formulaire en ligne sur le site Web de Santé Canada, puis le visionnez dans leur navigateur, et enfin télécharger le fichier que vous leur avez fait parvenir.';
			$scope.formIdentifierVal="CPS-SPC-0010.08";
			$scope.lstSubmitOption=$scope.lstSubmitOptionsF;
			$scope.lstDocumentTypes=$scope.lstDocumentTypesF;
			$scope.DocumentsTitle="Informations supplémentaires - Section 5";
			$scope.DocumentsSubText="Ajoutez tous les autres fichiers que vous souhaitez inclure dans le rapport d’incident, y compris des photos.";
			$scope.documentBoxTitle="Documents";
		//	$scope.howToSaveFormMsg5="Sauvegardez APRÈS avoir reçu le Numéro de cas et le Numéro de soumission. Renommez votre fichier pour y inclure le Numéro de cas et le Numéro de soumission.";
			$scope.howToSubmitSectionBulletMsg3="Une fois le formulaire soumis avec succès, une fenêtre contextuelle s\'ouvrira et elle affichera la confirmation d\'envoi de la soumission ainsi que le Numéro de cas et le Numéro de soumission.";
			$scope.howToSubmitSectionBulletMsg4="Sauvegardez les renseignements de votre formulaire en ligne lorsque le Numéro de cas et le Numéro de soumission sont présents sur le formulaire. Veuillez consulter la section « Comment sauvegarder » pour de plus amples détails.";
			$scope.alertMsg1 = "Confirmation : Les renseignements du " + $scope.uploadSideBtnMsg + " ont été téléchargées dans le formulaire en ligne.";
		  	$scope.alertMsg2 = "Avertissement : Le fichier choisi ne peut être lu pour les raisons suivantes :<br>  • Le fichier est peut être endommagé <br> • Vous avez sélectionné un fichier de renseignement qui n'est pas un " + $scope.uploadSideBtnMsg + ". Veuillez vous assurer que le fichier sélectionné est pour le formulaire en ligne soit ";
		    $scope.alertMsg2_post = "";
		    $scope.alertMsg3 = "Avertissement : Vous avez cliqué sur « Télécharger les renseignements ». Un fichier de renseignements pour un "+ $scope.uploadSideBtnMsg + " doit être choisi avant que vous essayez d'en télécharger un dans le formulaire en ligne." +
		     		"<br><br>Veuillez choisir un fichier à l'aide du bouton « Parcourir »";
		    $scope.title="Titre";
			$scope.howToSaveFormMsgMain2='Nous vous recommandons également d’enregistrer une copie lisible de votre formulaire (p. ex. « Imprimer au format PDF » à partir de la page Web) si vous souhaitez partager votre ' + formList['CPS-SPC-0010.08'].formName + ' avec des tiers.';
		}
	}
}
});

//This directive is used to replace text in the document, import/export and submit sections
//for those that are not common and are specific to a form
angular.module('commonCtrl').directive('setTextFood', function (commonCtrlMessages) {
return {
	restrict: 'A',
	controller: function($scope) 
	{
		var language = $("html").attr("lang");
		if(language=="en")
		{
			$scope.formTitle="Application for the Approval of Certain Food Products, Prior to Market Entry";
			$scope.submitTitleInsertVal="How to Submit the Online Application Form - Section 5";
			$scope.sectionNumber="- Section 6";
			$scope.uploadSideBtnMsg="Online Application Form for Pre-Market Submissions to the Food and Nutrition Directorate";
			$scope.howToViewFormHeader="Viewing or editing a previously saved Application for the Approval of Certain Food Products, Prior to Market Entry";
			$scope.howToSaveFormHeader="Saving your Application for the Approval of Certain Food Products, Prior to Market Entry information";
			//$scope.saveViewMainTitle1='How to save your Application for the Approval of Certain Food Products, Prior to Market Entry or edit a previously saved Application for the Approval of Certain Food Products, Prior to Market Entry';
			$scope.saveViewMainTitle1="How to Save the Online Application Form - Section 6";
			$scope.saveViewMainTitle2="How to View/Edit a Saved Online Application Form - Section 7";
			$scope.howToViewFormMsg1='From a blank form webpage (use F5/refresh to clear current form and refresh the page).';
			$scope.howToViewFormMsg7='Ensure the online form is empty (does not contain information from another Application for the Approval of Certain Food Products, Prior to Market Entry) BEFORE you upload your information file.';
			$scope.howToViewFormMsg8='In order for others to view OR edit the content of your Application for the Approval of Certain Food Products, Prior to Market Entry, they must first find the online form on the Health Canada Website, view it on their browser, then upload the information file you forwarded to them.';
			$scope.formIdentifierVal="FD-DA-0001.08";
			$scope.lstSubmitOption=$scope.lstSubmitOptions;
			$scope.lstDocumentTypes=$scope.lstDocumentTypesFd;
			$scope.printOption1='To print this Application for the Approval of Certain Food Products, Prior to Market Entry you must use your browser (Internet Explorer, Google Chrome, etc.)  print options.';
			$scope.printOptionAddress1='Mail/courier the printed report to:';
			$scope.printOptionAddress2='Submission Management and Information Unit';
			$scope.printOptionAddress3='Food Directorate, Health Products and Food Branch';
			$scope.printOptionAddress4='Health Canada';
			$scope.printOptionAddress5='251, Sir Frederick Banting Drwy, Room E224';
			$scope.printOptionAddress6='Ottawa, ON, K1A 0K9';
			$scope.printOptionAddress7='Address Locator:  2202E';
			$scope.DocumentsTitle="Documents - Section 4";
			$scope.DocumentsSubText="Add required documents. At least one document is required. Consult the guide.";
		//	$scope.howToSaveFormMsg5="Save AFTER the Case Number and Submission Number are provided. Rename your file to include the Case Number and Submission Number.";
			$scope.howToSubmitSectionBulletMsg3="You will see a pop up displaying a confirmation that your submission was successful along with the assigned Case Number and Submission Number.";
			$scope.howToSubmitSectionBulletMsg4="Save the information entered on the online form on your computer once the Case Number and Submission Number are provided.  See section on 'How to save' for more details.";
			$scope.alertMsg1 = "Confirmation: The " + $scope.uploadSideBtnMsg + " information was uploaded onto the online form.";
		    $scope.alertMsg2 = "Warning: Unable to read the file selected for one of the following reasons:<br> • The file selected might be damaged<br> • You selected an Information file that is not an " + $scope.uploadSideBtnMsg + ". Please ensure the file selected is for online form with following Form Titles ";
		    $scope.alertMsg2_post = "";
		    $scope.alertMsg3 = 'Warning: You clicked on "Upload Information". An ' + $scope.uploadSideBtnMsg + ' Information file must be selected before you attempt to upload one. <br><br>Please select a file using the "Browse" button.';
		    $scope.title="Title";
			$scope.documentAttachBullet1Food='Click on the "Browse"/"Choose Files" button to select one or many documents.';
			$scope.documentAttachBullet2Food='Give each document a title.';
			$scope.howToSaveFormMsgMain2='We also recommend that you save a readable copy of your form (e.g. "Print to PDF" from the webpage) should you wish to share the ' + formList['FD-DA-0001.08'].formName + ' with third parties.';
		}
		else if(language=="fr")
		{
			$scope.formTitle="Demande d'approbation de certains produits alimentaires, avant la mise en marché";
			$scope.submitTitleInsertVal="Comment soumettre le formulaire d’application en ligne - Section 5";
			$scope.sectionNumber="- Section 6";
			$scope.uploadSideBtnMsg="Formulaire d’application en ligne pour la préparation des demandes à soumettre à la Direction des aliments et de la nutrition avec des tiers.";
			$scope.howToViewFormHeader="Consulter ou modifier les renseignements d'une Demande d\'approbation de certains produits alimentaires, avant la mise en marché préalablement sauvegardée";
			$scope.howToSaveFormHeader="Sauvegarder les renseignements de votre Demande d\'approbation de certains produits alimentaires, avant la mise en marché";
			$scope.saveViewMainTitle1="Comment sauvegarder le formulaire d’application en ligne - Section 6";
			$scope.saveViewMainTitle2="Comment visionner/modifier le formulaire d’application en ligne - Section 7";
			$scope.howToViewFormMsg1='À partir d\'un formulaire vierge de la page Web (tapez F5 ou Actualiser pour vider le formulaire et rafraîchir la page).';
			$scope.howToViewFormMsg7='Assurez-vous que le formulaire en ligne soit vide (ne contienne pas de renseignements d\'une autre Demande d\'approbation de certains produits alimentaires, avant la mise en marché) AVANT de télécharger les renseignements.';
			$scope.howToViewFormMsg8='Pour permettre à d\'autre de consulter ou modifier le contenu de votre Demande d\'approbation de certains produits alimentaires, avant la mise en marché, ils doivent d\'abord trouver le formulaire en ligne sur le site Web de Santé Canada, puis le visionnez dans leur navigateur, et enfin télécharger le fichier que vous leur avez fait parvenir.';
			$scope.formIdentifierVal="FD-DA-0002.08";
			$scope.lstSubmitOption=$scope.lstSubmitOptionsF;
			$scope.lstDocumentTypes=$scope.lstDocumentTypesFdF;
			$scope.printOption1='Imprimez la Demande d\'approbation de certains produits alimentaires, avant la mise en marché à l’aide de l’option d’impression de votre navigateur internet Explorer, Google Chrome, etc.';
			$scope.printOptionAddress1='Envoyez-le par courrier ou messagerie à :';
			$scope.printOptionAddress2='Unité de la gestion des demandes et de l\'information';
			$scope.printOptionAddress3='Direction des aliments, Direction générale des produits de santé et des aliments';
			$scope.printOptionAddress4='Santé Canada';
			$scope.printOptionAddress5='251 promenade Sir Frederick Banting, pièce E224';
			$scope.printOptionAddress6='Ottawa, (Ontario) K1A 0K9',
			$scope.printOptionAddress7='Indice de l\'adresse : 2202E';
			$scope.DocumentsTitle="Documents - Section 4";
			$scope.DocumentsSubText="Ajoutez les documents requis. Au moins un document est exigé. Consultez le guide.";
		//	$scope.howToSaveFormMsg5="Sauvegardez APRÈS avoir reçu le Numéro de cas et le Numéro de soumission. Renommez votre fichier pour y inclure le Numéro de cas et le Numéro de soumission.";
			$scope.howToSubmitSectionBulletMsg3="Une fois le formulaire soumis avec succès, une fenêtre contextuelle s\'ouvrira et affichera la confirmation d\'envoi de la soumission ainsi que le Numéro de cas et le Numéro de soumission.";
			$scope.howToSubmitSectionBulletMsg4="Une fois que le Numéro de cas et le Numéro de soumission vous sont fournis, veuillez sauvegarder les renseignements de votre formulaire. Veuillez consulter la section « Comment sauvegarder » pour de plus amples détails.";
			$scope.alertMsg1 = "Confirmation : Les renseignements de la  " + $scope.uploadSideBtnMsg + " ont été téléchargées dans le formulaire en ligne.";
		  	$scope.alertMsg2 = "Avertissement : Le fichier choisi ne peut être lu pour les raisons suivantes :<br>  • Le fichier est peut être endommagé <br> • Vous avez sélectionné un fichier de renseignement qui n'est pas un " + $scope.uploadSideBtnMsg + ". Veuillez vous assurer que le fichier sélectionné est pour le formulaire en ligne soit ";
		    $scope.alertMsg2_post = "";
		    $scope.alertMsg3 = "Avertissement : Vous avez cliqué sur « Télécharger les renseignements ». Un fichier de renseignements pour une "+ $scope.uploadSideBtnMsg + " doit être choisi avant que vous essayez d'en télécharger un dans le formulaire en ligne." +
		     		"<br><br>Veuillez choisir un fichier à l'aide du bouton « Parcourir »";
		    $scope.title="Titre";
		    $scope.documentAttachBullet1Food='Cliquez sur le bouton « Parcourir » ou « Sélect. fichiers » pour sélectionner un ou plusieurs documents.';
			$scope.documentAttachBullet2Food='Veuillez intituler chaque document ajouté dans ce formulaire.';
			$scope.howToSaveFormMsgMain2='Nous vous recommandons également d’enregistrer une copie lisible de votre formulaire (p. ex. « Imprimer au format PDF » à partir de la page Web) si vous souhaitez partager votre ' + formList['FD-DA-0002.08'].formName + ' avec des tiers.';
		}
	}
}
});

//This directive is used to replace text in the document, import/export and submit sections
//for those that are not common and are specific to a form
angular.module('commonCtrl').directive('setTextMan', function (commonCtrlMessages) {
return {
	restrict: 'A',
	controller: function($scope) 
	{
		var language = $("html").attr("lang");
		if(language=="en")
		{
			$scope.formTitle="Medical Device Incident Report Form";
			$scope.submitTitleInsertVal="How to submit your Medical Device Incident Report Form";
			$scope.sectionNumber="";
			$scope.uploadSideBtnMsg="Medical Device Incident Report Form";
			$scope.howToViewFormHeader="Viewing or editing a previously saved Medical Device Incident Report Form";
			$scope.howToSaveFormHeader="Saving your Medical Device Incident Report information";
			//$scope.saveViewMainTitle1='How to save your Medical Device Incident Report or edit a previously saved Medical Device Incident Report';
			$scope.saveViewMainTitle1="How to save your Medical Device Incident Report";
			$scope.saveViewMainTitle2="How to view/edit your previous Medical Device Incident Report";

			$scope.howToViewFormMsg1='From a blank form webpage (use F5/refresh to clear current form and refresh the page).';
			$scope.howToViewFormMsg7='Ensure the online form is empty (does not contain information from another Medical Device Incident Report) BEFORE you upload your information file.';
			$scope.howToViewFormMsg8='In order for others to view OR edit the content of your Medical Device Incident Report, they must first find the online form on the Health Canada Website, view it on their browser, then upload the information file you forwarded to them.';
			$scope.formIdentifierVal="MD-IM-0001.08";
			$scope.lstSubmitOption=$scope.lstSubmitOptions;
			$scope.lstDocumentTypes=$scope.lstDocumentTypes;
			$scope.DocumentsTitle="Documents and pictures";
			$scope.DocumentsSubText="Add any additional information you wish to include in the Incident Report.";
			$scope.caseAndSbmssnNoMsgMedicalForms="The Case Number(s) and Submission Number are assigned by Health Canada when you submit the form online.  A case Number will be attributed to each Device identified in this online form.  The Case Number will be added next to the Device name.";
		//	$scope.howToSaveFormMsg5="Save AFTER the Case Number(s) and Submission Number are provided.  Rename your file to include the Submission Number.";
			$scope.howToSubmitSectionBulletMsg3="You will see a pop up displaying a confirmation that your submission was successful along with the assigned Case Number(s) and Submission Number.";
			$scope.howToSubmitSectionBulletMsg4="Save the information entered on the online form on your computer once the Case Number(s) and Submission Number are provided.  See section on 'How to save' for more details.";
			$scope.alertMsg1 = "Confirmation: The " + $scope.uploadSideBtnMsg + " information was uploaded onto the online form.";
		    $scope.alertMsg2 = "Warning: Unable to read the file selected for one of the following reasons:<br> • The file selected might be damaged<br> • You selected an Information file that is not a " + $scope.uploadSideBtnMsg + ". Please ensure the file selected is for online form with following Form Titles ";
		    $scope.alertMsg2_post = "";
		    $scope.alertMsg3 = 'Warning: You clicked on "Upload Information". A ' + $scope.uploadSideBtnMsg + ' Information file must be selected before you attempt to upload one. <br><br>Please select a file using the "Browse" button.';
		    $scope.alertMsg6= "Warning: You uploaded a Medical Device Incident Report Form previously sent to Health Canada. The Submission Type has been changed automatically to \"Update\".";
		    $scope.title="Title";
			$scope.howToSaveFormMsgMain2='We also recommend that you save a readable copy of your form (e.g. "Print to PDF" from the webpage) should you wish to share the ' + formList['MD-IM-0001.08'].formName + ' with third parties.';
		}
		else if(language=="fr")
		{
			$scope.formTitle="Formulaire pour rapporter les incidents liés aux instruments médicaux";
			$scope.submitTitleInsertVal="Comment soumettre votre Formulaire pour rapporter les incidents liés aux instruments médicaux";
			$scope.sectionNumber="";
			$scope.uploadSideBtnMsg="Formulaire pour rapporter les incidents liés aux instruments médicaux";
			$scope.howToViewFormHeader="Consulter ou modifier les renseignements d'un Formulaire pour rapporter les incidents liés aux instruments médicaux préalablement sauvegardé";
			$scope.howToSaveFormHeader="Sauvegarder les renseignements de votre Formulaire pour rapporter les incidents liés aux instruments médicaux";
			$scope.saveViewMainTitle1='Comment sauvegarder votre Formulaire pour rapporter les incidents liés aux instruments médicaux';
			$scope.saveViewMainTitle2='Comment consulter ou modifier un Formulaire pour rapporter les incidents liés aux instruments médicaux préalablement sauvegardé';
			$scope.howToViewFormMsg1='À partir d\'un formulaire vierge de la page Web (tapez F5 ou Actualiser pour vider le formulaire et rafraîchir la page).';
			$scope.howToViewFormMsg7=' Assurez-vous que le formulaire en ligne soit vide (ne contienne pas de renseignements d\'un autre Formulaire pour rapporter les incidents liés aux instruments médicaux) AVANT de télécharger les renseignements.';
			$scope.howToViewFormMsg8=' Pour permettre à d\'autre de consulter ou modifier le contenu de votre Formulaire pour rapporter les incidents liés aux instruments médicaux, ils doivent d\'abord trouver le formulaire en ligne sur le site Web de Santé Canada, puis le visionnez dans leur navigateur, et enfin télécharger le fichier que vous leur avez fait parvenir.';
			$scope.formIdentifierVal="MD-IM-0002.08";
			$scope.lstSubmitOption=$scope.lstSubmitOptionsF;
			$scope.lstDocumentTypes=$scope.lstDocumentTypesF;
			$scope.DocumentsTitle="Documents et images";
			$scope.DocumentsSubText="Ajouter toute information supplémentaire que vous désirez joindre au Rapport d'incident.";
			$scope.caseAndSbmssnNoMsgMedicalForms="Le(s) Numéro de cas et le Numéro de soumission sont attribués par Santé Canada quand vous soumettez le formulaire en ligne. Un Numéro de cas est attribué à chacun des instruments identifiés dans ce formulaire en ligne. Le Numéro de cas sera affiché à gauche du nom de l'instrument.";
		//	$scope.howToSaveFormMsg5="Sauvegardez APRÈS avoir reçu le(s) Numéro de cas et le Numéro de soumission. Renommez votre fichier pour y inclure le Numéro de soumission.";
			$scope.howToSubmitSectionBulletMsg3="Une fois le formulaire soumis avec succès, une fenêtre contextuelle s\'ouvrira et elle affichera la confirmation d\'envoi de la soumission ainsi que le(s) Numéro de cas et le Numéro de soumission.";
			$scope.howToSubmitSectionBulletMsg4="Sauvegardez les renseignements de votre formulaire en ligne lorsque le(s) Numéro de cas et le Numéro de soumission sont présents sur le formulaire. Veuillez consulter la section « Comment sauvegarder » pour de plus amples détails.";
			$scope.alertMsg1 = "Confirmation : Les renseignements du " + $scope.uploadSideBtnMsg + " ont été téléchargées dans le formulaire en ligne.";
		  	$scope.alertMsg2 = "Avertissement : Le fichier choisi ne peut être lu pour les raisons suivantes :<br>  • Le fichier est peut être endommagé <br> • Vous avez sélectionné un fichier de renseignement qui n'est pas un " + $scope.uploadSideBtnMsg + ". Veuillez vous assurer que le fichier sélectionné est pour le formulaire en ligne soit ";
		    $scope.alertMsg2_post = "";
		    $scope.alertMsg3 = "Avertissement : Vous avez cliqué sur « Télécharger les renseignements ». Un fichier de renseignements pour un "+ $scope.uploadSideBtnMsg + " doit être choisi avant que vous essayez d'en télécharger un dans le formulaire en ligne." +
		     		"<br><br>Veuillez choisir un fichier à l'aide du bouton « Parcourir »";
		    $scope.alertMsg6="Avertissement : Vous avez téléchargé un Formulaire pour rapporter les incidents liés aux instruments médicaux précédemment envoyé à Santé Canada. Le type de soumission a été modifiée automatiquement à \"Mise à jour\".";
		    $scope.title="Titre";
			$scope.howToSaveFormMsgMain2='Nous vous recommandons également d’enregistrer une copie lisible de votre formulaire (p. ex. « Imprimer au format PDF » à partir de la page Web) si vous souhaitez partager votre ' + formList['MD-IM-0002.08'].formName + ' avec des tiers.';
		}
	}
}
});

//This directive is used to replace text in the document, import/export and submit sections
//for those that are not common and are specific to a form
angular.module('commonCtrl').directive('setTextRecall', function (commonCtrlMessages) {
return {
	restrict: 'A',
	controller: function($scope) 
	{
		var language = $("html").attr("lang");

		if(language=="en")
		{
			$scope.formTitle="Medical Device - Recall Form";
			$scope.submitTitleInsertVal="How to submit your Medical Device Recall Form";
			$scope.sectionNumber="";
			$scope.uploadSideBtnMsg="Medical Device Recall Form";
			$scope.howToViewFormHeader="Viewing or editing a previously saved Medical Device Recall Form";
			$scope.howToSaveFormHeader="Saving your Medical Device Recall Form information";
			//$scope.saveViewMainTitle1='How to save your Medical Device Recall Form or edit a previously saved Medical Device Recall Form';
			$scope.saveViewMainTitle1="How to save your  Medical Device Recall Form";
			$scope.saveViewMainTitle2="How to view/edit your previous  Medical Device Recall Form";
			$scope.howToViewFormMsg1='From a blank form webpage (use F5/refresh to clear current form and refresh the page).';
			$scope.howToViewFormMsg7='Ensure the online form is empty (does not contain information from another Medical Device Recall Form) BEFORE you upload your information file.';
			$scope.howToViewFormMsg8='In order for others to view OR edit the content of your Medical Device Recall Form, they must first find the online form on the Health Canada Website, view it on their browser, then upload the information file you forwarded to them.';
			$scope.formIdentifierVal="MD-IM-0003.08";
			$scope.lstSubmitOption=$scope.lstSubmitOptions;
			$scope.lstDocumentTypes=$scope.lstDocumentTypes;
			$scope.DocumentsTitle="Documents and pictures";
			$scope.DocumentsSubText='Add any additional information in your control regarding the incident including "Recall Communication", "Recall Distribution Information", AND "Recall Risk Evaluation Report".';
			$scope.caseAndSbmssnNoMsgMedicalForms="The Case Number(s) and Submission Number are assigned by Health Canada when you submit the form online.  A case Number will be attributed to each Device identified in this online form.  The Case Number will be added next to the Device Name.";
		//	$scope.howToSaveFormMsg5="Save AFTER the Case Number(s) and Submission Number are provided.  Rename your file to include the Submission Number.";
			$scope.howToSubmitSectionBulletMsg3="You will see a pop up displaying a confirmation that your submission was successful along with the assigned Case Number(s) and Submission Number.";
			$scope.howToSubmitSectionBulletMsg4="Save the information entered on the online form on your computer once the Case Number(s) and Submission Number are provided.  See section on 'How to save' for more details.";
			$scope.alertMsg1 = "Confirmation: The " + $scope.uploadSideBtnMsg + " information was uploaded onto the online form.";
		    $scope.alertMsg2 = "Warning: Unable to read the file selected for one of the following reasons:<br> • The file selected might be damaged<br> • You selected an Information file that is not a " + $scope.uploadSideBtnMsg + ". Please ensure the file selected is for online form with following Form Titles ";
		    $scope.alertMsg2_post = "";
		    $scope.alertMsg3 = 'Warning: You clicked on "Upload Information". A ' + $scope.uploadSideBtnMsg + ' Information file must be selected before you attempt to upload one. <br><br>Please select a file using the "Browse" button.';
		    $scope.alertMsg6= "Warning: You uploaded a Medical Device Recall Form previously sent to Health Canada. The Submission Type has been changed automatically to \"Update\".";
		    $scope.title="Title";
		}
		else if(language=="fr")
		{
			$scope.formTitle="Instruments médicaux - Formulaire de rappel";
			$scope.submitTitleInsertVal="Comment soumettre votre Formulaire de rappel pour instrument médicaux";
			$scope.sectionNumber="";
			$scope.uploadSideBtnMsg="Instruments médicaux - Formulaire de rappel";
			$scope.howToViewFormHeader="Consulter ou modifier les renseignements d'un Formulaire de rappel pour instrument médicaux préalablement sauvegardé";
			$scope.howToSaveFormHeader="Sauvegarder les renseignements de votre Formulaire de rappel pour instrument médicaux";
			$scope.saveViewMainTitle1='Comment sauvegarder votre Formulaire de rappel pour instruments médicaux';
			$scope.saveViewMainTitle2='Comment consulter ou modifier un Formulaire de rappel pour instruments médicaux préalablement sauvegardé';
			$scope.howToViewFormMsg1='À partir d\'un formulaire vierge de la page Web (tapez F5 ou Actualiser pour vider le formulaire et rafraîchir la page).';
			$scope.howToViewFormMsg7=' Assurez-vous que le formulaire en ligne soit vide (ne contienne pas de renseignements d\'un autre Formulaire de rappel pour instrument médicaux) AVANT de télécharger les renseignements.';
			$scope.howToViewFormMsg8=' Pour permettre à d\'autre de consulter ou modifier le contenu de votre Formulaire de rappel pour instrument médicaux, ils doivent d\'abord trouver le formulaire en ligne sur le site Web de Santé Canada, puis le visionnez dans leur navigateur, et enfin télécharger le fichier que vous leur avez fait parvenir.';
			$scope.formIdentifierVal="MD-IM-0004.08";
			$scope.lstSubmitOption=$scope.lstSubmitOptionsF;
			$scope.lstDocumentTypes=$scope.lstDocumentTypesF;
			$scope.DocumentsTitle="Documents et images";
			$scope.DocumentsSubText="Ajouter toute information supplémentaire sous votre contrôle sur l'incident y compris « Communication de rappel », « Information sur distribution du rappel » et « Rapport d'évaluation des risques lié au rappel » . ";
			$scope.caseAndSbmssnNoMsgMedicalForms="Le(s) Numéro de cas et le Numéro de soumission sont attribués par Santé Canada quand vous soumettez le formulaire en ligne. Un Numéro de cas est attribué à chacun des instruments identifiés dans ce formulaire en ligne. Le Numéro de cas sera affiché à gauche du nom de l'instrument.";
		//	$scope.howToSaveFormMsg5="Sauvegardez APRÈS avoir reçu le(s) Numéro de cas et le Numéro de soumission. Renommez votre fichier pour y inclure le Numéro de soumission.";
			$scope.howToSubmitSectionBulletMsg3="Une fois le formulaire soumis avec succès, une fenêtre contextuelle s\'ouvrira et elle affichera la confirmation d\'envoi de la soumission ainsi que le(s) Numéro de cas et le Numéro de soumission.";
			$scope.howToSubmitSectionBulletMsg4="Sauvegardez les renseignements de votre formulaire en ligne lorsque le(s) Numéro de cas et le Numéro de soumission sont présents sur le formulaire. Veuillez consulter la section « Comment sauvegarder » pour de plus amples détails.";
			$scope.alertMsg1 = "Confirmation : Les renseignements des " + $scope.uploadSideBtnMsg + " ont été téléchargées dans le formulaire en ligne.";
		  	$scope.alertMsg2 = "Avertissement : Le fichier choisi ne peut être lu pour les raisons suivantes :<br>  • Le fichier est peut être endommagé <br> • Vous avez sélectionné un fichier de renseignement qui n'est pas un pour des " + $scope.uploadSideBtnMsg + ". Veuillez vous assurer que le fichier sélectionné est pour le formulaire en ligne soit ";
		    $scope.alertMsg2_post = "";
		    $scope.alertMsg3 = "Avertissement : Vous avez cliqué sur « Télécharger les renseignements ». Un fichier de renseignements pour des "+ $scope.uploadSideBtnMsg + " doit être choisi avant que vous essayez d'en télécharger un dans le formulaire en ligne." +
		     		"<br><br>Veuillez choisir un fichier à l'aide du bouton « Parcourir »";
		    $scope.alertMsg6="Avertissement : Vous avez téléchargé un Formulaire de rappel pour instrument médicaux précédemment envoyé à Santé Canada. Le type de soumission a été modifiée automatiquement à \"Mise à jour\".";
		    $scope.title="Titre";
		}
	}
}
});

//This directive is used to replace text in the document, import/export and submit sections
//for those that are not common and are specific to a form
angular.module('commonCtrl').directive('setTextVol', function (commonCtrlMessages) {
return {
	restrict: 'A',
	controller: function($scope) 
	{
		var language = $("html").attr("lang");
		if(language=="en")
		{
			$scope.formTitle="Health Product Complaint Form (FRM-0317)";
			$scope.submitTitleInsertVal="How to submit your Health Product Complaint Form";
			$scope.sectionNumber="";
			$scope.uploadSideBtnMsg="Health Product Complaint Form";
			$scope.howToViewFormHeader="Viewing or editing a previously saved Health Product Complaint Form";
			$scope.howToSaveFormHeader="Saving your Health Product Complaint Form information";
			//$scope.saveViewMainTitle1='How to save your Health Product Complaint Form or edit a previously saved Health Product Complaint Form';
			$scope.saveViewMainTitle1="How to save your Health Product Complaint Form";
			$scope.saveViewMainTitle2="How to view/edit your previous Health Product Complaint Form";
			
			$scope.howToViewFormMsg1='From a blank form webpage (use F5/refresh to clear current form and refresh the page).';
			$scope.howToViewFormMsg7='Ensure the online form is empty (does not contain information from another Health Product Complaint Form) BEFORE you upload your information file.';
			$scope.howToViewFormMsg8='In order for others to view OR edit the content of your Health Product Complaint Form, they must first find the online form on the Health Canada Website, view it on their browser, then upload the information file you forwarded to them.';
			$scope.formIdentifierVal="MD-IM-0005.08";
			$scope.lstSubmitOption=$scope.lstSubmitOptions;
			$scope.lstDocumentTypes=$scope.lstDocumentTypes;
			$scope.DocumentsTitle="Documents and pictures";
			$scope.DocumentsSubText="Add any additional information you wish to include in the Health Product Complaint.";

			$scope.documentListExample="Examples:";
			$scope.documentListExample1="Photos of product packaging (all sides including labels)";
			$scope.documentListExample2="Photos of contamination, if visible";
			$scope.documentListExample3="Photo or screen capture of advertising";
			$scope.documentListExample4="Package insert";
			$scope.documentListExample5="Certificate of analysis and/or other testing results";
			$scope.documentListExample6="Sales receipt/invoice etc.";
			
			$scope.documentImportantNotice="<h4><u>IMPORTANT:</u></h4>The photos or documents provided may be shared with the implicated individual(s) or other organizations in order to address this complaint. Please limit the information you submit to what is needed to support the complaint (e.g. do not include images of individual(s) or other identifying information in the backgrounds of photos).";

			$scope.caseAndSbmssnNoMsgMedicalForms="The Case Number(s) and Submission Number are assigned by Health Canada when you submit the form online. A Case Number will be assigned to each Product identified in this online form. The Case Number will be presented on the left of the Product Name.";
		//	$scope.howToSaveFormMsg5="Save AFTER the Case Number(s) and Submission Number are provided.  Rename your file to include the Submission Number.";
			$scope.howToSubmitSectionBulletMsg3="You will see a pop up displaying a confirmation that your submission was successful along with the assigned Case Number(s) and Submission Number.";
			$scope.howToSubmitSectionBulletMsg4="Save the information entered on the online form on your computer once the Case Number(s) and Submission Number are provided.  See section on 'How to save' for more details.";
			$scope.alertMsg1 = "Confirmation: The " + $scope.uploadSideBtnMsg + " information was uploaded onto the online form.";
		    $scope.alertMsg2 = "Warning: Unable to read the file selected for one of the following reasons:<br> • The file selected might be damaged<br> • You selected an Information file that is not a " + $scope.uploadSideBtnMsg + ". Please ensure the file selected is for online form with following Form Titles ";
		    $scope.alertMsg2_post = "";
		    $scope.alertMsg3 = 'Warning: You clicked on "Upload Information". A ' + $scope.uploadSideBtnMsg + ' Information file must be selected before you attempt to upload one. <br><br>Please select a file using the "Browse" button.';
		    $scope.alertMsg6= $scope.alertMsg1;
		    $scope.title="Title";
			$scope.howToSaveFormMsgMain2='We also recommend that you save a readable copy of your form (e.g. "Print to PDF" from the webpage) should you wish to share the ' + formList['MD-IM-0005.08'].formName + ' with third parties.';
		}
		else if(language=="fr")
		{
			$scope.formTitle="Formulaire de plainte d\'un produit de santé (FRM-0317)";
			$scope.submitTitleInsertVal="Comment soumettre votre Formulaire de plainte d\'un produit de santé";
			$scope.sectionNumber="";
			$scope.uploadSideBtnMsg="Formulaire de plainte d\'un produit de santé";
			$scope.howToViewFormHeader="Consulter ou modifier les renseignements d'un Formulaire de plainte d\'un produit de santé préalablement sauvegardé";
			$scope.howToSaveFormHeader="Sauvegarder les renseignements de votre Formulaire de plainte d\'un produit de santé";
			$scope.saveViewMainTitle1='Comment sauvegarder votre Formulaire de plainte d\'un produit de santé';
			$scope.saveViewMainTitle2='Comment consulter ou modifier un Formulaire de plainte d\'un produit de santé préalablement sauvegardé';
			$scope.howToViewFormMsg1='À partir d\'un formulaire vierge de la page Web (tapez F5 ou Actualiser pour vider le formulaire et rafraîchir la page).';
			$scope.howToViewFormMsg7=' Assurez-vous que le formulaire en ligne soit vide (ne contienne pas de renseignements d\'un autre Formulaire de plainte d\'un produit de santé) AVANT de télécharger les renseignements.';
			$scope.howToViewFormMsg8=' Pour permettre à d\'autre de consulter ou modifier le contenu de votre  Formulaire de plainte d\'un produit de santé, ils doivent d\'abord trouver le formulaire en ligne sur le site Web de Santé Canada, puis le visionnez dans leur navigateur, et enfin télécharger le fichier que vous leur avez fait parvenir.';
			$scope.formIdentifierVal="MD-IM-0006.08";
			$scope.lstSubmitOption=$scope.lstSubmitOptionsF;
			$scope.lstDocumentTypes=$scope.lstDocumentTypesF;
			$scope.DocumentsTitle="Documents et images";
			$scope.DocumentsSubText="Ajouter toute information supplémentaire que vous désirez joindre au Formulaire de plainte d\'un produit de santé.";
			
			$scope.documentListExample="Exemples:";
			$scope.documentListExample1="Photos de l'emballage du produit (toutes les faces, y compris les étiquettes)";
			$scope.documentListExample2="Photos de la contamination, si elle est visible";
			$scope.documentListExample3="Photo ou capture d'écran de la publicité";
			$scope.documentListExample4="Notice d'emballage";
			$scope.documentListExample5="Certificat d'analyse et/ou autres résultats de tests";
			$scope.documentListExample6="Reçu de vente/facture, etc";
			
			$scope.documentImportantNotice="<h4><u>IMPORTANT:</u></h4> Les photos ou les documents fournis peuvent être partagés avec la ou les personnes concernées ou d’autres organisations afin de traiter cette plainte. Veuillez limiter les renseignements que vous soumettez à ce qui est nécessaire pour appuyer la plainte (p. ex., éviter d’inclure des images de personnes ou d’autres renseignements pouvant identifier des personnes dans les arrière-plans des photos).";
			
			$scope.caseAndSbmssnNoMsgMedicalForms="Le(s) Numéro de cas et le Numéro de soumission sont attribués par Santé Canada quand vous soumettez le formulaire en ligne. Un Numéro de cas est attribué à chacun des produits identifiés dans ce formulaire en ligne. Le Numéro de cas sera affiché à gauche du nom du produit.";
		//	$scope.howToSaveFormMsg5="Sauvegardez APRÈS avoir reçu le(s) Numéro de cas et le Numéro de soumission. Renommez votre fichier pour y inclure le Numéro de soumission.";
			$scope.howToSubmitSectionBulletMsg3="Une fois le formulaire soumis avec succès, une fenêtre contextuelle s\'ouvrira et elle affichera la confirmation d\'envoi de la soumission ainsi que le(s) Numéro de cas et le Numéro de soumission.";
			$scope.howToSubmitSectionBulletMsg4="Sauvegardez les renseignements de votre formulaire en ligne lorsque le(s) Numéro de cas et le Numéro de soumission sont présents sur le formulaire. Veuillez consulter la section « Comment sauvegarder » pour de plus amples détails.";
			$scope.alertMsg1 = "Confirmation : Les renseignements du " + $scope.uploadSideBtnMsg + " ont été téléchargées dans le formulaire en ligne.";
		  	$scope.alertMsg2 = "Avertissement : Le fichier choisi ne peut être lu pour les raisons suivantes :<br>  • Le fichier est peut être endommagé <br> • Vous avez sélectionné un fichier de renseignement qui n'est pas un " + $scope.uploadSideBtnMsg + ". Veuillez vous assurer que le fichier sélectionné est pour le formulaire en ligne soit ";
		    $scope.alertMsg2_post = "";
		    $scope.alertMsg3 = "Avertissement : Vous avez cliqué sur « Télécharger les renseignements ». Un fichier de renseignements pour un "+ $scope.uploadSideBtnMsg + " doit être choisi avant que vous essayez d'en télécharger un dans le formulaire en ligne." +
		     		"<br><br>Veuillez choisir un fichier à l'aide du bouton « Parcourir »";
		    $scope.alertMsg6= $scope.alertMsg1;		
		    $scope.title="Titre";
			$scope.howToSaveFormMsgMain2='Nous vous recommandons également d’enregistrer une copie lisible de votre formulaire (p. ex. « Imprimer au format PDF » à partir de la page Web) si vous souhaitez partager votre ' + formList['MD-IM-0006.08'].formName + ' avec des tiers.';
		}
	}
}
});


//This directive is used to replace text in the document, import/export and submit sections
//for those that are not common and are specific to a form
angular.module('commonCtrl').directive('setTextWhmb', function (commonCtrlMessages) {
return {
	restrict: 'A',
	controller: function($scope) 
	{
		var language = $("html").attr("lang");
		$scope.documentBoxTitle = 'Document';
		if(language=="en")
		{
			$scope.submitTitleInsertVal="How to submit your Claim for Exemption - Section 5";
			$scope.sectionNumber="- Section 11";
			$scope.uploadSideBtnMsg="";
			$scope.howToViewFormHeader="Viewing or editing a previously saved Claim for Exemption";
			$scope.howToSaveFormHeader="Saving your Claim for Exemption";
			$scope.saveViewMainTitle1="How to save your Form - Section 6";
			$scope.saveViewMainTitle2="How to view/edit your previous Form - Section 7";
			$scope.howToSaveFormMsgMain1='You must save a copy of your form in the .HCXS file format (default). You will need this copy in order to submit an amendment or to discontinue the sale of the product. Please note that .HCXS files can only be viewed by uploading them into Section 7 of a blank form – they cannot be opened/accessed outside the form.';
			$scope.howToViewFormMsg1='From a blank form webpage, use F5/refresh to clear current form and refresh the page.';
			$scope.howToViewFormMsg7='Ensure the online form is empty (does not contain information from another Incident Report for Industry) BEFORE you upload your information file.';
			$scope.howToViewFormMsg8='In order for others to view OR edit the content of your Incident Report for Industry, they must first find the online form on the Health Canada Website, view it on their browser, then upload the information file you forwarded to them.';
			$scope.formIdentifierVal="HPP-PPD-0001.08";
			$scope.lstSubmitOption=$scope.lstSubmitOptions;
			$scope.lstDocumentTypes=$scope.lstDocumentTypes;
			$scope.lstClaimDocumentTypes=$scope.lstClaimDocumentTypes;
			$scope.DocumentsTitle="General Documents - Section 2";
			$scope.DocumentsSubText="Include documents which apply to all claims in this submission.";
			//$scope.howToSaveFormMsg5="Save AFTER the Case Number and Submission Number are provided. Rename your file to include the Case Number and Submission Number.";
			$scope.howToSubmitSectionBulletMsg3="You will see a pop-up displaying a confirmation that your submission was successful along with the assigned Case Number and Submission Number.";
			$scope.howToSubmitSectionBulletMsg4="Save the information entered on the online form on your computer once the Case Number and Submission Number are provided.  See section on 'How to save' for more details.";
			$scope.howToSubmitSectionBulletMsg5="";
			$scope.alertMsg1 = "Confirmation: The " + $scope.uploadSideBtnMsg + " information was uploaded onto the online form.";
		    $scope.alertMsg2 = "Warning: Unable to read the file selected for one of the following reasons:<br> <ul><li>The file selected might be damaged</li><li>You selected an Information file that is not right one. Please ensure the file selected is for online form with Form Titles ";
		    $scope.alertMsg2_post = "</li></ul>";
		    $scope.alertMsg3 = 'Warning: You clicked on "Upload Information". An ' + $scope.uploadSideBtnMsg + ' Information file must be selected before you attempt to upload one. <br><br>Please select a file using the "Browse" button.';
		    $scope.title="Title";
		    $scope.formTitle = "Claim for Exemption under the Hazardous Materials Information Review Act - Application Form";
		    
		    $scope.ClaimDocumentsSubText = "Provide the Safety Data Sheet and/or label in English and French and any other required documents.";

		    $scope.claimDuplicationMsg = 'Warning: At least one document you attempted to attach is a duplicate of a document already attached to your online form. See warning for details.';
		    $scope.claimFileUploadSuccessMsg = 'Confirmation: Document(s) attached successfully to the form. Please select document type(s) and enter a title(s).';
		    $scope.fileUploadSuccessMsg = 'Confirmation: Document(s) attached successfully to the form. Please select document type(s) and enter a title(s).';
			$scope.howToSaveFormMsgMain2='We also recommend that you save a readable copy of your form (e.g. "Print to PDF" from the webpage) should you wish to share the ' + formList['HPP-PPD-0001.08'].formName + ' with third parties.';
		}
		else if(language=="fr")
		{
			$scope.submitTitleInsertVal="Comment soumettre votre demande de dérogation - Section 5";
			$scope.sectionNumber="- Section 11";
			$scope.uploadSideBtnMsg="";
			$scope.howToViewFormHeader="Consulter ou modifier les renseignements d'une demande de dérogation préalablement sauvegardée";
			$scope.howToSaveFormHeader="Sauvegarder les renseignements de votre demande de dérogation";
			$scope.saveViewMainTitle1="Comment sauvegarder votre formulaire - Section 6";
			$scope.howToSaveFormMsgMain1="Vous devez enregistrer une copie de votre formulaire au format de fichier .HCXS (par défaut). Vous aurez besoin de cette copie pour soumettre une modification ou un arrêt de la vente.  Veuillez noter que les fichiers .HCXS ne peuvent être consultés qu’en les téléchargeant dans la section 7 d’un formulaire vierge – ils ne peuvent pas être ouverts/accessibles en dehors du formulaire.";
			$scope.saveViewMainTitle2="Comment consulter ou modifier un formulaire préalablement sauvegardé - Section 7";
			$scope.howToViewFormMsg1="À partir d'un formulaire vierge de la page Web, tapez F5 ou Actualiser pour vider le formulaire et rafraîchir la page.";
			$scope.howToViewFormMsg7=' Assurez-vous que le formulaire en ligne soit vide (ne contienne pas de renseignements d\'un autre Rapport d\'incident) AVANT de télécharger les renseignements.';
			$scope.howToViewFormMsg8=' Pour permettre à d\'autre de consulter ou modifier le contenu de votre Rapport d\'incident pour l\'industrie, ils doivent d\'abord trouver le formulaire en ligne sur le site Web de Santé Canada, puis le visionnez dans leur navigateur, et enfin télécharger le fichier que vous leur avez fait parvenir.';
			$scope.formIdentifierVal="HPP-PPD-0002.08";
			$scope.lstSubmitOption=$scope.lstSubmitOptionsF;
			$scope.lstDocumentTypes=$scope.lstDocumentTypesF;
			$scope.lstClaimDocumentTypes=$scope.lstClaimDocumentTypesF;
			$scope.DocumentsTitle="Documents Généraux - Section 2";
			$scope.DocumentsSubText="Inclure les documents qui s'appliquent à toutes les demandes de dérogation dans cette soumission.";
		//	$scope.howToSaveFormMsg5="Sauvegardez APRÈS avoir reçu le Numéro de cas et le Numéro de soumission. Renommez votre fichier pour y inclure le Numéro de cas et le Numéro de soumission.";
			$scope.howToSubmitSectionBulletMsg3="Une fois le formulaire soumis avec succès, une fenêtre contextuelle s\'ouvrira et elle affichera la confirmation d\'envoi de la soumission ainsi que le Numéro de cas et le Numéro de soumission.";
			$scope.howToSubmitSectionBulletMsg4="Sauvegardez les renseignements de votre formulaire en ligne lorsque le Numéro de cas et le Numéro de soumission sont fournis sur le formulaire. Veuillez consulter la section « Comment sauvegarder » pour plus de détails.";
			$scope.howToSubmitSectionBulletMsg5="";
			$scope.alertMsg1 = "Confirmation : Les renseignements du " + $scope.uploadSideBtnMsg + " ont été téléchargées dans le formulaire en ligne.";
		  	$scope.alertMsg2 = "Attention : Le fichier choisi ne peut être lu pour les raisons suivantes :<br><ul><li>Le fichier est peut être endommagé </li><li>Vous avez sélectionné un fichier d'information qui n'est pas le bon. Veuillez vous assurer que le fichier sélectionné est pour le formulaire en ligne soit ";
		    $scope.alertMsg2_post = "</li></ul>";
		    $scope.alertMsg3 = "Attention : Vous avez cliqué sur « Télécharger les renseignements ». Un fichier de renseignements pour un "+ $scope.uploadSideBtnMsg + " doit être choisi avant que vous essayez d'en télécharger un dans le formulaire en ligne." +
		     		"<br><br>Veuillez choisir un fichier à l'aide du bouton « Parcourir »";
		    $scope.title="Titre";
		    $scope.formTitle = "Demande de dérogation en vertu de la Loi sur le contrôle des renseignements relatifs aux matières dangereuses - Formulaire de demande";
		    $scope.ClaimDocumentsSubText = "Fournir la fiche de données de sécurité et/ou l’étiquette en anglais et en français ainsi que tout autre document requis."
		    $scope.claimDuplicationMsg = "Avertissement: Au moins un document que vous avez tenté d\'ajouter est un double d\'un document déjà ajouté au formulaire en ligne. Voir l’avertissement sur la demande pour les détails.";
		    $scope.claimFileUploadSuccessMsg = "Avertissement:  Le(s) document(s) sélectionné(s) joint(s) avec succès à la demande. Veuillez sélectionner le(s) type(s) de document et saisir le(s) titre(s).";
		    $scope.fileUploadSuccessMsg = "Avertissement: Le(s) document(s) sélectionné(s) joint(s) avec succès à la demande. Veuillez sélectionner le(s) type(s) de document et saisir le(s) titre(s).";
			$scope.howToSaveFormMsgMain2='Nous vous recommandons également d’enregistrer une copie lisible de votre formulaire (p. ex. « Imprimer au format PDF » à partir de la page Web) si vous souhaitez partager votre ' + formList['HPP-PPD-0002.08'].formName + ' avec des tiers.';
		}
	}
}
});


angular.module('commonCtrl').directive('commonSubmitOnlineIncidentReport', function() {
	return{templateUrl:'formTemplates/HowToSubmitOnlineIncidentReport.html'};
});
angular.module('commonCtrl').directive('commonSubmitOnlineMedicalReport', function() {
	return{templateUrl:'formTemplates/HowToSubmitOnlineMedicalReport.html'};
});
angular.module('commonCtrl').directive('commonSubmitOnlineExplanation', function() {
	return{templateUrl:'formTemplates/HowToSubmitOptionExplanationAndButton.html'};
});
angular.module('commonCtrl').directive('commonSubmitPrint', function() {
	return{templateUrl:'formTemplates/HowToSubmitPrintOption.html'};	
});
angular.module('commonCtrl').directive('commonSubmitOnline', function() {
	return{templateUrl:'formTemplates/HowToSubmitOnlineOption.html'};	
});
angular.module('commonCtrl').directive('commonSubmitOnlineOnlyFire', function() {
	return{templateUrl:'formTemplates/HowToSubmitOnlineOnlyIncidentReport.html'};	
});
angular.module('commonCtrl').directive('commonSubmitOnlineOnlyIncidentReport', function() {
	return{templateUrl:'formTemplates/HowToSubmitOnlineOnlyIncidentReport.html'};	
});


angular.module('commonCtrl').directive('commonSubmitOnlineOnlyIncidentReportCaptcha', function() {
	return{templateUrl:'formTemplates/HowToSubmitOnlineOnlyIncidentReportCaptcha.html'};
});

angular.module('commonCtrl').directive('commonSubmitOnlineOnlyIncidentReportCaptchaFr', function() {
	return{templateUrl:'formTemplates/HowToSubmitOnlineOnlyIncidentReportCaptcha_FR.html'};
});

angular.module('commonCtrl').directive('commonSaveReport', function() {
	return{templateUrl:'formTemplates/HowToSaveReport.html'};
});
angular.module('commonCtrl').directive('commonViewReport', function() {
	return{templateUrl:'formTemplates/HowToViewOrEditReport.html'};
});

angular.module('commonCtrl').directive('commonViewReportProd', function() {
	return{templateUrl:'formTemplates/HowToViewOrEditReportProd.html'};
});

angular.module('commonCtrl').directive('commonSaveViewReportMain', function() {
	return{templateUrl:'formTemplates/HowToSaveAndViewMain.html'};
});

angular.module('commonCtrl').directive('commonSaveViewReportMainProd', function() {
	return{templateUrl:'formTemplates/HowToSaveAndViewMainProd.html'};
});

angular.module('commonCtrl').directive('commonAttachDocument', function() {
	return{templateUrl:'formTemplates/DocumentAttaching.html'};
});
angular.module('commonCtrl').directive('commonAttachDocumentTransport', function() {
	return{templateUrl:'formTemplates/DocumentAttachingTransport.html'};
});
angular.module('commonCtrl').directive('commonAttachDocumentFood', function() {
	return{templateUrl:'formTemplates/DocumentAttachingFood.html'};
});
angular.module('commonCtrl').directive('commonDocumentsNotAccepted', function() {
	return{templateUrl:'formTemplates/DocumentsNotAccepted.html'};
});
angular.module('commonCtrl').directive('commonDocumentSize', function() {
	return{templateUrl:'formTemplates/DocumentSize.html'};
});
angular.module('commonCtrl').directive('commonRemoveDocument', function() {
	return{templateUrl:'formTemplates/DocumentRemove.html'};
});

angular.module('commonCtrl').directive('commonDocumentsMain',function()
{
	return{templateUrl:'formTemplates/DocumentsMain.html'};
});
angular.module('commonCtrl').directive('commonDocumentsMainWcag',function()
		{
			return{templateUrl:'formTemplates/DocumentsMainWCAG.html'};
		});
angular.module('commonCtrl').directive('commonDocumentsMainWcagFr',function()
		{
			return{templateUrl:'formTemplates/DocumentsMainWCAG_FR.html'};
		});
angular.module('commonCtrl').directive('commonDocumentsMainProd',function()
		{
			return{templateUrl:'formTemplates/DocumentsMainProd.html'};
		});
angular.module('commonCtrl').directive('commonDocumentsMainFood',function()
		{
			return{templateUrl:'formTemplates/DocumentsMainFood.html'};
		});

angular.module('commonCtrl').directive('commonDocumentsMainHazard',function()
		{
			return{templateUrl:'formTemplates/DocumentsMainHazard.html'};
		});
angular.module('commonCtrl').directive('commonDocumentsMainBrowseButtonHazard',function()
		{
			return{templateUrl:'formTemplates/DocumentsMain_BrowseButtonHazard.html'};
		});
angular.module('commonCtrl').directive('commonDocumentsMainClaim',function()
		{
			return{
			      restrict:'AE',
			      scope: true,
				templateUrl:'formTemplates/DocumentsMainClaim.html'
			};
		});

angular.module('commonCtrl').directive('commonDocumentsMainRecall',function()
		{
			return{templateUrl:'formTemplates/DocumentsMainRecall.html'};
		});
angular.module('commonCtrl').directive('commonDocumentsMainTransport',function()
		{
			return{templateUrl:'formTemplates/DocumentsMainTransport.html'};
		});
angular.module('commonCtrl').directive('commonDocumentsMainEnquiry',function()
		{
			return{templateUrl:'formTemplates/DocumentsMainEnquiry.html'};
		});

angular.module('commonCtrl').directive('commonDocumentsMainBodyPanel',function()
{
	return{templateUrl:'formTemplates/DocumentsMain_PanelBody.html'};
});
angular.module('commonCtrl').directive('commonDocumentsMainBodyPanelWcag',function()
		{
			return{templateUrl:'formTemplates/DocumentsMain_PanelBodyWCAG.html'};
		});
angular.module('commonCtrl').directive('commonDocumentsMainBodyPanelWcagFr',function()
		{
			return{templateUrl:'formTemplates/DocumentsMain_PanelBodyWCAG_FR.html'};
		});
angular.module('commonCtrl').directive('commonDocumentsMainBodyPanelProd',function()
		{
			return{templateUrl:'formTemplates/DocumentsMain_PanelBodyProd.html'};
		});
angular.module('commonCtrl').directive('commonDocumentsMainBodyPanelRecall',function()
{
	return{templateUrl:'formTemplates/DocumentsMain_PanelBodyRecall.html'};						
});
angular.module('commonCtrl').directive('commonDocumentsMainBodyPanelTransport',function()
{
	return{templateUrl:'formTemplates/DocumentsMain_PanelBodyTransport.html'};						
});
angular.module('commonCtrl').directive('commonDocumentsMainBodyPanelEnquiry',function()
		{
			return{templateUrl:'formTemplates/DocumentsMain_PanelBodyEnquiry.html'};						
		});
angular.module('commonCtrl').directive('commonDocumentsMainBodyPanelFood',function()
{
	return{templateUrl:'formTemplates/DocumentsMain_PanelBodyFood.html'};						
});
angular.module('commonCtrl').directive('commonDocumentsMainBodyPanelHazard',function()
		{
			return{templateUrl:'formTemplates/DocumentsMain_PanelBodyHazard.html'};
		});

angular.module('commonCtrl').directive('commonDocumentsMainBodyPanelClaim',function()
		{
			return{templateUrl:'formTemplates/DocumentsMain_PanelBodyClaim.html'};						
		});


angular.module('commonCtrl').directive('commonDocumentsMainBrowseButton',function()
{
	return{	templateUrl:'formTemplates/DocumentsMain_BrowseButton.html'};	
});

angular.module('commonCtrl').directive('commonDocumentsMainBrowseButtonFood',function()
{
	return{	templateUrl:'formTemplates/DocumentsMain_BrowseButtonFood.html'};	
});

angular.module('commonCtrl').directive('commonDocumentsMainBrowseButtonClaim',function()
		{
			return{	templateUrl:'formTemplates/DocumentsMain_BrowseButtonClaim.html'};	
		});
angular.module('commonCtrl').directive('commonDocumentsMainCsmtc',function()
		{
			return{	templateUrl:'formTemplates/DocumentsMainCsmtc.html'};	
		});
angular.module('commonCtrl').directive('commonDocumentsMainBodyPanelCsmtc',function()
		{
			return{	templateUrl:'formTemplates/DocumentsMain_PanelBodyCsmtc.html'};	
		});
angular.module('commonCtrl').directive('commonDocumentsMainBrowseButtonCsmtc',function()
		{
			return{	templateUrl:'formTemplates/DocumentsMain_BrowseButtonCsmtc.html'};	
		});
angular.module('commonCtrl').directive('commonSave', function(){
			return{	templateUrl:'formTemplates/HowToSaveMain.html'};	
		});
angular.module('commonCtrl').directive('commonImport',function()
		{
			return{	templateUrl:'formTemplates/HowToViewMain.html'};	
		});


angular.module('commonCtrl').directive('commonMessageDisplay', function() {
	return {	
	restrict: 'A',
	controller: function($scope, commonCtrlLabels,commonCtrlMessages,commonCtrlArrays,commonCtrlDropDownListValues) 
		{
		$scope.formEnvironment = radar_environment_name; 
		//Hide the top corner yellow box only for production environment
		if($scope.formEnvironment=="PROD")
		{
			document.getElementById('form_environnement').type = "hidden";
		}
		else
		{
			document.getElementById('form_environnement').type = "text";
		}		
	
		//Change the language switching link to add prefix for the french version of the site 
		//Only pages those pages with a language switching link pointing to a french form will have the prefix added.
		var hrefVar =$("a[lang]").attr("href");
		if( hrefVar != undefined ){
			var indexOfDot = hrefVar.indexOf(".");
			var formIdentifierValue=hrefVar.substring(0,indexOfDot);
			var indexDash=formIdentifierValue.lastIndexOf("-");
			var formIdNew=formIdentifierValue.substring(indexDash+1,formIdentifierValue.length);
			
			if(formIdNew.indexOf("2")!=-1 || formIdNew.indexOf("4")!=-1 || formIdNew.indexOf("6")!=-1 ||  formIdNew.indexOf("8")!=-1)
			{	
				var href=$('li').find('a').attr('href'); 
				var prefix= typeof radar_french_url == "undefined" ? "" : radar_french_url;
				var hrefVarNew=prefix+hrefVar; 
				$("a[lang]").attr("href",hrefVarNew) 
			}
			else
			{
				var href=$('li').find('a').attr('href'); 
				var prefix= typeof radar_english_url == "undefined" ? "" : radar_english_url;
				var hrefVarNew=prefix+hrefVar; 
				$("a[lang]").attr("href",hrefVarNew) 
			}
		}

		//A style color of green identifies the environment to be Training
		//A style color of yellow identifies the environment to be Development or CATE or TEST or PRODUCTIOn
		$scope.formEnvironmentstyleColor ="background-color:yellow";
			var language = $( "html" ).attr("lang"); 		
			$scope.canUseMSSaveorOpenBlobMthd = canUseMsSaveOrOpenBlobMthd();
			$scope.fileExtensionList=commonCtrlArrays.fileExtensionList;
			$scope.lstCountries=commonCtrlDropDownListValues.lstCountries;
			$scope.lstCountriesF=commonCtrlDropDownListValues.lstCountriesF;
			$scope.lstProvinces=commonCtrlDropDownListValues.lstProvinces;
			$scope.lstProvincesF=commonCtrlDropDownListValues.lstProvincesF;
			$scope.lstStates=commonCtrlDropDownListValues.lstStates;
			$scope.lstStatesF=commonCtrlDropDownListValues.lstStatesF;  

			$scope.lstEngFraCa=commonCtrlDropDownListValues.lstEngFraCa;
			$scope.lstEngFraUS=commonCtrlDropDownListValues.lstEngFraUS;
				if(language=='en')
				{
					$scope.duplicationMsg=commonCtrlMessages.duplicationMsg_en;
					$scope.duplicationContentMsg=commonCtrlMessages.duplicationContentMsg_en;
					
					$scope.fileUploadFailed = commonCtrlMessages.fileUploadFailed_en;
					
					$scope.mimeTypeNotAcceptMsg=commonCtrlMessages.mimeTypeNotAcceptMsg_en;
					$scope.totalFileSizeMaxExceedMsg=commonCtrlMessages.totalFileSizeMaxExceedMsg_en;
					$scope.singleFileSizeMaxExceedMsg=commonCtrlMessages.singleFileSizeMaxExceedMsg_en;
					$scope.fileNameLengthExceedMsg=commonCtrlMessages.fileNameLengthExceedMsg_en;
					$scope.fileUploadSuccessMsg=commonCtrlMessages.fileUploadSuccessMsg_en;
					
					$scope.numFileUploadMsg=commonCtrlLabels.numFileUploadMsg_en;
					$scope.totalFileSizeUploadMsg=commonCtrlLabels.totalFileSizeUploadMsg_en;
					$scope.maximumFileSizeMsg=commonCtrlLabels.maximumFileSizeMsg_en;
					$scope.rejectedFilesMsg=commonCtrlLabels.rejectedFilesMsg_en;
					$scope.fileNameMsgLbl=commonCtrlLabels.fileNameMsgLbl_en;
					$scope.fileNameMsg=commonCtrlLabels.fileNameMsg_en;
					$scope.documentType = commonCtrlLabels.documentType_en;
					$scope.title = commonCtrlLabels.title_en;
					$scope.docTypeReminderMsg = commonCtrlLabels.docTypeReminderMsg_en;
					
					$scope.lstStates=commonCtrlDropDownListValues.lstStates;
					$scope.lstSubmitOptions=commonCtrlDropDownListValues.lstSubmitOptions;
					$scope.lstAgeRange=commonCtrlDropDownListValues.lstAgeRange;
					$scope.lstLanguage=commonCtrlDropDownListValues.lstLanguage;
					$scope.selectDocumentType="Select Document type";
				
					 // CONFIRM BOX MESSAGES
					$scope.deleteDocumentMsg = "Document";
					$scope.deleteAllDocumentsMsg ="Documents";
					
					$scope.caseAndSbmssnNoMsgIncidentForms=commonCtrlMessages.caseAndSbmssnNoMsgIncidentForms_en;	
					
					$scope.howToSubmitSectionBulletMsg1=commonCtrlMessages.howToSubmitSectionBulletMsg1_en;
					$scope.howToSubmitSectionBulletMsg2=commonCtrlMessages.howToSubmitSectionBulletMsg2_en;
					
					$scope.submitProceedBtn=commonCtrlLabels.submitProceedBtn_en;
					$scope.submitProceedBtn03B=commonCtrlLabels.submitProceedBtn03B_en;
					$scope.submitWaitBtn=commonCtrlLabels.submitWaitBtn_en;
					$scope.caseNumberTextBox=commonCtrlLabels.caseNumberTextBox_en;
					$scope.submissionNumberTextBox=commonCtrlLabels.submissionNumberTextBox_en;
					
					$scope.howToViewFormMsg2=commonCtrlMessages.howToViewFormMsg2_en;
					$scope.howToViewFormMsg3=commonCtrlMessages.howToViewFormMsg3_en;
					$scope.howToViewFormMsg4=commonCtrlMessages.howToViewFormMsg4_en;
					$scope.howToViewFormMsg5=commonCtrlMessages.howToViewFormMsg5_en;
					$scope.howToViewFormMsg6=commonCtrlMessages.howToViewFormMsg6_en;
					$scope.htmlFormHelpLink=commonCtrlMessages.htmlFormHelpLink_en;   
					$scope.htmlFormHelpLinkText=commonCtrlMessages.htmlFormHelpLinkText_en;
					
					$scope.howToSaveFormMsgMain=commonCtrlMessages.howToSaveFormMsgMain_en;
					$scope.howToSaveFormMsgMain1=commonCtrlMessages.howToSaveFormMsgMain1_en;
					$scope.howToSaveFormMsgMain2=commonCtrlMessages.howToSaveFormMsgMain2_en;
					$scope.howToSaveFormMsgMain3=commonCtrlMessages.howToSaveFormMsgMain3_en;
					$scope.howToSaveFormMsg=commonCtrlMessages.howToSaveFormMsg_en;
					$scope.howToSaveFormMsg1=commonCtrlMessages.howToSaveFormMsg1_en;
					//$scope.howToSaveFormMsg1a=commonCtrlMessages.howToSaveFormMsg1a_en;
					$scope.howToSaveFormMsg2=commonCtrlMessages.howToSaveFormMsg2_en;
					$scope.howToSaveFormMsg3=commonCtrlMessages.howToSaveFormMsg3_en;
					$scope.howToSaveFormMsg4=commonCtrlMessages.howToSaveFormMsg4_en;
					$scope.howToSaveFormMsg6=commonCtrlMessages.howToSaveFormMsg6_en;
					$scope.howToSaveFormLinkMsg=commonCtrlMessages.howToSaveFormLinkMsg_en;
					$scope.howToViewformButton=commonCtrlMessages.howToViewformButton_en;
					
					$scope.TIPSMsg=commonCtrlMessages.TIPSMsg_en;
					$scope.informationTextMsg=commonCtrlMessages.informationTextMsg_en;
					$scope.reportTextMsg=commonCtrlMessages.reportTextMsg_en;
					
					$scope.saveViewMainMsg=commonCtrlMessages.saveViewMainMsg_en;				
			
					$scope.printOption1=commonCtrlMessages.printOption1_en;
					$scope.printOptionAddress1=commonCtrlMessages.printOptionAddress1_en;
					$scope.printOptionAddress2=commonCtrlMessages.printOptionAddress2_en;
					$scope.printOptionAddress3=commonCtrlMessages.printOptionAddress3_en;
					$scope.printOptionAddress4=commonCtrlMessages.printOptionAddress4_en;
					$scope.printOptionAddress5=commonCtrlMessages.printOptionAddress5_en;
					$scope.printOptionAddress6=commonCtrlMessages.printOptionAddress6_en;
					$scope.printOptionAddress7=commonCtrlMessages.printOptionAddress7_en;
					$scope.submitSelectOptionLbl=commonCtrlLabels.submitSelectOptionLbl_en;
					$scope.submitOptionsLbl=commonCtrlLabels.submitOptionsLbl_en; 
					$scope.formIdentifierLbl=commonCtrlLabels.formIdentifierLbl_en;
					$scope.formIdentifierVal=commonCtrlLabels.formIdentifierVal_en;
					$scope.documentSizeTitle='Document size:';
					$scope.documentSizeTitleBullet1='The size of the individual documents attached to the form will be tallied and cannot exceed a total size of 70 Mb.';
					$scope.documentSizeTitleBullet2='';
					$scope.documentNotAccepted='Documents that are not accepted:';
					$scope.documentNotAcceptedBullet1='Some file formats, such as .zip and .exe files, cannot be included on the form.';
					$scope.documentRemove='Removing a document:';
					$scope.documentRemoveBullet1='Click the "Remove Document #" button to remove a document from the form.';
					$scope.documentRemoveBullet2='To remove all documents at once, click on the "Remove All Documents" button.'; 
					$scope.documentAttach='Attaching a document:';
					$scope.documentAttachBullet1='Click the "Choose Files" button to select one or many documents.';
					$scope.documentAttachBullet2='Give each document a title and select a document type from the drop-down list.';
					$scope.DocumentMainPanelTitle="Documents";
					$scope.ClaimDocumentMainPanelTitle="Claim-specific Documents";
					$scope.DocumentSubSectionsPanelTitle="Document";
					$scope.ClaimDocumentSubSectionsPanelTitle="Claim";
					$scope.removeSingleDocument="Remove Document";
					$scope.removeAll="Remove All Documents";
					$scope.fileUnit="Mb";
					$scope.requiredMsg="required";
					$scope.documentChooseFile="Select previously saved .hcxs file";
					$scope.howToSubmitSectionBulletNote = " Read the below section about saving the form for later use, before submitting this form."; 
					$scope.howToSubmitSectionBulletNotePre = "Note:";
					$scope.deleteComponentTitle = "Delete";
					$scope.informationBoxTitle = "informationBoxTitle";
					$scope.alertCloseBtn = "OK";
					$scope.alertCloseBtnDesc = "Close window";
					$scope.fileUploadButtonText = "Browse...";
					$scope.selectProgramText= "Select Document Type";
					$scope.chooseFileUpload="Choose File";
					$scope.fileNameErrorMsg = commonCtrlMessages.fileNameErrorMsg_en;

				}
				else if (language=='fr')
				{
					$scope.duplicationMsg=commonCtrlMessages.duplicationMsg_fr;
					$scope.duplicationContentMsg=commonCtrlMessages.duplicationContentMsg_fr;

					$scope.fileUploadFailed = commonCtrlMessages.fileUploadFailed_fr;

					$scope.mimeTypeNotAcceptMsg=commonCtrlMessages.mimeTypeNotAcceptMsg_fr;
					$scope.totalFileSizeMaxExceedMsg=commonCtrlMessages.totalFileSizeMaxExceedMsg_fr;
					$scope.singleFileSizeMaxExceedMsg=commonCtrlMessages.singleFileSizeMaxExceedMsg_fr;
					$scope.fileNameLengthExceedMsg=commonCtrlMessages.fileNameLengthExceedMsg_fr;
					$scope.fileUploadSuccessMsg=commonCtrlMessages.fileUploadSuccessMsg_fr;
					$scope.fileNameErrorMsg = commonCtrlMessages.fileNameErrorMsg_fr;
					
					$scope.numFileUploadMsg=commonCtrlLabels.numFileUploadMsg_fr;
					$scope.totalFileSizeUploadMsg=commonCtrlLabels.totalFileSizeUploadMsg_fr;
					$scope.maximumFileSizeMsg=commonCtrlLabels.maximumFileSizeMsg_fr;
					$scope.rejectedFilesMsg=commonCtrlLabels.rejectedFilesMsg_fr;
					$scope.fileNameMsgLbl=commonCtrlLabels.fileNameMsgLbl_fr;
					$scope.fileNameMsg=commonCtrlLabels.fileNameMsg_fr;
					$scope.documentType = commonCtrlLabels.documentType_fr;
					$scope.title = commonCtrlLabels.title_fr;
					
					$scope.lstStatesF=commonCtrlDropDownListValues.lstStatesF;  
					$scope.lstSubmitOptionsF=commonCtrlDropDownListValues.lstSubmitOptionsF;
					$scope.lstAgeRangeF=commonCtrlDropDownListValues.lstAgeRangeF;
					$scope.lstLanguageF=commonCtrlDropDownListValues.lstLanguageF;
					$scope.docTypeReminderMsgF = commonCtrlLabels.docTypeReminderMsg_fr;
					$scope.selectDocumentType="Sélectionnez un type de document";
					
					// CONFIRM BOX MESSAGES

					$scope.deleteDocumentMsg = "le document";
					$scope.deleteAllDocumentsMsg ="documents";		

					$scope.caseAndSbmssnNoMsgIncidentForms=commonCtrlMessages.caseAndSbmssnNoMsgIncidentForms_fr;	
					
					$scope.howToSubmitSectionBulletMsg1=commonCtrlMessages.howToSubmitSectionBulletMsg1_fr;
					$scope.howToSubmitSectionBulletMsg2=commonCtrlMessages.howToSubmitSectionBulletMsg2_fr;
					
			
				$scope.submitProceedBtn=commonCtrlLabels.submitProceedBtn_fr;
				$scope.submitProceedBtn03B=commonCtrlLabels.submitProceedBtn03B_fr;
				$scope.submitWaitBtn=commonCtrlLabels.submitWaitBtn_fr;
				$scope.caseNumberTextBox=commonCtrlLabels.caseNumberTextBox_fr;
				$scope.submissionNumberTextBox=commonCtrlLabels.submissionNumberTextBox_fr;

				$scope.howToViewFormMsg2=commonCtrlMessages.howToViewFormMsg2_fr;
				$scope.howToViewFormMsg3=commonCtrlMessages.howToViewFormMsg3_fr;
				$scope.howToViewFormMsg4=commonCtrlMessages.howToViewFormMsg4_fr;
				$scope.howToViewFormMsg5=commonCtrlMessages.howToViewFormMsg5_fr;
				$scope.howToViewFormMsg6=commonCtrlMessages.howToViewFormMsg6_fr;
				$scope.htmlFormHelpLink=commonCtrlMessages.htmlFormHelpLink_fr;    
				$scope.htmlFormHelpLinkText=commonCtrlMessages.htmlFormHelpLinkText_fr;
				
				
				$scope.howToSaveFormMsgMain=commonCtrlMessages.howToSaveFormMsgMain_fr;
				$scope.howToSaveFormMsgMain1=commonCtrlMessages.howToSaveFormMsgMain1_fr;
				$scope.howToSaveFormMsgMain2=commonCtrlMessages.howToSaveFormMsgMain2_fr;
				$scope.howToSaveFormMsgMain3=commonCtrlMessages.howToSaveFormMsgMain3_fr;
				$scope.howToSaveFormMsg=commonCtrlMessages.howToSaveFormMsg_fr;
				$scope.howToSaveFormMsg1=commonCtrlMessages.howToSaveFormMsg1_fr;
				//$scope.howToSaveFormMsg1a=commonCtrlMessages.howToSaveFormMsg1a_fr;
				$scope.howToSaveFormMsg2=commonCtrlMessages.howToSaveFormMsg2_fr;
				$scope.howToSaveFormMsg3=commonCtrlMessages.howToSaveFormMsg3_fr;
				$scope.howToSaveFormMsg4=commonCtrlMessages.howToSaveFormMsg4_fr;

				$scope.howToSaveFormMsg6=commonCtrlMessages.howToSaveFormMsg6_fr;
				$scope.howToSaveFormLinkMsg=commonCtrlMessages.howToSaveFormLinkMsg_fr;
				$scope.howToViewformButton=commonCtrlMessages.howToViewformButton_fr;
	
				$scope.TIPSMsg=commonCtrlMessages.TIPSMsg_fr;
				$scope.informationTextMsg=commonCtrlMessages.informationTextMsg_fr;

				$scope.reportTextMsg=commonCtrlMessages.reportTextMsg_fr;
				$scope.informationTextMsg=commonCtrlMessages.informationTextMsg_fr;
				
				$scope.saveViewMainMsg=commonCtrlMessages.saveViewMainMsg_fr;
				
				$scope.printOption1=commonCtrlMessages.printOption1_fr;
				$scope.printOptionAddress1=commonCtrlMessages.printOptionAddress1_fr;
				$scope.printOptionAddress2=commonCtrlMessages.printOptionAddress2_fr;
				$scope.printOptionAddress3=commonCtrlMessages.printOptionAddress3_fr;
				$scope.printOptionAddress4=commonCtrlMessages.printOptionAddress4_fr;
				$scope.printOptionAddress5=commonCtrlMessages.printOptionAddress5_fr;
				$scope.printOptionAddress6=commonCtrlMessages.printOptionAddress6_fr;
				$scope.printOptionAddress7=commonCtrlMessages.printOptionAddress7_fr;
				$scope.submitSelectOptionLbl=commonCtrlLabels.submitSelectOptionLbl_fr;
				$scope.submitOptionsLbl=commonCtrlLabels.submitOptionsLbl_fr; 
				$scope.formIdentifierLbl=commonCtrlLabels.formIdentifierLbl_fr;
				$scope.formIdentifierVal=commonCtrlLabels.formIdentifierVal_fr;
				
				
				$scope.documentSizeTitle='Taille du document :';
				$scope.documentSizeTitleBullet1=' La taille cumulative des documents ajoutés ne doit pas excéder 70 Mo.';
				$scope.documentSizeTitleBullet2='';
				$scope.documentNotAccepted='Documents qui ne sont pas acceptés :';
				$scope.documentNotAcceptedBullet1='Certains formats de fichiers  tels que .zip et .exe ne peuvent pas être ajoutés au formulaire en ligne.';
				$scope.documentRemove='Enlever un document :';
				$scope.documentRemoveBullet1='Cliquez sur le bouton « Enlever document » afin de retirer un document du formulaire en ligne.';
				$scope.documentRemoveBullet2='Pour retirer tous les documents à la fois, cliquez sur le bouton « Enlever tous les documents ».'; 
				$scope.documentAttach='Ajouter un document :';
				$scope.documentAttachBullet1='Cliquez sur le bouton « Sélect. fichiers » pour sélectionner un ou plusieurs documents. ';
				$scope.documentAttachBullet2='Veuillez nommer le document de même que sélectionner un type de document du menu déroulant.';
				$scope.DocumentMainPanelTitle="Documents";
				$scope.ClaimDocumentMainPanelTitle="Documents spécifiques à la demande de dérogation";
				$scope.DocumentSubSectionsPanelTitle="Document";
				$scope.ClaimDocumentSubSectionsPanelTitle="Demande ";
				$scope.removeAll="Enlever tous les documents";
				$scope.removeSingleDocument="Enlever document";
				$scope.fileUnit="Mo";
				$scope.requiredMsg="obligatoire";
				$scope.documentChooseFile="Choisissez la version déjà sauvegardée du fichier";
				$scope.howToSubmitSectionBulletNote = " Lisez la section ci-dessous sur l'enregistrement du formulaire, avant de soumettre ce formulaire.";
				$scope.howToSubmitSectionBulletNotePre = "SVP Notez:";
				$scope.deleteComponentTitle = "Supprimer";
				$scope.informationBoxTitle = "informationBoxTitle";
				$scope.alertCloseBtn = "D'accord";
				$scope.alertCloseBtnDesc = "Fermer la fenêtre";
				$scope.fileUploadButtonText = "Naviguer...";
				$scope.selectProgramText= "Sélectionnez un type de document";
				$scope.chooseFileUpload="Choisir fichier";

				}
				$scope.claimIndex = -1;
	   		}
		};
	});

angular.module('commonCtrl').config( [
                 '$compileProvider',
                 function( $compileProvider )
                 {  
                	    $compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|data|file|blob):/);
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
					messageTextRemoveAll="All";
					textForUnder="under";
					messageTextNotePart1="Note the";
					messageTextNotePart2="information associated to the";
					messageTextNotePart3=" selected will also be removed.";
					textForAnd="and";
					numberText="# ";
				}
				else if(language=='fr')
				{
					messageTextBeginning="Êtes-vous certain de vouloir enlever les renseignements pour";
					messageTextRemoveAll="tous les";
					textForUnder="apparaissant sous";
					messageTextNotePart1=" Notez que les renseignements de(s) ";
					messageTextNotePart2="qui sont associés avec";
					messageTextNotePart3=" seront aussi enlevées.";
					textForAnd="et";
					numberText=" # ";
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
							msg = msg + " " + messageTextNotePart2 + " " + grandchildrenArray[0] + messageTextNotePart3 ;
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
	      {"id": "Canada", "name": "Canada","name_f":"Canada"},                
	      {"id": "United States", "name": "United States","name_f":"États-Unis"},
	      {"id": "Other", "name": "Other","name_f":"Autre"}
	    ], 
		lstCountriesF : [
			{"id": "Canada", "name": "Canada","name_e":"Canada"},                
			{"id": "États-Unis", "name": "États-Unis","name_e":"United States"},
			{"id": "Autre", "name": "Autre","name_e":"Other"}
		], 
		lstProvinces : [
	      {"id": "Alberta", "name": "Alberta", "name_f":"Alberta"},                
	      {"id": "British Columbia", "name": "British Columbia", "name_f":"Colombie-Britannique"},
	      {"id": "Manitoba", "name": "Manitoba", "name_f":"Manitoba"},
	      {"id": "New Brunswick", "name": "New Brunswick", "name_f":"Nouveau-Brunswick"},
	      {"id": "Newfoundland and Labrador", "name": "Newfoundland and Labrador", "name_f":"Terre-Neuve-et-Labrador"},
	      {"id": "Northwest Territories", "name": "Northwest Territories", "name_f":"Territoires du Nord-Ouest"},
	      {"id": "Nova Scotia", "name": "Nova Scotia", "name_f":"Nouvelle-Écosse"},
	      {"id": "Nunavut", "name": "Nunavut", "name_f":"Nunavut"},
	      {"id": "Ontario", "name": "Ontario", "name_f":"Ontario"},
	      {"id": "Prince Edward Island", "name": "Prince Edward Island", "name_f":"Île-du-Prince-Édouard"},
	      {"id": "Quebec", "name": "Quebec", "name_f":"Québec"},
	      {"id": "Saskatchewan", "name": "Saskatchewan", "name_f":"Saskatchewan"},           
	      {"id": "Yukon", "name": "Yukon", "name_f":"Yukon"}
	    ], 
      	lstProvincesF : [
	     {"id": "Alberta", "name": "Alberta", "name_e":"Alberta"},                
	     {"id": "Colombie-Britannique", "name": "Colombie-Britannique", "name_e":"British Columbia"},
	     {"id": "Île-du-Prince-Édouard", "name": "Île-du-Prince-Édouard", "name_e":"Prince Edward Island"},
	     {"id": "Manitoba", "name": "Manitoba", "name_e":"Manitoba"},
	     {"id": "Nouveau-Brunswick", "name": "Nouveau-Brunswick", "name_e":"New Brunswick"},
	     {"id": "Nouvelle-Écosse", "name": "Nouvelle-Écosse", "name_e":"Nova Scotia"},
	     {"id": "Nunavut", "name": "Nunavut", "name_e":"Nunavut"},          
	     {"id": "Ontario", "name": "Ontario", "name_e":"Ontario"},
	     {"id": "Québec", "name": "Québec", "name_e":"Quebec"},
	     {"id": "Saskatchewan", "name": "Saskatchewan", "name_e":"Saskatchewan"},
	     {"id": "Terre-Neuve-et-Labrador", "name": "Terre-Neuve-et-Labrador", "name_e":"Newfoundland and Labrador"},
	     {"id": "Territoires du Nord-Ouest", "name": "Territoires du Nord-Ouest", "name_e":"Northwest Territories"},                   
	     {"id": "Yukon", "name": "Yukon", "name_e":"Yukon"}
	    ], 
	    lstStates: [
	        {"id": "Alabama", "name": "Alabama", "name_f": "Alabama"},                
	        {"id": "Alaska", "name": "Alaska", "name_f": "Alaska"},
	        {"id": "American Samoa", "name": "American Samoa", "name_f": "Samoa Américaines"},
	        {"id": "Arizona", "name": "Arizona", "name_f": "Arizona"},
	        {"id": "Arkansas", "name": "Arkansas", "name_f": "Arkansas"},
	        {"id": "California", "name": "California", "name_f": "Californie"},
	        {"id": "Colorado", "name": "Colorado", "name_f": "Colorado"},
	        {"id": "Connecticut", "name": "Connecticut", "name_f": "Connecticut"},
	        {"id": "Delaware", "name": "Delaware", "name_f": "Delaware"},
	        {"id": "District of Columbia", "name": "District of Columbia","name_f": "District de Colombie"},
	        {"id": "Florida", "name": "Florida", "name_f": "Floride"},          
	        {"id": "Georgia", "name": "Georgia", "name_f": "Géorgie"},
	        {"id": "Hawaii", "name": "Hawaii", "name_f": "Hawaï"},
	        {"id": "Idaho", "name": "Idaho", "name_f": "Idaho"},
	        {"id": "Illinois", "name": "Illinois", "name_f": "Illinois"},
	        {"id": "Indiana", "name": "Indiana", "name_f": "Indiana"},
	        {"id": "Iowa", "name": "Iowa", "name_f": "Iowa"},
	        {"id": "Kansas", "name": "Kansas", "name_f": "Kansas"},
	        {"id": "Kentucky", "name": "Kentucky", "name_f": "Kentucky"},
	        {"id": "Louisiana", "name": "Louisiana", "name_f": "Louisiane"},
	        {"id": "Maine", "name": "Maine", "name_f": "Maine"},
	        {"id": "Maryland", "name": "Maryland", "name_f": "Maryland"},
	        {"id": "Massachusetts", "name": "Massachusetts", "name_f": "Massachusetts"},
	        {"id": "Michigan", "name": "Michigan", "name_f": "Michigan"},
	        {"id": "Minnesota", "name": "Minnesota", "name_f": "Minnesota"},
	        {"id": "Mississippi", "name": "Mississippi", "name_f": "Mississippi"},
	        {"id": "Missouri", "name": "Missouri", "name_f": "Missouri"},
	        {"id": "Montana", "name": "Montana", "name_f": "Montana"},
	        {"id": "Nebraska", "name": "Nebraska", "name_f": "Nebraska"},
	        {"id": "Nevada", "name": "Nevada", "name_f": "Nevada"},          
	        {"id": "New Hampshire", "name": "New Hampshire", "name_f": "New Hampshire"},
	        {"id": "New Jersey", "name": "New Jersey", "name_f": "New Jersey"},
	        {"id": "New Mexico", "name": "New Mexico", "name_f": "Nouveau-Mexique"},
	        {"id": "New York", "name": "New York", "name_f": "New York"},
	        {"id": "North Carolina", "name": "North Carolina", "name_f": "Caroline du Nord"},
	        {"id": "North Dakota", "name": "North Dakota", "name_f": "Dakota du Nord"},
	        {"id": "Ohio", "name": "Ohio", "name_f": "Ohio"},
	        {"id": "Oklahoma", "name": "Oklahoma", "name_f": "Oklahoma"},
	        {"id": "Oregon", "name": "Oregon", "name_f": "Oregon"},
	        {"id": "Pennsylvania", "name": "Pennsylvania", "name_f": "Pennsylvanie"},
	        {"id": "Rhode Island", "name": "Rhode Island", "name_f": "Rhode Island"},
	        {"id": "South Carolina", "name": "South Carolina", "name_f": "Caroline du Sud"},
	        {"id": "South Dakota", "name": "South Dakota", "name_f": "Dakota du Sud"},
	        {"id": "Tennessee", "name": "Tennessee", "name_f": "Tennessee"},
	        {"id": "Texas", "name": "Texas", "name_f": "Texas"},
	        {"id": "Utah", "name": "Utah", "name_f": "Utah"},
	        {"id": "Vermont", "name": "Vermont", "name_f": "Vermont"},
	        {"id": "Virginia", "name": "Virginia", "name_f": "Virginie"},
	        {"id": "Washington", "name": "Washington", "name_f": "Virginie-Occidentale"},
	        {"id": "West Virginia", "name": "West Virginia", "name_f": "Washington"},
	        {"id": "Wisconsin", "name": "Wisconsin", "name_f": "Wisconsin"},
	        {"id": "Wyoming", "name": "Wyoming", "name_f": "Wyoming"}
	       ], 
	       
	       
	     lstStatesF : [ 
	        {"id": "Alabama", "name": "Alabama", "name_e": "Alabama"},              
	        {"id": "Alaska", "name": "Alaska", "name_e": "Alaska"},
	        {"id": "Arizona", "name": "Arizona", "name_e": "Arizona"},            
	        {"id": "Arkansas", "name": "Arkansas", "name_e": "Arkansas"},
	        {"id": "Californie", "name": "Californie", "name_e": "California"},
	        {"id": "Caroline du Nord", "name": "Caroline du Nord", "name_e": "North Carolina"},
	        {"id": "Caroline du Sud", "name": "Caroline du Sud", "name_e": "South Carolina"},
	        {"id": "Colorado", "name": "Colorado", "name_e": "Colorado"},
	        {"id": "Connecticut", "name": "Connecticut", "name_e": "Connecticut"},
	        {"id": "Dakota du Nord", "name": "Dakota du Nord", "name_e": "North Dakota"},
	        {"id": "Dakota du Sud", "name": "Dakota du Sud", "name_e": "South Dakota"},
	        {"id": "Delaware", "name": "Delaware", "name_e": "Delaware"},
	        {"id": "District de Colombie", "name": "District de Colombie","name_e": "District of Columbia"},
	        {"id": "Floride", "name": "Floride", "name_e": "Florida"},
	        {"id": "Géorgie", "name": "Géorgie", "name_e": "Georgia"},
	        {"id": "Hawaï", "name": "Hawaï", "name_e": "Hawaii"},
	        {"id": "Idaho", "name": "Idaho", "name_e": "Idaho"},
	        {"id": "Illinois", "name": "Illinois", "name_e": "Illinois"},          
	        {"id": "Indiana", "name": "Indiana", "name_e": "Indiana"},
	        {"id": "Iowa", "name": "Iowa", "name_e": "Iowa"},
	        {"id": "Kansas", "name": "Kansas", "name_e": "Kansas"},
	        {"id": "Kentucky", "name": "Kentucky", "name_e": "Kentucky"},
	        {"id": "Louisiane", "name": "Louisiane", "name_e": "Louisiana"},
	        {"id": "Maine", "name": "Maine", "name_e": "Maine"},
	        {"id": "Maryland", "name": "Maryland", "name_e": "Maryland"},
	        {"id": "Massachusetts", "name": "Massachusetts", "name_e": "Massachusetts"},
	        {"id": "Michigan", "name": "Michigan", "name_e": "Michigan"},
	        {"id": "Minnesota", "name": "Minnesota", "name_e": "Minnesota"},
	        {"id": "Mississippi", "name": "Mississippi", "name_e": "Mississippi"},
	        {"id": "Missouri", "name": "Missouri", "name_e": "Missouri"},
	        {"id": "Montana", "name": "Montana", "name_e": "Montana"},
	        {"id": "Nebraska", "name": "Nebraska", "name_e": "Nebraska"},
	        {"id": "Nevada", "name": "Nevada", "name_e": "Nevada"},
	        {"id": "New Hampshire", "name": "New Hampshire", "name_e": "New Hampshire"},
	        {"id": "New Jersey", "name": "New Jersey", "name_e": "New Jersey"},          
	        {"id": "New York", "name": "New York", "name_e": "New York"},
	        {"id": "Nouveau-Mexique", "name": "Nouveau-Mexique", "name_e": "New Mexico"},
	        {"id": "Ohio", "name": "Ohio", "name_e": "Ohio"},
	        {"id": "Oklahoma", "name": "Oklahoma", "name_e": "Oklahoma"},
	        {"id": "Oregon", "name": "Oregon", "name_e": "Oregon"},
	        {"id": "Pennsylvanie", "name": "Pennsylvanie", "name_e": "Pennsylvania"},
	        {"id": "Rhode Island", "name": "Rhode Island", "name_e": "Rhode Island"},
	        {"id": "Samoa Américaines", "name": "Samoa Américaines", "name_e": "American Samoa"},
	        {"id": "Tennessee", "name": "Tennessee", "name_e": "Tennessee"},
	        {"id": "Texas", "name": "Texas", "name_e": "Texas"},
	        {"id": "Utah", "name": "Utah", "name_e": "Utah"},
	        {"id": "Vermont", "name": "Vermont", "name_e": "Vermont"},
	        {"id": "Virginie", "name": "Virginie", "name_e": "Virginia"},
	        {"id": "Virginie-Occidentale", "name": "Virginie-Occidentale","name_e": "Washington"},
	        {"id": "Washington", "name": "Washington", "name_e": "West Virginia"},
	        {"id": "Wisconsin", "name": "Wisconsin", "name_e": "Wisconsin"},
	        {"id": "Wyoming", "name": "Wyoming", "name_e": "Wyoming"}
	        ], 
	        

	 	lstSubmitOptions : [
        {"id": "0", "name": "Submit online"},
	    {"id": "2", "name": "Print and submit by post"}   
	    
	   ], 
	   lstSubmitOptionsF : [
       {"id": "0", "name": "Soumettez-le en ligne"},
	   {"id": "2", "name": "Imprimez-le et envoyez-le par courrier"}   
	   
	   ], 
	   lstAgeRange: [
	   {"id": "1", "name": "2 years old and less"},                
	   {"id": "2", "name": "More than 2 years old"}
	    ], 
	   lstAgeRangeF:[
	   {"id": "1", "name": "2 ans et moins"},                
	   {"id": "2", "name": "Plus de 2 ans"}
	   ],
	   lstLanguage: [
	   {"id": "512051", "name": "English"},                
	   {"id": "512052", "name": "French"}
	    ], 
	   lstLanguageF:[
	   {"id": "512051", "name": "Anglais"},                
	   {"id": "512052", "name": "Français"}
	   ],
	   lstEngFraCa: [
		   {"en": "Alberta",                   "fr": "Alberta"},                
		   {"en": "British Columbia",          "fr": "Colombie-Britannique"},
		   {"en": "Manitoba",                  "fr": "Manitoba"},
		   {"en": "New Brunswick",             "fr": "Nouveau-Brunswick"},
		   {"en": "Newfoundland and Labrador", "fr": "Terre-Neuve-et-Labrador"},
		   {"en": "Northwest Territories",     "fr": "Territoires du Nord-Ouest"},
		   {"en": "Nova Scotia",               "fr": "Nouvelle-Écosse"},
		   {"en": "Nunavut",                   "fr": "Nunavut"},
		   {"en": "Ontario",                   "fr": "Ontario"},
		   {"en": "Prince Edward Island",      "fr": "Île-du-Prince-Édouard"},
		   {"en": "Quebec",                    "fr": "Québec"},
		   {"en": "Saskatchewan",              "fr": "Saskatchewan"},           
		   {"en": "Yukon",                     "fr": "Yukon"}
		   ],
	  lstEngFraUS: [
		  {"en": "Alabama",              "fr": "Alabama"},                
		  {"en": "Alaska",               "fr": "Alaska"},
		  {"en": "Arizona",              "fr": "Arizona"},	      
		  {"en": "Arkansas",             "fr": "Arkansas"},
		  {"en": "California",           "fr": "Californie"},
		  {"en": "Colorado",             "fr": "Colorado"},
		  {"en": "Connecticut",          "fr": "Connecticut"},
		  {"en": "Delaware",             "fr": "Delaware"},
		  {"en": "District of Columbia", "fr": "District de Colombie"},
		  {"en": "Florida",              "fr": "Floride"},
		  {"en": "Georgia",              "fr": "Géorgie"},
		  {"en": "Hawaii",               "fr": "Hawaii"},
		  {"en": "Idaho",                "fr": "Idaho"},
		  {"en": "Illinois",             "fr": "Illinois"},           
		  {"en": "Indiana",              "fr": "Indiana"},
		  {"en": "Iowa",                 "fr": "Iowa"},
		  {"en": "Kansas",               "fr": "Kansas"},
		  {"en": "Kentucky",             "fr": "Kentucky"},
		  {"en": "Louisiana",            "fr": "Louisiane"},
		  {"en": "Maine",                "fr": "Maine"},
		  {"en": "Maryland",             "fr": "Maryland"},
		  {"en": "Massachusetts",        "fr": "Massachusetts"},
		  {"en": "Michigan",             "fr": "Michigan"},
		  {"en": "Minnesota",            "fr": "Minnesota"},
		  {"en": "Mississippi",          "fr": "Mississippi"},
		  {"en": "Missouri",             "fr": "Missouri"},
		  {"en": "Montana",              "fr": "Montana"},
		  {"en": "Nebraska",             "fr": "Nebraska"},
		  {"en": "Nevada",               "fr": "Nevada"},
		  {"en": "New Hampshire",        "fr": "New Hampshire"},
		  {"en": "New Jersey",           "fr": "New Jersey"},           
		  {"en": "New Mexico",           "fr": "Nouveau-Mexique"},
		  {"en": "New York",             "fr": "New York"},
		  {"en": "North Carolina",       "fr": "Caroline du Nord"},
		  {"en": "North Dakota",         "fr": "Dakota du Nord"},
		  {"en": "Ohio",                 "fr": "Ohio"},
		  {"en": "Oklahoma",             "fr": "Oklahoma"},
		  {"en": "Oregon",               "fr": "Oregon"},
		  {"en": "Pennsylvania",         "fr": "Pennsylvanie"},
		  {"en": "Rhode Island",         "fr": "Rhode Island"},
		  {"en": "South Carolina",       "fr": "Caroline du Sud"},
		  {"en": "South Dakota",         "fr": "South Dakota"},
		  {"en": "Tennessee",            "fr": "Tennessee"},
		  {"en": "Texas",                "fr": "Texas"},
		  {"en": "Utah",                 "fr": "Utah"},
		  {"en": "Vermont",              "fr": "Vermont"},
		  {"en": "Virginia",             "fr": "Virginie"},
		  {"en": "Washington",           "fr": "Washington"},
		  {"en": "West Virginia",        "fr": "Virginie-Occidentale"},
		  {"en": "Wisconsin",            "fr": "Wisconsin"},
		  {"en": "Wyoming",              "fr": "Wyoming"}
		  ]
	};
});

angular.module('commonCtrl').factory('commonCtrlMethods', function ($http) {
		return {
		   copyText:function (val, nm) {
			    var txtDiv = "#" + nm + "_txt";
			    $(txtDiv).text(val);
		    },		
			saveAndOrShowDocumentFireFoxChrome:function(href)
			{
				var byteStr="";
				var dataURI="";
				 dataURI=href;
				if(href!="")
				{
				byteStr = atob(dataURI.split(',')[1]);
				  var mimeString = dataURI.split(',')[0].split(':')[1].split(';')[0];
				  // write the bytes of the string to an ArrayBuffer
				    var arrayBuffer1 = new ArrayBuffer(byteStr.length);
				    var arrayUint1 = new Uint8Array(arrayBuffer1);
				    for (var i = 0; i < byteStr.length; i++) {
				    	arrayUint1[i] = byteStr.charCodeAt(i);
				    }
				    return URL.createObjectURL(new Blob([arrayBuffer1],{type: mimeString}));
				}
			},
			saveAndOrShowDocument:function(href,filename,isShow)
			{
				var byteStr="";
				var dataURI="";
				 dataURI=href;
				if(href!="")
					{
				byteStr = atob(dataURI.split(',')[1]);
					    var arrayBuffer = new ArrayBuffer(byteStr.length);
					    var arrayUint = new Uint8Array(arrayBuffer);
					    for (var j = 0; j < byteStr.length; j++) {
					    	arrayUint[j] = byteStr.charCodeAt(j);
					    }
					if(arrayUint!=undefined && arrayUint!=null)
					{
				    windowsNavigator(arrayUint,filename,isShow);				 
					}
					}
					   arrayBuffer=null;
					    arrayUint=null;					
			},
			retrieveCaseNoAndSubmissionNo:function()
			{
				var caseNo="";
				var submissionNo="";
				var formId="";
				var mapLst = {}

				if(jQuery('#caseNoSubmissionNo') && jQuery('#caseNoSubmissionNo').length)
					{
					var caseNoSubmissionNo=null;
					caseNoSubmissionNo= document.getElementById('caseNoSubmissionNo').textContent;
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
					
				if(document.getElementById('uuid'))
					{		
					uuid=document.getElementById('uuid').textContent;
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
			        //console.log(response);
			        // The return value gets picked up by the then in the controller.
			        return response.data;
			      });
			      // Return the promise to the controller
			      return promise;
			},
			retrieveDataAjaxXml:function(uuid,formId,trackId)
			{
				//console.log("uuid" + uuid + "formId" + formId);
				var promise =$http.get("./JsonObjectDocRetrieval1?uuid="+uuid+"&formId="+formId+"&trackId="+trackId).then(function (response) {
			        // The then function here is an opportunity to modify the response
			        //console.log(response);
			        // The return value gets picked up by the then in the controller.
			        return response.data;
			      });
			      // Return the promise to the controller
			      return promise;
			},
			storeDocument : function (files,filesRejected,fileSuccessMessage,fileCheckingError,duplicationMsg,fileExtensionList,mimeTypeNotAcceptMsg,totalFileSize,
					singleFileSizeMaxExceedMsg,totalFileSizeMaxExceedMsg,fileUploadSuccessMsg,fileNameLengthExceedMsg,documents,commonCtrlMethods,scope) {	
				var totalFileSizeVal=totalFileSize.size;
				var	isFileRejected=false;
				var isMatchReject=false;
				var rejectedFiles = [];
				if (files && files.length) 
				{ 		      	    
					//store list of rejcted files
					filesRejected.splice(1);
					//store list of error messages for rejected files
					fileCheckingError.splice(1);
					//store success message
				    $(files).each(function () {	     			
							var reader = new FileReader();
							var filename=this.name;
							var size = this.size;
							var type=this.type;
							var isMatch=false;		
							var errorMessage="";
							var fileUnit=scope.fileUnit;
							

							//Check for filename special characters
							isMatch =commonCtrlMethods.checkFileName(filename);
							errorMessage=scope.fileNameErrorMsg;
							totalFileSizeVal=totalFileSizeVal+size;
							if(isMatch)
							{
								//stores a list of file error messages
								fileCheckingError.push({'errorMessage':errorMessage+ " ( "+filename+" )"});
								rejectedFiles.push(filename);
								totalFileSizeVal=totalFileSizeVal-size;
								isMatchReject=true;
							};						

							//Check for filename length
							isMatch =commonCtrlMethods.checkFileNameLength(filename);
							errorMessage=fileNameLengthExceedMsg;
							totalFileSizeVal=totalFileSizeVal+size;
							if(isMatch)
							{
								//stores a list of file error messages
								fileCheckingError.push({'errorMessage':errorMessage+ " ( "+filename+" )"});
								rejectedFiles.push(filename);
								totalFileSizeVal=totalFileSizeVal-size;
								isMatchReject=true;
							};						
							
							//Check for duplicate files
							isMatch =commonCtrlMethods.checkDuplicateFiles(filename,documents);
							errorMessage=duplicationMsg;
							if(isMatch)
							{
								//stores a list of file error messages
								fileCheckingError.push({'errorMessage':errorMessage+ " ( "+filename+" )"});
								rejectedFiles.push(filename);
								totalFileSizeVal=totalFileSizeVal-size;
								isMatchReject=true;
							};
							//Check for mimetype 
							isMatch = commonCtrlMethods.checkMimeType(scope, filename,fileExtensionList);
							errorMessage=mimeTypeNotAcceptMsg;
							if(isMatch)
							{
								//stores a list of file error messages
								fileCheckingError.push({'errorMessage':errorMessage+ " ( "+filename+" )"});
								rejectedFiles.push(filename);
								totalFileSizeVal=totalFileSizeVal-size;
								isMatchReject=true;
							}
							//Check for single file size and total file size of alll uploaded files
							var isSizeMaxExceed = commonCtrlMethods.checkTotalSize(size,filename,totalFileSizeVal);
							if(isSizeMaxExceed==1)
							{
								//stores a list of file error messages
								fileCheckingError.push({'errorMessage':singleFileSizeMaxExceedMsg+ " ( "+filename+" )\n"});
								rejectedFiles.push(filename);
								totalFileSizeVal=totalFileSizeVal-size;
								isMatchReject=true;
							}
							else if(isSizeMaxExceed==2)
							{
								//stores a list of file error messages
								fileCheckingError.push({'errorMessage':totalFileSizeMaxExceedMsg + " ( "+filename+" )"});
								rejectedFiles.push(filename);
								totalFileSizeVal=totalFileSizeVal-size;
								isMatchReject=true;
								
							}
							if(isMatchReject)
							{
								filesRejected.push({'filename':filename+ ' (' +size/1000000+ ' '+ fileUnit + ')'});
							}
					

							//end of file check							
							reader=null;
					});
				    if(isMatchReject && files.length <= rejectedFiles.length )
		        	{	
		        		scope.$apply(function () {filesRejected;});		
		        		fileSuccessMessage.successMessage="";
						if(scope.formIdentifierVal && (scope.formIdentifierVal.indexOf('HPP-PPD') > -1
								|| scope.formIdentifierVal.indexOf("CPS-SPC-0009.08") > -1
								|| scope.formIdentifierVal.indexOf("CPS-SPC-0010.08") > -1
								||  scope.formIdentifierVal.indexOf('HCE-ESC') > -1
								||  scope.formIdentifierVal.indexOf('CPS-SPC-0001.08.C') > -1
								||  scope.formIdentifierVal.indexOf("CPS-SPC-0002.08.C") > -1
						)){
							scope.documentBoxTitle = scope.language == 'fr' ? "Avertissement" : "Warning";
							scope.alertMsgs =[ '<p>' + scope.fileUploadFailed + '</p>'];
							wb.doc.trigger( "open.wb-lbx", [ [ { src: "#documentPopup", type: "inline"}],true ]);
						}
					}
				    else{
				    	filesRejected.splice(1,filesRejected.length-1);
				    	$(files).each(function () {	 
				    		var reader = new FileReader();
				    		var filename=this.name;
							if(rejectedFiles.indexOf(filename) < 0){
								var size = this.size;
								var fileUnit=scope.fileUnit;
								//Use fileReader to load the file and store into documents array
								//var preDocumentsNumber = documents.length;
								var isFileRejected = commonCtrlMethods.processFile(commonCtrlMethods,reader,filename,size,documents,duplicationMsg,fileCheckingError,totalFileSize,fileSuccessMessage,
										fileUploadSuccessMsg,filesRejected,scope,fileUnit,isMatchReject,totalFileSizeVal);
								if(isFileRejected){
									
								} else {
									reader.readAsDataURL(this); 
									reader=null;
								}
							}
						});
				    	
				    }
					files=null;
				}
			},
			processFile : function(commonCtrlMethods,reader,filename,size,documents,duplicationMsg,fileCheckingError,totalFileSize,fileSuccessMessage,
					fileUploadSuccessMsg,filesRejected,scope,fileUnit,isMatchReject,totalFileSizeVal)
			{    	
				var isFileRejected=false;
		    	//Use fileReader to load the file and store into documents array

		        reader.onload = function(e)
		        {
		        	if(! fileSuccessMessage){
		        		fileSuccessMessage = {};
		        	}
		        	fileSuccessMessage.successMessage="";
		        	//Check for duplicate files based on data url.  This will compare file content
		        	var isMatch =commonCtrlMethods.checkDuplicateFilesDataURL(e,documents,filename);
		        	var errorMessage =scope.duplicationContentMsg; 
		        	if(isMatch)
					{
						fileCheckingError.push({'errorMessage':errorMessage+ " ("+filename+")"});					
						fileSuccessMessage.successMessage="";							
						totalFileSizeVal=totalFileSizeVal-size;
						if(!isMatchReject)
						{
							filesRejected.push({'filename':filename+ ' (' +size/1000000+ ' '+ fileUnit +')'});
						}
					} 
			        	
					isFileRejected =commonCtrlMethods.storeRejectedFilenames(filesRejected,filename,size,fileUnit);
					if(!isFileRejected)
			      	{
						var lkpInfoResourceTypeId="";
						totalFileSize.size=totalFileSize.size+ size;
						if(scope.noDocumentType!=null && scope.noDocumentType=="1")
						{
							lkpInfoResourceTypeId=scope.lstDocumentTypesFd[1].id;
						}
		        		fileSuccessMessage.successMessage=fileUploadSuccessMsg;
						scope.$apply(function () {documents.push({'fileName':filename,'fileDataUrl':e.target.result,'lkpInfoResourceTypeId': lkpInfoResourceTypeId,'infoResourceTitle':'','fileSize':size }); 	
						});
						
						//Use fileReader to read as a dataURL
						if(scope.formIdentifierVal && (scope.formIdentifierVal.indexOf('HPP-PPD') > -1
								|| scope.formIdentifierVal.indexOf("CPS-SPC-0009.08") > -1
								|| scope.formIdentifierVal.indexOf("CPS-SPC-0010.08") > -1
								|| scope.formIdentifierVal.indexOf('HCE-ESC') > -1
								||  scope.formIdentifierVal.indexOf('CPS-SPC-0001.08.C') > -1
								||  scope.formIdentifierVal.indexOf('CPS-SPC-0002.08.C') > -1
								)
							){
							scope.documentBoxTitle = "Confirmation";
							scope.alertMsgs = [fileUploadSuccessMsg];
							scope.skipTo = scope.claimIndex == -1 ? "document_fileName" : "document_fileName_claim_" + scope.claimIndex;
							wb.doc.trigger( "open.wb-lbx", [ [ { src: "#documentPopup", type: "inline" } ],true ]);
						}
						
			      	}
					if(isFileRejected)
			        {	
		        		//Stores a list of rejected files
		        		scope.$apply(function () {filesRejected;});		
		        		fileSuccessMessage.successMessage="";
						scope.$apply(function () {documents});
						if(scope.formIdentifierVal && (scope.formIdentifierVal.indexOf('HPP-PPD') > -1
								|| scope.formIdentifierVal.indexOf("CPS-SPC-0009.08") > -1
								|| scope.formIdentifierVal.indexOf("CPS-SPC-0010.08") > -1
								||  scope.formIdentifierVal.indexOf('HCE-ESC') > -1
								||  scope.formIdentifierVal.indexOf('CPS-SPC-0001.08.C') > -1
								||  scope.formIdentifierVal.indexOf('CPS-SPC-0002.08.C') > -1
						)){
							scope.documentBoxTitle = scope.language == 'fr' ? "Avertissement" : "Warning";
							scope.alertMsgs =[ '<p>' + scope.fileUploadFailed + '</p>'];
							scope.$apply(function(){scope.documentBoxTitle;scope.alertMsgs;})
							wb.doc.trigger( "open.wb-lbx", [ [ { src: "#documentPopup", type: "inline" } ],true ]);
						}
					}
			    }
				return isFileRejected;
			},
			//Store list of rejected filenames
			storeRejectedFilenames: function (filesRejected,filename,size,fileUnit)
			{
				var isFileRejectedBool=false;
				//angular array for rejected files
				angular.forEach(filesRejected, function(value, key) 
				{
					if(value.filename==filename+ ' (' +size/1000000+ ' '+ fileUnit +')')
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
			        
				        	document.getElementById("remove_all_documents").focus();
			        	} else {
			        		if(! idOfFirstElementInNextSection.startsWith("prodigy_")){
				        		$('#'+idOfFirstElementInNextSection).val('');
			        		}
			        		document.getElementById(idOfFirstElementInNextSection).focus();
			        	}
			        } else {
			        	timeout(function () {
			        		
			        		document.getElementById("document_fileDataUrl_" + index).focus();
						});
			        }
			        fileSuccessMessage.successMessage="";
			    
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

			  
		    	// Set focus on the subscribe link in the next section.
		    	document.getElementById(idOfFirstElementInNextSection).focus();	
		    	fileSuccessMessage.successMessage="";
		    	
			},

			//Check file has : * ? <>
			checkFileName:function(filename)
			{
				var isMatch=false;

				if(filename && filename.length > 0) {
				    return isMatch=filename.search(/[*?<>:\/\|\(\)"'\,]/)>-1;
				}
				return isMatch;
			},			
			checkFileNameLength:function(filename)
			{
				var isMatch=false;
				var maxLength = 128;

				if(filename.length>maxLength)
				    {		      	   		
				    	return isMatch=true;
					}
	
				return isMatch;
			},			
			//Check for duplicate files based on data url which compares file content
			checkDuplicateFilesDataURL:function(e,documents,filename)
			{
				var isMatch=false;
					angular.forEach(documents, function(value, key) 
					{
	
						    if(value.fileDataUrl==e.target.result && value.fileName!=filename)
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
			checkMimeType:function(scope, filename,fileExtensionList)
			{	
				var isMatch=true;
				angular.forEach(fileExtensionList, function(value, key) 
				{
			  		if(filename!='')
			  		{
				  		var extArr = value.ext.split(",");
				  		var index = filename.lastIndexOf(".");
				  		var filenameExt = filename.substring(index+1);
				  		$(extArr).each(function()
				  		{				  			
				  			if(filenameExt.toUpperCase()==(this))
				  			{
									return isMatch = false;
				  			}
				  		});
			  		}
				});		  
				return isMatch;
			},
			//Check for single file and total size of all uploade files.
			checkTotalSize:function(size,filename,totalFileSizeVal)
			{
				//To specify that the file size of single file is greater than 6 mb set numResult to 1
				//To specify that the file size of the total files uploaded is greater than 100mb set numResult to 2
				var isSizeExceeded =false; 	
				if(size>70000000)
				{
					return 1;
				}
				else if(totalFileSizeVal>70000000)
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
				
				var localScope = scope;
				localScope.isSubmitProcessing = true;

				var language = $("html").attr("lang");
		     	var alertMsg1, alertMsg2, alertMsg3;
		     	if (language == "en") { 
		     		alertMsg1 = "Confirmation: Online submission was successful. Assigned Case Number(s) is/are: ";
		     		alertMsg2 = " and assigned Submission Number is: ";
		     		alertMsg3 = "Online submission failed. We are experiencing technical difficulties at the moment, please try again later.";
		     		alertMsg4 = "Online submission failed: ";
		     		alertMsg5 = "Online submission failed. Case Number(s) does/do not exist: ";
		  	 	} else	{  
		  	 		alertMsg1 = "Confirmation : La soumission en ligne est un succès. Le(s) Numéro de cas attribué(s) est ou sont : ";
		  	 		alertMsg2 = " et le Numéro de soumission attribué est : ";
		  	 		alertMsg3 = "La soumission en ligne a échoué. Nous éprouvons des difficultés techniques pour le moment, veuillez ré-essayer plus tard.";
		  	 		alertMsg4 = "La soumission en ligne a échoué : ";
		     		alertMsg5 = "La soumission en ligne a échoué. Le(s) Numéro de cas n'existe(nt) pas : ";
		  	 	}
				scope.alertCloseBtn = language == 'fr' ? "D'accord" : 'Ok';
				scope.alertCloseBtnDesc =  language == 'fr' ? 'Fermer la boîte de dialogue' : 'Close dialog box';
				scope.informationBoxTitle =  language == 'fr' ? 'Informations' : 'Information';

		     	//*********************************************************************************************
				var formData = {};
				var arrayLength;
				
				if (!!sections) {
					arrayLength = sections.length;
					for (var i = 0; i < arrayLength; i++) {		
						formData[sections[i]] = angular.copy(scope[sections[i]]);
						var trimObj = formData[sections[i]];
						for(var prop in trimObj){
							    if (Object.prototype.hasOwnProperty.call(trimObj, prop)) {
									if(typeof trimObj[prop] == "string"){
										trimObj[prop] = trimObj[prop].trim();
									} else if(Array.isArray(trimObj[prop])){
										angular.forEach(trimObj[prop], function(item){
											for(var p in item){
												if(typeof item[p] == "string"){
													item[p] = item[p].trim();
												}
											}
										})
									}
								}
						}
						if(sections[i]=="incident")
						{
							if(sections[i].affectedPersons!=undefined && sections[i].affectedPersons!=null)
							{
								//Modify the weight field values that contain commas and/or spaces to properly formatted numbers				
								  angular.forEach(formData[sections[i]].affectedPersons.affectedPerson, function(value1, key1) 
								  {
									  var weightTmp=value1.weightKgs;
									   	if(weightTmp!="" && weightTmp!=null)
									 	{ 
									   		weightTmp=weightTmp.toString();
									    	if(language=="en")
											{
									    		weightTmp=weightTmp.replace(/\,/g,"").replace(/\s+/g, '');
											}
											else if(language=="fr")
											{	
												weightTmp=weightTmp.replace(/\,/g,".").replace(/\s+/g, '');
											}
									 	}
									   	value1.weightKgs=weightTmp;	
								 });
							}
							
						}
						if(sections[i]=="ingredients")
						{
							if(sections[i]!=undefined && sections[i]!=null)
							{
								//Modify the ingredient lower and upper concentration field values that contain commas and/or spaces to properly formatted numbers				
								  angular.forEach(formData[sections[i]].ingredient, function(value1, key1) 
								  {
									  var concentrationUpperTmp=value1.upperlimit;
									  var concentrationLowerTmp=value1.lowerlimit;
									   	if(concentrationUpperTmp!="" && concentrationUpperTmp!=null)
									 	{ 
									   		concentrationUpperTmp=concentrationUpperTmp.toString();
									    	if(language=="en")
											{
									    		concentrationUpperTmp=concentrationUpperTmp.replace(/\,/g,"").replace(/\s+/g, '');
											}
											else if(language=="fr")
											{	
												concentrationUpperTmp=concentrationUpperTmp.replace(/\,/g,".").replace(/\s+/g, '');
											}
									 	}
									   	value1.upperlimit=concentrationUpperTmp;
										if(concentrationLowerTmp!="" && concentrationLowerTmp!=null)
									 	{ 
											concentrationLowerTmp=concentrationLowerTmp.toString();
									    	if(language=="en")
											{
									    		concentrationLowerTmp=concentrationLowerTmp.replace(/\,/g,"").replace(/\s+/g, '');
											}
											else if(language=="fr")
											{	
												concentrationLowerTmp=concentrationLowerTmp.replace(/\,/g,".").replace(/\s+/g, '');
											}
									 	}
									   	value1.lowerlimit=concentrationLowerTmp;
								 });
							}
						}
						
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
					 	section =this.retrieveLastSectionInSectionListExport(sectionsArr,section,fields);
					}
				}
				var formIdentifier = scope.form.formIdentifier;
				var x2js = new X2JS();
				var formDataCopy = angular.copy(formData);
				reverseArrays(formDataCopy);
				stripBlanks(formDataCopy);
				var xmlDoc = x2js.json2xml_str(formDataCopy);
				xmlDoc = "<?xml version=\"1.0\" encoding=\"UTF-8\"?><package xmlns=\"" + nameSpace + "\">" + xmlDoc + "</package>";
				if(scope.form.formIdentifier.startsWith('HPP-PPD')){
					xmlDoc = xmlDoc.replace(/>true</g,">1<").replace(/>false</g,">0<");
				}

                var serviceEndPoint = radar_submission_endpoint;

				var boundary = '--13758877493679251113282846'

				var formData = boundary + '\r\n';
				formData += 'Content-Disposition: form-data; name="formid"\r\n';
				formData += '\r\n';
				formData += scope.form.formIdentifier + '\r\n';

				formData += boundary + '\r\n';
				formData += 'Content-Disposition: form-data; name="report"; filename="report"\r\n';
				formData += 'Content-Type: application/octet-stream\r\n';
				formData += '\r\n';
				formData += xmlDoc + '\r\n';
				var documents = scope.documents.document;
				for(var i = 0; i < documents.length; i++) {
					var document = documents[i];
					formData += boundary + '\r\n';

					formData += 'Content-Disposition: form-data; name="attachments"; filename*=UTF-8\'\'' + encodeURIComponent(document.fileName) + '\r\n';
					formData += 'Content-Type: application/octet-stream\r\n';
					formData += 'Content-Transfer-Encoding: base64\r\n';
					formData += '\r\n';
					var dataBlock = document.fileDataUrl;
					formData += dataBlock.substring(dataBlock.search("base64,")+7) + '\r\n';
				}
				//Process Hazard form claim documents
				if(scope.form.formIdentifier.startsWith('HPP-PPD')){
					for(var i = 0; i < scope.claims.claim.length; i++)
					for(var j = 0; j < scope.claims.claim[i].documents.document.length; j++) {
						var document = scope.claims.claim[i].documents.document[j];
						formData += boundary + '\r\n';
						formData += 'Content-Disposition: form-data; name="attachments"; filename*=UTF-8\'\'' + encodeURIComponent(document.fileName) + '\r\n';
						formData += 'Content-Type: application/octet-stream\r\n';
						formData += 'Content-Transfer-Encoding: base64\r\n';
						formData += '\r\n';
						var dataBlock = document.fileDataUrl;
						formData += dataBlock.substring(dataBlock.search("base64,")+7) + '\r\n';
					}
				}
				formData += boundary + '--\r\n';
				formData += '\r\n';

				http({
					method: 'POST',
					url: serviceEndPoint,
					headers: {
						'Content-Type': 'multipart/form-data; boundary=13758877493679251113282846'
						//'Content-Length': formData.length

					},
					data: formData,
					transformRequest: function (data) {
						return data;
					}
				}).success(function (data, status, headers, config) {
					var caseNo = data.caseNumber;
					var submissionNo = data.submissionNumber;
					var successful = data.successful;
					var message = data.message;
					var statusCode = data.statusCode;

					localScope.isSubmitProcessing=false;
					if (successful) {
						var formIdentifier1=scope.form.formIdentifier;
						var form = {};
						if(formIdentifier1.indexOf("HPP-PPD-0001")> -1 || formIdentifier1.indexOf("HPP-PPD-0002")> -1){
							form = {'submissionNo': submissionNo};
							if ( scope.claims.claim.length < 2){
									scope.claims.claim[0].assignCaseNo = caseNo;
							} else {
								var numbers = caseNo.split(',');
								for(var i = 0 ; i < numbers.length; i++){
									scope.claims.claim[i].assignCaseNo = numbers[i];
								}
							}
						} else {
							form['assignCaseNo'] = caseNo;
							form['submissionNo'] = submissionNo;
						}
						scope.form = form;
						
						//Rules applies only to medical forms
						//The code in this if statement will set the reporttypeId value to "update" and will also populate the caseNo field which
						//is displayed whenever the reporttypeId is set to a value of "update"
						if(formIdentifier1.indexOf("MD-IM")!= -1 && formIdentifier1!="MD-IM-0005.08" && formIdentifier1!="MD-IM-0006.08")
						{
							scope.populateCaseNumber(52387);
							scope.report.lkpReportTypeId="52387";
						}

						var currentUrl = window.location;
						var protocol = window.location.protocol;
						var host = window.location.host;
						var paramTemp = window.location.search;
						if(paramTemp == '?t=report_a')
							paramTemp = "a";
						else if ( paramTemp != '')
							paramTemp = "b";

						var pathName = window.location.pathname;
						
						var indexOfDot = pathName.indexOf(".");
						var formIdentifierValue=pathName.substring(0,indexOfDot);
						var indexDash=formIdentifierValue.lastIndexOf("-");
						var formIdNew=formIdentifierValue.substring(indexDash+1,formIdentifierValue.length);
							
						var urlTemp = "";
						if(formIdentifier1.length == 15
							&& (formIdentifier1 == "CPS-SPC-0001.08" || formIdentifier1 == "CPS-SPC-0002.08")) {
							if(formIdentifierValue === ""){
								formIdentifierValue = pathName.substring(0, pathName.indexOf("HtmlForm")) + formIdentifier1.substring(0, formIdentifier1.indexOf('.'));
							}
							urlTemp = protocol + "//" + host + formIdentifierValue + ".08.B.html?case=" + caseNo + "&submission=" + submissionNo;	
							
							window.open(urlTemp, '_blank').focus();
						}
						else {
    						if(scope.formIdentifierVal.indexOf("HPP-PPD") == -1
    								&& scope.formIdentifierVal.indexOf("CPS-SPC-0009.08") == -1
    								&& scope.formIdentifierVal.indexOf("CPS-SPC-0010.08") == -1
    								&& scope.formIdentifierVal.indexOf("HCE-ESC") == -1
    								){
    							if(scope.formIdentifierVal.indexOf("CPS-SPC-0001.08.C") == -1
    									&&  scope.formIdentifierVal.indexOf('CPS-SPC-0002.08.C') == -1
    									){
           							alert(alertMsg1 + caseNo + alertMsg2 + submissionNo + ". ");					
    							} else {
    								$('#waiting').addClass('hide');
    								$('#downloadButtons').removeClass('hide');
   					   				window.history.pushState("", "", "?case=" + caseNo + "&submission=" + submissionNo);
    					   			if(scope.mywindow){
        				       			scope.mywindow._gaq.push(['_trackEvent','Form Submit', 'Click', 'success']);
    					   			}
    							}
    						} else {
    							scope.informationBoxTitle = language == 'fr' ? "Succès" : "Success";
    							scope.alertMsgs = [(alertMsg1 + caseNo + alertMsg2 + submissionNo + ". ")];
    							wb.doc.trigger( "open.wb-lbx", [ [ { src: "#importAlertPopup", type: "inline"} ],true]);
    						}
							
							console.log(alertMsg1 + caseNo + alertMsg2 + submissionNo + ".");
						}
					} else {
						if (statusCode == 7) {
    						if(scope.formIdentifierVal.indexOf("HPP-PPD") == -1
    								&& scope.formIdentifierVal.indexOf("CPS-SPC-0009.08") == -1
    								&& scope.formIdentifierVal.indexOf("CPS-SPC-0010.08") == -1
    								&& scope.formIdentifierVal.indexOf("HCE-ESC") == -1
    								&& scope.formIdentifierVal.indexOf("CPS-SPC-0001.08.C") == -1
    								&& scope.formIdentifierVal.indexOf("CPS-SPC-0002.08.C") == -1
    								){
    							alert(alertMsg5 + message + ".");
    						} else {
    							scope.informationBoxTitle = language == 'fr' ? "Avertissement" : "Warning";
    							scope.alertMsgs = [(alertMsg5 + message + ". ")];
    							wb.doc.trigger( "open.wb-lbx", [ [ { src: "#importAlertPopup", type: "inline" } ],true  ]);
    						}
						} else {
				   			if(scope.mywindow){
				       			scope.mywindow._gaq.push(['_trackEvent','Form Submit', 'Click', 'failure']);
				   			}
    						if(scope.formIdentifierVal.indexOf("HPP-PPD") == -1
    								&& scope.formIdentifierVal.indexOf("CPS-SPC-0009.08") == -1
    								&& scope.formIdentifierVal.indexOf("CPS-SPC-0010.08") == -1
    								&& scope.formIdentifierVal.indexOf("HCE-ESC") == -1
    								&& scope.formIdentifierVal.indexOf("CPS-SPC-0001.08.C") == -1
    								&& scope.formIdentifierVal.indexOf("CPS-SPC-0002.08.C") == -1
    								){
    							alert(alertMsg4 + message);
    						} else {
    							scope.informationBoxTitle = language == 'fr' ? "Avertissement" : "Warning";
    							scope.alertMsgs = [(alertMsg4 + message)];
    							if(scope.formIdentifierVal.indexOf("CPS-SPC-0001.08.C") == -1
    									&& scope.formIdentifierVal.indexOf("CPS-SPC-0002.08.C") == -1
    									){
        							wb.doc.trigger( "open.wb-lbx", [ [ { src: "#importAlertPopup", type: "inline" } ],true  ]);
    							} else {
        							wb.doc.trigger( "open.wb-lbx", [ [ { src: "#alertPopup", type: "inline" } ],true  ]);
    							}
    						}
						}
						if(formIdentifier.indexOf("CPS-SPC-0001.08.C") == 0
								|| formIdentifier.indexOf("CPS-SPC-0002.08.C") == 0
								){
				   	 		$(".step-indicator").show();
				   	 		activePrgrsBarIcon(3);
				   	 		localScope.setStepTitle(localScope.stepTitle4);
				   	 		showHideStep(3,4,localScope);
				   			focusOnElement('wb-cont');
				   			if(scope.mywindow){
				       			scope.mywindow._gaq.push(['_trackEvent','Form Submit', 'Click', 'failure']);
				   			}
						}
						
					}
				}).error(function (data, status, headers, config, scope) {
		   			if(localScope.mywindow){
		   				localScope.mywindow._gaq.push(['_trackEvent','Form Submit', 'Click', 'failure']);
		   			}
					if(formIdentifier.indexOf("HPP-PPD") == -1
							&& formIdentifier.indexOf("CPS-SPC-0009.08") == -1
							&& formIdentifier.indexOf("CPS-SPC-0010.08") == -1
							&& formIdentifier.indexOf("HCE-ESC") == -1
							&& formIdentifier.indexOf("CPS-SPC-0001.08.C") == -1
							&& formIdentifier.indexOf("CPS-SPC-0002.08.C") == -1
							){
						alert(alertMsg3);
					} else {
						localScope.informationBoxTitle = language == 'fr' ? "Avertissement" : "Warning";
						localScope.alertMsgs = [alertMsg3];
						wb.doc.trigger( "open.wb-lbx", [ [ { src: "#importAlertPopup", type: "inline" } ],true ]);
					}
					localScope.isSubmitProcessing=false;
					if(formIdentifier.indexOf("CPS-SPC-0001.08.C") == 0
							|| formIdentifier.indexOf("CPS-SPC-0002.08.C") == 0
							){
			   	 		$(".step-indicator").show();
			   	 		$("#all_steps_note").show();
			   	 		activePrgrsBarIcon(3);
			   	 		localScope.setStepTitle(localScope.stepTitle4);
			   	 		showHideStep(3,4,localScope);
			   			focusOnElement('wb-cont');
					}
				});
			}, 
			//download pdf
			downloadPdf: function(sections, exclusions, nameSpace, scope, http, document) {
				
				var localScope = scope;
				localScope.isSubmitProcessing = true;

				var language = $("html").attr("lang");
		     	var alertMsg1, alertMsg2, alertMsg3;
		     	if (language == "en") { 
		     		alertMsg1 = "Confirmation: Online submission was successful. Assigned Case Number(s) is/are: ";
		     		alertMsg2 = " and assigned Submission Number is: ";
		     		alertMsg3 = "Online submission failed. We are experiencing technical difficulties at the moment, please try again later.";
		     		alertMsg4 = "Online submission failed: ";
		     		alertMsg5 = "Online submission failed. Case Number(s) does/do not exist: ";
		  	 	} else	{  
		  	 		alertMsg1 = "Confirmation : La soumission en ligne est un succès. Le(s) Numéro de cas attribué(s) est ou sont : ";
		  	 		alertMsg2 = " et le Numéro de soumission attribué est : ";
		  	 		alertMsg3 = "La soumission en ligne a échoué. Nous éprouvons des difficultés techniques pour le moment, veuillez ré-essayer plus tard.";
		  	 		alertMsg4 = "La soumission en ligne a échoué : ";
		     		alertMsg5 = "La soumission en ligne a échoué. Le(s) Numéro de cas n'existe(nt) pas : ";
		  	 	}
				scope.alertCloseBtn = language == 'fr' ? "D'accord" : 'Ok';
				scope.alertCloseBtnDesc =  language == 'fr' ? 'Fermer la boîte de dialogue' : 'Close dialog box';
				scope.informationBoxTitle =  language == 'fr' ? 'Informations' : 'Information';

		     	//*********************************************************************************************
				var formData = {};
				var arrayLength;
				
				if (!!sections) {
					arrayLength = sections.length;
					for (var i = 0; i < arrayLength; i++) {		
						formData[sections[i]] = angular.copy(scope[sections[i]]);
						if(sections[i]=="incident")
						{
							if(sections[i].affectedPersons!=undefined && sections[i].affectedPersons!=null)
							{
								//Modify the weight field values that contain commas and/or spaces to properly formatted numbers				
								  angular.forEach(formData[sections[i]].affectedPersons.affectedPerson, function(value1, key1) 
								  {
									  var weightTmp=value1.weightKgs;
									   	if(weightTmp!="" && weightTmp!=null)
									 	{ 
									   		weightTmp=weightTmp.toString();
									    	if(language=="en")
											{
									    		weightTmp=weightTmp.replace(/\,/g,"").replace(/\s+/g, '');
											}
											else if(language=="fr")
											{	
												weightTmp=weightTmp.replace(/\,/g,".").replace(/\s+/g, '');
											}
									 	}
									   	value1.weightKgs=weightTmp;	
								 });
							}
							
						}
						if(sections[i]=="ingredients")
						{
							if(sections[i]!=undefined && sections[i]!=null)
							{
								//Modify the ingredient lower and upper concentration field values that contain commas and/or spaces to properly formatted numbers				
								  angular.forEach(formData[sections[i]].ingredient, function(value1, key1) 
								  {
									  var concentrationUpperTmp=value1.upperlimit;
									  var concentrationLowerTmp=value1.lowerlimit;
									   	if(concentrationUpperTmp!="" && concentrationUpperTmp!=null)
									 	{ 
									   		concentrationUpperTmp=concentrationUpperTmp.toString();
									    	if(language=="en")
											{
									    		concentrationUpperTmp=concentrationUpperTmp.replace(/\,/g,"").replace(/\s+/g, '');
											}
											else if(language=="fr")
											{	
												concentrationUpperTmp=concentrationUpperTmp.replace(/\,/g,".").replace(/\s+/g, '');
											}
									 	}
									   	value1.upperlimit=concentrationUpperTmp;
										if(concentrationLowerTmp!="" && concentrationLowerTmp!=null)
									 	{ 
											concentrationLowerTmp=concentrationLowerTmp.toString();
									    	if(language=="en")
											{
									    		concentrationLowerTmp=concentrationLowerTmp.replace(/\,/g,"").replace(/\s+/g, '');
											}
											else if(language=="fr")
											{	
												concentrationLowerTmp=concentrationLowerTmp.replace(/\,/g,".").replace(/\s+/g, '');
											}
									 	}
									   	value1.lowerlimit=concentrationLowerTmp;
								 });
							}
						}
						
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
					 	section =this.retrieveLastSectionInSectionListExport(sectionsArr,section,fields);
					}
				}
				var formIdentifier = scope.form.formIdentifier;
				var x2js = new X2JS();
				var formDataCopy = angular.copy(formData);
				reverseArrays(formDataCopy);
				stripBlanks(formDataCopy);
				var xmlDoc = x2js.json2xml_str(formDataCopy);
				xmlDoc = "<?xml version=\"1.0\" encoding=\"UTF-8\"?><package xmlns=\"" + nameSpace + "\">" + xmlDoc + "</package>";

                var serviceEndPoint = radar_pdfService_endpoint;

				var boundary = '--13758877493679251113282846'

				var formData = boundary + '\r\n';
				formData += 'Content-Disposition: form-data; name="formid"\r\n';
				formData += '\r\n';
				formData += scope.form.formIdentifier + '\r\n';

				formData += boundary + '\r\n';
				formData += 'Content-Disposition: form-data; name="report"; filename="report"\r\n';
				formData += 'Content-Type: application/octet-stream\r\n';
				formData += '\r\n';
				formData += xmlDoc + '\r\n';
				var documents = scope.documents.document;
				for(var i = 0; i < documents.length; i++) {
					var document = documents[i];
					formData += boundary + '\r\n';

					formData += 'Content-Disposition: form-data; name="attachments"; filename*=UTF-8\'\'' + encodeURIComponent(document.fileName) + '\r\n';
					formData += 'Content-Type: application/octet-stream\r\n';
					formData += 'Content-Transfer-Encoding: base64\r\n';
					formData += '\r\n';
					var dataBlock = document.fileDataUrl;
					formData += dataBlock.substring(dataBlock.search("base64,")+7) + '\r\n';
				}
				//Process Hazard form claim documents
				if(scope.form.formIdentifier.startsWith('HPP-PPD')){
					for(var i = 0; i < scope.claims.claim.length; i++)
					for(var j = 0; j < scope.claims.claim[i].documents.document.length; j++) {
						var document = scope.claims.claim[i].documents.document[j];
						formData += boundary + '\r\n';
						formData += 'Content-Disposition: form-data; name="attachments"; filename*=UTF-8\'\'' + encodeURIComponent(document.fileName) + '\r\n';
						formData += 'Content-Type: application/octet-stream\r\n';
						formData += 'Content-Transfer-Encoding: base64\r\n';
						formData += '\r\n';
						var dataBlock = document.fileDataUrl;
						formData += dataBlock.substring(dataBlock.search("base64,")+7) + '\r\n';
					}
				}
				formData += boundary + '--\r\n';
				formData += '\r\n';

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
	                headers = headers();
	                var contentType = headers['content-type'];
	                var contentDisposition = headers['content-disposition'];

	                try {
	                    var octetStreamMime = 'application/pdf';
	                    var success = false;

	                    var file = new Blob([data], { type: "application/pdf" });

	                    var fileUrl = `data:application/pdf;base64,${data}`;
	                    var downloadLink = document.getElement('<a>Download</a>');
	                    downloadLink.css('display','none');
	                    downloadLink.attr('href', fileUrl);
	                    downloadLink.attr('download', localScope.pdfFileName + localScope.form.assignCaseNo + ".pdf");
	                    angular.element(document.body).append(downloadLink);
	                    downloadLink[0].click();
	                    // cleanup
	                    downloadLink.remove();
	                    URL.revokeObjectURL(fileUrl);

	                } catch (ex) {
	                    console.log(ex);
	                }

				}).error(function (data, status, headers, config, scope) {
					if(formIdentifier.indexOf("HPP-PPD") == -1
							&& formIdentifier.indexOf("HCE-ESC") == -1
							&& formIdentifier.indexOf("CPS-SPC-0001.08.C") == -1
							&& formIdentifier.indexOf("CPS-SPC-0002.08.C") == -1
					){
						alert(alertMsg3);
					} else {
						localScope.informationBoxTitle = language == 'fr' ? "Avertissement" : "Warning";
						localScope.alertMsgs = [alertMsg3];
						wb.doc.trigger( "open.wb-lbx", [ [ { src: "#importAlertPopup", type: "inline" } ],true ]);
					}
					localScope.isSubmitProcessing=false;
				});
			}, 
			updateFormSaveUrl: function(sections, exclusions, nameSpace, scope) {
				var formData = {};
				var today = new Date();
				var todayString = today.toISOString().substring(0,10);
				scope.downloadFileName=scope.formTitle + " " + todayString + ".hcxs";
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
			updateFormSaveUrlNOTIEBrowser: function(sections, exclusions, nameSpace, scope) {
				this.updateFormSaveUrl(sections, exclusions, nameSpace, scope);					
					var href1="";
					var filename="";
					var isShow=false;
					if(scope.exportLink!=null && scope.exportLink!=undefined && scope.downloadFileName!=null && scope.downloadFileName!=undefined)
					{
						href1=scope.exportLink;
						filename=scope.downloadFileName;
						 var exportList=this.saveAndOrShowDocumentFireFoxChrome(scope.exportLink);
						 scope.exportLink = exportList;
					}
			},
			updateFormSaveUrlIEBrowserOnly: function(sections, exclusions, nameSpace, scope) {
				this.updateFormSaveUrl(sections, exclusions, nameSpace, scope);					
					var href1="";
					var filename="";
					var isShow=false;
					if(scope.exportLink!=null && scope.exportLink!=undefined && scope.downloadFileName!=null && scope.downloadFileName!=undefined)
					{
						href1=scope.exportLink;
						filename=scope.downloadFileName;
						var exportList=this.saveAndOrShowDocument(href1,filename,isShow);
						scope.exportLink = exportList;
					}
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
						if(!section) return ;
					 	sectionsArr[0] = "";
					 	
						// Retrieve scope section based on section string e.g (report.reportPurpose)
					 	section = this.retrieveLastSectionInSectionList(sectionsArr, section, null, null);
					 	
						// Retrieve list of fields to updated (set is isSelected to true)				
						// Retrieve reference to checkbox and set isSelected to true
						var scopeArray = scope[scopeArrayName];
						$(fields).each(function() {
							
							var idList = null;
							try {
								idList = section[this.name];
							} catch(e){
								try {
									section = section[sectionsArr[1]];
								}catch(e){
									return ;
								}
							}
							$(scopeArray).each(function() {
								var outerThis = this;
								
								// Loop through array of retreived list of selected ids
								try{
									$(idList.split(',')).each(function() {
										if (outerThis.id == this) {
											outerThis.isSelected = true;
										}
									});
								}catch(e){
//									console.log("idList: " + idList);
									$(idList).each(function() {
										if (outerThis.id == this) {
											outerThis.isSelected = true;
										}
									});
								}
							});
						});
					}
				}
//				scope.$apply();
			},
			formDataImport: function(scope, checkBoxArrays) {
				var language = $("html").attr("lang");
		     	var alertMsg1, alertMsg2, alertMsg3, returnValue = 0;
		  	 	alertMsg1=scope.alertMsg1;
		  	 	alertMsg2=scope.alertMsg2 + getCompatibleFormNames(scope.formIdentifierVal) + scope.alertMsg2_post;
		  	 	alertMsg3=scope.alertMsg3;
		  	 	alertMsg6=scope.alertMsg6;
				scope.alertCloseBtn = language == 'fr' ? "D'accord" : 'Ok';
				scope.alertCloseBtnDesc =  language == 'fr' ? 'Fermer la boîte de dialogue' : 'Close dialog box';
				scope.informationBoxTitle =  language == 'fr' ? 'Informations' : 'Information';

				var fileControl = document.getElementById("loadfile");
				var file = fileControl.files[0];
				var thisTemp = this;			
				var caseNoFound=false;
				if(!!file) {
					var reader = new FileReader();
					reader.onload = function() {
							var jsonBuffer = reader.result;
							try{
	                            var jsonDoc = JSON.parse(jsonBuffer, function(key, value) {	                            	
	                                if(key.indexOf("Date") != -1 && value!=null) {
	                                	var newDate = new Date(value);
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
                        // If atleast one assignCaseNo field contains a value
						// for each device or product
	                                else if(key.indexOf("assignCaseNo")!= -1)
	                                {
	                                	if(value!=null && value!="")
	                                	{
	                                		caseNoFound=true;
	                                	}
	                                	value=value;	                                	
	                                }
	                                else if((value!=null && key.indexOf("lkpProductCategoryId")==-1 
	                                		&& key.indexOf("lkpPurposeId")==-1)
	                                		&& (key.indexOf("lkp")!=-1 
	                                		|| key == "ageRange" 
	                                		|| key.indexOf("Flg")!=-1 
	                                		|| key.indexOf("flg")!=-1 || key.indexOf("emittingRadiation")!=-1 
	                                		|| key.indexOf("singleUse")!=-1 || key.indexOf("healthRiskClassification")!=-1 || key.indexOf("weightOption")!=-1))
	               			       {

	                   				  if(value==0 || value=="0") {
			  	    					  value=null;
			  	    				  } else {
			  	    					  value=value.toString();
			  	    				  }
	               			       }
	                                // Prevent a form not matching the current
									// loaded formId from being imported
	                                else if(key.indexOf("formIdentifier")!= -1)
	                                {
	                                	if(value!=null && value!="" && (scope.formIdentifierVal!=value && !isFormCompatible(scope.formIdentifierVal,value)))
	                                	{
	                                		scope.loadFormIndentifier = value;
	                                		throw "not correct";
	                                	}
	                                }
	                                else if(key.indexOf("lstCountry")!= -1){
	                                	if(language == 'fr'){
	                                		scope.lstCountries.forEach(function(item, index){
	                                			if(item.id == value){
	                                				value = item.name_f;
	                                			}
	                                		});
	                                	} else {
	                                		scope.lstCountriesF.forEach(function(item, index){
	                                			if(item.id == value){
	                                				value = item.name_e;
	                                			}
	                                		});
	                                	}
	                                }
									else if(key.indexOf("provinceRegion")!= -1 || key.indexOf("provinceRegion")!= -1){
										value = '';
									}
	                                else if(key.indexOf("lstProvince")!= -1){
	                                	if(language == 'fr'){
	                                		scope.lstProvinces.forEach(function(item, index){
	                                			if(item.id == value){
	                                				value = item.name_f;
	                                			}
	                                		});
	                                	} else {
	                                		scope.lstProvincesF.forEach(function(item, index){
	                                			if(item.id == value){
	                                				value = item.name_e;
	                                			}
	                                		});
	                                	}
	                                }
	                                else if(key.indexOf("lstState")!= -1){
	                                	if(language == 'fr'){
	                                		scope.lstStates.forEach(function(item, index){
	                                			if(item.id == value){
	                                				value = item.name_f;
	                                			}
	                                		});
	                                	} else {
	                                		scope.lstStatesF.forEach(function(item, index){
	                                			if(item.id == value){
	                                				value = item.name_e;
	                                			}
	                                		});
	                                	}
	                                } else if(key.indexOf("ingredientList") !=  -1){
										value=null;
									}

	                                return value;
	                            });
							
                         scope.$apply(function () {
							// Set repeat blocks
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

							                        	//processing load data from file cause problem
                        	if(jsonDoc && jsonDoc.claims != undefined && jsonDoc.claims != null){
                        		jsonDoc.claims.claim.forEach(
                        				function(item){
                        					if(item.assignCaseNo && item.assignCaseNo !=''){
                        						item.lkpReportTypeId = '594897';
                        					}
                        					if(item.subjectClaimExemptions != null && item.subjectClaimExemptions.lkpCaseCategoryId != null){
                        						item.subjectClaimExemptions.lkpCaseCategoryId = item.subjectClaimExemptions.lkpCaseCategoryId.split(',');
                        					}
                        					item.product.ingredients.ingredient.forEach(function(ingredient){
                        						ingredient.lowerlimit = !ingredient.lowerlimit ? '' : Number(ingredient.lowerlimit);
                        						ingredient.nominallimit = !ingredient.nominallimit ? '' : Number(ingredient.nominallimit);
                        						ingredient.upperlimit = !ingredient.upperlimit ? '' : Number(ingredient.upperlimit);
                        					});
											if(item.product.prdctForms && item.product.prdctForms.length > 0){
	                        					if(Array.isArray(item.product.prdctForms.lkpProductCategoryId)){
	                            					item.product.prdctForms.lkpProductCategoryId.forEach(function(value,index){
	                            						item.product.prdctForms.lkpProductCategoryId[index] = value.toString();
	                            					});
	                        					} else {
	                        						var filterForms = [];
	                        						filterForms.push(item.product.prdctForms.lkpProductCategoryId.toString());
	                        						item.product.prdctForms.lkpProductCategoryId = filterForms;
	                        					}
	                        				}
											if(item.product.prdctFunctions && item.product.prdctFunctions.length > 0){
	                        					if(Array.isArray(item.product.prdctFunctions.lkpProductCategoryId)){
		                        					item.product.prdctFunctions.lkpProductCategoryId.forEach(function(value,index){
		                        						item.product.prdctFunctions.lkpProductCategoryId[index] = value.toString();
		                        					});
	                        					} else {
	                        						var filterFunctions = [];
	                        						filterFunctions.push(item.product.prdctFunctions.lkpProductCategoryId.toString());
	                        						item.product.prdctFunctions.lkpProductCategoryId = filterFunctions;
	                        					}
	                        				}
	                        			}
                        				);
                        	}
                        	
                            // Load data
							for (var name in jsonDoc) {
                                if(jsonDoc.hasOwnProperty(name)) {
                                    scope[name] = jsonDoc[name];
                                    if(name === 'report'){
                                    	scope[name]['caseNo'] = scope['form']['assignCaseNo'];
                                    }
                                }
                            }
							// Rules applies only to medical forms
							if(scope.formIdentifierVal.indexOf("MD-IM")!= -1)
							{
								 if(caseNoFound) {
								 // Voluntary form does not have update
									// functionality
								 	if(scope.formIdentifierVal!="MD-IM-0005.08" && scope.formIdentifierVal!="MD-IM-0006.08")
	                            	{
								 		scope.populateCaseNumber("52387");
	                            	}
								 	 scope.report.lkpReportTypeId="52387";
		                         }
								 if(scope.formIdentifierVal=="MD-IM-0005.08" || scope.formIdentifierVal=="MD-IM-0006.08"){
									 if(scope.incident.lkpNatureOfComplaintParentId == null){
										 scope.incident.lkpNatureOfComplaintParentId = "";
									 }
									 if(scope.incident.lkpNatureOfComplaintId == null){
										 scope.incident.lkpNatureOfComplaintId = "";
									 }
									if(scope.submission.lkpCaseTypeId == null ||scope.submission.lkpCaseTypeId == '541051' 
									|| scope.submission.lkpCaseTypeId=='543759' || scope.submission.lkpCaseTypeId=='543760'){
									} else {
										scope.showNatureComplaintChild = false;
									}
									scope.devices.device.forEach(function(device){
										if(device.productSamePreviousProductPurchaseLocation == 0){
											device.productSamePreviousProductPurchaseLocation = 1502;
										}
										if(device.productSameManufacturer == 0){
											device.productSameManufacturer = 1502;
										}
										if(device.isProductAuthorized == 0){
											device.isProductAuthorized = 1502;
										}
										if(device.availableProductInfo == 0){
											device.availableProductInfo = 1502;
										}
										if(device.productAvailablePurchaseInfo == 0){
											device.productAvailablePurchaseInfo = 1502;
										}
										if(device.productSameManufacturerPurchaseLocation == 0){
											device.productSameManufacturerPurchaseLocation = 1502;
										}
									});
								 }
		                         								
							} else if(scope.formIdentifierVal.indexOf("CPS-SPC-0003.08.B")!= -1
									|| scope.formIdentifierVal.indexOf("CPS-SPC-0004.08.B")!= -1
									){
								for(var i = 0 ; i < scope.incident.affectedPersons.affectedPerson.length; i++){
									scope.incident.affectedPersons.affectedPerson[i].ageRange = 
										scope.incident.affectedPersons.affectedPerson[i].ageRange == null ?
												0 : parseInt(scope.incident.affectedPersons.affectedPerson[i].ageRange);
								}
							} else if(scope.formIdentifierVal.indexOf("HPP-PPD-")!= -1){
								scope.updateSubmissionValues();
							} else if(scope.formIdentifierVal.indexOf("HCT-TSC-")!= -1){
								scope.programChange(false);
							} else if(scope.formIdentifierVal.indexOf("CPS-SPC-0007")!= -1
									|| scope.formIdentifierVal.indexOf("CPS-SPC-0008")!= -1){
										scope.updateLowerUpperlimit();
								if(!jsonDoc.form.formLang){
									if(language == 'fr'){
										scope.form.formLang= 512052;
									} else {
										scope.form.formLang= 512051;
									}
								}
								if(language == 'fr'){
									scope.ingredients.ingredient.forEach(function(item){
										if(item.genericChemicalNameEn != "" && ! item.genericChemicalNameFr){
											item.genericChemicalNameFr = item.genericChemicalNameEn;
										} 
									});
									scope.contacts.contact.forEach(function(contact,index){
										scope.lstContactTypes_cn.forEach(function(item){
											if(item.id == contact.lkpContactContextId){
												scope.options[index].name = item.name;
											}
										});
									});
								} else {
									scope.ingredients.ingredient.forEach(function(item){
										if(item.genericChemicalNameFr != "" && ! item.genericChemicalNameEn){
											item.genericChemicalNameEn = item.genericChemicalNameFr;
										} 
									});
									scope.contacts.contact.forEach(function(contact,index){
										scope.lstContactTypes_cn.forEach(function(item){
											if(item.id == contact.lkpContactContextId){
												scope.options[index].name = item.name;
											}
										});
									});
								}
							}
							thisTemp.updateCheckBoxValue(scope, checkBoxArrays);
						});

						scope.$digest(); 

	                        // This message is only used for update of medical
							// forms to inform the user of the reportType id
							// changing to update.
	                        // Not used with voluntary forms
	                        if(scope.formIdentifierVal.indexOf("MD-IM")!= -1 && scope.report.lkpReportTypeId=="52387")
	    					{
	                        	alert(alertMsg6);
//								scope.alertMsgs = alertMsg6.split("<br><br>");
//								wb.doc.trigger( "open.wb-lbx", [ [ { src: "#commonAlertPopup", type: "inline", callbacks: {close: function() { focusOnElement(ids[0])}} } ], true ]);
	    					}else
	    					{
	    						if(scope.formIdentifierVal.indexOf("HPP-PPD") == -1
	    								&& scope.formIdentifierVal.indexOf("CPS-SPC-0009.08") == -1
	    								&& scope.formIdentifierVal.indexOf("CPS-SPC-0010.08") == -1
	    								&& scope.formIdentifierVal.indexOf("HCE-ESC") == -1
	    								&& scope.formIdentifierVal.indexOf("CPS-SPC-0001.08.C") == -1
	    								&& scope.formIdentifierVal.indexOf("CPS-SPC-0002.08.C") == -1
	    								&& scope.formIdentifierVal.indexOf("CPS-SPC-0007.08") == -1
	    								&& scope.formIdentifierVal.indexOf("CPS-SPC-0008.08") == -1
	    						){
									if(scope.formIdentifierVal.indexOf("FD-DA") != -1){
										scope.callback();
									}
		    						alert(alertMsg1);
	    						} else {
	    							scope.informationBoxTitle = "Confirmation"; //language == 'fr' ? "Succès" : "Success";
									scope.alertMsgs = alertMsg1.split("<br><br>");
									scope.$apply();
									wb.doc.trigger( "open.wb-lbx", [ [ { src: "#importAlertPopup", type: "inline"} ],true ]);
	    						}
	    					}
					
						}catch(e){
							console.log(e);
							pathname = window.location.pathname.substring(1);
							serviceName = pathname.substring(0, pathname.lastIndexOf('/'));
							var extra_msg = scope.language == 'fr'? "<br>" + "Ou cliquez ici <a href='" + window.location.protocol + "//" + window.location.host + "/" + serviceName + "/" + scope.loadFormIndentifier + ".html?v=a'>(" + scope.loadFormIndentifier + ")</a>, et téléchargez à nouveau vos données enregistrées précédentes." 
									: "<br>" + "Or click here <a href='" + window.location.protocol + "//" + window.location.host + "/" + serviceName + "/" + scope.loadFormIndentifier + ".html?v=a'>(" + scope.loadFormIndentifier + ")</a>, and upload your previous saved data again."
    						if(scope.formIdentifierVal.indexOf("HPP-PPD") == -1
    								&& scope.formIdentifierVal.indexOf("CPS-SPC-0009.08") == -1
    								&& scope.formIdentifierVal.indexOf("CPS-SPC-0010.08") == -1
    								&& scope.formIdentifierVal.indexOf("HCE-ESC") == -1
    								&& scope.formIdentifierVal.indexOf("CPS-SPC-0001.08.C") == -1
    								&& scope.formIdentifierVal.indexOf("CPS-SPC-0002.08.C") == -1
    								&& scope.formIdentifierVal.indexOf("CPS-SPC-0007.08") == -1
    								&& scope.formIdentifierVal.indexOf("CPS-SPC-0008.08") == -1
    						){
								alert(alertMsg2+extra_msg); // error in the above
								// string(in this case,yes)!
    						} else {
								scope.informationBoxTitle = language == 'fr' ? "Avertissement" : "Warning";
								alertMsg2 = alertMsg2 + extra_msg;
								scope.alertMsgs = alertMsg2.split("<br>");
//								scope.$apply();
								wb.doc.trigger( "open.wb-lbx", [ [ { src: "#importAlertPopup", type: "inline"} ],true ]);
								scope.skipTo = 2;
    						}
						}
					}

					reader.onerror = function() {
						if(scope.formIdentifierVal.indexOf("HPP-PPD") == -1
								&& scope.formIdentifierVal.indexOf("CPS-SPC-0009.08") == -1
								&& scope.formIdentifierVal.indexOf("CPS-SPC-0010.08") == -1
								&& scope.formIdentifierVal.indexOf("HCE-ESC") == -1
								&& scope.formIdentifierVal.indexOf("CPS-SPC-0001.08.C") == -1
								&& scope.formIdentifierVal.indexOf("CPS-SPC-0002.08.C") == -1
							){
							alert(alertMsg2);
						} else {
							scope.informationBoxTitle = language == 'fr' ? "Avertissement" : "Warning";
							scope.alertMsgs = alertMsg2.split("<br>");
							wb.doc.trigger( "open.wb-lbx", [ [ { src: "#importAlertPopup", type: "inline" } ],true  ]);
							scope.skipTo = 2;
						}
					}
					reader.readAsText(file);
					
				} else {
					if(scope.formIdentifierVal.indexOf("HPP-PPD") == -1
							&& scope.formIdentifierVal.indexOf("CPS-SPC-0009.08") == -1
							&& scope.formIdentifierVal.indexOf("CPS-SPC-0010.08") == -1
							&& scope.formIdentifierVal.indexOf("HCE-ESC") == -1
							&& scope.formIdentifierVal.indexOf("CPS-SPC-0001.08.C") == -1
							&& scope.formIdentifierVal.indexOf("CPS-SPC-0002.08.C") == -1
						){
						alert(alertMsg3);
					} else {
						scope.informationBoxTitle = language == 'fr' ? "Avertissement" : "Warning";
						scope.alertMsgs = alertMsg3.split("<br><br>");
						wb.doc.trigger( "open.wb-lbx", [ [ { src: "#importAlertPopup", type: "inline"} ],true  ]);
					}
					scope.skipTo = 3;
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
		duplicationContentMsg_en : 'Warning: At least one document you attempted to attach is a duplicate of a document already attached to your online form. The filename is different but the content is the same. The document(s) was(were) not attached.',
		duplicationMsg_en : 'Warning: At least one document you attempted to attach is a duplicate of a document already attached to your online form. The document(s) was(were) not attached.',
		mimeTypeNotAcceptMsg_en : 'The file format is not accepted. Acceptable file formats include: jpg, jpeg, ppt, pptx, xls, xlsx, mp4, mov, doc, docx, bmp, tiff, html, txt, pdf, csv, ODT, HTML, AVI, wav, M4A, mp3, png, gif, heic and msg',
		totalFileSizeMaxExceedMsg_en : 'Warning: The cumulative total size of the documents attached to the online submission is above 70Mb.',
		singleFileSizeMaxExceedMsg_en :'Warning: At least one document you attempted to attach has a file size greater than 70 Mb. The document(s) was(were) not attached.',
		fileNameLengthExceedMsg_en : 'Warning: At least one document you attempted to attach has a file name (File name and file extension) that is more than 128 characters. The document(s) was(were) not attached.',
		fileUploadSuccessMsg_en:'Confirmation: The document(s) selected was(were) attached successfully to the form.',
		fileUploadFailed_en: 'Warning: The selected document(s) failed to attach to the form. See warning on form for details.',
		fileNameErrorMsg_en: "These character(s) are not allowed in file names: (, ), :, /, |, *, ?.",
	
		fileUploadFailed_fr: "Avertissement : Le(s) document(s) sélectionné(s) n'a (ont) pas été joint(s) au formulaire. Voir l’avertissement sur le formulaire pour les détails.",

		duplicationContentMsg_fr : "Avertissement : Au moins un document que vous avez tenté d\'ajouter est un double d\'un document déjà ajouté au formulaire en ligne. Bien que le nom du fichier soit différent le contenu est identique. Le(s) document(s) n\'a(ont) pas été ajouté(s).",
		duplicationMsg_fr : "Avertissement : Au moins un document que vous avez tenté d\'ajouter est un double d\'un document déjà ajouté au formulaire en ligne. Le(s) document(s) n\'a(ont) pas été ajouté(s).",
		mimeTypeNotAcceptMsg_fr : 'Le format de fichiers n’est pas accepté. Les formats de fichiers acceptables incluent : jpg, jpeg, ppt, pptx, xls, xlsx, mp4, mov, doc, docx, bmp, tiff, html, txt, pdf, csv, ODT, HTML, AVI, wav, M4A, mp3, png, gif, heic et msg',
		totalFileSizeMaxExceedMsg_fr : 'Avertissement : Le cummulatif de la taille des fichiers ajoutés au formulaire en ligne dépasse les 70 Mo.',
		singleFileSizeMaxExceedMsg_fr :'Avertissement : Au moins un document que vous avez tenté d\'ajouter a une taille plus de 70 Mo. Le(s) document(s) n\'a(ont) pas été ajouté(s).',
		fileNameLengthExceedMsg_fr : 'Avertissement : Au moins un document que vous avez tenté d\'ajouter a un nom de fichier (nom et extension de fichier) qui dépasse 128 caractères. Le(s) document(s) n\'a(ont) pas été ajouté(s).',
		fileUploadSuccessMsg_fr:'Confirmation: Le(s) document(s) sélectionné(s) a(ont) été ajouté(s) avec succès au formulaire en ligne.',
		fileNameErrorMsg_fr: "ces caractères ne sont pas autorisés dans les noms de fichiers:  (, ), :, *, ?, /, |. ",
	
	caseAndSbmssnNoMsgIncidentForms_en:'The Case Number and Submission Number are assigned by Health Canada when you submit the form.',	
	caseAndSbmssnNoMsgIncidentForms_fr:'Le Numéro de cas et le Numéro de soumission sont attribués par Santé Canada quand vous soumettez le formulaire en ligne.',	

	howToSubmitSectionBulletMsg1_en:'Click the "Proceed to Submit" button below.',
	howToSubmitSectionBulletMsg2_en:'The mandatory fields identified on the form and size limit of 70 Mb will be verified automatically.',
	
	howToSubmitSectionBulletMsg1_fr:'Cliquez sur le bouton « Procéder à la soumission » ci-dessous.',
	howToSubmitSectionBulletMsg2_fr:'Les champs obligatoires identifiés sur le formulaire pour soumettre des documents additionnels en ligne et la taille maximum du fichier (70 Mo) seront automatiquement vérifiés.',
	howToSubmitSectionBulletMsg5:'',
	
	howToViewFormMsg2_en:'Use the "Choose File" button to select previously saved .hcxs file.',
	howToViewFormMsg3_en:'Click on the "Upload Information" button below.',
	howToViewFormMsg4_en:'The previously saved information will be uploaded into the form.',
	howToViewFormMsg5_en:'Edit, save and submit the information.',
	//howToViewFormMsg6_en:'If you edit the information, and you wish to submit it, please see section on "How to submit" for more details.',
	howToViewformButton_en:' Upload Information',
	htmlFormHelpLink_en:'Click HERE for tips on how to use our HTML forms',
	htmlFormHelpLinkText_en:'http://www.hc-sc.gc.ca/cps-spc/advisories-avis/incident/cpir-ricpc-help-aide-eng.php',
	
	howToViewFormMsg2_fr:'À l\'aide du bouton « Sélect. fichier » sur la page Web, choisissez la version déjà sauvegardée du fichier .hcxs.',
	howToViewFormMsg3_fr:'Cliquez sur le bouton « Télécharger les renseignements » ci-dessous.',
	howToViewFormMsg4_fr:'Les renseignements déjà sauvegardés seront téléchargés dans le formulaire.',
	howToViewFormMsg5_fr:'Modifiez, sauvegardez et soumettez les renseignements.',
//	howToViewFormMsg6_fr:' Si vous modifiez les renseignements et désirez les soumettre, veuillez consulter la section « Comment soumettre » pour de plus amples détails.',
	howToViewformButton_fr:'Télécharger les renseignements',
	htmlFormHelpLink_fr:'Cliquez ICI pour voir les conseils sur la manière d\'utiliser nos formulaires HTML',
	htmlFormHelpLinkText_fr:'http://www.hc-sc.gc.ca/cps-spc/advisories-avis/incident/cpir-ricpc-help-aide-fra.php',
	
	howToSaveFormMsgMain_en:'Before you exit the form, please note:',
	howToSaveFormMsgMain1_en:'You must save a copy of your form in the .HCXS file format (default). You will need this copy in order to submit an amendment or to discontinue the sale of the product. Please note that .HCXS files can only be viewed by uploading them into Section 9 of a blank form – they cannot be opened/accessed outside the form.',
	howToSaveFormMsgMain2_en:'We also recommend that you save a readable copy of your form (e.g. "Print to PDF" from the webpage) should you wish to share the Cosmetic Notification Form with third parties.',
	howToSaveFormMsgMain3_en:'As you must use the Case and Submission number(s) when communicating with Health Canada about your file, it is a good idea to include either of them/one of them in the file name when saving your form.',
	howToSaveFormMsg_en: 'Please use the following button to save the form data.',
	howToSaveFormMsg1_en:'For PC users: Right click on ',
	//howToSaveFormMsg1a_en:'For Mac users: hold down the CMD or CTRL key and click on Save My Form',
	howToSaveFormMsg2_en:'For Mac users: hold down the CMD or CTRL key and click on ',
	howToSaveFormMsg3_en:'From pop-up menu/drop down list, click on/select "Save as.../Save Link As".',
	howToSaveFormMsg4_en:'When choosing a location on your computer, pick a folder you can easily find again.',
	//howToSaveFormMsg4_en:'When choosing a location on your computer, pick a folder you can easily find again. ',
//	howToSaveFormMsg6_en:'To make it easier to find your file later you can also include the Product Name in the file name.',
	howToSaveFormLinkMsg_en:'Save My Form',

	howToSaveFormMsgMain_fr:'Avant de quitter le formulaire, veuillez noter :',
	howToSaveFormMsgMain1_fr:'Vous devez enregistrer une copie de votre formulaire au format de fichier .HCXS (par défaut). Vous aurez besoin de cette copie pour soumettre une modification ou un arrêt de la vente.  Veuillez noter que les fichiers .HCXS ne peuvent être consultés qu’en les téléchargeant dans la section 9 d’un formulaire vierge – ils ne peuvent pas être ouverts/accessibles en dehors du formulaire.',
	howToSaveFormMsgMain2_fr:'Nous vous recommandons également d’enregistrer une copie lisible de votre formulaire (p. ex. « Imprimer au format PDF » à partir de la page Web) si vous souhaitez partager votre Déclaration de cosmétique avec des tiers.',
	howToSaveFormMsgMain3_fr:'Comme vous devez utiliser le(s) numéro(s) de cas et de soumission lorsque vous communiquez avec Santé Canada au sujet de votre dossier, il est judicieux d’inclure l’un ou l’autre dans le nom du fichier lors de la sauvegarde de votre formulaire.',
	howToSaveFormMsg_fr: 'Veuillez utiliser le bouton suivant pour enregistrer les données du formulaire.',
	howToSaveFormMsg1_fr:' Pour les utilisateurs de PC : Cliquez à droite sur l\'icône ',
	//howToSaveFormMsg1a_fr:'Pour les utilisateurs de Mac : maintenez enfoncées les touches CMD ou CTRL et cliquez sur l¿icône Sauvegarder mon formulaire',
	howToSaveFormMsg2_fr:'Pour les utilisateurs de Mac : maintenez enfoncées les touches CMD ou CTRL et cliquez sur l\'icône',
	howToSaveFormMsg3_fr:'À partir du menu contextuel ou de la liste déroulante, cliquez ou sélectionnez « Enregistrer sous ou Enregistrer le lien sous ».',
	howToSaveFormMsg4_fr:'En choisissant l\'emplacement sur votre ordinateur, choisissez un dossier que vous retrouverez facilement. ',
	//howToSaveFormMsg4_fr:'Vous pouvez sauvegarder l\'information entrée dans le formulaire en ligne sur votre ordinateur en tout temps et y revenir plus tard pour terminer la soumission.',
//	howToSaveFormMsg6_fr:'Pour retrouver votre fichier plus facilement vous pouvez aussi utiliser le nom du produit dans le nom du fichier.',
	howToSaveFormLinkMsg_fr:'Sauvegarder mon formulaire',
	reportTextMsg_en:'Report',
	reportTextMsg_fr:'Rapport',
	informationTextMsg_en:'Information',
	informationTextMsg_fr:'Information',
	TIPSMsg_en:'TIPS:',
	TIPSMsg_fr:'ASTUCES :',
	
	saveViewMainMsg_en:'Only the information entered using this online form will be saved.  The online form itself will not be saved with your information. Later on, to view or edit the saved information, you will need to return to the web, to this online form then upload your information into it.',
	saveViewMainMsg_fr:'Seules les renseignements que vous saisissez en utilisant ce formulaire en ligne peuvent être sauvegardées. Le formulaire ne peut être sauvegardé avec vos renseignements. Plus tard, si vous désirez consulter les renseignements sauvegardées, vous devrez revenir sur la page Web où le formulaire en ligne est présenté et l\'utiliser pour y télécharger les renseignements.',

	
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
	printOptionAddress7_fr:'Indice de l\'adresse : 4909A'
	
	
	
	};
});
	
angular.module('commonCtrl').factory('commonCtrlLabels', function () {
	return{	
		numFileUploadMsg_en :'Number of attached documents: ',
		totalFileSizeUploadMsg_en:'Cumulative total size of attached documents is: ',
		maximumFileSizeMsg_en:'(Maximum is: 70 Mb)',
		rejectedFilesMsg_en:'Rejected Files: ',
		fileNameMsgLbl_en:'Select one or many documents',
		fileNameMsg_en:'Filename',
		documentType_en:'Document Type',
		title_en:'Title',
		docTypeReminderMsg_en:'Reminder',

		numFileUploadMsg_fr :'Nombre de documents ajoutés: ',
		totalFileSizeUploadMsg_fr:'La taille totale cumulative des documents ajoutés est de: ',
		maximumFileSizeMsg_fr:'(Le maximum est de 70 Mo)',
		rejectedFilesMsg_fr:'Fichiers rejetés : ',
		fileNameMsgLbl_fr:'Sélectionnez un ou plusieurs documents',
		fileNameMsg_fr:'Nom du fichier',
		documentType_fr:'Type de document ',
		title_fr:'Titre ',
		docTypeReminderMsg_fr:'Rappel',
			
			submitProceedBtn_en:'Proceed to Submit',
			submitProceedBtn03B_en:'Submit',
			submitWaitBtn_en:'Please wait',
			caseNumberTextBox_en:'Case Number',
			submissionNumberTextBox_en:'Submission Number',
			
			submitProceedBtn_fr:'Procéder à la soumission',
			submitProceedBtn03B_fr:'Soumettre',
			submitWaitBtn_fr:'Veuillez attendre',
			caseNumberTextBox_fr:'Numéro de cas',
			submissionNumberTextBox_fr:'Numéro de soumission',
			
			submitSelectOptionLbl_en:'Select submit option',
			submitOptionsLbl_en:'Submit Options', 
			formIdentifierLbl_en:'Form Identifier',
			
			submitSelectOptionLbl_fr:'Sélectionnez une option pour soumettre',
	submitOptionsLbl_fr:'Options pour soumettre', 
	formIdentifierLbl_fr:'Numéro de formulaire'
	

	};
});

angular.module('commonCtrl').factory('commonCtrlArrays', function () {
	return{	
   
		fileExtensionList:[
			{'ext': 'JPG,JPEG,PPT,PPTX,XLS,XLSX,MP4,MOV,DOC,DOCX,BMP,TIFF,HTML,TXT,PDF,CSV,ODT,AVI,WAV,M4A,MP3,PNG,MSG,GIF,HEIC'}
    	 ]
	};
});

function X2JS(v){var q="1.1.5";v=v||{};h();r();function h(){if(v.escapeMode===undefined){v.escapeMode=true;}v.attributePrefix=v.attributePrefix||"_";v.arrayAccessForm=v.arrayAccessForm||"none";v.emptyNodeForm=v.emptyNodeForm||"text";if(v.enableToStringFunc===undefined){v.enableToStringFunc=true;}v.arrayAccessFormPaths=v.arrayAccessFormPaths||[];if(v.skipEmptyTextNodesForObj===undefined){v.skipEmptyTextNodesForObj=true;}if(v.stripWhitespaces===undefined){v.stripWhitespaces=true;}v.datetimeAccessFormPaths=v.datetimeAccessFormPaths||[];}var g={ELEMENT_NODE:1,TEXT_NODE:3,CDATA_SECTION_NODE:4,COMMENT_NODE:8,DOCUMENT_NODE:9};function r(){function x(z){var y=String(z);if(y.length===1){y="0"+y;}return y;}if(typeof String.prototype.trim!=="function"){String.prototype.trim=function(){return this.replace(/^\s+|^\n+|(\s|\n)+$/g,"");};}if(typeof Date.prototype.toISOString!=="function"){Date.prototype.toISOString=function(){return this.getUTCFullYear()+"-"+x(this.getUTCMonth()+1)+"-"+x(this.getUTCDate())+"T"+x(this.getUTCHours())+":"+x(this.getUTCMinutes())+":"+x(this.getUTCSeconds())+"."+String((this.getUTCMilliseconds()/1000).toFixed(3)).slice(2,5)+"Z";};}}function t(x){var y=x.localName;if(y==null){y=x.baseName;}if(y==null||y==""){y=x.nodeName;}return y;}function o(x){return x.prefix;}function p(x){if(typeof(x)=="string"){return x.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;").replace(/\//g,"&#x2F;");}else{return x;}}function j(x){return x.replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#x27;/g,"'").replace(/&#x2F;/g,"/");}function l(B,y,A){switch(v.arrayAccessForm){case"property":if(!(B[y] instanceof Array)){B[y+"_asArray"]=[B[y]];}else{B[y+"_asArray"]=B[y];}break;}if(!(B[y] instanceof Array)&&v.arrayAccessFormPaths.length>0){var x=0;for(;x<v.arrayAccessFormPaths.length;x++){var z=v.arrayAccessFormPaths[x];if(typeof z==="string"){if(z==A){break;}}else{if(z instanceof RegExp){if(z.test(A)){break;}}else{if(typeof z==="function"){if(z(B,y,A)){break;}}}}}if(x!=v.arrayAccessFormPaths.length){B[y]=[B[y]];}}}function a(C){var A=C.split(/[-T:+Z]/g);var B=new Date(A[0],A[1]-1,A[2]);var z=A[5].split(".");B.setHours(A[3],A[4],z[0]);if(z.length>1){B.setMilliseconds(z[1]);}if(A[6]&&A[7]){var y=A[6]*60+Number(A[7]);var x=/\d\d-\d\d:\d\d$/.test(C)?"-":"+";y=0+(x=="-"?-1*y:y);B.setMinutes(B.getMinutes()-y-B.getTimezoneOffset());}else{if(C.indexOf("Z",C.length-1)!==-1){B=new Date(Date.UTC(B.getFullYear(),B.getMonth(),B.getDate(),B.getHours(),B.getMinutes(),B.getSeconds(),B.getMilliseconds()));}}return B;}function n(A,y,z){if(v.datetimeAccessFormPaths.length>0){var B=z.split(".#")[0];var x=0;for(;x<v.datetimeAccessFormPaths.length;x++){var C=v.datetimeAccessFormPaths[x];if(typeof C==="string"){if(C==B){break;}}else{if(C instanceof RegExp){if(C.test(B)){break;}}else{if(typeof C==="function"){if(C(obj,y,B)){break;}}}}}if(x!=v.datetimeAccessFormPaths.length){return a(A);}else{return A;}}else{return A;}}function w(z,E){if(z.nodeType==g.DOCUMENT_NODE){var F=new Object;var x=z.childNodes;for(var G=0;G<x.length;G++){var y=x.item(G);if(y.nodeType==g.ELEMENT_NODE){var D=t(y);F[D]=w(y,D);}}return F;}else{if(z.nodeType==g.ELEMENT_NODE){var F=new Object;F.__cnt=0;var x=z.childNodes;for(var G=0;G<x.length;G++){var y=x.item(G);var D=t(y);if(y.nodeType!=g.COMMENT_NODE){F.__cnt++;if(F[D]==null){F[D]=w(y,E+"."+D);l(F,D,E+"."+D);}else{if(F[D]!=null){if(!(F[D] instanceof Array)){F[D]=[F[D]];l(F,D,E+"."+D);}}(F[D])[F[D].length]=w(y,E+"."+D);}}}for(var A=0;A<z.attributes.length;A++){var B=z.attributes.item(A);F.__cnt++;F[v.attributePrefix+B.name]=B.value;}var C=o(z);if(C!=null&&C!=""){F.__cnt++;F.__prefix=C;}if(F["#text"]!=null){F.__text=F["#text"];if(F.__text instanceof Array){F.__text=F.__text.join("\n");}if(v.escapeMode){F.__text=j(F.__text);}if(v.stripWhitespaces){F.__text=F.__text.trim();}delete F["#text"];if(v.arrayAccessForm=="property"){delete F["#text_asArray"];}F.__text=n(F.__text,D,E+"."+D);}if(F["#cdata-section"]!=null){F.__cdata=F["#cdata-section"];delete F["#cdata-section"];if(v.arrayAccessForm=="property"){delete F["#cdata-section_asArray"];}}if(F.__cnt==1&&F.__text!=null){F=F.__text;}else{if(F.__cnt==0&&v.emptyNodeForm=="text"){F="";}else{if(F.__cnt>1&&F.__text!=null&&v.skipEmptyTextNodesForObj){if((v.stripWhitespaces&&F.__text=="")||(F.__text.trim()=="")){delete F.__text;}}}}delete F.__cnt;if(v.enableToStringFunc&&(F.__text!=null||F.__cdata!=null)){F.toString=function(){return(this.__text!=null?this.__text:"")+(this.__cdata!=null?this.__cdata:"");};}return F;}else{if(z.nodeType==g.TEXT_NODE||z.nodeType==g.CDATA_SECTION_NODE){return z.nodeValue;}}}}function m(E,B,D,y){var A="<"+((E!=null&&E.__prefix!=null)?(E.__prefix+":"):"")+B;if(D!=null){for(var C=0;C<D.length;C++){var z=D[C];var x=E[z];if(v.escapeMode){x=p(x);}A+=" "+z.substr(v.attributePrefix.length)+"='"+x+"'";}}if(!y){A+=">";}else{A+="/>";}return A;}function i(y,x){return"</"+(y.__prefix!=null?(y.__prefix+":"):"")+x+">";}function s(y,x){return y.indexOf(x,y.length-x.length)!==-1;}function u(y,x){if((v.arrayAccessForm=="property"&&s(x.toString(),("_asArray")))||x.toString().indexOf(v.attributePrefix)==0||x.toString().indexOf("__")==0||(y[x] instanceof Function)){return true;}else{return false;}}function k(z){var y=0;if(z instanceof Object){for(var x in z){if(u(z,x)){continue;}y++;}}return y;}function b(z){var y=[];if(z instanceof Object){for(var x in z){if(x.toString().indexOf("__")==-1&&x.toString().indexOf(v.attributePrefix)==0){y.push(x);}}}return y;}function f(y){var x="";if(y.__cdata!=null){x+="<![CDATA["+y.__cdata+"]]>";}if(y.__text!=null){if(v.escapeMode){x+=p(y.__text);}else{x+=y.__text;}}return x;}function c(y){var x="";if(y instanceof Object){x+=f(y);}else{if(y!=null){if(v.escapeMode){x+=p(y);}else{x+=y;}}}return x;}function e(z,B,A){var x="";if(z.length==0){x+=m(z,B,A,true);}else{for(var y=0;y<z.length;y++){x+=m(z[y],B,b(z[y]),false);x+=d(z[y]);x+=i(z[y],B);}}return x;}function d(D){var x="";var B=k(D);if(B>0){for(var A in D){if(u(D,A)){continue;}var z=D[A];var C=b(z);if(z==null||z==undefined){x+=m(z,A,C,true);}else{if(z instanceof Object){if(z instanceof Array){x+=e(z,A,C);}else{if(z instanceof Date){x+=m(z,A,C,false);x+=z.toISOString();x+=i(z,A);}else{var y=k(z);if(y>0||z.__text!=null||z.__cdata!=null){x+=m(z,A,C,false);x+=d(z);x+=i(z,A);}else{x+=m(z,A,C,true);}}}}else{x+=m(z,A,C,false);x+=c(z);x+=i(z,A);}}}}x+=c(D);return x;}this.parseXmlString=function(z){var B=window.ActiveXObject||"ActiveXObject" in window;if(z===undefined){return null;}var A;if(window.DOMParser){var C=new window.DOMParser();var x=null;if(!B){try{x=C.parseFromString("INVALID","text/xml").childNodes[0].namespaceURI;}catch(y){x=null;}}try{A=C.parseFromString(z,"text/xml");if(x!=null&&A.getElementsByTagNameNS(x,"parsererror").length>0){A=null;}}catch(y){A=null;}}else{if(z.indexOf("<?")==0){z=z.substr(z.indexOf("?>")+2);}A=new ActiveXObject("Microsoft.XMLDOM");A.async="false";A.loadXML(z);}return A;};this.asArray=function(x){if(x instanceof Array){return x;}else{return[x];}};this.toXmlDateTime=function(x){if(x instanceof Date){return x.toISOString();}else{if(typeof(x)==="number"){return new Date(x).toISOString();}else{return null;}}};this.asDateTime=function(x){if(typeof(x)=="string"){return a(x);}else{return x;}};this.xml2json=function(x){return w(x);};this.xml_str2json=function(x){var y=this.parseXmlString(x);if(y!=null){return this.xml2json(y);}else{return null;}};this.json2xml_str=function(x){return d(x);};this.json2xml=function(y){var x=this.json2xml_str(y);return this.parseXmlString(x);};this.getVersion=function(){return q;};}

function focusOnElement(id){
	console.log("id: " + id);
	if($('#'+id).length == 0 ){
		setTimeout(waitingElementAvailable(id), 300);
	} else {
		setTimeout(function(){$('#'+id).focus();}, 20);
	}
}

function waitingElementAvailable(id){
	setTimeout(focusOnElement(id), 200);
}

// find the list of compatible forms
var formList = {
	'CPS-SPC-0001.08':{ 'compatibleForm':'CPS-SPC-0002.08', 'formName':'Cosmetic or Consumer Product Incident Report - Form for Consumer', 'lang':'en'}, 
	'CPS-SPC-0002.08':{ 'compatibleForm':'CPS-SPC-0001.08', 'formName':'Rapport d\'incident concernant un produit de consommation ou un produit cosmétique - Formulaire à l\'intention des consommateurs', 'lang':'fr'},
	'CPS-SPC-0001.08.C':{ 'compatibleForm':'CPS-SPC-0002.08.C', 'formName':'Cosmetic or Consumer Product Incident Report - Form for Consumer', 'lang':'en'}, 
	'CPS-SPC-0002.08.C':{ 'compatibleForm':'CPS-SPC-0001.08.C', 'formName':'Rapport d\'incident concernant un produit de consommation ou un produit cosmétique - Formulaire à l\'intention des consommateurs', 'lang':'fr'},
	'CPS-SPC-0003.08':{ 'compatibleForm':'CPS-SPC-0004.08', 'formName':'Consumer Product Incident Report - Form for Industry', 'lang':'en'}, 
	'CPS-SPC-0004.08':{ 'compatibleForm':'CPS-SPC-0003.08', 'formName':'Rapport d\'incident concernant un produit de consommation - Formulaire à l\'intention de l\'industrie', 'lang':'fr'},
	'CPS-SPC-0003.08.B':{ 'compatibleForm':'CPS-SPC-0004.08.B', 'formName':'PRODigy Form Phase I English', 'lang':'en'}, 
	'CPS-SPC-0004.08.B':{ 'compatibleForm':'CPS-SPC-0003.08.B', 'formName':'PRODigy Form Phase I French', 'lang':'fr'},
	'CPS-SPC-0007.08':{ 'compatibleForm':'CPS-SPC-0008.08', 'formName':'Cosmetic Notification Form', 'lang':'en'}, 
	'CPS-SPC-0008.08':{ 'compatibleForm':'CPS-SPC-0007.08', 'formName':'Déclaration de cosmétique - Formulaire', 'lang':'fr'}, 
    'CPS-SPC-0009.08':{ 'compatibleForm':'CPS-SPC-0010.08', 'formName':'Consumer Product Incident Report Form for Fire and Safety Authorities', 'lang':'en'}, 
	'CPS-SPC-0010.08':{ 'compatibleForm':'CPS-SPC-0009.08', 'formName':'Rapports d’incidents liés à des produits de consommation auprès de l’Autorité de sécurité-incendie formulaire', 'lang':'fr'}, 
	'FD-DA-0001.08':{ 'compatibleForm':'FD-DA-0002.08', 'formName':'Online Application Form for Pre-Market Submissions to the Food and Nutrition Directorate', 'lang':'en'}, 
	'FD-DA-0002.08':{ 'compatibleForm':'FD-DA-0001.08', 'formName':"Formulaire d’application en ligne pour la préparation des demandes à soumettre à la Direction des aliments et de la nutrition", 'lang':'fr'}, 
	'HCT-TSC-0001.08':{ 'compatibleForm':'HCT-TSC-0002.08', 'formName':'Transport Form for Submitting Additional Documents to Health Canada', 'lang':'en'}, 
	'HCT-TSC-0002.08':{ 'compatibleForm':'HCT-TSC-0001.08', 'formName':'Formulaire pour soumettre des documents additionnels à Santé Canada', 'lang':'fr'}, 
	'HCE-ESC-0001.08':{ 'compatibleForm':'HCE-ESC-0002.08', 'formName':'Enquiry Form', 'lang':'en'}, 
	'HCE-ESC-0002.08':{ 'compatibleForm':'HCE-ESC-0001.08', 'formName':'Formulaire d\'requête', 'lang':'fr'}, 
	'HPP-PPD-0001.08':{ 'compatibleForm':'HPP-PPD-0002.08', 'formName':'Claim for Exemption under the Hazardous Materials Information Review Act - Application Form', 'lang':'en'}, 
	'HPP-PPD-0002.08':{ 'compatibleForm':'HPP-PPD-0001.08', 'formName':'Demande de dérogation en vertu de la Loi sur le contrôle des renseignements relatifs aux matières dangereuses - Formulaire de demande', 'lang':'fr'},
	'MD-IM-0001.08':{ 'compatibleForm':'MD-IM-0002.08', 'formName':'Medical Device Incident Report Form', 'lang':'en'}, 
	'MD-IM-0002.08':{ 'compatibleForm':'MD-IM-0001.08', 'formName':'Formulaire pour rapporter les incidents liés aux instruments médicaux', 'lang':'fr'},
	'MD-IM-0003.08':{ 'compatibleForm':'MD-IM-0004.08', 'formName':'Medical Device - Recall Form', 'lang':'en'}, 
	'MD-IM-0004.08':{ 'compatibleForm':'MD-IM-0003.08', 'formName':'Instruments médicaux - Formulaire de rappel', 'lang':'fr'},
	'MD-IM-0005.08':{ 'compatibleForm':'MD-IM-0006.08', 'formName':'Health Product Complaint Form (FRM-0317)', 'lang':'en'}, 
	'MD-IM-0006.08':{ 'compatibleForm':'MD-IM-0005.08', 'formName':'Formulaire de plainte d\'un produit de santé (FRM-0317)', 'lang':'fr'}
};

function findCompatibleFormList(formIdentificationId){
	return formList[formIdentificationId];
}

// return true if the forms are compatible
function isFormCompatible(currentFormIdentifierId, loadedFormIdentifierId){
	return currentFormIdentifierId === loadedFormIdentifierId || formList[currentFormIdentifierId]['compatibleForm'] === loadedFormIdentifierId;
}

// Get the list all the name of forms in the same group
function getCompatibleFormNames(currentFormIdentifierId){

	var currentForm = formList[currentFormIdentifierId];
	var compatibleForm = formList[currentForm['compatibleForm']];
	return currentForm['formName'] + (compatibleForm['lang'] == 'en'? " ou ": " or ") + "<span lang='" + compatibleForm['lang'] + "'>'" + compatibleForm['formName']+ "'</span>";
	
}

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
        	if(property == 'assignCaseNo'){
        		continue;
        	}
            if(target.hasOwnProperty(property)) {
                var value = target[property];

                if(value instanceof Object) {
                    stripBlanks(value);
                    if(Object.getOwnPropertyNames(value) .length == 0) {
                        delete target[property];
                    }
                }

                if(value instanceof Array) {
                    if(value.length == 0) {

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
                	if(value=="Invalid Date")
                	{
                		 delete target[property];
                	}
                	else
                	{
                		 var day = ("0" + value.getDate()).slice(-2);
                         var month = ("0" + (value.getMonth() + 1)).slice(-2);
                         var year = value.getFullYear();
                         target[property] = year + "-" + month + "-" + day;
                	}                   
                }

                if(value == undefined || value == null || value === "" || value === "null") {

                    delete target[property];
                }
            }
		}
	}
}

//JQuey validation function
//Validate that the field has a max of 4 decimal places and is less then the max but greater than the min
//Cosmetic ingredients 
function validateNumberDecimalsIngredLimit(groupClassName, language) {
	
	var language = $( "html" ).attr("lang");
	var numDecMsgEnKG="Please enter a positive number with no more than 6 decimals.";
	var numDecMsgFrKG="Veuillez fournir un nombre positif avec pas plus de 6 décimals.";	
	
	var minMsgMDEn="Please enter a number between 0 and 100.";
	var minMsgMDFr="Veuillez fournir un nombre entre 0 et 100.";
	var maxMsgMDEn="Please enter a number between 0 and 100.";
	var maxMsgMDFr="Veuillez fournir un nombre entre 0 et 100.";
	
	var numDecMsg="";
	var minMsg="";
	var maxMsg="";
	
	if(language=="en")
	{	
		if(groupClassName=="ingredLimit_validation")
		{
			numDecMsg=numDecMsgEnKG;
			minMsg=minMsgMDEn;
			maxMsg=maxMsgMDEn;
		}
	}
	else if(language=="fr")
	{
		if(groupClassName=="ingredLimit_validation")
		{
			numDecMsg=numDecMsgFrKG;
			minMsg=minMsgMDFr;
			maxMsg=maxMsgMDFr;
		}
	}	
	
	$.validator.addMethod("numDec", function(value, element, regexpr) {		
	    return this.optional(element) || regexpr.test(value);
	}, numDecMsg);	
	$.validator.addMethod("minLimit", function(value, element) { 
		var valueTmpMin="";
		if(language=="fr")
		{
			valueTmpMin=value.replace(/\,/g,".").replace(/\s+/g, '');
		}
		else if(language=="en")
		{
			valueTmpMin=value.replace(/\,/g,"").replace(/\s+/g, '');
		}
		return this.optional(element) || valueTmpMin>=0;
	}, minMsg);		
	$.validator.addMethod("maxLimit", function(value, element) { 
		var valueTmpMax="";
		if(language=="fr")
		{
			valueTmpMax=value.replace(/\,/g,".").replace(/\s+/g, '');
		}
		else if(language=="en")
		{
			valueTmpMax=value.replace(/\,/g,"").replace(/\s+/g, '');
		}
		return this.optional(element) || valueTmpMax<=100;
	}, maxMsg);

	if(groupClassName=="ingredLimit_validation" && language=="fr")
	{		
		$("." + groupClassName).each(function () {
			$(this).rules('add', {				
				numDec:/^\d+( \d{3})*(\,\d{1,6})*(\.\d{1,6})?$/,
				minLimit:true,
				maxLimit:true,
			});
		});
	}
	else if(groupClassName=="ingredLimit_validation" && language=="en")
	{		
		$("." + groupClassName).each(function () {
			$(this).rules('add', {				
				numDec:/^\d+(\,\d{3})*(\.\d{1,6})?$/,
				minLimit:true,
				maxLimit:true,
			});
		});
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

//added for validating email address
function validateEmail(groupClassName, language) {
	var language = $( "html" ).attr("lang");
	var msgEnEmail="Please enter a valid email (email@example.com)."
	var msgFrEmail="Veuillez fournir un courriel valide."
	var msgEmail="";
	
	if(language=="en")
	{
		msgEmail=msgEnEmail;
	}
	else if(language=="fr")
	{		msgEmail=msgFrEmail;

	}
	
	$.validator.addMethod("emailFormat", function(value, element, regexpr) {
		if(value != ""){
			return regexpr.test(value);
		}
	    return ! element.required;
	}, msgEmail);	
	
	if(groupClassName=="emailValidation")
	{
			$("." + groupClassName).each(function () {
				$(this).rules('add', {
					required:false,					
					emailFormat:/^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/
				});
			});		
	}

	if(groupClassName=="emailValidationRequired")
	{
			$("." + groupClassName).each(function () {
				$(this).rules('add', {
					required:true,					
					emailFormat:/^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/
				});
			});		
	}

}
//end of added for validating email address

//added for validating telephone
function validatePhone(groupClassName, language) {
	var language = $( "html" ).attr("lang");
	var msgEn="Please enter a valid phone number."
	var msgFr="S'il vous plaît entrer un numéro de téléphone valide.";
	var msg="";
	
	if(language=="en")
	{
		msg=msgEn;
	}
	else if(language=="fr")
	{
		msg=msgFr;
	}
	
	$.validator.addMethod("phoneFormat", function(value, element, regexpr) {	
	    return this.optional(element) || regexpr.test(value);
	}, msg);	
	
	if(groupClassName=="phoneValidation")
	{
			$("." + groupClassName).each(function () {
				$(this).rules('add', {
					required:false,					
					phoneFormat:/^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})[-. ]?([0-9]*)$/
				});
			});		
	}

	if(groupClassName=="phoneValidationRequired")
	{
			$("." + groupClassName).each(function () {
				$(this).rules('add', {
					required:true,					
					phoneFormat:/^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})[-. ]?([0-9]*)$/
				});
			});		
	}

}
//end of validate phone

//added for validating number
function validateRegNum(className, errorMessage) {
	$.validator.addMethod("regNoRegex", function(value, element, regexpr) {
	    return this.optional(element) || regexpr.test(value);
	}, errorMessage);
	
	$("." + className).each(function () {
		$(this).rules('add', {
			required: true,
			regNoRegex: /^[0-9]{1,8}$/
		});
	});

}
//end of validate number

function validateMaxDate(className, errorMessage) {
	var today = new Date();
	today.setDate(today.getDate());
	$.validator.addMethod("maxDate", 
			function(value, element) {
				if(! element.required && value == ""){
					return true;
				}
			    if (!/Invalid|NaN/.test(new Date(value))) {
			        return new Date(value) <= today;
			    }

			    return isNaN(value)  
			        || Number(value) > today; 
			},errorMessage);
	
	$("." + className).each(function () {
		$(this).rules('add', {maxDate:true
		});
	});

}
function validateMinMths(className, minVal, maxVal, errorMessage) {
	$.validator.addMethod("minMths", 
			function(value, element) {

			    if (!/Invalid|NaN/.test(value)) {
			        return minVal <= value && value <= maxVal;
			    }

			    return isNaN(value) || Number(value) < minVal
			        || Number(value) > maxVal; 
			},errorMessage);
	
	$("." + className).each(function () {
		$(this).rules('add', {minMths:true
		});
	});

}

function validateNumberAffectedPersons(groupClassName, language) {
	var language = $( "html" ).attr("lang");
	var numDecMsgEnNAP="Please enter a positive number with no decimal."
	var numDecMsgFrNAP="Veuillez fournir un nombre positif sans décimal."
	var minMsgEn=" Please enter a number between 0 and 999."
	var minMsgFr="Veuillez fournir un nombre entre 0 et 999."
	var maxMsgEn=" Please enter a number between 0 and 999."
	var maxMsgFr="Veuillez fournir un nombre entre 0 et 999."
	var numDecMsg="";
	var minMsg="";
	var maxMsg="";
	
	if(language=="en")
	{
		numDecMsg=numDecMsgEnNAP;
		minMsg=minMsgEn;
		maxMsg=maxMsgEn;
	}
	else if(language=="fr")
	{
		numDecMsg=numDecMsgFrNAP;
		minMsg=minMsgFr;
		maxMsg=maxMsgFr;
	}
	
	$.validator.addMethod("numDecNAP", function(value, element, regexpr) {		
	    return this.optional(element) || regexpr.test(value);
	}, numDecMsg);	
	$.validator.addMethod("min", function(value, element) { 
		var valueTmpMin="";
		if(language=="fr")
		{
			valueTmpMin=value.replace(/\,/g,".").replace(/\s+/g, '');
		}
		else if(language=="en")
		{
			valueTmpMin=value.replace(/\,/g,"").replace(/\s+/g, '');
		}
	    return this.optional(element) || valueTmpMin>=0; 
	}, minMsg);		
	$.validator.addMethod("max", function(value, element) { 
		var valueTmpMax="";
		if(language=="fr")
		{
			valueTmpMax=value.replace(/\,/g,".").replace(/\s+/g, '');
		}
		else if(language=="en")
		{
			valueTmpMax=value.replace(/\,/g,"").replace(/\s+/g, '');
		}	   
	    return this.optional(element) || valueTmpMax<=999; 
	}, maxMsg);
	
	if(groupClassName=="numAffectedPers_validation_CPS")
	{
		if(language=="fr")
		{
			$("." + groupClassName).each(function () {
				$(this).rules('add', {
					required:false,
					numDecNAP:/^\d+( \d{3})*$/,
					min:true,
					max:true,
				});
			});
		}
		else if(language=="en")
		{
			$("." + groupClassName).each(function () {
				$(this).rules('add', {
					required:false,
					numDecNAP:/^\d+(\,\d{3})*$/,
					min:true,
					max:true,
				});
			});
		}
		
	}
	

}

function validateNumberMonth(groupClassName, language) {
	
	var language = $( "html" ).attr("lang");
	var numDecMsgEnM="Please enter a positive number with no decimal.";
	var numDecMsgFrM="Veuillez fournir un nombre positif sans décimal.";
	var minMsgEn="Please enter a number between 1 and 24.";
	var minMsgFr="Veuillez fournir un nombre entre 1 et 24.";
	var maxMsgEn="Please enter a number between 1 and 24.";
	var maxMsgFr="Veuillez fournir un nombre entre 1 et 24.";
	var numDecMsg="";
	var minMsg="";
	var maxMsg="";	
	
	if(language=="en")
	{
		numDecMsg=numDecMsgEnM;
		minMsg=minMsgEn;
		maxMsg=maxMsgEn;
	}
	else if(language=="fr")
	{
		numDecMsg=numDecMsgFrM;
		minMsg=minMsgFr;
		maxMsg=maxMsgFr;
	}
	
	$.validator.addMethod("numDecMonth", function(value, element, regexpr) {		
	    return this.optional(element) || regexpr.test(value);
	}, numDecMsg);	
	$.validator.addMethod("minMonth", function(value, element) { 
		var valueTmpMin="";
		if(language=="fr")
		{
			valueTmpMin=value.replace(/\,/g,".").replace(/\s+/g, '');
		}
		else if(language=="en")
		{
			valueTmpMin=value.replace(/\,/g,"").replace(/\s+/g, '');
		}
	    return this.optional(element) || valueTmpMin>=1; 
	}, minMsg);		
	$.validator.addMethod("maxMonth", function(value, element) { 
		var valueTmpMax="";
		if(language=="fr")
		{
			valueTmpMax=value.replace(/\,/g,".").replace(/\s+/g, '');
		}
		else if(language=="en")
		{
			valueTmpMax=value.replace(/\,/g,"").replace(/\s+/g, '');
		}
	    return this.optional(element) || valueTmpMax<=24; 
	}, maxMsg);
	
	if(groupClassName=="age_validation_month_CPS" || groupClassName=="age_validation_month_MD")
	{
		if(language=="fr")
		{
			$("." + groupClassName).each(function () {
				$(this).rules('add', {				
					numDecMonth:/^\d+( \d{3})*$/,
					minMonth:true,
					maxMonth:true,
				});
			});
		}
		else if(language=="en")
		{
			$("." + groupClassName).each(function () {
				$(this).rules('add', {				
					numDecMonth:/^\d+(\,\d{3})*$/,
					minMonth:true,
					maxMonth:true,
				});
			});
		}
		
	}	

}

function validateNumberYearCPS(groupClassName, language) {
	var language = $( "html" ).attr("lang");
			var numDecMsgEnMn="Please enter a positive number with no decimal.";
			var numDecMsgFrMn="Veuillez fournir un nombre positif sans décimal.";
			
			//These messages are for the CPS forms
			var minMsgCPSEn="Please enter a number between 3 and 999.";
			var minMsgCPSFr="Veuillez fournir un nombre entre 3 et 999.";
			var maxMsgCPSEn="Please enter a number between 3 and 999.";
			var maxMsgCPSFr="Veuillez fournir un nombre entre 3 et 999.";
			
			var numDecMsg="";
			var minMsg="";
			var maxMsg="";
			
			console.log("language" + language + groupClassName);
			if(language=="en")
			{	
					numDecMsg=numDecMsgEnMn;
					minMsg=minMsgCPSEn;
					maxMsg=maxMsgCPSEn;
			}
			else if(language=="fr")
			{
					numDecMsg=numDecMsgFrMn;
					minMsg=minMsgCPSFr;
					maxMsg=maxMsgCPSFr;
			}
	
	$.validator.addMethod("numDecYEARCPS", function(value, element, regexpr) {		
	    return this.optional(element) || regexpr.test(value);
	}, numDecMsg);	
	$.validator.addMethod("minYearCPS", function(value, element) { 
		var valueTmpMin="";
		if(language=="fr")
		{
			valueTmpMin=value.replace(/\,/g,".").replace(/\s+/g, '');
		}
		else if(language=="en")
		{
			valueTmpMin=value.replace(/\,/g,"").replace(/\s+/g, '');
		}
	    return this.optional(element) || valueTmpMin>=3; 
	}, minMsg);		
	$.validator.addMethod("maxYearCPS", function(value, element) { 
		var valueTmpMax="";
		if(language=="fr")
		{
			valueTmpMax=value.replace(/\,/g,".").replace(/\s+/g, '');
		}
		else if(language=="en")
		{
			valueTmpMax=value.replace(/\,/g,"").replace(/\s+/g, '');
		}
	    return this.optional(element) || valueTmpMax<=999; 
	}, maxMsg);	

	if(groupClassName=="age_validation_year_CPS" && language=="fr")
	{
		$("." + groupClassName).each(function () {
			$(this).rules('add', {				
				numDecYEARCPS:/^\d+( \d{3})*$/,
				minYearCPS:true,
				maxYearCPS:true,					
			});
		});
	}
	else if (groupClassName=="age_validation_year_CPS" && language=="en")
	{
		
		$("." + groupClassName).each(function () {
			$(this).rules('add', {				
				numDecYEARCPS:/^\d+(\,\d{3})*$/,
				minYearCPS:true,
				maxYearCPS:true,					
			});
		});
	}
}

function validateNumberYearMD(groupClassName, language) {
	var language = $( "html" ).attr("lang");
			var numDecMsgEnYMD="Please enter a positive number with no decimal.";
			var numDecMsgFrYMD="Veuillez fournir un nombre positif sans décimal.";

			var minMsgMDEn="Please enter a number between 3 and 150.";
			var minMsgMDFr="Veuillez fournir un nombre entre 3 et 150.";
			var maxMsgMDEn="Please enter a number between 3 and 150.";
			var maxMsgMDFr="Veuillez fournir un nombre entre 3 et 150.";
			
			var numDecMsg="";
			var minMsg="";
			var maxMsg="";

			if(language=="en")
			{	
					numDecMsg=numDecMsgEnYMD;
					minMsg=minMsgMDEn;
					maxMsg=maxMsgMDEn;
			}
			else if(language=="fr")
			{
					numDecMsg=numDecMsgFrYMD;
					minMsg=minMsgMDFr;
					maxMsg=maxMsgMDFr;
			}
	
	$.validator.addMethod("numDecYEARMD", function(value, element, regexpr) {		
	    return this.optional(element) || regexpr.test(value);
	}, numDecMsg);			
	$.validator.addMethod("minYearMD", function(value, element) { 
		var valueTmpMin="";
		if(language=="fr")
		{
			valueTmpMin=value.replace(/\,/g,".").replace(/\s+/g, '');
		}
		else if(language=="en")
		{
			valueTmpMin=value.replace(/\,/g,"").replace(/\s+/g, '');
		}
	    return this.optional(element) || valueTmpMin>=3; 
	}, minMsg);		
	$.validator.addMethod("maxYearMD", function(value, element) { 
		var valueTmpMax="";
		if(language=="fr")
		{
			valueTmpMax=value.replace(/\,/g,".").replace(/\s+/g, '');
		}
		else if(language=="en")
		{
			valueTmpMax=value.replace(/\,/g,"").replace(/\s+/g, '');
		}
	    return this.optional(element) || valueTmpMax<=150; 
	}, maxMsg);

	if(groupClassName=="age_validation_year_MD" && language=="fr")
	{
		$("." + groupClassName).each(function () {
			$(this).rules('add', {				
				numDecYEARMD:/^\d+( \d{3})*$/,
				minYearMD:true,
				maxYearMD:true,
					
			});
		});
	}	
	else if(groupClassName=="age_validation_year_MD" && language=="en")
	{
		$("." + groupClassName).each(function () {
			$(this).rules('add', {				
				numDecYEARMD:/^\d+(\,\d{3})*$/,
				minYearMD:true,
				maxYearMD:true,
					
			});
		});
	}
}


function validateNumberTwoDecimalsKG(groupClassName, language) {
	
	var language = $( "html" ).attr("lang");
	var numDecMsgEnKG="Please enter a positive number with no more than 2 decimals.";
	var numDecMsgFrKG="Veuillez fournir un nombre positif avec pas plus de 2 décimals.";	
	
	//These messages are for the MD forms
	var minMsgMDEn="Please enter a number between 1 and 450.";
	var minMsgMDFr="Veuillez fournir un nombre entre 1 et 450.";
	var maxMsgMDEn="Please enter a number between 1 and 450.";
	var maxMsgMDFr="Veuillez fournir un nombre entre 1 et 450.";
	
	var numDecMsg="";
	var minMsg="";
	var maxMsg="";
	
	if(language=="en")
	{	
		if(groupClassName=="weight_validation_weight_KG_MD")
		{
			numDecMsg=numDecMsgEnKG;
			minMsg=minMsgMDEn;
			maxMsg=maxMsgMDEn;
		}
	}
	else if(language=="fr")
	{
		if(groupClassName=="weight_validation_weight_KG_MD")
		{
			numDecMsg=numDecMsgFrKG;
			minMsg=minMsgMDFr;
			maxMsg=maxMsgMDFr;
		}
	}	
	
	$.validator.addMethod("numDecKGMD", function(value, element, regexpr) {		
	    return this.optional(element) || regexpr.test(value);
	}, numDecMsg);	
	$.validator.addMethod("minWeightKGMD", function(value, element) { 
		var valueTmpMin="";
		if(language=="fr")
		{
			valueTmpMin=value.replace(/\,/g,".").replace(/\s+/g, '');
		}
		else if(language=="en")
		{
			valueTmpMin=value.replace(/\,/g,"").replace(/\s+/g, '');
		}
	   // return this.optional(element) || value.replace(",",".").replace(/\s+/g, '')>=1; 
		return this.optional(element) || valueTmpMin>=1;
	}, minMsg);		
	$.validator.addMethod("maxWeightKGMD", function(value, element) { 
		var valueTmpMax="";
		if(language=="fr")
		{
			valueTmpMax=value.replace(/\,/g,".").replace(/\s+/g, '');
		}
		else if(language=="en")
		{
			valueTmpMax=value.replace(/\,/g,"").replace(/\s+/g, '');
		}
	    //return this.optional(element) || value.replace(",",".").replace(/\s+/g, '')<=450; 
		return this.optional(element) || valueTmpMax<=450;
	}, maxMsg);

	if(groupClassName=="weight_validation_weight_KG_MD" && language=="fr")
	{		
		$("." + groupClassName).each(function () {
			$(this).rules('add', {				
				numDecKGMD:/^\d+( \d{3})*(\,\d{1,2})*(\.\d{1,2})?$/,
				minWeightKGMD:true,
				maxWeightKGMD:true,
			});
		});
	}
	else if(groupClassName=="weight_validation_weight_KG_MD" && language=="en")
	{		
		$("." + groupClassName).each(function () {
			$(this).rules('add', {				
				numDecKGMD:/^\d+(\,\d{3})*(\.\d{1,2})?$/,
				minWeightKGMD:true,
				maxWeightKGMD:true,
			});
		});
	}

}

	function validateNumberTwoDecimalsPounds(groupClassName, language) {
		
		var language = $( "html" ).attr("lang");
		var numDecMsgEnLBS="Please enter a positive number with no more than 2 decimals.";
		var numDecMsgFrLBS="Veuillez fournir un nombre positif avec pas plus de 2 décimals.";
		
		//These messages are for the MD forms
		var minMsgMDEn=" Please enter a number between 1 and 992.";
		var minMsgMDFr=" Veuillez fournir un nombre entre 1 et 992.";
		var maxMsgMDEn="Please enter a number between 1 and 992.";
		var maxMsgMDFr=" Veuillez fournir un nombre entre 1 et 992.";
		
		var numDecMsg="";
		var minMsg="";
		var maxMsg="";
		
		if(language=="en")
		{	
			if(groupClassName=="weight_validation_weight_LBS_MD")
			{
				numDecMsg=numDecMsgEnLBS;
				minMsg=minMsgMDEn;
				maxMsg=maxMsgMDEn;
			}
		}
		else if(language=="fr")
		{
			if(groupClassName=="weight_validation_weight_LBS_MD")
			{
				numDecMsg=numDecMsgFrLBS;
				minMsg=minMsgMDFr;
				maxMsg=maxMsgMDFr;
			}
		}		
		$.validator.addMethod("numDecLBS", function(value, element, regexpr) {	
			return this.optional(element) || regexpr.test(value);
		}, numDecMsg);		
		$.validator.addMethod("minWeightLBSMD", function(value, element) { 
			var valueTmpMin="";
			if(language=="fr")
			{
				valueTmpMin=value.replace(/\,/g,".").replace(/\s+/g, '');
			}
			else if(language=="en")
			{
				valueTmpMin=value.replace(/\,/g,"").replace(/\s+/g, '');
			}
		  //  return this.optional(element) || value.replace(",",".")>=1; 
			 return this.optional(element) || valueTmpMin>=1; 
		}, minMsg);			
		$.validator.addMethod("maxWeightLBSMD", function(value, element) {
			var valueTmpMax="";
			if(language=="fr")
			{
				valueTmpMax=value.replace(/\,/g,".").replace(/\s+/g, '');
			}
			else if(language=="en")
			{
				valueTmpMax=value.replace(/\,/g,"").replace(/\s+/g, '');
			}
		   // return this.optional(element) || value.replace(",",".")<=992; 
			 return this.optional(element) || valueTmpMax<=992; 
		}, maxMsg);
		if(groupClassName=="weight_validation_weight_LBS_MD" && language=="fr")
		{
			$("." + groupClassName).each(function () {
				$(this).rules('add', {					
					numDecLBS:/^\d+( \d{3})*(\,\d{1,2})*(\.\d{1,2})?$/,
					minWeightLBSMD:true,
					maxWeightLBSMD:true,
				});
			});
		}
		else if(groupClassName=="weight_validation_weight_LBS_MD" && language=="en")
		{
			$("." + groupClassName).each(function () {
				$(this).rules('add', {					
					numDecLBS:/^\d+(\,\d{3})*(\.\d{1,2})?$/,
					minWeightLBSMD:true,
					maxWeightLBSMD:true,
				});
			});
		}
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
	var viewportHeight = window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight;
	var viewportWidth = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth;


	var desiredHeight = Math.min(viewportHeight * 0.4, 300); // Limit to 400px max
	var desiredWidth  = viewportWidth * 0.4;
	mObj = d.getElementsByTagName("main")[0].appendChild(d.createElement("div"));
	mObj.id = "dialoxBox";
	mObj.style.height = desiredHeight + "px";
	mObj.style.width = desiredWidth + "px";
	mObj.style.left = (viewportWidth - desiredWidth) / 2 + "px";
	alertObj = mObj.appendChild(d.createElement("div"));
	alertObj.id = "boxMsg";


	if(d.all && !window.opera) alertObj.style.top = document.documentElement.scrollTop + "px";
	alertObj.style.left = (desiredWidth - alertObj.offsetWidth)/2 + "px";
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
	alertObj.style.width = desiredWidth + "px";
	window.addEventListener("resize", function(){
		var viewportWidth = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth;
		var desiredWidth  = Math.min(viewportWidth * 0.4, 450);
		
		mObj = document.getElementById('dialoxBox');
		if(!mObj.style) mObj.style = {};
		mObj.style.width = desiredWidth + "px";
		mObj = document.getElementById('boxMsg');
		if(viewportWidth < 450){
			mObj.style['margin-left'] = "0px";
			mObj.style.width = viewportWidth + "px";
			alertObj.style.left = "0px";
		} else {
			mObj.style['margin-left'] = (viewportWidth - desiredWidth) / 4 + "px";
			mObj.style.width = desiredWidth + "px";
			alertObj.style.left = (desiredWidth - alertObj.offsetWidth)/2 + "px";
		}

	});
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

mObj = d.getElementsByTagName("main")[0].appendChild(d.createElement("div"));
mObj.id = "dialoxBox";
mObj.style.height = d.documentElement.scrollHeight + "px";
alertObj = mObj.appendChild(d.createElement("div"));
alertObj.id = "boxMsg";
if(d.all && !window.opera) alertObj.style.top = document.documentElement.scrollTop + "px";
alertObj.style.left = "auto";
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
	document.getElementsByTagName("main")[0].removeChild(document.getElementById("dialoxBox")); 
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

//This method references a method used to display a IE browser save and open bar at the bottom of the screen
function windowsNavigator(arrayUint,filename,isShow)
{
	//Check if the following methods are available in the current browser.  The following methods are only used in IE and Edge
if(window.navigator.msSaveBlob || window.navigator.msSaveOrOpenBlob)
{
	var arr1=[];
	arr1=[arrayUint];
	var blobObj=new Blob(arr1);
	if(isShow){
	     window.navigator.msSaveOrOpenBlob(blobObj, filename); 
	}
	else
	{
		 window.navigator.msSaveBlob(blobObj, filename); 
	}
	//used to test saving files and the releasing the blob
	blobObj=null;
	//window.URL.revokeObjectURL();
   
}
};
//Hide or show the link that when clicked will open an IE save and/or open bar.
function canUseMsSaveOrOpenBlobMthd()
{
	if(window.navigator.msSaveBlob || window.navigator.msSaveOrOpenBlob)
	{
		return true;
	}
	return false;
}

function noEnter(event) {
    return !(event && event.keyCode == 13);
}

function validateDecimal(groupClassName, language) {
	var language = $( "html" ).attr("lang");
	var msgEn="Please enter a valid decimal."
	var msgFr="Veuillez saisir une décimale valide."
	var msg="";
	
	if(language=="en")
	{
		msg=msgEn;
	}
	else if(language=="fr")
	{		msg=msgFr;

	}
	
	$.validator.addMethod("decimalFormat", function(value, element, regexpr) {	
	    return this.optional(element) || regexpr.test(value);
	}, msg);	
	
	if(groupClassName=="decimalValidation")
	{
			$("." + groupClassName).each(function () {
				$(this).rules('add', {
					required:false,					
					format:/^[1-9]\d*(\.\d+){0,6}$/
				});
			});		
	}

	if(groupClassName=="decimalValidationRequired")
	{
			$("." + groupClassName).each(function () {
				$(this).rules('add', {
					required:true,					
					format:/^[1-9]\d*(\.\d+){0,6}$/
				});
			});		
	}

}


function hasFullPostalAddress(index){

	var addressString = $("#contact_address_"+index)[0].value.trim();
	var citytring = $("#contact_city_"+index)[0].value.trim();
	var psotalCodeString = $("#contact_postalCode_"+index)[0].value.trim();
	var countryString = $("#contact_lstCountry_"+index)[0].selectedOptions[0].text.trim();
	var provinceStateString = "";

	if(countryString == "Select Country" || countryString == "Sélectionnez un pays"){
		return false;
	}
	if(countryString == "Canada"){
		provinceStateString = $("#contact_lstProvince_"+index)[0].selectedOptions[0].text.trim();
	}
	if(countryString == "United States" || countryString == "États-Unis"){
		var temp = $("#contact_lstState_"+index)[0].selectedOptions[0];
		if(temp && temp.text){
			provinceStateString = temp.text.trim();
		}
	}
	if(countryString =="Other" ||  countryString == "Autre"){
		countryString = $("#contact_otherCountry_"+index)[0].value.trim();
		provinceStateString = $("#contact_region_"+index)[0].value.trim();
	}

		if( provinceStateString == "Select Province or Territory" 
			|| provinceStateString == "Sélectionnez une province ou un territoire"
			|| provinceStateString == "Select State" 
			|| provinceStateString == "Sélectionnez un état"){
			provinceStateString = "";
		}


	if(addressString == "" || citytring == ""  
		|| psotalCodeString == "" || countryString == "" 
		|| provinceStateString == ""){
		return false;
	}

	return true;

}



angular.module('commonCtrl').filter('unsafe', function($sce){
	return function(val){
		return $sce.trustAsHtml(val);
	}
});

