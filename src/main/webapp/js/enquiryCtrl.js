var formApp = angular.module('hcFormApp', ['angularFileUpload','commonCtrl']);


//This method watches changes in the programme menu
//If a programme is selected then a message will appear indicating that any previously selected values for document section document type drop downs will be modified
//Watch for changes in the drop down menu for document type
//A message will appear above the drop down menu until a document with document type of "communication" and a document with document type of "risk evluation report" is
formApp.directive('checkProgram', function() {
	return {
		require: 'ngModel',
		link: function(scope, ele, attrs, c) {
			scope.$watch(attrs.ngModel, function() {
				var showDocumentTypeMessageObject="";
				var language = $("html").attr("lang");
				if (language == "en") 
				{
					showDocumentTypeMessageObject = scope.documentTypeMessagesArray;
				} 
				else 
				{	   	 		
					showDocumentTypeMessageObject = scope.documentTypeMessagesArrayF;
				}
				if(scope.submission.prgrmId!="" && scope.submission.prgrmId!=null && scope.submission.prgrmId!=undefined)
				{
					//enable browse button
					scope.noDocs=false;
					if(scope.documents.document.length!=0)
					{
						var allDocumentsHaveDocTypeSelected=true;
						var resourceTypeId;
						//If not importing or auto regenerating form then set the document type values for all documents to null and show a message 
						//that changing the program will remove previously selected document type values.  New values must be selected.
						if(!scope.isAutoFillForDocumentType)
						{
							angular.element(".detailsProg").show();
							angular.element(".detailsProg h5").html(showDocumentTypeMessageObject[0].title);
							angular.element(".detailsProg p").html(showDocumentTypeMessageObject[0].name);
							allDocumentsHaveDocTypeSelected=false;

						}
						angular.forEach(scope.documents.document, function(value, key) {
							if(!scope.isAutoFillForDocumentType)
							{
								scope.documents.document[key].lkpInfoResourceTypeId=null;
								angular.element(".detailsDocType"+key).show();
								angular.element(".detailsDocType"+key+" h5").html(showDocumentTypeMessageObject[0].title);
								angular.element(".detailsDocType"+key+" p").html(showDocumentTypeMessageObject[0].name);
								allDocumentsHaveDocTypeSelected=false;

							}
							else
							{
								angular.element(".detailsDocType"+key).hide();
							}
						});

						//If after changing the program all of the documents contains a document type value then remove the
						//message above the programme field
						if(allDocumentsHaveDocTypeSelected)
						{
							angular.element(".detailsProg").hide();
						} 
					}
					else
					{
						//hide the message to select a document type when no documents exist
						angular.element(".detailsProg").hide();
					}
				}
				else
				{
					//disabled browse button
					scope.noDocs=true;
					//If a program has not been selected then show a warning message
					angular.element(".detailsProg").show();
					angular.element(".detailsProg h5").html(showDocumentTypeMessageObject[1].title);
					angular.element(".detailsProg p").html(showDocumentTypeMessageObject[1].name);
					if(scope.documents.document.length!=0)
					{

						var resourceTypeId;
						angular.element(".detailsProg").show();
						angular.element(".detailsProg h5").html(showDocumentTypeMessageObject[1].title);
						angular.element(".detailsProg p").html(showDocumentTypeMessageObject[1].name);
						for(var i=0;i<scope.documents.document.length;i++)
						{
							angular.element(".detailsDocType"+i).show();
							angular.element(".detailsDocType"+i+" h5").html(showDocumentTypeMessageObject[1].title);
							angular.element(".detailsDocType"+i+" p").html(showDocumentTypeMessageObject[1].name);
						}
						angular.forEach(scope.documents.document, function(value, key) {
							scope.documents.document[key].lkpInfoResourceTypeId="";

						});	
					}
				}
			});
		}
	}
});

formApp.filter('unsafe', function($sce){
	return function(val){
		console.log('val:' + val);
		return $sce.trustAsHtml(val);
	}
});

formApp.controller('hcFormCtrl', ['$scope', '$upload', '$filter', '$http', '$timeout', 'commonCtrlMethods', 
	function ($scope, $upload, $filter, $http, $timeout, commonCtrlMethods) {
	$scope.showDocumentTypeMessageTitle="";
	$scope.showDocumentTypeMessageMessage="";
	$scope.isAutoFillForDocumentType=false;
	$scope.language = $( "html" ).attr("lang");
	$scope.alertCloseBtn = $scope.language == 'fr' ? "D'accord" : 'Ok';
	$scope.alertCloseBtnDesc =  $scope.language == 'fr' ? 'Fermer la boîte de dialogue' : 'Close dialog box';
	$scope.processDocumentType=function(index)
	{
		var language = $("html").attr("lang");
		var documentTypeValue = $scope.documents.document[index].lkpInfoResourceTypeId;	
		var resourceTypeId="";
		var documentTypesSelected=true;
		if (language == "en") 
		{
			showDocumentTypeMessageObject = $scope.documentTypeMessagesArray;
		} 
		else 
		{	   	 		
			showDocumentTypeMessageObject = $scope.documentTypeMessagesArrayF;
		}

		//Remove message above programme field when all document types have been selected
		angular.forEach($scope.documents.document, function(value, key) {
			resourceTypeId=value.lkpInfoResourceTypeId;
			if (resourceTypeId=='' || resourceTypeId==undefined || resourceTypeId==null) {							
				documentTypesSelected=false;								
			}	

		});
		//If the programme value is not null then do not display a message 
		if($scope.submission.prgrmId!="" && $scope.submission.prgrmId!=null && $scope.submission.prgrmId!=undefined)
		{
			angular.element(".detailsDocType" + index).hide();
		}
		//If the programme value is null then dispay message to select a program
		else
		{
			angular.element(".detailsDocType"+index).show();
			angular.element(".detailsDocType"+index +" h5").html(showDocumentTypeMessageObject[1].title);
			angular.element(".detailsDocType"+index +" p").html(showDocumentTypeMessageObject[1].name);
		}
		//If all documents contain a document type value then remove message above programme field
		if(documentTypesSelected)
		{
			angular.element(".detailsProg").hide();		
		}

	}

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
	//new
	$scope.isAutoFill=false; 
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
			$scope.isAutoFillForDocumentType=true;
			angular.element('#report_lkpReportTypeId').focus();
		});
	}
	//----------------------------START OF DOCUMENTS---------------------------------------------------------------------------
	//Note: the scope messages were passed in as parameters and not just commonCtrlMessages from commonCtrl.js because currently,
	//the messages are properly set based on language.  
	$scope.storeDocument = function (files) {commonCtrlMethods.storeDocument(files,$scope.filesRejected,$scope.fileSuccessMessage,
			$scope.fileCheckingError,$scope.duplicationMsg,$scope.fileExtensionList,$scope.mimeTypeNotAcceptMsg,$scope.totalFileSize,
			$scope.singleFileSizeMaxExceedMsg,$scope.totalFileSizeMaxExceedMsg,$scope.fileUploadSuccessMsg,$scope.fileNameLengthExceedMsg,$scope.documents.document,commonCtrlMethods,$scope);
	var indexOfLastElement = $scope.documents.document.length;

	};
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
	'form_formIdentifierDisplay');}
	$scope.deleteAllDocuments = function(){commonCtrlMethods.deleteAllDocuments($scope.documents.document,$scope.totalFileSize,
			$scope.fileCheckingError,$scope.filesRejected,$scope.fileSuccessMessage,
	'form_formIdentifierDisplay');}
	$scope.$on('ngRepeatFinishedDocuments', function() {
		var showDocumentTypeMessageObject="";
		var language = $("html").attr("lang");
		if (language == "en") 
		{
			showDocumentTypeMessageObject = $scope.documentTypeMessagesArray;
		} 
		else 
		{	   	 		
			showDocumentTypeMessageObject = $scope.documentTypeMessagesArrayF;
		} 	


		// Set focus on the first element of the newly added document block.
		var indexOfLastElement = $scope.documents.document.length-1;

		// Note if there is only one element, don't set focus 
		// because it is not added by the "Add" button.
		if (indexOfLastElement != 0) {
			angular.element("#document_documentType_" + indexOfLastElement).focus();
		}  
		//After creation of a new document, if a program has been selected do not show warning message
		//Show warning message if a program has not been selected
		//If importing or auto regenerating form do not show any messages.
		angular.forEach($scope.documents.document, function(value, key) {
			if($scope.isAutoFillForDocumentType)
			{
				if($scope.submission.prgrmId=="" || $scope.submission.prgrmId==null || $scope.submission.prgrmId==undefined)
				{
					angular.element(".detailsDocType"+key).show();
					angular.element(".detailsDocType"+key +" h5").html(showDocumentTypeMessageObject[1].title);
					angular.element(".detailsDocType"+key +" p").html(showDocumentTypeMessageObject[1].name);
					if(value.lkpInfoResourceTypeId==null)
					{
						$scope.documents.document[key].lkpInfoResourceTypeId="";
					}
				}	
				else
				{

					angular.element(".detailsDocType"+key).hide();

				}

			}
			else
			{
				if($scope.submission.prgrmId!="" && $scope.submission.prgrmId!=null && $scope.submission.prgrmId!=undefined)
				{
					if(value.lkpInfoResourceTypeId!=null && value.lkpInfoResourceTypeId!=undefined )
					{
						angular.element(".detailsDocType"+key).hide();
					}

				}
			}
		});

		$scope.messageTextBeginning = $scope.language == 'fr' ? "Êtes-vous certain de vouloir enlever les renseignements pour" : "Are you sure you want to remove ";
		$scope.component = '';
		$scope.componentIdx = '';
		$scope.componentPIdx = '';
		$scope.deleteComponentTitle = "Document";
		$scope.deleteComponentMsg = '';
		
		$scope.isAutoFillForDocumentType=false;
	});
	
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
		}
	};
	
	// End: handle adding/removing documents.
	//----------------------------END OF DOCUMENTS---------------------------------------------------------------------------

	//START OF SUBMISSION AND FORM
	$scope.submission={};
	$scope.submission.prgrmId='';
	$scope.form={};
	$scope.submitter={};
	//END OF SUBMISSION AND FORM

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

	$scope.copyText = function (val, nm) {
		commonCtrlMethods.copyText(val, nm);    	
	};
	//----------------------------END OF CALLING COMMON FUNCTIONS--------------------------------------------------------------------------- 

	//----------------------------START TRANSPORT LIST---------------------------------------------------------------------------

	$scope.lstReportTypes = [
		{"id": "52386", "name": "No"},
		{"id": "52387", "name": "Yes"}
		];

	$scope.lstHasRelatedCase = [
		{"id": "false", "name": "No"},
		{"id": "true", "name": "Yes"}
		];

	$scope.lstReportTypesF = [
		{"id": "52386", "name": "Non"},
		{"id": "52387", "name": "Oui"}
		];


	$scope.lstHasRelatedCaseF = [
		{"id": "false", "name": "Non"},
		{"id": "true", "name": "Oui"}
		];


	$scope.documentTypeMessagesArray = [                           
		{"id": "1", "name": "The Program value was changed. This has reset the document type selection previously made. Please select a Document Type.", "title":"WARNING"},
		{"id": "2", "name": "Please select a Program.", "title":"WARNING"}]; 
	$scope.documentTypeMessagesArrayF = [                           
		{"id": "1", "name": "La valeur du Programme a changé, donc la valeur du champ type de document a été réinitialisée. Veuillez sélectionner un type de document.", "title":"AVERTISSEMENT"},
		{"id": "2", "name": "Veuillez sélectionner un programme.", "title":"AVERTISSEMENT"}]; 

	$scope.lstPrograms= [
		{"id": "1", "name": "Consumer Product Safety"},
		{"id": "2", "name": "Food Directorate"}
		];

	$scope.lstProgramsF= [
		{"id": "1", "name": "Sécurité des produits de consommation"},
		{"id": "2", "name": "Direction des aliments"}
		];

	$scope.lstReleaseInfo= [
		{"id": "1501", "name": "Yes"},
		{"id": "1502", "name": "No"}
		]; 

	$scope.lstReleaseInfoF= [
		{"id": "1501", "name": "Oui"},
		{"id": "1502", "name": "Non"}
		];

	$scope.lstcbiClaim= [
		{"id": "1501", "name": "Yes"},                
		{"id": "1502", "name": "No"}
		];

	$scope.lstcbiClaimF= [
		{"id": "1501", "name": "Oui"},                
		{"id": "1502", "name": "Non"}
		]; 


	$scope.lstProgrammeIdFood= [
		{"id": "644950", "name": "Pre-market Food Submission Enquiry"}
		];


	$scope.lstProgrammeIdFoodF= [
		{"id": "644950", "name": "Demande de renseignements sur les soumissions préalables à la mise en marché des aliments"}
		];

	$scope.lstProgrammeConsumer = [
		{"id":"629907", "name":"Information"},
		{"id":"629910", "name":"Recalls"},
		{"id":"629909", "name":"Other "},
		{"id":"629911", "name":"Regulatory Requirements/Standards"}
	];
	$scope.lstProgrammeConsumerF = [
		{"id":"629907", "name":"Information"},
		{"id":"629910", "name":"Rappels"},
		{"id":"629909", "name":"Autre"},
		{"id":"629911", "name":"Exigences réglementaires / normes"}
	];

	$scope.lstDocumentTypesFood= [
		{"id": "52023", "name": "Correspondence"},                
		{"id": "52089", "name": "Other Documents"}                                 
		];

	$scope.lstDocumentTypesFoodF= [
		{"id": "52023", "name": "Correspondance"},                
		{"id": "52089", "name": "Autres documents"}
		];	

	//----------------------------END OF LIST----------------------------------------------------------------------------------------

	//----------------------------START OF HANDLING REPORT SECTION---------------------------------------------------------------------------

	$scope.report = {};
	$scope.report.lkpReportTypeId="52386"

	//----------------------------END OF HANDLING REPORT SECTION---------------------------------------------------------------------------

	//----------------------------START OF IMPORT/EXPORT FUNCTIONS---------------------------------------------------------------------------
	$scope.exportSections = ['form',
		'report',
		'submission',
		'submitter',   
		'product',
		'documents'];

	$scope.exportExclusions = [{'section': 'submitter', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name':'lstState'}, {'name': 'region'}]}, 
		{'section': 'form', 'fields': [{'name': 'instructions'}, {'name': 'assignCaseNo'}, {'name': 'submissionNo'},{'name':'formEnvironment'}]},
		{'section': 'documents.document', 'fields': [{'name': 'fileDataUrl'},{'name':'fileSize'}]}];

	$scope.nameSpace="http://www.hc-sc.gc.ca/schema/HCE-ESC-0001.08";

	$scope.formDataChange = function() {
		var language = $("html").attr("lang");
		$scope.saveHiddenFieldValues();
		commonCtrlMethods.updateFormSaveUrlNOTIEBrowser($scope.exportSections,
				$scope.exportExclusions,
				$scope.nameSpace, $scope)
	};

	$scope.importFormData = function() {
		$scope.isAutoFillForDocumentType=true;
		var checkBoxArrays = [];
		commonCtrlMethods.formDataImport($scope, checkBoxArrays);
	};

	$scope.exportModel = function () {
		var language = $("html").attr("lang");

		var xmlDoc = commonCtrlMethods.submitFormData($scope.exportSections,
				$scope.exportExclusions,
				$scope.nameSpace, $scope, $http);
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
			formIdentifier="HCE-ESC-0001.08";
			instructions = "To View this form please visit https://healthycanadians.gc.ca/apps/radar/HCE-ESC-0001.08.html and go to the final section to load the form.";
		} 
		else
		{  
			languageId = 512052;     		
			formIdentifier="HCE-ESC-0002.08";
			instructions = "Pour consulter ce formulaire, veuillez visiter https://canadiensensante.gc.ca/apps/radar/HCE-ESC-0002.08.html et allez à la dernière section pour charger le formulaire.";
		} 
		$scope.form.instructions=instructions;
		$scope.form.formIdentifier=formIdentifier;
		$scope.form.formLang=languageId;
		$scope.submission.lkpCaseTypeId=629903;
		$scope.submission.subjectDefId=1;
		$scope.submission.lkpSubmissionTypeId=1534;
		$scope.submitter.lkpContactContextId=51752;
	}

	$scope.exportModel = function () {
		var language = $("html").attr("lang");
		var nameSpace="";
		var areaObject;
		var formObject;
		var functionObject;

		if (language=="en")
		{
			nameSpace = $scope.nameSpace;     				 
		}
		else if (language="fr")
		{
			nameSpace = $scope.nameSpace;     		
		}
		$scope.saveHiddenFieldValues();
		var xmlDoc = commonCtrlMethods.submitFormData(
				$scope.exportSections,
				$scope.exportExclusions,
				nameSpace, $scope, $http);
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
