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
	    				if(scope.submission.lkpCaseTypeId=="543759")
	    				{
	    					scope.submission.lkpCaseSubtypeId="543762";
	    				}
	    				else if(scope.submission.lkpCaseTypeId=="543760")
	    				{
	    					scope.submission.lkpCaseSubtypeId="543787";
	    				}
	    				else if(scope.submission.lkpCaseTypeId=="541051")
	    				{
	    					scope.submission.lkpCaseSubtypeId="541057";
	    				}
	    				else if(scope.submission.lkpCaseTypeId=="536068")
	    				{
	    					scope.submission.lkpCaseSubtypeId="542213";
	    				}
						else if(scope.submission.lkpCaseTypeId=="536066")
	    				{
	    					scope.submission.lkpCaseSubtypeId="542226";
	    				}
						else if(scope.submission.lkpCaseTypeId=="600852")
	    				{
	    					scope.submission.lkpCaseSubtypeId="600855";
	    				}
	    				else if(scope.submission.lkpCaseTypeId=="542202")
	        			{
	    					scope.submission.lkpCaseSubtypeId="542235";
	        			}
	    				else if(scope.submission.lkpCaseTypeId=="545590")
	        			{
	    					scope.submission.lkpCaseSubtypeId="545593";
	        			}
	    				else if(scope.submission.lkpCaseTypeId=="536067")
	        			{
	    					scope.submission.lkpCaseSubtypeId="542216";
	        			}
	    				else if(scope.submission.lkpCaseTypeId=="548762")
	        			{
	    					scope.submission.lkpCaseSubtypeId="548763";
	        			}    			
	    			}
					//Check if the submitter is a Government Organization - Health Canada
					else if(scope.submitter.lkpContactContextId=="538272")
	        			{
	        				if(scope.submission.lkpCaseTypeId=="543759")
	        				{
	        					scope.submission.lkpCaseSubtypeId="543771";
	        				}    				
	        				else if(scope.submission.lkpCaseTypeId=="543760")
	        				{
	        					scope.submission.lkpCaseSubtypeId="543778";
	        				}     				
	        				else if(scope.submission.lkpCaseTypeId=="541051")
	        				{
	        					scope.submission.lkpCaseSubtypeId="543756";
	        				}
	        				else if(scope.submission.lkpCaseTypeId=="536068")
	        				{    					
	        					scope.submission.lkpCaseSubtypeId="542213";
	        				}
	        				else if(scope.submission.lkpCaseTypeId=="536066")
	            			{    					
	        					scope.submission.lkpCaseSubtypeId="542235";
	            			}
	        				else if(scope.submission.lkpCaseTypeId=="536067")
	            			{
	        					scope.submission.lkpCaseSubtypeId="542223";
	            			}
							else if(scope.submission.lkpCaseTypeId=="600852")
	            			{
	        					scope.submission.lkpCaseSubtypeId="600867";
	            			}
	        				else if(scope.submission.lkpCaseTypeId=="548762")
	            			{
	        					scope.submission.lkpCaseSubtypeId="682531";
	            			}    				
	    			}
	        		else if(scope.submitter.lkpContactContextId=="538271") // trade
        			{
        				if(scope.submission.lkpCaseTypeId=="543759")
        				{
        					scope.submission.lkpCaseSubtypeId="543763";
        				}    				
        				else if(scope.submission.lkpCaseTypeId=="543760")
        				{
        					scope.submission.lkpCaseSubtypeId="543786";
        				}     				
        				else if(scope.submission.lkpCaseTypeId=="541051")
        				{
        					scope.submission.lkpCaseSubtypeId="543750";
        				}
        				else if(scope.submission.lkpCaseTypeId=="543761")
        				{    				
        					scope.submission.lkpCaseSubtypeId="543789" ;
        				}
        				else if(scope.submission.lkpCaseTypeId=="536068")
        				{    					
        					scope.submission.lkpCaseSubtypeId="542203";
        				}
        				else if(scope.submission.lkpCaseTypeId=="536066")
            			{    					
        					scope.submission.lkpCaseSubtypeId="542227";
            			}
        				else if(scope.submission.lkpCaseTypeId=="545590")
            			{
        					scope.submission.lkpCaseSubtypeId="545594" ;
            			}
        				else if(scope.submission.lkpCaseTypeId=="536067")
            			{
        					scope.submission.lkpCaseSubtypeId="542217";
            			}
        				else if(scope.submission.lkpCaseTypeId=="548762")
            			{
        					scope.submission.lkpCaseSubtypeId="548764";
            			}
	    			}
					//Check if the submitter is a Government Organization - Other
					else if(scope.submitter.lkpContactContextId=="667951")
	        			{
	        				if(scope.submission.lkpCaseTypeId=="543759")
	        				{
	        					scope.submission.lkpCaseSubtypeId="543772";
	        				}    				
	        				else if(scope.submission.lkpCaseTypeId=="543760")
	        				{
	        					scope.submission.lkpCaseSubtypeId="543777";
	        				}     				
	        				else if(scope.submission.lkpCaseTypeId=="541051")
	        				{
	        					scope.submission.lkpCaseSubtypeId="543757";
	        				}
	        				else if(scope.submission.lkpCaseTypeId=="536068")
	        				{    					
	        					scope.submission.lkpCaseSubtypeId="542214";
	        				}
	        				else if(scope.submission.lkpCaseTypeId=="536066")
	            			{    					
	        					scope.submission.lkpCaseSubtypeId="542237";
	            			}
	        				else if(scope.submission.lkpCaseTypeId=="536067")
	            			{
	        					scope.submission.lkpCaseSubtypeId="542224";
	            			}
							else if(scope.submission.lkpCaseTypeId=="600852")
	            			{
	        					scope.submission.lkpCaseSubtypeId="600868";
	            			}
	        				else if(scope.submission.lkpCaseTypeId=="548762")
	            			{
	        					scope.submission.lkpCaseSubtypeId="682532";
	            			}    				
	    				}
						//Check if the submitter is NOT a consumer or a Government Organization
	        		else 
						{
	        				if(scope.submission.lkpCaseTypeId=="543759")
	        				{
	        					scope.submission.lkpCaseSubtypeId="543763";
	        				}    				
	        				else if(scope.submission.lkpCaseTypeId=="543760")
	        				{
	        					scope.submission.lkpCaseSubtypeId="543786";
	        				}     				
	        				else if(scope.submission.lkpCaseTypeId=="541051")
	        				{
	        					scope.submission.lkpCaseSubtypeId="543750";
	        				}
	        				else if(scope.submission.lkpCaseTypeId=="543761")
	        				{    				
	        					scope.submission.lkpCaseSubtypeId="543789" ;
	        				}
	        				else if(scope.submission.lkpCaseTypeId=="536068")
	        				{    					
	        					scope.submission.lkpCaseSubtypeId="542203";
	        				}
	        				else if(scope.submission.lkpCaseTypeId=="536066")
	            			{    					
	        					scope.submission.lkpCaseSubtypeId="542227";
	            			}
	        				else if(scope.submission.lkpCaseTypeId=="545590")
	            			{
	        					scope.submission.lkpCaseSubtypeId="545594" ;
	            			}
	        				else if(scope.submission.lkpCaseTypeId=="536067")
	            			{
	        					scope.submission.lkpCaseSubtypeId="542217";
	            			}
	        				else if(scope.submission.lkpCaseTypeId=="548762")
	            			{
	        					scope.submission.lkpCaseSubtypeId="548764";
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
	    			angular.element('#report_lkpReportTypeId').focus();
	    		});
		}
	
	 //----------------------------START OF LIST------------------------------------------------------------------------------
  	     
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


	/* Drugs animal use or Drugs human use : 536066*/

	$scope.lstNatureOfComplaintDrugUse66= [
		{"id": "697006", "name": "Manufacturing practice/process issue"},
		{"id": "697007", "name": "Establishment license issue (Drug)"},
		{"id": "697008", "name": "No establishment license (Drug)"},
		{"id": "697009", "name": "Product quality issue"},
		{"id": "697010", "name": "Sale/Distribution issue"},
		{"id": "697011", "name": "Tampering issue"},
		{"id": "697012", "name": "Market Authorization/Notification issue"},
		{"id": "697013", "name": "Packaging issue"},
		{"id": "697014", "name": "Labelling issue"},
		{"id": "697015", "name": "Advertising issue"},
		{"id": "536087", "name": "Other"},
		{"id": "697016", "name": "Drug Shortage Issue"}
	];

	$scope.lstNatureOfComplaintDrugUse66F= [
		{"id": "697006", "name": "Problème de pratique/processus de fabrication"},
		{"id": "697007", "name": "Problème de Licence d'établissement"},
		{"id": "697008", "name": "Aucune Licence d'établissement "},
		{"id": "697009", "name": "Problème de qualité du produit"},
		{"id": "697010", "name": "Problème de vente/distribution"},
		{"id": "697011", "name": "Problème d'adultération"},
		{"id": "697012", "name": "Problème d'autorisation de mise sur le marché/de notification"},
		{"id": "697013", "name": "Problème d'emballage"},
		{"id": "697014", "name": "Problème d'étiquetage, Problème d'étiquetage"},
		{"id": "697015", "name": "Problème de publicité"},
		{"id": "536087", "name": "Autre"},
		{"id": "697016", "name": "Problème de pénurie de médicaments"}
	];

	/* Drugs animal use or Drugs human use : 536068 */

	$scope.lstNatureOfComplaintDrugUse68= [
		{"id": "697017", "name": "Manufacturing practice/process issue"},
		{"id": "697018", "name": "Establishment license issue (Drug)"},
		{"id": "697019", "name": "No establishment license (Drug)"},
		{"id": "697020", "name": "Product quality issue"},
		{"id": "697021", "name": "Sale/Distribution issue"},
		{"id": "697022", "name": "Tampering issue"},
		{"id": "697023", "name": "Market Authorization/Notification issue"},
		{"id": "697024", "name": "Packaging issue"},
		{"id": "697025", "name": "Labelling issue"},
		{"id": "697026", "name": "Advertising issue"},
		{"id": "536077", "name": "Other"},
		{"id": "697027", "name": "Drug Shortage Issue"}
	];

	$scope.lstNatureOfComplaintDrugUse68F= [
		{"id": "697017", "name": "Problème de pratique/processus de fabrication"},
		{"id": "697018", "name": "Problème de Licence d'établissement"},
		{"id": "697019", "name": "Aucune Licence d'établissement "},
		{"id": "697020", "name": "Problème de qualité du produit"},
		{"id": "697021", "name": "Problème de vente/distribution"},
		{"id": "697022", "name": "Problème d'adultération"},
		{"id": "697023", "name": "Problème d'autorisation de mise sur le marché/de notification"},
		{"id": "697024", "name": "Problème d'emballage"},
		{"id": "697025", "name": "Problème d'étiquetage, Problème d'étiquetage"},
		{"id": "697026", "name": "Problème de publicité"},
		{"id": "536077", "name": "Autre"},
		{"id": "697027", "name": "Problème de pénurie de médicaments"}
	];

	/* Natural Health Products : 536067 */

	$scope.lstNatureOfComplaintNaturalHealthProducts= [
		{"id": "697028", "name": "Manufacturing practice/process issue"},
		{"id": "697029", "name": "Site licence issue"},
		{"id": "697030", "name": "No site licence"},
		{"id": "697031", "name": "Product quality issue"},
		{"id": "697032", "name": "Sale/Distribution issue"},
		{"id": "697033", "name": "Tampering issue"},
		{"id": "697034", "name": "Market Authorization/Notification issue"},
		{"id": "697035", "name": "Packaging issue"},
		{"id": "697036", "name": "Labelling issue"},
		{"id": "697037", "name": "Advertising issue"},
		{"id": "536082", "name": "Other"}
	];

	$scope.lstNatureOfComplaintNaturalHealthProductsF= [
		{"id": "697028", "name": "Problème de pratique/processus de fabrication"},
		{"id": "697029", "name": "FR Problème de Licence d'exploitation"},
		{"id": "697030", "name": "Aucune Licence d'exploitation"},
		{"id": "697031", "name": "Problème de qualité du produit"},
		{"id": "697032", "name": "Problème de vente/distribution"},
		{"id": "697033", "name": "Problème d'adultération"},
		{"id": "697034", "name": "Problème d'autorisation de mise sur le marché/de notification"},
		{"id": "697035", "name": "Problème d'emballage"},
		{"id": "697036", "name": "Problème d'étiquetage"},
		{"id": "697037", "name": "Problème de publicité"},
		{"id": "536082", "name": "Autre"}
	];


	/* Veterinary Health Products : 600852 */

	$scope.lstNatureOfComplaintVeterinaryHealthProducts= [
		{"id": "697038", "name": "Manufacturing practice/process issue"},
		{"id": "697039", "name": "Market Authorization/Notification issue"},
		{"id": "697040", "name": "Product quality issue"},
		{"id": "697041", "name": "Sale/Distribution issue"},
		{"id": "697042", "name": "Tampering issue"},
		{"id": "697043", "name": "Packaging issue"},
		{"id": "697044", "name": "Labelling issue"},
		{"id": "697045", "name": "Advertising issue"},
		{"id": "697046", "name": "Other"}
	];

	$scope.lstNatureOfComplaintVeterinaryHealthProductsF= [
		{"id": "697038", "name": "Problème de pratique/processus de fabrication"},
		{"id": "697039", "name": "Problème d'autorisation de mise sur le marché/de notification"},
		{"id": "697040", "name": "Problème de qualité du produit"},
		{"id": "697041", "name": "Problème de vente/distribution"},
		{"id": "697042", "name": "Problème d'adultération"},
		{"id": "697043", "name": "Problème d'emballage"},
		{"id": "697044", "name": "Problème d'étique543759tage"},
		{"id": "697045", "name": "Problème de publicité"},
		{"id": "697046", "name": "Autre"}
	];


	/* cells tissues and organs : 543760 */

	$scope.lstNatureOfComplaintCellsTissuesOrgans= [
		{"id": "697047", "name": "Donor deferral issue"},
		{"id": "697048", "name": "Unsanitary conditions"},
		{"id": "697049", "name": "Establishment/Staff not following procedures"},
		{"id": "698000", "name": "Use Of Health Canada/Government logos and branding/graphics"},
		{"id": "698001", "name": "Advertising suggests unapproved recommended use"},
		{"id": "698002", "name": "False advertising, Fausse publicité"},
		{"id": "698008", "name": "Packaging issue"},
		{"id": "698009", "name": "Labelling issue"},
		{"id": "698011", "name": "Other"}
	];

	$scope.lstNatureOfComplaintCellsTissuesOrgansF= [
		{"id": "697047", "name": "Problème d'exclusion de donneurs"},
		{"id": "697048", "name": "Conditions non hygiéniques"},
		{"id": "697049", "name": "Établissement/personnel ne suivent pas les procédures"},
		{"id": "698000", "name": "Utilisation des logos ou de l'image de marque/des graphiques de Santé Canada/du gouvernement"},
		{"id": "698001", "name": "La publicité suggère une utilisation recommandée non approuvée"},
		{"id": "698002", "name": "Fausse publicité"},
		{"id": "698008", "name": "Problème d'emballage"},
		{"id": "698009", "name": "Problème d'étiquetage"},
		{"id": "698011", "name": "Autre"}
	];


	/* clinical trial health product : 541051 */

	$scope.lstNatureOfComplaintClinicalTrialHealthProduct= [
		{"id": "698012", "name": "Fraud"},
		{"id": "698013", "name": "Study personnel misconduct"},
		{"id": "698014", "name": "Critical protocol violations"},
		{"id": "698015", "name": "Safety underreporting"},
		{"id": "698016", "name": "Ethical issues"},
		{"id": "698017", "name": "Manufacturing practice/process issue"},
		{"id": "698018", "name": "Market Authorization/Notification issue"},
		{"id": "698019", "name": "Product quality issue"},
		{"id": "698020", "name": "Sale/Distribution issue"},
		{"id": "698021", "name": "Tampering issue"},
		{"id": "698022", "name": "Packaging issue"},
		{"id": "698023", "name": "Labelling issue"},
		{"id": "698024", "name": "Advertising issue"},
		{"id": "698025", "name": "Other"},
	];

	$scope.lstNatureOfComplaintClinicalTrialHealthProductF= [
		{"id": "698012", "name": "Fraude"},
		{"id": "698013", "name": "Inconduite du personnel de l'étude"},
		{"id": "698014", "name": "Infractions critiques du protocole"},
		{"id": "698015", "name": "Sous-déclaration de sécurité"},
		{"id": "698016", "name": "Enjeux d'éthiques"},
		{"id": "698017", "name": "Problème de pratique/processus de fabrication"},
		{"id": "698018", "name": "Problème d'autorisation de mise sur le marché/de notification"},
		{"id": "698019", "name": "Problème de qualité du produit"},
		{"id": "698020", "name": "Problème de vente/distribution"},
		{"id": "698021", "name": "Problème d'adultération"},
		{"id": "698022", "name": "Problème d'emballage"},
		{"id": "698023", "name": "Problème d'étiquetage"},
		{"id": "698024", "name": "Problème de publicité"},
		{"id": "698025", "name": "Autre"},
	];





	$scope.lstProductQualityType= [
        {"id": "542409", "name": "Adulterated"},        
        {"id": "542412", "name": "Contaminated"},
        {"id": "542416", "name": "Expired Product"},
        {"id": "682152", "name": "Ineffective"},
        {"id": "542414", "name": "Out of specification"},
        {"id": "682484", "name": "Counterfeit"},
		{"id": "682513", "name": "Tampered"},
     ];

	$scope.lstProductQualityTypeF= [
        {"id": "542409", "name": "Adultérés"},        
        {"id": "542412", "name": "Contaminé"},
        {"id": "542416", "name": "Produit périmé"},
        {"id": "682152", "name": "Inefficace"},
        {"id": "542414", "name": "Cas de non-conformit"},
        {"id": "682484", "name": "Contrefaire"},
		{"id": "682513", "name": "Trafiqué"},
     ];


	$scope.lstProductQualityTypeReferral = [
		{"id": "682457", "name": "Undeclared active (drug/NHP) ingredient"},
		{"id": "682458", "name": "Lack of sterility (related to product quality)"},
		{"id": "542412", "name": "Contaminated"},
		{"id": "682460", "name": "Particulate matter in a solution"},
		{"id": "682461", "name": "Undeclared priority allergen"},
		{"id": "682465", "name": "Out of spec (OOS)"},
		{"id": "682469", "name": "Other product quality"},
		{"id": "682471", "name": "HC Lab referral (issue with method/validation procedures)"},
		{"id": "682473", "name": "Lacking/Incomplete product specifications/testing"},
		{"id": "682474", "name": "Temperature excursion"},
		{"id": "682475", "name": "Altered product aspect (odour, taste, size, colour etc.)"},
		{"id": "542415", "name": "Excipient not declared"},
		{"id": "682476", "name": "Lack of efficacy"},
		{"id": "682477", "name": "Too effective"},
		{"id": "682478", "name": "Chipped/broken/missing Pr drug in original package"},
		{"id": "682479", "name": "Chipped/broken/missing time-release non-Pr drug in original package"},
		{"id": "682480", "name": "Chipped/broken/missing non-Pr drug/NHP/VHP not in original package and/or not time-release"},
		{"id": "682481", "name": "Device malfunction in Pr drug"},
		{"id": "682482", "name": "Device malfunction in non-Pr drug, NHP or VHP"},
		{"id": "682483", "name": "DQSP Lab referral (Sampling non-responder)"}
	];

		
	$scope.lstProductQualityTypeComplaint = [		
		{"id": "682457", "name": "Undeclared active (drug/NHP) ingredient"},
		{"id": "682458", "name": "Lack of sterility (related to product quality)"},
		{"id": "542412", "name": "Contaminated"},
		{"id": "682460", "name": "Particulate matter in a solution"},
		{"id": "682461", "name": "Undeclared priority allergen"},
		{"id": "682465", "name": "Out of spec (OOS)"},
		{"id": "682469", "name": "Other product quality"},
		{"id": "682470", "name": "Deficiency in test method validation/procedure *(non-HC Lab)"},
		{"id": "682473", "name": "Lacking/Incomplete product specifications/testing"},
		{"id": "682474", "name": "Temperature excursion"},
		{"id": "682475", "name": "Altered product aspect (odour, taste, size, colour etc.)"},
		{"id": "542415", "name": "Excipient not declared"},
		{"id": "682477", "name": "Too effective"},
		{"id": "682478", "name": "Chipped/broken/missing Pr drug in original package"},
		{"id": "682479", "name": "Chipped/broken/missing time-release non-Pr drug in original package"},
		{"id": "682480", "name": "Chipped/broken/missing non-Pr drug/NHP/VHP not in original package and/or not time-release"},
		{"id": "682481", "name": "Device malfunction in Pr drug"},
		{"id": "682482", "name": "Device malfunction in non-Pr drug, NHP or VHP"}
	];
		
	$scope.lstProductQualityTypeReferralF = [
		{"id": "682457", "name": "Ingrédient actif non déclaré (médicament/PSN)"},
		{"id": "682458", "name": "Défaut de stérilité (lié à la qualité du produit)"},
		{"id": "542412", "name": "Contaminé"},
		{"id": "682460", "name": "Particules fines dans une solution"},
		{"id": "682461", "name": "Allergène prioritaire non déclaré"},
		{"id": "682465", "name": "Non conforme aux spécifications (NCS)"},
		{"id": "682469", "name": "Autre qualité du produit"},
		{"id": "682471", "name": "HC Lab referral (issue with method/validation procedures)"},
		{"id": "682473", "name": "Les spécifications ou essais sur les produits sont manquants ou incomplets"},
		{"id": "682474", "name": "Écart de température"},
		{"id": "682475", "name": "Aspect modifié du produit (odeur, goût, taille, couleur, etc.)"},
		{"id": "542415", "name": "Excipient non déclaré"},
		{"id": "682476", "name": "Manque d’efficacité"},
		{"id": "682477", "name": "Trop efficace"},
		{"id": "682478", "name": "Médicament Rx écaillé/brisé/manquant dans l’emballage d’origine"},
		{"id": "682479", "name": "Médicament en VL à action prolongée écaillé/brisé/manquant dans l’emballage d’origine"},
		{"id": "682480", "name": "Médicament en VL/PSN/PSA écaillé/brisé/manquant qui n’est pas dans l’emballage d’origine ou qui n’est pas à action prolongée"},
		{"id": "682481", "name": "Dispositif défectueux dans un médicament Rx"},
		{"id": "682482", "name": "Dispositif défectueux dans un médicament en VL, un PSN ou un PSA"},
		{"id": "682483", "name": "Aiguillage vers un laboratoire du PSQM (échantillonnage des non-répondants)"}
	];
		

	$scope.lstProductQualityTypeComplaintF = [		
		{"id": "682457", "name": "Ingrédient actif non déclaré (médicament/PSN)"},
		{"id": "682458", "name": "Défaut de stérilité (lié à la qualité du produit)"},
		{"id": "542412", "name": "Contaminé"},
		{"id": "682460", "name": "Particules fines dans une solution"},
		{"id": "682461", "name": "Allergène prioritaire non déclaré"},
		{"id": "682465", "name": "Non conforme aux spécifications (NCS)"},
		{"id": "682469", "name": "Autre qualité du produit"},
		{"id": "682470", "name": "Déficience dans la validation/la procédure de la méthode d’essai *(autre que dans un laboratoire de Santé Canada)"},
		{"id": "682473", "name": "Les spécifications ou essais sur les produits sont manquants ou incomplets"},
		{"id": "682474", "name": "Écart de température"},
		{"id": "682475", "name": "Aspect modifié du produit (odeur, goût, taille, couleur, etc.)"},
		{"id": "542415", "name": "Excipient non déclaré"},
		{"id": "682477", "name": "Trop efficace"},
		{"id": "682478", "name": "Médicament Rx écaillé/brisé/manquant dans l’emballage d’origine"},
		{"id": "682479", "name": "Médicament en VL à action prolongée écaillé/brisé/manquant dans l’emballage d’origine"},
		{"id": "682480", "name": "Médicament en VL/PSN/PSA écaillé/brisé/manquant qui n’est pas dans l’emballage d’origine ou qui n’est pas à action prolongée"},
		{"id": "682481", "name": "Dispositif défectueux dans un médicament Rx"},
		{"id": "682482", "name": "Dispositif défectueux dans un médicament en VL, un PSN ou un PSA"}
	];




    
     $scope.lstProductType= [     
        {"id": "543759", "name": "Blood and Blood Components"},  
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