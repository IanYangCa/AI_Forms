var formApp = angular.module('hcFormApp', ['angularFileUpload','commonCtrl']);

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
	 //new
	  $scope.isAutoFill=false; 
	var tempMap =commonCtrlMethods.retrieveUuid();
    $scope.uuidTemp=tempMap["uuid"];
	$scope.formIdTemp=tempMap["formId"];
	$scope.trackIdTemp=tempMap["trackId"];
	
//new
if(angular.element('#uuid').length)
	{

commonCtrlMethods.retrieveDataAjaxXml($scope.uuidTemp,$scope.formIdTemp,$scope.trackIdTemp).then(function(data){
     		var jsonDoc = JSON.parse(JSON.stringify(data), function(key, value) {
    			 if(value!=null && key.indexOf("Date") != -1) {
    			   value = new Date(value);
    			  }
    			  else if(value!=null && key.indexOf("lkp")!=-1)
			     {
			       	value=value.toString();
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
	//----------------------------START OF DOCUMENTS---------------------------------------------------------------------------
	//Note: the scope messages were passed in as parameters and not just commonCtrlMessages from commonCtrl.js because currently,
	//the messages are properly set based on language.  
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
			                                                                                  'form_formIdentifierDisplay');}
	$scope.deleteAllDocuments = function(){commonCtrlMethods.deleteAllDocuments($scope.documents.document,$scope.totalFileSize,
																				$scope.fileCheckingError,$scope.filesRejected,$scope.fileSuccessMessage,
																			    'form_formIdentifierDisplay');}
	// End: handle adding/removing documents.
	//----------------------------END OF DOCUMENTS---------------------------------------------------------------------------

	//START OF SUBMISSION AND FORM
	$scope.submission={};
	$scope.form={};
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
	//----------------------------END OF CALLING COMMON FUNCTIONS--------------------------------------------------------------------------- 
    
    //----------------------------START TRANSPORT LIST---------------------------------------------------------------------------
//    $scope.lstPrograms= [
//        {"id": "1", "name": "Consumer Product Safety"},                
//        {"id": "1", "name": "Cosmetics"},
//        {"id": "2", "name": "Pre-market Food"},
//        {"id": "3", "name": "Drugs and Natural Health Products"},
//        {"id": "3", "name": "Medical Devices"}
//    ];
//    
//    $scope.lstProgramsF= [
//        {"id": "2", "name": "Alimentation pré-marché"},
//        {"id": "1", "name": "Cosmétiques"},
//        {"id": "3", "name": "Instruments médicaux"},
//        {"id": "3", "name": "Médicaments et produits de santé naturels"},
//        {"id": "1", "name": "Sécurité des produits de consommation"}               
//    ];
    $scope.lstPrograms= [
{"id": "1", "name": "Consumer Product Safety"},
{"id": "3", "name": "Health Products"},
{"id": "2", "name": "Pre-market Food"}
];

$scope.lstProgramsF= [
{"id": "2", "name": "Alimentation pré-marché"},
{"id": "3", "name": "Produits de santé"},
{"id": "1", "name": "Sécurité des produits de consommation"}
]; 

$scope.lstDocumentTypesFood= [
{"id": "52023", "name": "Correspondence"},
{"id": "52089", "name": "Other"}

]; 
$scope.lstDocumentTypesProductSafety= [
{"id": "52020", "name": "Advertisement"},
{"id": "52023", "name": "Correspondence"},
{"id": "520067", "name": "Cosmetic Notifications"},
{"id": "52027", "name": "Distribution Records (S13)"},
{"id": "52030", "name": "Evidence of Safety"},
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

$scope.lstDocumentTypesHealthProducts= [
{"id": "545688", "name": "Consolidated Recall Report"},
{"id": "52023", "name": "Correspondence"},
{"id": "538290", "name": "General"},
{"id": "538291", "name": "Image"},
{"id": "542565", "name": "Image - Product Advertising"},
{"id": "542564", "name": "Image - Product Label"},
{"id": "548669", "name": "Lab Analysis"},
{"id": "538292", "name": "Letter"},
{"id": "545598", "name": "Recall Communication"},
{"id": "545689", "name": "Recall Distribution Information"},
{"id": "545599", "name": "Recall Risk Evaluation Report"},
{"id": "545690", "name": "Recall Strategy"},
{"id": "538288", "name": "Other Documents"},
{"id": "52089", "name": "Other"}
]; 
    

$scope.lstDocumentTypesFoodF= [
{"id": "52023", "name": "Correspondance"},
{"id": "52089", "name": "Autre"}
]; 
$scope.lstDocumentTypesProductSafetyF= [  	     
                                        {"id": "52023", "name": "Correspondance"},
                                        {"id": "520067", "name": "Déclaration de cosmétique"},
                                        {"id": "52087", "name": "Données d'essai"},
                                        {"id": "52027", "name": "Dossiers de distribution (S13)"},
                                        {"id": "52060", "name": "Étiquette - Marché"},                
                                        {"id": "52061", "name": "Étiquette - Texte"},       
                                        {"id": "52086", "name": "Information sur le stockage"},
                                        {"id": "52088", "name": "Information sur le transport"},
                                        {"id": "52055", "name": "Information sur l'importation"},
                                        {"id": "52052", "name": "Image - Incident"},
                                        {"id": "52053", "name": "Image - Localisation"},
                                        {"id": "52054", "name": "Image - Produit"},
                                        {"id": "52070", "name": "Preuve d'accréditation"},
                                        {"id": "52030", "name": "Preuve d'innocuité"},
                                        {"id": "52071", "name": "Preuve de certification"},
                                        {"id": "52072", "name": "Preuve de conformité aux normes"},
                                        {"id": "52020", "name": "Publicité"},
                                        {"id": "52074", "name": "Rappel - Affaires Étrangères"},
                                        {"id": "52056", "name": "Rapport d'incident - Consommateur"},
                                        {"id": "52057", "name": "Rapport d'incident - Industrie"},      
                                        {"id": "52069", "name": "Spécifications du produit"}, 
                                        {"id": "52089", "name": "Autre"}
                                   ]; 

$scope.lstDocumentTypesHealthProductsF= [
                                         {"id": "548669", "name": "Analyse de laboratoire"},
                                         {"id": "545598", "name": "Communication de rappel"},
                                         {"id": "52023", "name": "Correspondance"},
                                         {"id": "538290", "name": "Général"},
                                         {"id": "538291", "name": "Image"},
                                         {"id": "542564", "name": "Image - Étiquette du produit"},
                                         {"id": "542565", "name": "Image - Publicité du produit"},
                                         {"id": "545689", "name": "Information sur distribution du rappel"},
                                         {"id": "538292", "name": "Lettre"},
                                         {"id": "545688", "name": "Rapport consolidé du rappel"},
                                         {"id": "545599", "name": "Rapport d'évaluation des risques lié au rappel"},
                                         {"id": "545690", "name": "Stratégie du rappel"},
                                         {"id": "538288", "name": "Autres documents"},
                                         {"id": "52089", "name": "Autre"}                  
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
    
    $scope.lstDocumentTypesTransport= [
         {"id": "52020", "name": "Advertisement"},                
         {"id": "52023", "name": "Correspondence"},
         {"id": "520067", "name": "Cosmetic Notifications"},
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
                          
    $scope.lstDocumentTypesTransportF= [
  	     {"id": "52056", "name": "Rapport d'incident - Consommateur"},
         {"id": "52023", "name": "Correspondance"},
         {"id": "520067", "name": "Déclaration de cosmétique"},
         {"id": "52087", "name": "Données d'essai"},
         {"id": "52027", "name": "Dossiers de distribution (S13)"},
         {"id": "52060", "name": "Étiquette - Marché"},                
         {"id": "52061", "name": "Étiquette - Texte"},       
         {"id": "52086", "name": "Information sur le stockage"},
         {"id": "52088", "name": "Information sur le transport"},
         {"id": "52055", "name": "Information sur l'importation"},
         {"id": "52052", "name": "Image - Incident"},
         {"id": "52053", "name": "Image - Localisation"},
         {"id": "52054", "name": "Image - Produit"},
         {"id": "52070", "name": "Preuve d'accréditation"},
         {"id": "52071", "name": "Preuve de certification"},
         {"id": "52072", "name": "Preuve de conformité aux normes"},
         {"id": "52020", "name": "Publicité"},
         {"id": "52074", "name": "Rappel - Affaires Étrangères"},
         {"id": "52057", "name": "Rapport d'incident - Industrie"},      
         {"id": "52069", "name": "Spécifications du produit"}, 
         {"id": "52089", "name": "Autre"}
    ];     
    //----------------------------END OF LIST----------------------------------------------------------------------------------------
    
    //----------------------------START OF IMPORT/EXPORT FUNCTIONS---------------------------------------------------------------------------
    $scope.exportSections = ['form',
                              'report',
                              'submission',
                              'submitter',                                   
                              'documents'];

    $scope.exportExclusions = [{'section': 'submitter', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name':'lstState'}, {'name': 'region'}]}, 
                               {'section': 'form', 'fields': [{'name': 'assignCaseNo'}, {'name': 'submissionNo'},{'name':'formEnvironment'}]},
                               {'section': 'documents.document', 'fields': [{'name': 'fileDataUrl'},{'name':'fileSize'}]}];

    $scope.nameSpace="http://www.hc-sc.gc.ca/schema/HCT-TSC-0001.08";

    $scope.formDataChange = function() {
     	var language = $("html").attr("lang");
     	$scope.saveHiddenFieldValues();
 	    commonCtrlMethods.updateFormSaveUrlNOTIEBrowser($scope.exportSections,
 	    									$scope.exportExclusions,
 	    									$scope.nameSpace, $scope)
    };

    $scope.importFormData = function() {
        commonCtrlMethods.formDataImport($scope);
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
   	var language = $("html").attr("lang");
     	var languageId;     	 	
     	if (language == "en")
     	{ 
     		languageId = 512051;
     		formIdentifier="HCT-TSC-0001.08";
  	 	} 
     	else
     	{  
     		languageId = 512052;     		
     		formIdentifier="HCT-TSC-0002.08";
  	 	} 
     $scope.form.formIdentifier=formIdentifier;
   	 $scope.form.formLang=languageId;
   	 $scope.submission.lkpCaseTypeId=535062;
   	 $scope.submission.lkpCaseSubtypeId=535063;
   	 $scope.submission.subjectDefId=1;
   	 $scope.submission.lkpSubmissionTypeId=1534;
   	 $scope.report.lkpPurposeId=545628;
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