var formApp = angular.module('hcFormApp', ['angularFileUpload','commonCtrl']);

formApp.directive('onFinishRenderDevices', function ($timeout) {
    return {
    	restrict: 'A',
    	link: function (scope, element, attr) {
    		if (scope.$last === true) {
    			$timeout(function () {
    				scope.$emit('ngRepeatFinishedDevices', [scope.$index]);
    			});
    		}
    	}
    }
});

formApp.directive('checkAssignCaseNo', function() {
	return {
		require: 'ngModel',
		link: function(scope, ele, attrs) {
			scope.$watch(attrs.ngModel, function() {
				var assignCaseNoValue = ele.val();
				
				if (assignCaseNoValue != null && assignCaseNoValue.trim() != "") {
					var deviceArrayLength = scope.devices.device.length;
					var caseNumbers = assignCaseNoValue.split(",");
					var caseNoArrayLength = caseNumbers.length;
					
					if (deviceArrayLength === caseNoArrayLength) {
						for (var i = 0; i < caseNoArrayLength; i++) {
							scope.devices.device[i].assignCaseNo = caseNumbers[i];
						}
					}
				}
			});
		}
	}
});

//Watch for changes in the drop down menu for who is reporting on voluntary
formApp.directive('checkReporterType', function() {
	return {
	    require: 'ngModel',
	    link: function(scope, ele, attrs, c) {
	    	scope.$watch(attrs.ngModel, function() {
	    		if(scope.submission!=null && scope.submission.lkpCaseTypeId!=null && scope.submitter!=null && scope.submitter.lkpContactContextId!=null)
	    		{
					//Check if the submitter is a consumer
	    			if(scope.submitter.lkpContactContextId=="538270")
	    			{
	    				if(scope.submission.lkpCaseTypeId=="543759") // Blood
	    				{
	    					scope.submission.lkpCaseSubtypeId="543762";
	    				}
	    				else if(scope.submission.lkpCaseTypeId=="543760") //Cells, Tissues and Organs
	    				{
	    					scope.submission.lkpCaseSubtypeId="543787";
	    				}
	    				else if(scope.submission.lkpCaseTypeId=="541051") // Human Drug - Clinical Trial
	    				{
	    					scope.submission.lkpCaseSubtypeId="541057";
	    				}
	    				else if(scope.submission.lkpCaseTypeId=="536068") // Vet Drug
	    				{
	    					scope.submission.lkpCaseSubtypeId="542202";
	    				}
						else if(scope.submission.lkpCaseTypeId=="536066") // Human Drug
	    				{
	    					scope.submission.lkpCaseSubtypeId="542226";
	    				}
	    				else if(scope.submission.lkpCaseTypeId=="536067") // Natural Health Product
	        			{
	    					scope.submission.lkpCaseSubtypeId="542216";
	        			}
						else if(scope.submission.lkpCaseTypeId=="600852") // Veterinary Health Product
	    				{
	    					scope.submission.lkpCaseSubtypeId="600855";
	    				}
	    				else if(scope.submission.lkpCaseTypeId=="548762") // Heath Products (Unfonfirmed)
	        			{
	    					scope.submission.lkpCaseSubtypeId="548763";
	        			} else if(scope.submission.lkpCaseTypeId=="741017") {
							scope.submission.lkpCaseSubtypeId="741020";
						}
	    			}
					//Check if the submitter is a Government Organization - Health Canada
					else if(scope.submitter.lkpContactContextId=="538272")
	        			{
	        				if(scope.submission.lkpCaseTypeId=="543759") // Blood
	        				{
	        					scope.submission.lkpCaseSubtypeId="543771";
	        				}    				
	        				else if(scope.submission.lkpCaseTypeId=="543760") //Cells, Tissues and Organs
	        				{
	        					scope.submission.lkpCaseSubtypeId="543778";
	        				}     				
	        				else if(scope.submission.lkpCaseTypeId=="541051") // Human Drug - Clinical Trial
	        				{
	        					scope.submission.lkpCaseSubtypeId="543756";
	        				}
	        				else if(scope.submission.lkpCaseTypeId=="536068") // Vet Drug
	        				{    					
	        					scope.submission.lkpCaseSubtypeId="542213";
	        				}
	        				else if(scope.submission.lkpCaseTypeId=="536066") // Human Drug
	            			{    					
	        					scope.submission.lkpCaseSubtypeId="542235";
	            			}
	        				else if(scope.submission.lkpCaseTypeId=="536067") // Natural Health Product
	            			{
	        					scope.submission.lkpCaseSubtypeId="542223";
	            			}
							else if(scope.submission.lkpCaseTypeId=="600852") // Veterinary Health Product
	            			{
	        					scope.submission.lkpCaseSubtypeId="600867";
	            			}
	        				else if(scope.submission.lkpCaseTypeId=="548762") // Heath Products (Unfonfirmed)
	            			{
	        					scope.submission.lkpCaseSubtypeId="682532";
							} else if(scope.submission.lkpCaseTypeId=="741017") {
								scope.submission.lkpCaseSubtypeId="741036";
							}
	    			}
	        		else if(scope.submitter.lkpContactContextId=="538271") // trade
        			{
        				if(scope.submission.lkpCaseTypeId=="543759") // Blood
        				{
        					scope.submission.lkpCaseSubtypeId="543763";
        				}    				
        				else if(scope.submission.lkpCaseTypeId=="543760") //Cells, Tissues and Organs
        				{
        					scope.submission.lkpCaseSubtypeId="543786";
        				}     				
        				else if(scope.submission.lkpCaseTypeId=="541051") // Human Drug - Clinical Trial
        				{
        					scope.submission.lkpCaseSubtypeId="543750";
        				}
        				else if(scope.submission.lkpCaseTypeId=="536068") // Vet Drug
        				{    					
        					scope.submission.lkpCaseSubtypeId="542203";
        				}
        				else if(scope.submission.lkpCaseTypeId=="536066") // Human Drug
            			{    					
        					scope.submission.lkpCaseSubtypeId="542227";
            			}
        				else if(scope.submission.lkpCaseTypeId=="536067") // Natural Health Product
            			{
        					scope.submission.lkpCaseSubtypeId="542217";
            			}
						else if(scope.submission.lkpCaseTypeId=="600852") // Veterinary Health Product
            			{
        					scope.submission.lkpCaseSubtypeId="600857";
            			}
        				else if(scope.submission.lkpCaseTypeId=="548762") // Heath Products (Unfonfirmed)
            			{
        					scope.submission.lkpCaseSubtypeId="548764";
						} else if(scope.submission.lkpCaseTypeId=="741017") {
								scope.submission.lkpCaseSubtypeId="741022";
						}
	    			}
					//Check if the submitter is a Government Organization - Other
					else if(scope.submitter.lkpContactContextId=="667951")
	        			{
	        				if(scope.submission.lkpCaseTypeId=="543759") // Blood
	        				{
	        					scope.submission.lkpCaseSubtypeId="543772";
	        				}    				
	        				else if(scope.submission.lkpCaseTypeId=="543760") //Cells, Tissues and Organs
	        				{
	        					scope.submission.lkpCaseSubtypeId="543777";
	        				}     				
	        				else if(scope.submission.lkpCaseTypeId=="541051") // Human Drug - Clinical Trial
	        				{
	        					scope.submission.lkpCaseSubtypeId="543757";
	        				}
	        				else if(scope.submission.lkpCaseTypeId=="536068") // Vet Drug
	        				{    					
	        					scope.submission.lkpCaseSubtypeId="542214";
	        				}
	        				else if(scope.submission.lkpCaseTypeId=="536066") // Human Drug
	            			{    					
	        					scope.submission.lkpCaseSubtypeId="542237";
	            			}
	        				else if(scope.submission.lkpCaseTypeId=="536067") // Natural Health Product
	            			{
	        					scope.submission.lkpCaseSubtypeId="542224";
	            			}
							else if(scope.submission.lkpCaseTypeId=="600852") // Veterinary Health Product
	            			{
	        					scope.submission.lkpCaseSubtypeId="600868";
	            			}
	        				else if(scope.submission.lkpCaseTypeId=="548762") // Heath Products (Unfonfirmed)
	            			{
	        					scope.submission.lkpCaseSubtypeId="682531";
							} else if(scope.submission.lkpCaseTypeId=="741017") {
									scope.submission.lkpCaseSubtypeId="741035";
							}
	    				}
						// Health Care Provider
	        		else 
						{
	        				if(scope.submission.lkpCaseTypeId=="543759") // Blood
	        				{
	        					scope.submission.lkpCaseSubtypeId="575851";
	        				}    				
	        				else if(scope.submission.lkpCaseTypeId=="543760") //Cells, Tissues and Organs
	        				{
	        					scope.submission.lkpCaseSubtypeId="575852";
	        				}     				
	        				else if(scope.submission.lkpCaseTypeId=="541051") // Human Drug - Clinical Trial
	        				{
	        					scope.submission.lkpCaseSubtypeId="575855";
	        				}
	        				else if(scope.submission.lkpCaseTypeId=="536068") // Vet Drug
	        				{    					
	        					scope.submission.lkpCaseSubtypeId="575857";
	        				}
	        				else if(scope.submission.lkpCaseTypeId=="536066") // Human Drug
	            			{    					
	        					scope.submission.lkpCaseSubtypeId="575854";
	            			}
	        				else if(scope.submission.lkpCaseTypeId=="536067") // Natural Health Product
	            			{
	        					scope.submission.lkpCaseSubtypeId="575856";
	            			}
	        				else if(scope.submission.lkpCaseTypeId=="600852") // Veterinary Health Product
	            			{
	        					scope.submission.lkpCaseSubtypeId="600856";
	            			}
	        				else if(scope.submission.lkpCaseTypeId=="548762") // Heath Products (Unfonfirmed)
	            			{
	        					scope.submission.lkpCaseSubtypeId="682530";
							} else if(scope.submission.lkpCaseTypeId=="741017") {
									scope.submission.lkpCaseSubtypeId="741021";
							}
	    			}
	}

	    	});
	    }
	}
});

formApp.controller('hcFormCtrl', ['$scope', '$upload', '$filter', '$http', '$timeout', 'commonCtrlMethods', 
                         function ($scope, $upload, $filter, $http, $timeout, commonCtrlMethods) {
	
		//new
	$scope.isAutoFill=false;
	$scope.isSubmitProcessing = false;
	var tempMap =commonCtrlMethods.retrieveUuid();
    $scope.uuidTemp=tempMap["uuid"];
	$scope.formIdTemp=tempMap["formId"];
	$scope.trackIdTemp=tempMap["trackId"];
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
	    			  else if(value!=null && (key.indexOf("availableForEvaluationFlg")!=-1))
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
	    			$scope.isAutoFill=false;
	    			//Added for compatible with old form
	    			if((!$scope.incident.lkpNatureOfComplaintParentId || $scope.incident.lkpNatureOfComplaintParentId == null) && $scope.incident.lkpNatureOfComplaintId != null){
						$scope.lstNatureOfComplaint.forEach(function(item, index){
							if(item.id == $scope.incident.lkpNatureOfComplaintId){
								$scope.oldFormDataLoaded = true;
								$scope.isSubmitProcessing = true;
							}
						});
					}
					$scope.devices.device.forEach(function(device){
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
							if(device.manufacture && device.manufacture != null){
								device.availableProductInfo = 1501;
							}
						}
						if(device.productAvailablePurchaseInfo == 0){
							device.productAvailablePurchaseInfo = 1502;
							if(device.retailer && device.retailer != null){
								device.productAvailablePurchaseInfo = 1501;
							}
						}
						if(device.productSameManufacturerPurchaseLocation == 0){
							device.productSameManufacturerPurchaseLocation = 1502;
						}
					});
	    			angular.element('#report_lkpReportTypeId').focus();
	    		});
		}
	
	 //----------------------------START OF LIST------------------------------------------------------------------------------
  	 
  	 $scope.oldFormDataLoaded = false;
	 $scope.lstReporterTypes= [
        {"id": "538270", "name": "Consumer"},           	   
	    {"id": "548667", "name": "Health Care Provider"},
	    {"id": "538271", "name": "Trade"},
	    {"id": "538272", "name": "Government Organization - Health Canada"},
	    {"id": "667951", "name": "Government Organization - Other"}
	 ];
		                                               
	 $scope.lstReporterTypesF= [        
	    {"id": "538270", "name": "Consommateur"}, 
	    {"id": "548667", "name": "Fournisseur de soins de santé"},
		{"id": "538271", "name": "Industrie"},
   		{"id": "538272", "name": "Organisation Gouvernementale - Santé Canada"},
	    {"id": "667951", "name": "Organisation Gouvernementale - Autre"}
	 ]; 
	 
	 $scope.lstReporterUnknownTypes= [
        {"id": "538270", "name": "Consumer"},           	   
	    {"id": "548667", "name": "Health Care Provider"},
	    {"id": "538271", "name": "Trade"},
	 ];
		                                               
	 $scope.lstReporterUnknownTypesF= [        
	    {"id": "538270", "name": "Consommateur"}, 
	    {"id": "548667", "name": "Fournisseur de soins de santé"},
		{"id": "538271", "name": "Industrie"},
	 ]; 
	 
	/* Old List */ 
	 $scope.lstNatureOfComplaint= [
        {"id": "542393", "name": "Advertising"},        
        {"id": "542394", "name": "Labelling or Packaging"},
        {"id": "548754", "name": "Product Licence or Marketing Authorisation issue"},
        {"id": "542395", "name": "Product Quality Issue"},
        {"id": "542187", "name": "Site Licence or Establishment License Issue"},
        {"id": "545684", "name": "Unknown"}
     ];
                              
     $scope.lstNatureOfComplaintF= [
        {"id": "542394", "name": "Étiquetage ou emballage"},
        {"id": "542393", "name": "Publicité"},        
        {"id": "542395", "name": "Problème de qualité du produit"},
        {"id": "542187", "name": "Question de licenses d'exploitation ou d'établissement"},
        {"id": "548754", "name": "Question de licences ou autorisations de mise en marché"},
        {"id": "545684", "name": "Inconnu"}
     ];
     

	/******************************************
	* Nature of Complaint First DropDown List *
	******************************************/


	/* Blood and Blood Components : 543759 */

	$scope.lstNatureOfComplaintBlood= [
		{"id": "682516", "name": "Establishment does not have valid authorization/licence/registration"},
		{"id": "682533", "name": "Donor deferral issue"},
		{"id": "682534", "name": "Unsanitary conditions"},
		{"id": "682535", "name": "Establishment/Staff not following procedures"},
		{"id": "705000", "name": "Other"}
	];

	$scope.lstNatureOfComplaintBloodF= [
		{"id": "682516", "name": "Établissement ne détient pas une homologation/licence/enregistrement valide"},
		{"id": "682533", "name": "Problème d'exclusion de donneurs"},
		{"id": "682534", "name": "Conditions non hygiéniques"},
		{"id": "682535", "name": "Établissement/personnel ne suivent pas les procédures"},
		{"id": "705000", "name": "Autre"}
	];





	/* Cells, Tissues and Organs : 543760 */

	$scope.lstNatureOfComplaintCellsTissuesOrgans= [
		{"id": "682533", "name": "Donor deferral issue"},
		{"id": "682534", "name": "Unsanitary conditions"},
		{"id": "682535", "name": "Establishment/Staff not following procedures"},
		{"id": "682536", "name": "Packaging issue"},
		{"id": "682537", "name": "Labelling issue"},
		{"id": "682538", "name": "Establishment does not have valid registration"},
		{"id": "682539", "name": "Use Of Health Canada/Government logos and branding/graphics"},
		{"id": "682540", "name": "Advertising suggests unapproved recommended use"},
		{"id": "682541", "name": "False advertising"},
		{"id": "705000", "name": "Other"}
	];

	$scope.lstNatureOfComplaintCellsTissuesOrgansF= [
		{"id": "682533", "name": "Problème d'exclusion de donneurs"},
		{"id": "682534", "name": "Conditions non hygiéniques"},
		{"id": "682535", "name": "Établissement/personnel ne suivent pas les procédures"},
		{"id": "682536", "name": "Problème de l'emballage"},
		{"id": "682537", "name": "Problème d'étiquetage"},
		{"id": "682538", "name": "Établissement ne détient pas un enregistrement valide"},
		{"id": "682539", "name": "Utilisation des logos ou de l'image de marque/des graphiques de Santé Canada/du gouvernement"},
		{"id": "682540", "name": "La publicité suggère une utilisation recommandée non approuvée"},
		{"id": "682541", "name": "Fausse publicité"},
		{"id": "705000", "name": "Autre"}
	];



	/* Clinical Trial Health Product : 541051 */

	$scope.lstNatureOfComplaintClinicalTrialHealthProduct= [
		{"id": "682518", "name": "Unauthorized trial"},
		{"id": "682519", "name": "Fraud"},
		{"id": "682520", "name": "Study personnel misconduct"},
		{"id": "682521", "name": "Critical protocol violations"},
		{"id": "682522", "name": "Safety underreporting"},
		{"id": "682523", "name": "Ethical issues"},
		{"id": "705000", "name": "Other"}
	];

	$scope.lstNatureOfComplaintClinicalTrialHealthProductF= [
		{"id": "682518", "name": "Essai non autorisé"},
		{"id": "682519", "name": "Fraude"},
		{"id": "682520", "name": "Inconduite du personnel de l'étude"},
		{"id": "682521", "name": "Infractions critiques du protocole"},
		{"id": "682522", "name": "Sous-déclaration de sécurité"},
		{"id": "682523", "name": "Enjeux d'éthiques"},
		{"id": "705000", "name": "Autre"}
	];


		/* Drug Human/Animal first dropdown - Referral */

		$scope.lstNatureOfComplaint_drug_referral_category= [
			{"id": "542393", "name": "Advertising issue"},
			{"id": "568853", "name": "Drug Shortage Issue"},
			{"id": "681990", "name": "Establishment licence issue"},
			{"id": "681996", "name": "Labelling issue"},
			{"id": "681983", "name": "Manufacturing practice/process issue"},
			{"id": "681994", "name": "Market Authorization/Notification issue"},
			{"id": "681992", "name": "No establishment licence"},
			{"id": "681995", "name": "Packaging issue"},
			{"id": "542395", "name": "Product quality issue"},
			{"id": "569852", "name": "Sale/Distribution issue"},
			{"id": "682513", "name": "Tampering issue"}
		];


		$scope.lstNatureOfComplaint_drug_referral_categoryF= [
			{"id": "681992", "name": "Aucune Licence d'établissement"},
			{"id": "681993", "name": "Problème d'altération"},
			{"id": "681994", "name": "Problème d'autorisation de mise sur le marché/de notification"},
			{"id": "681995", "name": "Problème d'emballage"},
			{"id": "681996", "name": "Problème d'étiquetage"},
			{"id": "681990", "name": "Problème de Licence d'établissement"},
			{"id": "568853", "name": "Problème de pénurie de médicaments"},
			{"id": "681983", "name": "Problème de pratique/processus de fabrication"},
			{"id": "542393", "name": "Problème de publicité"},
			{"id": "542395", "name": "Problème de qualité du produit"},
			{"id": "569852", "name": "Problème de vente/distribution"}
		];

		/* Drug Human/Animal first DropDown - Complaint */

		$scope.lstNatureOfComplaint_drug_complaint_category= [
			{"id": "542393", "name": "Advertising issue"},
			{"id": "681990", "name": "Establishment licence issue"},
			{"id": "681996", "name": "Labelling issue"},
			{"id": "681983", "name": "Manufacturing practice/process issue"},
			{"id": "681994", "name": "Market Authorization/Notification issue"},
			{"id": "681992", "name": "No establishment licence"},
			{"id": "681995", "name": "Packaging issue"},
			{"id": "542395", "name": "Product quality issue"},
			{"id": "569852", "name": "Sale/Distribution issue"},
			{"id": "682513", "name": "Tampering issue"},
			{"id": "705000", "name": "Other"}
		];
				
		$scope.lstNatureOfComplaint_drug_complaint_categoryF= [
			{"id": "681992", "name": "Aucune Licence d'établissement"},
			{"id": "681993", "name": "Problème d'altération"},
			{"id": "681994", "name": "Problème d'autorisation de mise sur le marché/de notification"},
			{"id": "681995", "name": "Problème d'emballage"},
			{"id": "681996", "name": "Problème d'étiquetage"},
			{"id": "681990", "name": "Problème de Licence d'établissement"},
			{"id": "681983", "name": "Problème de pratique/processus de fabrication"},
			{"id": "542393", "name": "Problème de publicité"},
			{"id": "542395", "name": "Problème de qualité du produit"},
			{"id": "569852", "name": "Problème de vente/distribution"},
			{"id": "705000", "name": "Autre"}
		];
			

		/* Natural Health Products  first dropdown - Referral */

		$scope.lstNatureOfComplaint_Natural_referral_category= [
			{"id": "542393", "name": "Advertising issue"},
			{"id": "681996", "name": "Labelling issue"},
			{"id": "681983", "name": "Manufacturing practice/process issue"},
			{"id": "681994", "name": "Market Authorization/Notification issue"},
			{"id": "682497", "name": "No site licence"},
			{"id": "681995", "name": "Packaging issue"},
			{"id": "542395", "name": "Product quality issue"},
			{"id": "569852", "name": "Sale/Distribution issue"},
			{"id": "681991", "name": "Site licence issue"},	
			{"id": "681993", "name": "Tampering issue"}
		];

		$scope.lstNatureOfComplaint_Natural_referral_categoryF= [
			{"id": "682497", "name": "Aucune Licence d'exploitation"},
			{"id": "681993", "name": "Problème d'altération"},
			{"id": "681994", "name": "Problème d'autorisation de mise sur le marché/de notification"},
			{"id": "681995", "name": "Problème d'emballage"},
			{"id": "681996", "name": "Problème d'étiquetage"},
			{"id": "681991", "name": "Problème de Licence d'exploitation"},
			{"id": "681983", "name": "Problème de pratique/processus de fabrication"},
			{"id": "542393", "name": "Problème de publicité"},
			{"id": "542395", "name": "Problème de qualité du produit"},
			{"id": "569852", "name": "Problème de vente/distribution"}
		];

		/* Natural Health Products  first dropdown - Complaint */

		$scope.lstNatureOfComplaint_Natural_Complaint_category= [
			{"id": "542393", "name": "Advertising issue"},
			{"id": "681996", "name": "Labelling issue"},
			{"id": "681983", "name": "Manufacturing practice/process issue"},
			{"id": "681994", "name": "Market Authorization/Notification issue"},
			{"id": "682497", "name": "No site licence"},
			{"id": "681995", "name": "Packaging issue"},
			{"id": "542395", "name": "Product quality issue"},
			{"id": "569852", "name": "Sale/Distribution issue"},
			{"id": "681991", "name": "Site licence issue"},
			{"id": "681993", "name": "Tampering issue"},
			{"id": "705000", "name": "Other"}
		];


		$scope.lstNatureOfComplaint_Natural_Complaint_categoryF= [
			{"id": "682497", "name": "Aucune Licence d'exploitation"},
			{"id": "681993", "name": "Problème d'altération"},
			{"id": "681994", "name": "Problème d'autorisation de mise sur le marché/de notification"},
			{"id": "681995", "name": "Problème d'emballage"},
			{"id": "681996", "name": "Problème d'étiquetage"},
			{"id": "681991", "name": "Problème de Licence d'exploitation"},
			{"id": "681983", "name": "Problème de pratique/processus de fabrication"},
			{"id": "542393", "name": "Problème de publicité"},
			{"id": "542395", "name": "Problème de qualité du produit"},
			{"id": "569852", "name": "Problème de vente/distribution"},
			{"id": "705000", "name": "Autre"}
		];
			

	
		/* Veterinary Health Products  first dropdown - Referral */

		$scope.lstNatureOfComplaint_Veterinary_referral_category= [
			{"id": "542393", "name": "Advertising issue"},
			{"id": "681996", "name": "Labelling issue"},
			{"id": "681983", "name": "Manufacturing practice/process issue"},
			{"id": "681994", "name": "Market Authorization/Notification issue"},
			{"id": "681995", "name": "Packaging issue"},
			{"id": "542395", "name": "Product quality issue"},
			{"id": "569852", "name": "Sale/Distribution issue"},
			{"id": "681993", "name": "Tampering issue"}
		];
		

		$scope.lstNatureOfComplaint_Veterinary_referral_categoryF= [
			{"id": "681993", "name": "Problème d'altération"},
			{"id": "681994", "name": "Problème d'autorisation de mise sur le marché/de notification"},
			{"id": "681995", "name": "Problème d'emballage"},
			{"id": "681996", "name": "Problème d'étiquetage"},
			{"id": "681983", "name": "Problème de pratique/processus de fabrication"},
			{"id": "542393", "name": "Problème de publicité"},
			{"id": "542395", "name": "Problème de qualité du produit"},
			{"id": "569852", "name": "Problème de vente/distribution"},
		];
			


		/* Veterinary Health Products / Unknown  first dropdown - Complaint */


		$scope.lstNatureOfComplaint_Veterinary_Unknown_Complaint_category= [
			{"id": "542393", "name": "Advertising issue"},
			{"id": "681996", "name": "Labelling issue"},
			{"id": "681983", "name": "Manufacturing practice/process issue"},
			{"id": "681994", "name": "Market Authorization/Notification issue"},
			{"id": "681995", "name": "Packaging issue"},
			{"id": "542395", "name": "Product quality issue"},
			{"id": "569852", "name": "Sale/Distribution issue"},
			{"id": "681993", "name": "Tampering issue"},
			{"id": "705000", "name": "Other"},
		];

		$scope.lstNatureOfComplaint_Veterinary_Unknown_Complaint_categoryF= [
			{"id": "681993", "name": "Problème d'altération"},
			{"id": "681994", "name": "Problème d'autorisation de mise sur le marché/de notification"},
			{"id": "681995", "name": "Problème d'emballage"},
			{"id": "681996", "name": "Problème d'étiquetage"},
			{"id": "681983", "name": "Problème de pratique/processus de fabrication"},
			{"id": "542393", "name": "Problème de publicité"},
			{"id": "542395", "name": "Problème de qualité du produit"},
			{"id": "569852", "name": "Problème de vente/distribution"},
			{"id": "705000", "name": "Autre"},
		];
			



		/******************************************
		* Nature of Complaint Second DropDown List *
		******************************************/

		
		/* Drug Human/Animal - Referral 542393 : Advertising issue */
		$scope.lstNatureOfComplaint_Drug_542393_Referral= [
			{"id": "705002", "name": "Advertising suggests unapproved recommended use"},
			{"id": "682452", "name": "Direct To Consumer Advertising in accordance with the Terms of Market Authorization (Prescription Drug)"},
			{"id": "682451", "name": "Direct To Consumer Advertising outside the Terms of Market Authorization (Prescription Drug)"},
			{"id": "682453", "name": "Non Schedule A.1 claim outside the Terms of Market Authorization (except licensed prescription drug)"},
			{"id": "682450", "name": "Ongoing advertising non-compliance"},
			{"id": "682454", "name": "Schedule A.1 claim for all products except licensed prescription drug"},
			{"id": "682455", "name": "Use Of Health Canada/Government logos and branding/graphics"}
		];
			

		$scope.lstNatureOfComplaint_Drug_542393_ReferralF= [
			{"id": "682454", "name": "Allégation de l'annexe A.1 pour tous les produits, à l'exception des médicaments sur ordonnance homologués"},
			{"id": "682453", "name": "Allégation non visée à l'annexe A.1 en dehors des conditions d'autorisation de mise sur le marché (à l'exception des médicaments sur ordonnance autorisés)"},
			{"id": "705002", "name": "La publicité suggère une utilisation  recommandée non approuvée"},
			{"id": "682450", "name": "Non-conformité continue relié à la publicité"},
			{"id": "682452", "name": "Publicité directe au consommateur conformément aux conditions d'autorisation de mise en marché (médicament sur ordonnance)"},
			{"id": "682451", "name": "Publicité directe au consommateur en dehors des conditions d'autorisation de mise en marché (médicament sur ordonnance)"},
			{"id": "682455", "name": "Utilisation des logos ou de l'image de marque/des graphiques de Santé Canada/du gouvernement"},
		];

		
		/* Drug Human/Animal - Complaint 542393 : Advertising issue */


		$scope.lstNatureOfComplaint_Drug_542393_Complaint= [
			{"id": "705002", "name": "Advertising suggests unapproved recommended use"},
			{"id": "705001", "name": "Direct To Consumer Advertising (Prescription Drug)"},
			{"id": "682455", "name": "Use Of Health Canada/Government logos and branding/graphics"}
		];

		$scope.lstNatureOfComplaint_Drug_542393_ComplaintF= [
			{"id": "705002", "name": "La publicité suggère une utilisation  recommandée non approuvée"},
			{"id": "705001", "name": "Publicité directe aux consommateurs (médicaments sur ordonnance)"},
			{"id": "682455", "name": "Utilisation des logos ou de l'image de marque/des graphiques de Santé Canada/du gouvernement"}
		];


		
		/* Veterinary Health Products / Natural Health Product Referral 542393 : Advertising issue */
			
		$scope.lstNatureOfComplaint_HPC_542393_Referral= [
			{"id": "705002", "name": "Advertising suggests unapproved recommended use"},
			{"id": "682453", "name": "Non Schedule A.1 claim outside the Terms of Market Authorization (except licensed prescription drug)"},
			{"id": "682450", "name": "Ongoing advertising non-compliance"},
			{"id": "682454", "name": "Schedule A.1 claim for all products except licensed prescription drug"},
			{"id": "682455", "name": "Use Of Health Canada/Government logos and branding/graphics"}
		];
				
		$scope.lstNatureOfComplaint_HPC_542393_ReferralF= [
			{"id": "682454", "name": "Allégation de l'annexe A.1 pour tous les produits, à l'exception des médicaments sur ordonnance homologués"},
			{"id": "682453", "name": "Allégation non visée à l'annexe A.1 en dehors des conditions d'autorisation de mise sur le marché (à l'exception des médicaments sur ordonnance autorisés)"},
			{"id": "705002", "name": "La publicité suggère une utilisation  recommandée non approuvée"},
			{"id": "682450", "name": "Non-conformité continue relié à la publicité"},
			{"id": "682455", "name": "Utilisation des logos ou de l'image de marque/des graphiques de Santé Canada/du gouvernement"}
		];
			
		

		/* Veterinary Health Products / Natural Health Product / Unknown Compalint 542393 : Advertising issue */
			
		$scope.lstNatureOfComplaint_HPC_542393_Complaint= [
			{"id": "705002", "name": "Advertising suggests unapproved recommended use"},
			{"id": "682455", "name": "Use Of Health Canada/Government logos and branding/graphics"}
		];
				
		$scope.lstNatureOfComplaint_HPC_542393_ComplaintF= [
			{"id": "705002", "name": "La publicité suggère une utilisation  recommandée non approuvée"},
			{"id": "682455", "name": "Utilisation des logos ou de l'image de marque/des graphiques de Santé Canada/du gouvernement"},
		];				
				
			

		/* Drug Human/Animal - Referral 568853 : Drug Shortage Issue */

		$scope.lstNatureOfComplaint_Drug_568853_Referral= [
			{"id": "568854", "name": "Inaccurate Information"},
			{"id": "568855", "name": "Not Reported"},
			{"id": "682525", "name": "Not Updated"},
			{"id": "568856", "name": "Shortage Other"}
		];
		
		$scope.lstNatureOfComplaint_Drug_568853_ReferralF= [
			{"id": "568856", "name": "Autre pénurie"},
			{"id": "568855", "name": "Non déclarée"},
			{"id": "682525", "name": "Pas actualisée"},
			{"id": "568854", "name": "Renseignements inexacts"}
		];



		/* Drug Human/Animal - Referral 681990 : Establishment licence issue */
			
		$scope.lstNatureOfComplaint_Drug_681990= [
			{"id": "681990", "name": "Issue with company's establishment licence"}
		];
				
		$scope.lstNatureOfComplaint_Drug_681990F= [
			{"id": "681990", "name": "Problème avec la licence d'établissement de l'entreprise"}
		];
		

		/* Drug Human / Drug Animal / Natural Health Products / Veterinary Health Products - Referral 681996 : Labelling issue */
			
		$scope.lstNatureOfComplaint_HPC_681996_Referral= [
			{"id": "682118", "name": "Absence of DIN/NPN/DIN-HM"},
			{"id": "682117", "name": "Absence of information to allow for traceability (Lot#, Company contact information)"},
			{"id": "682114", "name": "Incorrect dose instruction (EN and/or FR)"},
			{"id": "682116", "name": "Label claim (not Schedule A.1) outside TMA (including on any inserts)"},
			{"id": "682125", "name": "Label mix-up"},
			{"id": "682123", "name": "Label only in FR or EN (includes label not in FR and EN)"},
			{"id": "682121", "name": "Label readability issue (e.g. issues with font, color, print etc)"},
			{"id": "682113", "name": "Missing risk statement (EN and/or FR)"},
			{"id": "682124", "name": "Other labelling issue"},
			{"id": "682122", "name": "Plain language labelling (PLL) issue"},
			{"id": "682112", "name": "Priority allergen not declared in label"},
			{"id": "682115", "name": "Schedule A.1 label claim (including on any inserts)"},
			{"id": "682119", "name": "Unlabelled active ingredient (Drug/Natural Health Product)"},
			{"id": "682120", "name": "Unlabelled excipient"}
		];

		$scope.lstNatureOfComplaint_HPC_681996_ReferralF= [
			{"id": "682117", "name": "Absence d’information permettant la traçabilité (lot, coordonnées de l'entreprise)"},
			{"id": "682118", "name": "Absence de DIN/NPN/DIN-HM"},
			{"id": "682113", "name": "Absence de l’énoncé des risques (en anglais ou en français)"},
			{"id": "682116", "name": "Allégation non visée à l’annexe A.1 à l’extérieur de l’ATMM (y compris sur la notice du produit)"},
			{"id": "682115", "name": "Allégation visée à l’annexe A.1 (y compris sur la notice du produit)"},
			{"id": "682112", "name": "Allergène prioritaire non déclaré sur l'étiquette"},
			{"id": "682124", "name": "Autre problème d'étiquetage"},
			{"id": "682123", "name": "Étiquette seulement en français ou en anglais (comprend l’étiquette qui n’est ni en français ni en anglais)"},
			{"id": "682120", "name": "Excipient non indiqué sur l'étiquette"},
			{"id": "682119", "name": "Ingrédient actif non indiqué sur l'étiquette  (médicament/produit de santé naturel)"},
			{"id": "682114", "name": "Instruction posologique incorrecte (en anglais ou en français)"},
			{"id": "682125", "name": "Mélange d’étiquettes"},
			{"id": "682122", "name": "Problème d'étiquetage en langage clair (ELC)"},
			{"id": "682121", "name": "Problème de lisibilité des étiquettes (par exemple, problèmes de police, de couleur, d'impression, etc.)"}
		];
		
		
		
			
				
		/* Drug Human / Drug Animal / Natural Health Products / Veterinary Health Products / Unknown - Complaint 681996 : Labelling issue */
			
		$scope.lstNatureOfComplaint_HPC_681996_Complaint= [
			{"id": "682118", "name": "Absence of DIN/NPN/DIN-HM"},
			{"id": "682117", "name": "Absence of information to allow for traceability (Lot#, Company contact information)"},
			{"id": "682114", "name": "Incorrect dose instruction (EN and/or FR)"},
			{"id": "682125", "name": "Label mix-up"},
			{"id": "682123", "name": "Label only in FR or EN (includes label not in FR and EN)"},
			{"id": "682121", "name": "Label readability issue (e.g. issues with font, color, print etc)"},
			{"id": "681996", "name": "Label suggests unapproved recommended use"},
			{"id": "682113", "name": "Missing risk statement (EN and/or FR)"},
			{"id": "682124", "name": "Other labelling issue"},
			{"id": "682112", "name": "Priority allergen not declared in label"}
		];
				
		$scope.lstNatureOfComplaint_HPC_681996_ComplaintF= [
			{"id": "682117", "name": "Absence d’information permettant la traçabilité (lot, coordonnées de l'entreprise)"},
			{"id": "682118", "name": "Absence de DIN/NPN/DIN-HM"},
			{"id": "682113", "name": "Absence de l’énoncé des risques (en anglais ou en français)"},
			{"id": "682112", "name": "Allergène prioritaire non déclaré sur l'étiquette"},
			{"id": "682124", "name": "Autre problème d'étiquetage"},
			{"id": "682123", "name": "Étiquette seulement en français ou en anglais (comprend l’étiquette qui n’est ni en français ni en anglais)"},
			{"id": "682114", "name": "Instruction posologique incorrecte (en anglais ou en français)"},
			{"id": "681996", "name": "L'étiquette suggère une utilisation recommendée non approuvée"},
			{"id": "682125", "name": "Mélange d’étiquettes"},
			{"id": "682121", "name": "Problème de lisibilité des étiquettes (par exemple, problèmes de police, de couleur, d'impression, etc.)"}
		];

				
				
			
		/* Drug Human / Drug Animal / Natural Health Products / Veterinary Health Products / Unknown - Referral/Complaint 681983 : Manufacturing practice/process issue */
				
		$scope.lstNatureOfComplaint_HPC_681938= [
			{"id": "681983", "name": "Issue with company's manufacturing practices/processes"}
		];
				
		$scope.lstNatureOfComplaint_HPC_681938F= [
			{"id": "681983", "name": "Problème lié aux pratiques/processus de fabrication de l'entreprise"}
		];




		/* Drug Human / Drug Animal - Referral 681994 : Market Authorization/Notification issue */
			
		$scope.lstNatureOfComplaint_Drug_681994_Referral= [
			{"id": "682128", "name": "Issue with DIN"},
			{"id": "682127", "name": "No market authorization for prescription drug"},
			{"id": "682126", "name": "Product not authorized/notified"}
		];

		$scope.lstNatureOfComplaint_Drug_681994_ReferralF= [
			{"id": "682126", "name": "Médicament en vente libre, produit de santé naturel ou produit de santé vétérinaire non autorisé/notifié"},
			{"id": "682127", "name": "Médicament sur ordonnance non autorisé"},
			{"id": "682128", "name": "Problème avec le DIN"}
		];




		/* Drug Human / Drug Animal - Complaint 681994 : Market Authorization/Notification issue */
			
		$scope.lstNatureOfComplaint_Drug_681994_Complaint= [
			{"id": "682127", "name": "No market authorization for prescription drug"},
			{"id": "682126", "name": "No market authorization/notification for over the counter drug, natural health product, or veterinary health product"}
		];
				
		$scope.lstNatureOfComplaint_Drug_681994_ComplaintF= [
			{"id": "682126", "name": "Médicament en vente libre, produit de santé naturel ou produit de santé vétérinaire non autorisé/notifié"},
			{"id": "682127", "name": "Médicament sur ordonnance non autorisé"}
		];

				
		/* Veterinary Health Products -Referral 681994 : Market Authorization/Notification issue */
			
		$scope.lstNatureOfComplaint_Veterinary_681994_Referral= [
			{"id": "682130", "name": "Issue with VHP notification"},
			{"id": "682126", "name": "Product not authorized/notified"}
		];
	
				
		$scope.lstNatureOfComplaint_Veterinary_681994_ReferralF= [
			{"id": "682126", "name": "Médicament en vente libre, produit de santé naturel ou produit de santé vétérinaire non autorisé/notifié"},
			{"id": "682130", "name": "Problème avec la notification du PSA"}
		];

		
		/* Natural Health Products - Referral 681994 : Market Authorization/Notification issue */
			
		$scope.lstNatureOfComplaint_Natural_681994_Referral= [
			{"id": "682129", "name": "Issue with NPN/DIN-HM"},
			{"id": "682126", "name": "Product not authorized/notified"}
		];
				
		$scope.lstNatureOfComplaint_Natural_681994_ReferralF= [
			{"id": "682126", "name": "Médicament en vente libre, produit de santé naturel ou produit de santé vétérinaire non autorisé/notifié"},
			{"id": "682129", "name": "Problème avec le NPN/DIN-HM"}
		];


				
		/* Veterinary Health Products / Natural Health Product / Unknown - Complaint 681994 : Market Authorization/Notification issue */
			
		$scope.lstNatureOfComplaint_Veterinary_Natural_Unknown_681994_Complaint= [
			{"id": "682126", "name": "Product not authorized/notified"}
		];
				
		$scope.lstNatureOfComplaint_Veterinary_Natural_Unknown_681994_ComplaintF= [
			{"id": "682126", "name": "Médicament en vente libre, produit de santé naturel ou produit de santé vétérinaire non autorisé/notifié"}
		];
		
				
		/* Drug Human / Drug Animal - Referral / Complaint 681992 : No establishment licence */
			
		$scope.lstNatureOfComplaint_Drug_681992= [
			{"id": "681992", "name": "Company does not have a valid establishment licence"}
		];
				
		$scope.lstNatureOfComplaint_Drug_681992F= [
			{"id": "681992", "name": "L'entreprise ne dispose pas d'une licence d'établissement valide"}
		];
		
		
		
		/* Natural Health Products - Referral 682497 : No site licence */
			
		$scope.lstNatureOfComplaint_Natural_682497= [
			{"id": "682497", "name": "Company does not have a valid site licence"}
		];

		$scope.lstNatureOfComplaint_Natural_682497F= [
			{"id": "682497", "name": "L'entreprise n'a pas une licence d'exploitation valide"}
		];
				



			
		/* Drug Human / Drug Animal - Referral / Complaint 681995 : Packaging issue */
			
		$scope.lstNatureOfComplaint_Drug_681995= [
			{"id": "682150", "name": "Absence of security seal (over the counter drug)"},
			{"id": "682152", "name": "Absent/Ineffective child resistant packaging"},
			{"id": "682149", "name": "Breach of sterility due to packaging issue"},
			{"id": "682154", "name": "Drug packaged in food/beverage packaging"},
			{"id": "682153", "name": "Incorrect quantity/volume in package"},
			{"id": "682155", "name": "Other packaging issue"}
		];


		$scope.lstNatureOfComplaint_Drug_681995F= [
			{"id": "682150", "name": "Absence de sceau de sécurité (médicament en vente libre)"},
			{"id": "682152", "name": "Absence ou inefficacité de l’emballage protège-enfants"},
			{"id": "682149", "name": "Atteinte à la stérilité due à un problème d'emballage"},
			{"id": "682155", "name": "Autre problème d'emballage"},
			{"id": "682154", "name": "Emballé dans des emballages pour aliments/boissons"},
			{"id": "682153", "name": "Quantité/volume incorrect dans l'emballage"}
		];
				

			
		/* Veterinary Health Products / Unknown -Referral / Complaint 681995 : Packaging issue */
			
		$scope.lstNatureOfComplaint_HPC_681995= [
			{"id": "682152", "name": "Absent/Ineffective child resistant packaging"},
			{"id": "682149", "name": "Breach of sterility due to packaging issue"},
			{"id": "682154", "name": "Drug packaged in food/beverage packaging"},
			{"id": "682153", "name": "Incorrect quantity/volume in package"},
			{"id": "682155", "name": "Other packaging issue"}
		];
				
		$scope.lstNatureOfComplaint_HPC_681995F= [
			{"id": "682152", "name": "Absence ou inefficacité de l’emballage protège-enfants"},
			{"id": "682149", "name": "Atteinte à la stérilité due à un problème d'emballage"},
			{"id": "682155", "name": "Autre problème d'emballage"},
			{"id": "682154", "name": "Emballé dans des emballages pour aliments/boissons"},
			{"id": "682153", "name": "Quantité/volume incorrect dans l'emballage"}
		];
				
		
		/* Natural Health Products - Referral / Complaint 681995 : Packaging issue */
			
		$scope.lstNatureOfComplaint_Natural_681995= [			
			{"id": "682151", "name": "Absence of security seal (natural health product)"},
			{"id": "682152", "name": "Absent/Ineffective child resistant packaging"},
			{"id": "682149", "name": "Breach of sterility due to packaging issue"},
			{"id": "682154", "name": "Drug packaged in food/beverage packaging"},
			{"id": "682153", "name": "Incorrect quantity/volume in package"},
			{"id": "682155", "name": "Other packaging issue"}
		];
				
		$scope.lstNatureOfComplaint_Natural_681995F= [			
			{"id": "682151", "name": "Absence de sceau de sécurité (produit de santé naturel)"},
			{"id": "682152", "name": "Absence ou inefficacité de l’emballage protège-enfants"},
			{"id": "682149", "name": "Atteinte à la stérilité due à un problème d'emballage"},
			{"id": "682155", "name": "Autre problème d'emballage"},
			{"id": "682154", "name": "Emballé dans des emballages pour aliments/boissons"},
			{"id": "682153", "name": "Quantité/volume incorrect dans l'emballage"}
		];
				

		/* Drug Human / Drug Animal - Referral 542395 : Product quality issue */
			
		$scope.lstNatureOfComplaint_Drug_542395_Referral= [
			{"id": "682482", "name": "Device malfunction in non-prescription (over the counter) drug, natural health product or notified veterinary product"},
			{"id": "682481", "name": "Device malfunction in prescription drug (e.g. defective pre-filled syringe, inhaler etc)"},
			{"id": "682471", "name": "Issue with method/validation procedures"},
			{"id": "682476", "name": "Lack of efficacy"},
			{"id": "682460", "name": "Liquid product contains particles"},
			{"id": "682480", "name": "Missing/chipped/broken tablet (over the counter drug and natural health product not in original packaging and/or not time-release)"},
			{"id": "682478", "name": "Missing/chipped/broken tablet (prescription drug in original packaging)"},
			{"id": "682479", "name": "Missing/chipped/broken tablet (time release over the counter drug in original packaging)"},
			{"id": "682469", "name": "Other product quality issue"},
			{"id": "682461", "name": "Product contains undeclared allergens"},
			{"id": "682457", "name": "Product contains undeclared drug(s)"},
			{"id": "542415", "name": "Product contains undeclared non-medicinal ingredient"},
			{"id": "542412", "name": "Product is contaminated (e.g. microbiological, chemical, foreign matter, heavy metal and others)"},
			{"id": "682465", "name": "Product is out of specification"},
			{"id": "682473", "name": "Product specifications and/or testing is absent or incomplete"},
			{"id": "682474", "name": "Product stored outside of acceptable temperature"},
			{"id": "682477", "name": "Product too effective"},
			{"id": "682483", "name": "Sampling non-responder"},
			{"id": "682458", "name": "Sterile product is contaminated (e.g. microbiological)"},
			{"id": "682475", "name": "Unusual product odour, taste, colour, size or other aspect"}
		];

		$scope.lstNatureOfComplaint_Drug_542395_ReferralF= [
			{"id": "682469", "name": "Autre problème de qualité du produit"},
			{"id": "682482", "name": "Dispositif défectueux avec un médicament en vente libre, un produit de santé naturel ou un produit de santé vétérinaire"},
			{"id": "682481", "name": "Dispositif défectueux avec un médicament sur ordonnance (par exemple, seringue préremplie, inhalateur défectueux, etc.)"},
			{"id": "682475", "name": "L'Odeur, goût, couleur, taille ou autres aspects inhabituels du produit"},
			{"id": "682461", "name": "Le produit contient des allergènes non déclarés"},
			{"id": "682457", "name": "Le produit contient des médicaments non déclarés"},
			{"id": "542415", "name": "Le produit contient un ingrédient non médicinal non déclaré"},
			{"id": "682473", "name": "Les spécifications et/ou les méthodes d'analyses du produit sont absents ou incomplets"},
			{"id": "682476", "name": "Manque d’efficacité"},
			{"id": "682479", "name": "Médicament en vente libre ébréché/brisé/manquant dans son emballage d'origine"},
			{"id": "682480", "name": "Médicament en vente libre, produit de santé naturel ou produit de santé vétérinaire ébréché, brisé ou manquant, qui n'est pas dans son emballage d'origine et/ou qui n'est pas à libération prolongée."},
			{"id": "682478", "name": "Médicament sur ordonnance ébréché/brisé/manquant dans l'emballage d'origine"},
			{"id": "682483", "name": "Non-répondants lors de l'échantillonage"},
			{"id": "682471", "name": "Problème avec la méthode ou les procédures de validation"},
			{"id": "682458", "name": "Produit  stérile  contaminé (par exemple microbiologique)"},
			{"id": "682474", "name": "Produit conservé en dehors de la température acceptable"},
			{"id": "542412", "name": "Produit contaminé (par exemple microbiologique, chimique, corps étranger, métaux lourds et autres)"},
			{"id": "682460", "name": "Produit en forme liquide contient des particules"},
			{"id": "682465", "name": "Produit non conforme aux spécifications"},
			{"id": "682477", "name": "Produit trop efficace"}
		];



				
		/* Drug Human / Drug Animal - Complaint 542395 : Product quality issue */
			
		$scope.lstNatureOfComplaint_Drug_542395_Complaint= [
			{"id": "682470", "name": "Deficiency in testing methods/validation procedures"},
			{"id": "682482", "name": "Device malfunction in non-prescription (over the counter) drug, natural health product or notified veterinary product"},
			{"id": "682481", "name": "Device malfunction in prescription drug (e.g. defective pre-filled syringe, inhaler etc)"},
			{"id": "682460", "name": "Liquid product contains particles"},
			{"id": "682480", "name": "Missing/chipped/broken tablet (over the counter drug and natural health product not in original packaging and/or not time-release)"},
			{"id": "682478", "name": "Missing/chipped/broken tablet (prescription drug in original packaging)"},
			{"id": "682479", "name": "Missing/chipped/broken tablet (time release over the counter drug in original packaging)"},
			{"id": "682469", "name": "Other product quality issue"},
			{"id": "682461", "name": "Product contains undeclared allergens"},
			{"id": "682457", "name": "Product contains undeclared drug(s)"},
			{"id": "542415", "name": "Product contains undeclared non-medicinal ingredient"},
			{"id": "542412", "name": "Product is contaminated (e.g. microbiological, chemical, foreign matter, heavy metal and others)"},
			{"id": "682465", "name": "Product is out of specification"},
			{"id": "682473", "name": "Product specifications and/or testing is absent or incomplete"},
			{"id": "682474", "name": "Product stored outside of acceptable temperature"},
			{"id": "682477", "name": "Product too effective"},
			{"id": "682458", "name": "Sterile product is contaminated (e.g. microbiological)"},
			{"id": "682475", "name": "Unusual product odour, taste, colour, size or other aspect"}
		];
				
		$scope.lstNatureOfComplaint_Drug_542395_ComplaintF= [
			{"id": "682469", "name": "Autre problème de qualité du produit"},
			{"id": "682470", "name": "Déficience dans la validation/ procédure de la méthode d’analyse"},
			{"id": "682482", "name": "Dispositif défectueux avec un médicament en vente libre, un produit de santé naturel ou un produit de santé vétérinaire"},
			{"id": "682481", "name": "Dispositif défectueux avec un médicament sur ordonnance (par exemple, seringue préremplie, inhalateur défectueux, etc.)"},
			{"id": "682475", "name": "L'Odeur, goût, couleur, taille ou autres aspects inhabituels du produit"},
			{"id": "682461", "name": "Le produit contient des allergènes non déclarés"},
			{"id": "682457", "name": "Le produit contient des médicaments non déclarés"},
			{"id": "542415", "name": "Le produit contient un ingrédient non médicinal non déclaré"},
			{"id": "682473", "name": "Les spécifications et/ou les méthodes d'analyses du produit sont absents ou incomplets"},
			{"id": "682479", "name": "Médicament en vente libre ébréché/brisé/manquant dans son emballage d'origine"},
			{"id": "682480", "name": "Médicament en vente libre, produit de santé naturel ou produit de santé vétérinaire ébréché, brisé ou manquant, qui n'est pas dans son emballage d'origine et/ou qui n'est pas à libération prolongée."},
			{"id": "682478", "name": "Médicament sur ordonnance ébréché/brisé/manquant dans l'emballage d'origine"},
			{"id": "682458", "name": "Produit  stérile  contaminé (par exemple microbiologique)"},
			{"id": "682474", "name": "Produit conservé en dehors de la température acceptable"},
			{"id": "542412", "name": "Produit contaminé (par exemple microbiologique, chimique, corps étranger, métaux lourds et autres)"},
			{"id": "682460", "name": "Produit en forme liquide contient des particules"},
			{"id": "682465", "name": "Produit non conforme aux spécifications"},
			{"id": "682477", "name": "Produit trop efficace"}
		];


				
		/* Veterinary Health Products / Natural Health Product - Referral 542395 : Product quality issue */
			
		$scope.lstNatureOfComplaint_HPC_542395_Referral= [
			{"id": "682482", "name": "Device malfunction in non-prescription (over the counter) drug, natural health product or notified veterinary product"},
			{"id": "682476", "name": "Lack of efficacy"},
			{"id": "682460", "name": "Liquid product contains particles"},
			{"id": "682480", "name": "Missing/chipped/broken tablet (over the counter drug and natural health product not in original packaging and/or not time-release)"},
			{"id": "682469", "name": "Other product quality issue"},
			{"id": "682461", "name": "Product contains undeclared allergens"},
			{"id": "682457", "name": "Product contains undeclared drug(s)"},
			{"id": "542415", "name": "Product contains undeclared non-medicinal ingredient"},
			{"id": "542412", "name": "Product is contaminated (e.g. microbiological, chemical, foreign matter, heavy metal and others)"},
			{"id": "682465", "name": "Product is out of specification"},
			{"id": "682473", "name": "Product specifications and/or testing is absent or incomplete"},
			{"id": "682474", "name": "Product stored outside of acceptable temperature"},
			{"id": "682477", "name": "Product too effective"},
			{"id": "682483", "name": "Sampling non-responder"},
			{"id": "682458", "name": "Sterile product is contaminated (e.g. microbiological)"},
			{"id": "682475", "name": "Unusual product odour, taste, colour, size or other aspect"}
		];
				
		$scope.lstNatureOfComplaint_HPC_542395_ReferralF= [
			{"id": "682469", "name": "Autre problème de qualité du produit"},
			{"id": "682482", "name": "Dispositif défectueux avec un médicament en vente libre, un produit de santé naturel ou un produit de santé vétérinaire"},
			{"id": "682475", "name": "L'Odeur, goût, couleur, taille ou autres aspects inhabituels du produit"},
			{"id": "682461", "name": "Le produit contient des allergènes non déclarés"},
			{"id": "682457", "name": "Le produit contient des médicaments non déclarés"},
			{"id": "542415", "name": "Le produit contient un ingrédient non médicinal non déclaré"},
			{"id": "682473", "name": "Les spécifications et/ou les méthodes d'analyses du produit sont absents ou incomplets"},
			{"id": "682476", "name": "Manque d’efficacité"},
			{"id": "682480", "name": "Médicament en vente libre, produit de santé naturel ou produit de santé vétérinaire ébréché, brisé ou manquant, qui n'est pas dans son emballage d'origine et/ou qui n'est pas à libération prolongée."},
			{"id": "682483", "name": "Non-répondants lors de l'échantillonage"},
			{"id": "682458", "name": "Produit  stérile  contaminé (par exemple microbiologique)"},
			{"id": "682474", "name": "Produit conservé en dehors de la température acceptable"},
			{"id": "542412", "name": "Produit contaminé (par exemple microbiologique, chimique, corps étranger, métaux lourds et autres)"},
			{"id": "682460", "name": "Produit en forme liquide contient des particules"},
			{"id": "682465", "name": "Produit non conforme aux spécifications"},
			{"id": "682477", "name": "Produit trop efficace"}
		];
				



				
		/* Veterinary Health Products / Natural Health Product / Unknown - Complaint 542395 : Product quality issue */
			
		$scope.lstNatureOfComplaint_HPC_542395_Complaint= [
			{"id": "682482", "name": "Device malfunction in non-prescription (over the counter) drug, natural health product or notified veterinary product"},
			{"id": "682460", "name": "Liquid product contains particles"},
			{"id": "682480", "name": "Missing/chipped/broken tablet (over the counter drug and natural health product not in original packaging and/or not time-release)"},
			{"id": "682469", "name": "Other product quality issue"},
			{"id": "682461", "name": "Product contains undeclared allergens"},
			{"id": "682457", "name": "Product contains undeclared drug(s)"},
			{"id": "542415", "name": "Product contains undeclared non-medicinal ingredient"},
			{"id": "542412", "name": "Product is contaminated (e.g. microbiological, chemical, foreign matter, heavy metal and others)"},
			{"id": "682465", "name": "Product is out of specification"},
			{"id": "682473", "name": "Product specifications and/or testing is absent or incomplete"},
			{"id": "682474", "name": "Product stored outside of acceptable temperature"},
			{"id": "682477", "name": "Product too effective"},
			{"id": "682458", "name": "Sterile product is contaminated (e.g. microbiological)"},
			{"id": "682475", "name": "Unusual product odour, taste, colour, size or other aspect"}
		];
				
		$scope.lstNatureOfComplaint_HPC_542395_ComplaintF= [
			{"id": "682469", "name": "Autre problème de qualité du produit"},
			{"id": "682482", "name": "Dispositif défectueux avec un médicament en vente libre, un produit de santé naturel ou un produit de santé vétérinaire"},
			{"id": "682475", "name": "L'Odeur, goût, couleur, taille ou autres aspects inhabituels du produit"},
			{"id": "682461", "name": "Le produit contient des allergènes non déclarés"},
			{"id": "682457", "name": "Le produit contient des médicaments non déclarés"},
			{"id": "542415", "name": "Le produit contient un ingrédient non médicinal non déclaré"},
			{"id": "682473", "name": "Les spécifications et/ou les méthodes d'analyses du produit sont absents ou incomplets"},
			{"id": "682480", "name": "Médicament en vente libre, produit de santé naturel ou produit de santé vétérinaire ébréché, brisé ou manquant, qui n'est pas dans son emballage d'origine et/ou qui n'est pas à libération prolongée."},
			{"id": "682458", "name": "Produit  stérile  contaminé (par exemple microbiologique)"},
			{"id": "682474", "name": "Produit conservé en dehors de la température acceptable"},
			{"id": "542412", "name": "Produit contaminé (par exemple microbiologique, chimique, corps étranger, métaux lourds et autres)"},
			{"id": "682460", "name": "Produit en forme liquide contient des particules"},
			{"id": "682465", "name": "Produit non conforme aux spécifications"},
			{"id": "682477", "name": "Produit trop efficace"}
		];
				


		/* Drug Human / Drug Animal - Referral 569852 : Sale/Distribution issue */
			
		$scope.lstNatureOfComplaint_Drug_569852_Referral= [
			{"id": "682484", "name": "Counterfeit product"},
			{"id": "569853", "name": "Distribution of samples (drug, natural health product or notified veterinary product)"},
			{"id": "682485", "name": "Falsified information (e.g. report/data manipulation , document falsification)"},
			{"id": "682486", "name": "Restricted ingredients (C.01.036(1) - C.01.040.1)"},
			{"id": "682495", "name": 'Sale of drug with DPD status "approved" or "dormant"'},
			{"id": "682494", "name": 'Sale of drug with DPD status "restricted access"'},
			{"id": "682487", "name": "Sale of expired product at retail (store or online)"},
			{"id": "682488", "name": "Sale of expired product by the manufacturer, distributor, supplier etc"},
			{"id": "682489", "name": "Sale of prescription drug without prescription"},
			{"id": "569852", "name": "Sale of recalled product"}
		];
				
		$scope.lstNatureOfComplaint_Drug_569852_ReferralF= [
			{"id": "569853", "name": "Distribution d'échantillons (médicament, produit de santé naturel ou produit vétérinaire déclaré)"},
			{"id": "682486", "name": "Ingrédient d’usage restreint (C.01.036(1) - C.01.040.1)"},
			{"id": "682484", "name": "Produit de Contrefaçon"},
			{"id": "682485", "name": "Renseignements falsifiés (par exemple, rapport/manipulation de données, falsification de documents)"},
			{"id": "682495", "name": "Vente de médicament ayant le statut  « approuvé » ou « dormant » dans BDPP"},
			{"id": "682494", "name": "Vente de médicament ayant statut   « accès restreint » dans BDPP"},
			{"id": "682489", "name": "Vente de médicaments sur ordonnance sans ordonnance"},
			{"id": "682487", "name": "Vente de produit périmé au détail (en magasin ou en ligne)"},
			{"id": "682488", "name": "Vente de produit périmé par le fabricant, distributeur, fournisseur, etc."},
			{"id": "569852", "name": "Vente du produit faisait l'objet d'un retrait"}
		];



		/* Drug Human / Drug Animal - Complaint 569852 : Sale/Distribution issue */
			
		$scope.lstNatureOfComplaint_Drug_569852_Complaint= [
			{"id": "682484", "name": "Counterfeit product"},
			{"id": "569853", "name": "Distribution of samples (drug, natural health product or notified veterinary product)"},
			{"id": "682485", "name": "Falsified information (e.g. report/data manipulation , document falsification)"},
			{"id": "682487", "name": "Sale of expired product at retail (store or online)"},
			{"id": "682488", "name": "Sale of expired product by the manufacturer, distributor, supplier etc"},
			{"id": "682489", "name": "Sale of prescription drug without prescription"},
			{"id": "569852", "name": "Sale of recalled product"}
		];
				
		$scope.lstNatureOfComplaint_Drug_569852_ComplaintF= [
			{"id": "569853", "name": "Distribution d'échantillons (médicament, produit de santé naturel ou produit vétérinaire déclaré)"},
			{"id": "682484", "name": "Produit de Contrefaçon"},
			{"id": "682485", "name": "Renseignements falsifiés (par exemple, rapport/manipulation de données, falsification de documents)"},
			{"id": "682489", "name": "Vente de médicaments sur ordonnance sans ordonnance"},
			{"id": "682487", "name": "Vente de produit périmé au détail (en magasin ou en ligne)"},
			{"id": "682488", "name": "Vente de produit périmé par le fabricant, distributeur, fournisseur, etc."},
			{"id": "569852", "name": "Vente du produit faisait l'objet d'un retrait"}
		];

				
		/* Natural Health Products - Referral 569852 : Sale/Distribution issue */
			
		$scope.lstNatureOfComplaint_Natural_569852_Referral= [
			{"id": "682484", "name": "Counterfeit product"},
			{"id": "569853", "name": "Distribution of samples (drug, natural health product or notified veterinary product)"},
			{"id": "682485", "name": "Falsified information (e.g. report/data manipulation , document falsification)"},
			{"id": "682486", "name": "Restricted ingredients (C.01.036(1) - C.01.040.1)"},
			{"id": "682487", "name": "Sale of expired product at retail (store or online)"},
			{"id": "682488", "name": "Sale of expired product by the manufacturer, distributor, supplier etc"},
			{"id": "682496", "name": 'Sale of Natural Health Product with LNHPD status "stop sale" or "suspended"'},	
			{"id": "569852", "name": "Sale of recalled product"}
		];

		$scope.lstNatureOfComplaint_Natural_569852_ReferralF= [
			{"id": "569853", "name": "Distribution d'échantillons (médicament, produit de santé naturel ou produit vétérinaire déclaré)"},
			{"id": "682486", "name": "Ingrédient d’usage restreint (C.01.036(1) - C.01.040.1)"},
			{"id": "682484", "name": "Produit de Contrefaçon"},
			{"id": "682485", "name": "Renseignements falsifiés (par exemple, rapport/manipulation de données, falsification de documents)"},
			{"id": "682496", "name": "Vente de produit de santé naturel ayant le statut « cessation de vente » ou « suspension » dans BDPSNH"},
			{"id": "682487", "name": "Vente de produit périmé au détail (en magasin ou en ligne)"},
			{"id": "682488", "name": "Vente de produit périmé par le fabricant, distributeur, fournisseur, etc."},
			{"id": "569852", "name": "Vente du produit faisait l'objet d'un retrait"}
		];
					

		/* Veterinary Health Products - Referral 569852 : Sale/Distribution issue */
			
		$scope.lstNatureOfComplaint_Veterinary_569852_Referral= [
			{"id": "682484", "name": "Counterfeit product"},
			{"id": "569853", "name": "Distribution of samples (drug, natural health product or notified veterinary product)"},
			{"id": "682485", "name": "Falsified information (e.g. report/data manipulation , document falsification)"},
			{"id": "682486", "name": "Restricted ingredients (C.01.036(1) - C.01.040.1)"},
			{"id": "682487", "name": "Sale of expired product at retail (store or online)"},
			{"id": "682488", "name": "Sale of expired product by the manufacturer, distributor, supplier etc"},
			{"id": "569852", "name": "Sale of recalled product"}
		];

		$scope.lstNatureOfComplaint_Veterinary_569852_ReferralF= [
			{"id": "569853", "name": "Distribution d'échantillons (médicament, produit de santé naturel ou produit vétérinaire déclaré)"},
			{"id": "682486", "name": "Ingrédient d’usage restreint (C.01.036(1) - C.01.040.1)"},
			{"id": "682484", "name": "Produit de Contrefaçon"},
			{"id": "682485", "name": "Renseignements falsifiés (par exemple, rapport/manipulation de données, falsification de documents)"},
			{"id": "682487", "name": "Vente de produit périmé au détail (en magasin ou en ligne)"},
			{"id": "682488", "name": "Vente de produit périmé par le fabricant, distributeur, fournisseur, etc."},
			{"id": "569852", "name": "Vente du produit faisait l'objet d'un retrait"}
		];

	
				
		/* Natural Health Products / Veterinary Health Products / Unknown - Complaint 569852 : Sale/Distribution issue */
			
		$scope.lstNatureOfComplaint_HPC_569852_Complaint= [
			{"id": "682484", "name": "Counterfeit product"},
			{"id": "569853", "name": "Distribution of samples (drug, natural health product or notified veterinary product)"},
			{"id": "682485", "name": "Falsified information (e.g. report/data manipulation , document falsification)"},
			{"id": "682487", "name": "Sale of expired product at retail (store or online)"},
			{"id": "682488", "name": "Sale of expired product by the manufacturer, distributor, supplier etc"},
			{"id": "569852", "name": "Sale of recalled product"}
		];

		$scope.lstNatureOfComplaint_HPC_569852_ComplaintF= [
			{"id": "569853", "name": "Distribution d'échantillons (médicament, produit de santé naturel ou produit vétérinaire déclaré)"},
			{"id": "682484", "name": "Produit de Contrefaçon"},
			{"id": "682485", "name": "Renseignements falsifiés (par exemple, rapport/manipulation de données, falsification de documents)"},
			{"id": "682487", "name": "Vente de produit périmé au détail (en magasin ou en ligne)"},
			{"id": "682488", "name": "Vente de produit périmé par le fabricant, distributeur, fournisseur, etc."},
			{"id": "569852", "name": "Vente du produit faisait l'objet d'un retrait"}
		];
							

		/* Natural Health Products - Referral / Complaint 681991 : Site licence issue */
			
		$scope.lstNatureOfComplaint_Natural_681991= [
			{"id": "681991", "name": "Issue with company's site licence"}
		];
				
		$scope.lstNatureOfComplaint_Natural_681991F= [
			{"id": "681991", "name": "Problème avec la licence  d'exploitation"}
		];
				

		/* Drug Human / Drug Animal /Natural Health Product / Veterinary Health Products / Unknown - Referral / Complaint 681993 : Tampering issue */
			
		$scope.lstNatureOfComplaint_HPC_681993= [
			{"id": "682513", "name": "Product has been tampered with"}
		];

		$scope.lstNatureOfComplaint_HPC_681993F= [
			{"id": "682513", "name": "Le produit a été altéré"}
		];

		//product type is biocide 741017
		$scope.lstNatureOfComplaint_741017= [
			{"id": "542393", "name": 'Advertising issue'},
			{"id": "568853", "name": 'Drug Shortage Issue'},
			{"id": "681996", "name": 'Labelling issue'},
			{"id": "681994", "name": 'Market Authorization/Notification issue'},
			{"id": "681995", "name": 'Packaging issue'},
			{"id": "542395", "name": "Product quality issue"},
			{"id": "569852", "name": 'Sale/Distribution issue'},
			{"id": "681993", "name": 'Tampering issue'}
		];
							
		$scope.lstNatureOfComplaint_741017F= [
			{"id": "681993", "name": "Problème d'adultération"},
			{"id": "681994", "name": "Problème d'autorisation de mise sur le marché/de notification"},
			{"id": "681995", "name": "Problème d'emballage"},
			{"id": "681996", "name": "Problème d'étiquetage"},
			{"id": "568853", "name": 'Problème de pénurie de médicaments'},
			{"id": "542393", "name": 'Problème de publicité'},
			{"id": "542395", "name": "Problème de qualité du produit"},
			{"id": "569852", "name": 'Problème de vente/distribution'}
		];

		//product type is biocide 741017, Product Quality 542395
		$scope.lstNatureOfComplaint_Referral_741017_542395 = [
			{"id": "682476", "name": "Lack of efficacy"},
			{"id": "682460", "name": "Liquid product contains particles"},
			{"id": "682469", "name": "Other product quality issue"},
			{"id": "682457", "name": "Product contains undeclared drug(s)"},
			{"id": "542412", "name": "Product is contaminated (e.g. microbiological, chemical, foreign matter, heavy metal and others)"},
			{"id": "682465", "name": "Product is out of specification"},
			{"id": "682473", "name": "Product specifications and/or testing is absent or incomplete"},
			{"id": "682477", "name": "Product too effective"},
			{"id": "682475", "name": "Unusual product odour, taste, colour, size or other aspect"}
		];

		$scope.lstNatureOfComplaint_Referral_741017_542395F = [
			{"id": "682469", "name": "Autre problème de qualité du produit"},
			{"id": "682457", "name": "Le produit contient des médicaments non déclarés"},
			{"id": "682473", "name": "Les spécifications et/ou les méthodes d'analyses du produit sont absents ou incomplets"},
			{"id": "682475", "name": "L'Odeur, goût, couleur, taille ou autres aspects inhabituels du produit"},
			{"id": "682476", "name": "Manque d’efficacité"},
			{"id": "542412", "name": "Produit contaminé (par exemple microbiologique, chimique, corps étranger, métaux lourds et autres)"},
			{"id": "682460", "name": "Produit en forme liquide contient des particules"},
			{"id": "682465", "name": "Produit non conforme aux spécifications"},
			{"id": "682477", "name": "Produit trop efficace"}
		];
		$scope.lstNatureOfComplaint_Complaint_741017_542395 = [
			{"id": "682470", "name": "Deficiency in testing methods/validation procedures"},
			{"id": "682460", "name": "Liquid product contains particles"},
			{"id": "682469", "name": "Other product quality issue"},
			{"id": "682457", "name": "Product contains undeclared drug(s)"},
			{"id": "542412", "name": "Product is contaminated (e.g. microbiological, chemical, foreign matter, heavy metal and others)"},
			{"id": "682465", "name": "Product is out of specification"},
			{"id": "682473", "name": "Product specifications and/or testing is absent or incomplete"},
			{"id": "682477", "name": "Product too effective"},
			{"id": "682475", "name": "Unusual product odour, taste, colour, size or other aspect"}
		];

		$scope.lstNatureOfComplaint_Complaint_741017_542395F = [
			{"id": "682469", "name": "Autre problème de qualité du produit"},
			{"id": "682470", "name": "Déficience dans la validation/ procédure de la méthode d’analyse"},
			{"id": "682457", "name": "Le produit contient des médicaments non déclarés"},
			{"id": "682473", "name": "Les spécifications et/ou les méthodes d'analyses du produit sont absents ou incomplets"},
			{"id": "682475", "name": "L'Odeur, goût, couleur, taille ou autres aspects inhabituels du produit"},
			{"id": "542412", "name": "Produit contaminé (par exemple microbiologique, chimique, corps étranger, métaux lourds et autres)"},
			{"id": "682460", "name": "Produit en forme liquide contient des particules"},
			{"id": "682465", "name": "Produit non conforme aux spécifications"},
			{"id": "682477", "name": "Produit trop efficace"}
		];

		//product type is biocide 741017, Product Quality 569852
		$scope.lstNatureOfComplaint_Referral_741017_569852 = [
			{"id": "682484", "name": "Counterfeit product"},
			{"id": "569853", "name": "Distribution of samples (drug, natural health product, notified veterinary product or biocide)"},
			{"id": "682485", "name": "Falsified information (e.g. report/data manipulation , document falsification)"},
			{"id": "741007", "name": 'Sale of Biocide with "Suspended" or "Revoked" status'},
			{"id": "682487", "name": "Sale of expired product at retail (store or online)"},
			{"id": "682488", "name": "Sale of expired product by the manufacturer, distributor, supplier etc"},
			{"id": "569852", "name": "Sale of recalled product"}
		];
    
		$scope.lstNatureOfComplaint_Referral_741017_569852F = [
			{"id": "569853", "name": "Distribution d'échantillons (médicament, produit de santé naturel, produit vétérinaire déclaré ou biocide)"},
			{"id": "682484", "name": "Produit de Contrefaçon"},
			{"id": "682485", "name": "Renseignements falsifiés (par exemple, rapport/manipulation de données, falsification de documents)"},
			{"id": "741007", "name": "Vente de biocide ayant status « suspension » ou « révoqué »"},
			{"id": "569852", "name": "Vente du produit faisait l'objet d'un retrait"},
			{"id": "682487", "name": "Vente de produit périmé au détail (en magasin ou en ligne)"},
			{"id": "682488", "name": "Vente de produit périmé par le fabricant, distributeur, fournisseur, etc."}
		];
		
		//product type is biocide 741017, Product Quality 681993
		$scope.lstNatureOfComplaint_Referral_741017_681993 = [
			{"id": "682513", "name": "Product has been tampered with"}
		];
		$scope.lstNatureOfComplaint_Referral_741017_681993F = [
			{"id": "682513", "name": "Le produit a été altéré"}
		];

		//product type is biocide 741017, Product Quality 681994
		$scope.lstNatureOfComplaint_Referral_741017_681994 = [
			{"id": "741008", "name": "Issue with BIN"},
			{"id": "682126", "name": "Product not authorized/notified"}
		];
		$scope.lstNatureOfComplaint_Referral_741017_681994F = [
			{"id": "682126", "name": "Médicament en vente libre, produit de santé naturel ou produit de santé vétérinaire non autorisé/notifié"},
			{"id": "741008", "name": "Problème avec le BIN"}
		];
		//product type is biocide 741017, Product Quality 681994
		$scope.lstNatureOfComplaint_Complaint_741017_681994 = [
			{"id": "705000", "name": "Other"},
			{"id": "682126", "name": "Product not authorized/notified"}
		];
		$scope.lstNatureOfComplaint_Complaint_741017_681994F = [
			{"id": "705000", "name": "Autre"},
			{"id": "682126", "name": "Médicament en vente libre, produit de santé naturel ou produit de santé vétérinaire non autorisé/notifié"}
		];
		
		//product type is biocide 741017, Product Quality 681995
		$scope.lstNatureOfComplaint_Referral_741017_681995 = [
			{"id": "682149", "name": "Breach of sterility due to packaging issue"},
			{"id": "682154", "name": "Drug packaged in food/beverage packaging"},
			{"id": "682153", "name": "Incorrect quantity/volume in package"},
			{"id": "682155", "name": "Other packaging issue"}
		];
		$scope.lstNatureOfComplaint_Referral_741017_681995F = [
			{"id": "682149", "name": "Atteinte à la stérilité due à un problème d'emballage"},
			{"id": "682155", "name": "Autre problème d'emballage"},
			{"id": "682154", "name": "Emballé dans des emballages pour aliments/boissons"},
			{"id": "682153", "name": "Quantité/volume incorrect dans l'emballage"}
		];
		//product type is biocide 741017, Product Quality 681996
		$scope.lstNatureOfComplaint_Referral_741017_681996 = [
			{"id": "682118", "name": "Absence of DIN/NPN/DIN-HM/BIN"},
			{"id": "682117", "name": "Absence of information to allow for traceability (Lot#, Company contact information)"},
			{"id": "682114", "name": "Incorrect dose instruction (EN and/or FR)"},
			{"id": "682116", "name": "Label claim (not Schedule A.1) outside TMA (including on any inserts)"},
			{"id": "682122", "name": "Plain language labelling (PLL) issue"},
			{"id": "682125", "name": "Label mix-up"},
			{"id": "682123", "name": "Label only in FR or EN (includes label not in FR and EN)"},
			{"id": "682121", "name": "Label readability issue (e.g. issues with font, color, print etc)"},
			{"id": "682113", "name": "Missing risk statement (EN and/or FR)"},
			{"id": "682124", "name": "Other labelling issue"},
			{"id": "682112", "name": "Priority allergen not declared in label"},
			{"id": "682115", "name": "Schedule A.1 label claim (including on any inserts)"},
			{"id": "682119", "name": "Unlabelled active ingredient (Drug/Natural Health Product/Biocide)"},
			{"id": "682120", "name": "Unlabelled excipient"}
		];
		$scope.lstNatureOfComplaint_Referral_741017_681996F = [
			{"id": "682117", "name": "Absence d’information permettant la traçabilité (lot, coordonnées de l'entreprise)"},
			{"id": "682118", "name": "Absence de DIN/NPN/DIN-HM/BIN"},
			{"id": "682113", "name": "Absence de l’énoncé des risques (en anglais ou en français)"},
			{"id": "682112", "name": "Allergène prioritaire non déclaré sur l'étiquette"},
			{"id": "682116", "name": "Allégation non visée à l’annexe A.1 à l’extérieur de l’ATMM (y compris sur la notice du produit)"},
			{"id": "682115", "name": "Allégation visée à l’annexe A.1 (y compris sur la notice du produit)"},
			{"id": "682124", "name": "Autre problème d'étiquetage"},
			{"id": "682123", "name": "Étiquette seulement en français ou en anglais (comprend l’étiquette qui n’est ni en français ni en anglais)"},
			{"id": "682120", "name": "Excipient non indiqué sur l'étiquette"},
			{"id": "682119", "name": "Ingrédient actif non indiqué sur l'étiquette  (médicament/produit de santé naturel/biocide)"},
			{"id": "682114", "name": "Instruction posologique incorrecte (en anglais ou en français)"},
			{"id": "682125", "name": "Mélange d’étiquettes"},
			{"id": "682122", "name": "Problème d'étiquetage en langage clair (ELC)"},
			{"id": "682121", "name": "Problème de lisibilité des étiquettes (par exemple, problèmes de police, de couleur, d'impression, etc.)"}
		];

		$scope.lstNatureOfComplaint_Complaint_741017_681996 = [
			{"id": "682118", "name": "Absence of DIN/NPN/DIN-HM/BIN"},
			{"id": "682117", "name": "Absence of information to allow for traceability (Lot#, Company contact information)"},
			{"id": "682114", "name": "Incorrect dose instruction (EN and/or FR)"},
			{"id": "682125", "name": "Label mix-up"},
			{"id": "682123", "name": "Label only in FR or EN (includes label not in FR and EN)"},
			{"id": "682121", "name": "Label readability issue (e.g. issues with font, color, print etc)"},
			{"id": "681996", "name": "Label suggests unapproved recommended use"},
			{"id": "682113", "name": "Missing risk statement (EN and/or FR)"},
			{"id": "682112", "name": "Priority allergen not declared in label"},
			{"id": "682124", "name": "Other labelling issue"}
		];
		$scope.lstNatureOfComplaint_Complaint_741017_681996F = [
			{"id": "682113", "name": "Absence de l’énoncé des risques (en anglais ou en français)"},
			{"id": "682117", "name": "Absence d’information permettant la traçabilité (lot, coordonnées de l'entreprise)"},
			{"id": "682118", "name": "Absence de DIN/NPN/DIN-HM/BIN"},
			{"id": "682112", "name": "Allergène prioritaire non déclaré sur l'étiquette"},
			{"id": "682124", "name": "Autre problème d'étiquetage"},
			{"id": "682123", "name": "Étiquette seulement en français ou en anglais (comprend l’étiquette qui n’est ni en français ni en anglais)"},
			{"id": "682114", "name": "Instruction posologique incorrecte (en anglais ou en français)"},
			{"id": "681996", "name": "L'étiquette suggère une utilisation recommendée non approuvée"},
			{"id": "682125", "name": "Mélange d’étiquettes"},
			{"id": "682121", "name": "Problème de lisibilité des étiquettes (par exemple, problèmes de police, de couleur, d'impression, etc.)"}
		];

		//product type is biocide 741017, Product Quality 542393
		$scope.lstNatureOfComplaint_Referral_741017_542393 = [
			{"id": "542393", "name": "Advertising suggests unapproved recommended use"},
			{"id": "682453", "name": "Non Schedule A.1 claim outside the Terms of Market Authorization (except licensed prescription drug)"},
			{"id": "682450", "name": "Ongoing advertising non-compliance"},
			{"id": "682454", "name": "Schedule A.1 claim for all products except licensed prescription drug"},
			{"id": "682455", "name": "Use Of Health Canada/Government logos and branding/graphics"}
		];	
		$scope.lstNatureOfComplaint_Referral_741017_542393F = [
			{"id": "682454", "name": "Allégation de l'annexe A.1 pour tous les produits, à l'exception des médicaments sur ordonnance homologués"},
			{"id": "682453", "name": "Allégation non visée à l'annexe A.1 en dehors des conditions d'autorisation de mise sur le marché (à l'exception des médicaments sur ordonnance autorisés)"},
			{"id": "542393", "name": "La publicité suggère une utilisation  recommandée non approuvée"},
			{"id": "682450", "name": "Non-conformité continue relié à la publicité"},
			{"id": "682455", "name": "Utilisation des logos ou de l'image de marque/des graphiques de Santé Canada/du gouvernement"}
		];

		$scope.lstNatureOfComplaint_Complaint_741017_542393 = [
			{"id": "542393", "name": "Advertising suggests unapproved recommended use"},
			{"id": "682455", "name": "Use Of Health Canada/Government logos and branding/graphics"}
		];	
		$scope.lstNatureOfComplaint_Complaint_741017_542393F = [
			{"id": "542393", "name": "La publicité suggère une utilisation  recommandée non approuvée"},
			{"id": "682455", "name": "Utilisation des logos ou de l'image de marque/des graphiques de Santé Canada/du gouvernement"}
		];
		//product type is biocide 741017, Product Quality 568853
		$scope.lstNatureOfComplaint_Referral_741017_568853 = [
			{"id": "568854", "name": "Inaccurate Information"},
			{"id": "568855", "name": "Not Reported"},
			{"id": "682525", "name": "Not Updated"},
			{"id": "568856", "name": "Shortage Other"}
		];
		$scope.lstNatureOfComplaint_Referral_741017_568853F = [
			{"id": "568854", "name": "Renseignements inexacts"},
			{"id": "568855", "name": "Non déclarée"},
			{"id": "682525", "name": "Pas actualisée"},
			{"id": "568856", "name": "Autre pénurie"}
		];

		$scope.lstProductType= [     
	        {"id": "543759", "name": "Blood and Blood Components"},  
			{"id": "741017", "name": "Biocide"},
	        {"id": "543760", "name": "Cells, Tissues and Organs"},
	        {"id": "541051", "name": "Clinical Trial Health Product"},
	        {"id": "536068", "name": "Drugs (Animal use)"},
	        {"id": "536066", "name": "Drugs (Human use including biologics and radiopharmaceuticals)"},        
	        {"id": "536067", "name": "Natural Health Products"},
	        {"id": "600852", "name": "Veterinary Health Product"},
	        {"id": "548762", "name": "Unknown"}
	     ];
                                                                          
     $scope.lstProductTypeF= [
        {"id": "543759", "name": "Sang et les composants sanguins"},     
		{"id": "741017", "name": "Biocide"},
	    {"id": "543760", "name": "Cellules, tissus et organes"},
	    {"id": "541051", "name": "Étude d'essais cliniques pour les produits de santé"},	     
        {"id": "536068", "name": "Médicaments (à usage animal)"},
        {"id": "536066", "name": "Médicaments (à usage humain incluant les produits biologiques et radiopharmaceutiques)"},
        {"id": "536067", "name": "Produits de santé naturels"},
		{"id": "600852", "name": "Produit de Santé animale"},
        {"id": "548762", "name": "Inconnu"}
     ];  
     
     $scope.lstLevelHarm= [
        {"id": "1501", "name": "Yes"},                
        {"id": "1502", "name": "No"},
        {"id": "1503", "name": "Unknown"}
     ];

     $scope.lstLevelHarmF= [
        {"id": "1501", "name": "Oui"},                
        {"id": "1502", "name": "Non"},
        {"id": "1503", "name": "Inconnu"}
     ];    

	$scope.lstHarmReported= [
        {"id": "1501", "name": "Yes"},                
        {"id": "1502", "name": "No"},
        {"id": "1503", "name": "Unknown"}
     ];

     $scope.lstHarmReportedF= [
        {"id": "1501", "name": "Oui"},                
        {"id": "1502", "name": "Non"},
        {"id": "1503", "name": "Inconnu"}
     ];            
 
	$scope.lstAuthorizedProduct= [
        {"id": "1501", "name": "Yes"},                
        {"id": "1502", "name": "No"},
        {"id": "1503", "name": "Unknown"}
     ];

     $scope.lstAuthorizedProductF= [
        {"id": "1501", "name": "Oui"},                
        {"id": "1502", "name": "Non"},
        {"id": "1503", "name": "Inconnu"}
     ];     

     $scope.lstAvailableEvaluation= [
        {"id": "1501", "name": "Yes"},
        {"id": "1502", "name": "No"},
		{"id": "1503", "name": "Unknown"}
     ]; 
                                                                                                                       
     $scope.lstAvailableEvaluationF= [
        {"id": "1501", "name": "Oui"},
        {"id": "1502", "name": "Non"},
		{"id": "1503", "name": "Inconnu"}
     ];

	$scope.lstManufacturerProductInfo= [
        {"id": "1501", "name": "Yes"},
        {"id": "1502", "name": "No"},
     ];

	$scope.lstManufacturerProductInfoF= [
        {"id": "1501", "name": "Oui"},
        {"id": "1502", "name": "Non"},
     ];     

	$scope.lstPurchaseSameLocationManufacturer= [
        {"id": "1501", "name": "Yes"},                
        {"id": "1502", "name": "No"},
        {"id": "1503", "name": "Unknown"}
     ];   

	$scope.lstPurchaseSameLocationManufacturerF= [
        {"id": "1501", "name": "Oui"},                
        {"id": "1502", "name": "Non"},
        {"id": "1503", "name": "Inconnu"}
     ];             

	$scope.lstPurchaseSameLocationPreviousProduct= [
        {"id": "1501", "name": "Yes"},                
        {"id": "1502", "name": "No"},
     ];   

	$scope.lstPurchaseSameLocationPreviousProductF= [
        {"id": "1501", "name": "Oui"},                
        {"id": "1502", "name": "Non"},
     ];  

     $scope.lstDocumentTypes= [
        {"id": "542564", "name": "Image - Product Label"},
        {"id": "548669", "name": "Lab Analysis"},
        {"id": "52020", "name": "Product Advertisement"},    
        {"id": "52089", "name": "Other Documents"}
     ];
                          
     $scope.lstDocumentTypesF= [
        {"id": "548669", "name": "Analyse de laboratoire"},
        {"id": "542564", "name": "Image - Étiquette du produit"},        
        {"id": "52020", "name": "Publicité sur le produit"},
        {"id": "52089", "name": "Autres documents"}
     ];     
    
     $scope.lstReleaseInfo= [
        {"id": "1501", "name": "Yes"},
        {"id": "1502", "name": "No"}
     ]; 
                        
     $scope.lstReleaseInfoF= [
        {"id": "1501", "name": "Oui"},
        {"id": "1502", "name": "Non"}
     ];       
         
     $scope.lstIncidentReportedManufacturer= [
        {"id": "1501", "name": "Yes"},
        {"id": "1502", "name": "No"}
     ]; 
                                                                           
     $scope.lstIncidentReportedManufacturerF= [
        {"id": "1501", "name": "Oui"},
        {"id": "1502", "name": "Non"}
     ]; 
     
     $scope.lstIncidentReportedOrganization= [
        {"id": "1501", "name": "Yes"},
        {"id": "1502", "name": "No"}
     ]; 
                                      
     $scope.lstIncidentReportedOrganizationF= [
        {"id": "1501", "name": "Oui"},
        {"id": "1502", "name": "Non"}
     ]; 
     
   //START OF SUBMISSION AND FORM AND SUBMITTER
 	$scope.submission={};
 	$scope.form={};
 	$scope.report = {};
 	$scope.submitter={};
 	$scope.incident={};
    // Set the default value to the submitter contact context consumer.
	$scope.submitter.lkpContactContextId = $scope.lstReporterTypes[0].id;
	$scope.submission.lkpCaseSubtypeId = "545593";	
 		
 	//END OF SUBMISSION AND FORM AND SUBMITTER    
     
     // CONFIRM BOX MESSAGES
 	$scope.deleteDeviceMsg="Product";
 	$scope.deleteDeviceMultiSubSectionMsg="Product ;Organization(s)";
  
 	$scope.deleteDeviceMsgF="produit";	
 	$scope.deleteDeviceMultiSubSectionMsgF="le produit ; entreprise(s)";
 	//END OF CONFIRM BOX MESSAGES
    //----------------------------END OF LIST------------------------------------------------------------------------------
    
	
		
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
       
    //----------------------------START OF DEVICES/PRODUCTS---------------------------------------------------------------------------    
    // Start: handle adding/removing device/products.
    $scope.devices = {};
    
    //$scope.devices.device = [{}];
    $scope.devices.device = [{'manufacturer':{"lkpContactContextId":"51751"},'retailer':{"lkpContactContextId":"51747"}}];
    $scope.addDevice = function () {
    	$scope.devices.device.push({'manufacturer':{"lkpContactContextId":"51751"},'retailer':{"lkpContactContextId":"51747"}});
    };    

	$scope.hasManufacturer = function(eleValue, index) {
		if (eleValue != 1501){
			$scope.devices.device[index].manufacturer = {};	
		}
	};

	$scope.hasProductAvailablePurchaseInfo = function(eleValue, index) {
		if (eleValue != 1501){
			$scope.devices.device[index].productSameManufacturerPurchaseLocation = '';
			$scope.devices.device[index].retailer = {};	
		}
	};

	$scope.sameManufacturerQuestion = function(event, index){
		if (event == 1501 && index > 0){
			var previousManufacturer = $scope.devices.device[index - 1].manufacturer;
			$scope.devices.device[index].manufacturer = angular.copy(previousManufacturer);

		}else if(event == 1502){
			delete $scope.devices.device[index].manufacturer;
		}
	};

	$scope.samePurchaseLocationAsManufacturer = function(event, index){
		if (event == 1501){
			var manufacturerInfo = $scope.devices.device[index].manufacturer;
			$scope.devices.device[index].retailer = angular.copy(manufacturerInfo);
		}else if(event == 1502 || event == 1503){
			delete $scope.devices.device[index].retailer;
		}
	};

	$scope.samePurchaseLocationAsPreviousProduct = function(event, index){
		if (event == 1501){
			var previousRetailer = $scope.devices.device[index - 1].retailer;
			$scope.devices.device[index].retailer = angular.copy(previousRetailer);
		}else if(event == 1502){
			delete $scope.devices.device[index].retailer;
		}
	};
         
    $scope.deleteDevice = function (index) {
    	$scope.devices.device.splice(index, 1);
    	
    	var currentSize = $scope.devices.device.length;
      	
      	// Set focus to the first element of the next device/product block.
      	// If there is no next block, set focus on the "Add Product" button.
      	if (index == currentSize) {
      		angular.element("#device_addDevice").focus();
      	} else {
      		$timeout(function () {
      			var reportTypeId= $scope.report.lkpReportTypeId;
	   	      	if (reportTypeId == "52386") {
	   	      		angular.element("#device_assignCaseNo_" + index).focus();
	   	      	} 
			});
      	}
    };     
    
    $scope.$on('ngRepeatFinishedDevices', function(event, args) {
    	$("input[type=date]").trigger("wb-init.wb-date");
    	
    	var language = $("html").attr("lang");
    	var errorMessage;
    	if (language == "fr") {
    		errorMessage = "Mauvais format pour ce champ. Utilisez ce format: ex. 2014-000001.";
		}
		else {
			errorMessage = "Wrong format for this field. Use this format: ex. 2014-000001.";
		}
    	
    	// Set focus on the first element of the newly added device/product block.
    	// Note: args[0] is the current index ng repeat (device/product).
    	
    	// Note if there is only one device/product block, don't set focus on its first element
    	// because this block is not added by the "Add" button.
    	if (args[0] != 0) {
    		var reportTypeId= $scope.report.lkpReportTypeId;
    		if (reportTypeId == "52386") {
	      		angular.element("#device_assignCaseNo_" + args[0]).focus();
	      	} 
    		
    		validateDeviceCaseNumber(args[0], errorMessage);
       		if(!$scope.isAutoFill)
    		{
    			var language = $( "html" ).attr("lang");
    			validateEmail('emailValidation', language);
    		}
    	}
    });
    
    //----------------------------START RETAILER---------------------------------------------------------------------------
    $scope.devices.device.retailer = {};
    //----------------------------END OF RETAILER-----------------------------------------------------------------------
     
    //----------------------------START MANUFACTURER---------------------------------------------------------------------------
    $scope.devices.device.manufacturer = {};
    //----------------------------END OF MANUFACTURERS-----------------------------------------------------------------------
     
    //----------------------------END OF DEVICES/PRODUCTS---------------------------------------------------------------------------
    
	    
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
 	$scope.resetCountryRelatedFieldsNgRepeatSection= function (sectionLst,index,parentIndex, fieldsToEmpty) {
 		commonCtrlMethods.resetCountryRelatedFieldsNgRepeatSection(sectionLst,$scope,index,parentIndex,fieldsToEmpty);
    };
    $scope.populateObjectPropertyNgRepeatSection = function (sectionLst,index,parentIndex,fieldsToPopulate,fieldValueToAdd) { 
     	commonCtrlMethods.populateObjectPropertyNgRepeatSection(sectionLst,$scope,index,parentIndex,fieldsToPopulate,fieldValueToAdd);
    };   
    $scope.copyText = function (val, nm) {
    	commonCtrlMethods.copyText(val, nm);    	
    };
	$scope.showNatureComplaintChild = true;
	$scope.resetAllNatureOfComplaint = function(){
		if($scope.incident){
			$scope.incident.lkpNatureOfComplaintParentId = "";
			$scope.incident.lkpNatureOfComplaintId = "";
		}
		//submission.lkpCaseTypeId==543759 || submission.lkpCaseTypeId==543760 || submission.lkpCaseTypeId==541051
		if($scope.submission.lkpCaseTypeId == null ||$scope.submission.lkpCaseTypeId == '541051' || $scope.submission.lkpCaseTypeId=='543759' || $scope.submission.lkpCaseTypeId=='543760'){
		} else {
			$scope.showNatureComplaintChild = false;
		}
	};
	$scope.resetNatureOfComplaintSecondDropdown = function(){
		if($scope.incident){
			$scope.incident.lkpNatureOfComplaintId = "";
		}
		$scope.showNatureComplaintChild = true;
		if($scope.incident.lkpNatureOfComplaintParentId == undefined || $scope.incident.lkpNatureOfComplaintParentId ==''){
			$scope.showNatureComplaintChild = false;
		}
	};

    $scope.isSaleInCanada = function(){
		var result = false;
		$scope.devices.device.forEach(function(device, index){
			if(device.isProductAuthorized == '1501'){
				result = true;
			}
		});
		return result;
	}
 	//----------------------------END OF CALLING COMMON FUNCTIONS---------------------------------------------------------------------------
    
       //----------------------------START OF IMPORT/EXPORT FUNCTIONS---------------------------------------------------------------------------

    $scope.exportSections = ['form',
                     	     'report',
                    	     'submission',
                    	     'submitter',         	     
                    	     'incident', 
                    	     'devices',                    	     
                    	     'documents'];

    $scope.exportExclusions = [{'section': 'submitter', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name':'lstState'},{'name': 'region'}]},
                               {'section': 'report', 'fields': [{'name': 'caseNo'}]},
                               {'section': 'incident', 'fields': [{'name': 'lktProductQualityTypeId'}]},
                               {'section': 'devices.device', 'fields': [{'name': 'assignCaseNo'}]},
                               {'section': 'devices.device.retailer', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name': 'lstState'}, {'name': 'region'}]}, 
                               {'section': 'devices.device.manufacturer', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name': 'lstState'}, {'name': 'region'}]}, 
                               {'section': 'form', 'fields': [{'name': 'instructions'}, {'name': 'assignCaseNo'}, {'name': 'submissionNo'}, {'name': 'formEnvironment'}]},
                               {'section': 'documents.document', 'fields': [{'name': 'fileDataUrl'},{'name':'fileSize'}]}];
     
    $scope.nameSpace="http://www.hc-sc.gc.ca/schema/MD-IM-0005.08";

    $scope.formDataChange = function() {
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
    $scope.saveHiddenFieldValues = function() {
    	var formIdentifier="";   
    	var instructions="";
    	var language = $("html").attr("lang");
     	var languageId;     	 	
     	if (language == "en") { 
     		languageId = 512051;
     		formIdentifier="MD-IM-0005.08";
     		instructions = "To View this form please visit https://healthycanadians.gc.ca/apps/radar/MD-IM-0005.08.html and go to the final section to load the form.";
  	 	} else {  
     		languageId = 512052;
     		formIdentifier="MD-IM-0006.08";
     		instructions = "Pour consulter ce formulaire, veuillez visiter https://canadiensensante.gc.ca/apps/radar/MD-IM-0006.08.html et allez à la dernière section pour charger le formulaire.";
  	 	}
     	$scope.form.instructions=instructions;
	    $scope.form.formIdentifier=formIdentifier;
	   	$scope.form.formLang=languageId;
	   	$scope.submission.prgrmId=3;
	   	$scope.submission.subjectDefId=1;
	   	$scope.submission.lkpSubmissionTypeId=1538;
	   	$scope.report.lkpPurposeId=545629;
	   	$scope.report.lkpReportTypeId=52386;
    }

    $scope.importFormData = function() {     	
     	commonCtrlMethods.formDataImport($scope); 
		delete $scope.report['caseNo'];      
    };
     
    $scope.exportModel = function () {
    	$scope.saveHiddenFieldValues();
		var xmlDoc = commonCtrlMethods.submitFormData($scope.exportSections, $scope.exportExclusions, $scope.nameSpace, $scope, $http);
    };
    
    $scope.submitForm = function() {
   	 	$("#hcform").data("validator").settings.submitHandler = function () {
   	 		$scope.exportModel();
   	 	};
    };
    //----------------------------END OF IMPORT/EXPORT FUNCTIONS---------------------------------------------------------------------------
}]);



// JQuery validation function.
// Validate the case number: must be mandatory if the report type is "Update", and must be in the format of 
// YYYY-xxxxxx, ex. 2014-000001.
function validateDeviceCaseNumber(index, errorMessage) {
	$.validator.addMethod("caseNoRegex", function(value, element, regexpr) {
	    return this.optional(element) || regexpr.test(value);
	}, errorMessage);
	
	$("#device_caseNo_" + index).each(function () {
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
};