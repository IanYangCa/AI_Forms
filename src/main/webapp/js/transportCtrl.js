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

formApp.controller('hcFormCtrl', ['$scope', '$upload', '$filter', '$http', '$timeout', 'commonCtrlMethods', 
                         function ($scope, $upload, $filter, $http, $timeout, commonCtrlMethods) {
	
	$scope.isSubmitProcessing = false;
	$scope.showDocumentTypeMessageTitle="";
   	$scope.showDocumentTypeMessageMessage="";
   	$scope.isAutoFillForDocumentType=false;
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
	
//new
if(angular.element('#uuid').length) {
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
			$scope.programChange(false);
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

    	$scope.isAutoFillForDocumentType=false;
    });
	// End: handle adding/removing documents.
	//----------------------------END OF DOCUMENTS---------------------------------------------------------------------------

	//START OF SUBMISSION AND FORM
	$scope.submission={};
	$scope.form={};
	$scope.report={};
	$scope.submitter={};
	$scope.documents={};
	$scope.documents.document=[];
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
    
    $scope.documentTypeMessagesArray = [                           
         {"id": "1", "name": "The Programme value was changed. This has reset the document type selection previously made. Please select a Document Type.", "title":"WARNING"},
         {"id": "2", "name": "Please select a Programme.", "title":"WARNING"}]; 
    $scope.documentTypeMessagesArrayF = [                           
          {"id": "1", "name": "La valeur du Programme a changé, donc la valeur du champ type de document a été réinitialisée. Veuillez sélectionner un type de document.", "title":"AVERTISSEMENT"},
          {"id": "2", "name": "Veuillez sélectionner un programme.", "title":"WARNING"}]; 
    $scope.programChange = function(reset) {
		var language = $("html").attr("lang");
		if(reset){
			$scope.totalFileSize.size = 0;
			$scope.fileSuccessMessage.successMessage = "";
			if($scope.document){
				$scope.document = null;
			}
			$scope.documents = {};
			$scope.documents.document = [];
			$scope.lstDocumentTypes = {};
			$scope.lstDocumentTypes1 = {};
			$scope.lstDocumentTypes2 = {};
		}
		if ( language == 'fr' ){
			switch($scope.submission.prgrmId) {
				case "1":
					$scope.lstDocumentTypes = $scope.lstDocumentTypesProductSafetyF;
					break;
				case 1:
					$scope.lstDocumentTypes = $scope.lstDocumentTypesProductSafetyF;
					break;
				case "2":
					$scope.lstDocumentTypes = $scope.lstDocumentTypesFoodF;
					break;
				case 2:
					$scope.lstDocumentTypes = $scope.lstDocumentTypesFoodF;
					break;
				case "3":
					$scope.lstDocumentTypes = $scope.lstDocumentTypesHealthProductsF;
					break;
				case 3:
					$scope.lstDocumentTypes = $scope.lstDocumentTypesHealthProductsF;
					break;
				case "4":
					break;
				case "5":
					break;
				case "6":
					$scope.lstDocumentTypes = $scope.lstDocumentTypesWHMBExemtionF;
					$scope.lstDocumentTypes1 = $scope.lstDocumentTypesHazardousProductsPrimaryF;
					$scope.lstDocumentTypes2 = $scope.lstDocumentTypesWHMBInspectionF;
					break;
				case 6:
					$scope.lstDocumentTypes = $scope.lstDocumentTypesWHMBExemtionF;
					$scope.lstDocumentTypes1 = $scope.lstDocumentTypesHazardousProductsPrimaryF;
					$scope.lstDocumentTypes2 = $scope.lstDocumentTypesWHMBInspectionF;
					break;
				default:
					$scope.lstDocumentTypes = [];
					$scope.lstDocumentTypes1 = [];
					$scope.lstDocumentTypes2 = [];
			}
		} else  {
			switch($scope.submission.prgrmId) {
				case "1":
					$scope.lstDocumentTypes = $scope.lstDocumentTypesProductSafety;
					break;
				case 1:
					$scope.lstDocumentTypes = $scope.lstDocumentTypesProductSafety;
					break;
				case "2":
					$scope.lstDocumentTypes = $scope.lstDocumentTypesFood;
					break;
				case 2:
					$scope.lstDocumentTypes = $scope.lstDocumentTypesFood;
					break;
				case "3":
					$scope.lstDocumentTypes = $scope.lstDocumentTypesHealthProducts;
					break;
				case 3:
					$scope.lstDocumentTypes = $scope.lstDocumentTypesHealthProducts;
					break;
				case "4":
					break;
				case "5":
					break;
				case "6":
					$scope.lstDocumentTypes = $scope.lstDocumentTypesWHMBExemtion;
					$scope.lstDocumentTypes1 = $scope.lstDocumentTypesHazardousProductsPrimary;
					$scope.lstDocumentTypes2 = $scope.lstDocumentTypesWHMBInspection;
					break;
				case 6:
					$scope.lstDocumentTypes = $scope.lstDocumentTypesWHMBExemtion;
					$scope.lstDocumentTypes1 = $scope.lstDocumentTypesHazardousProductsPrimary;
					$scope.lstDocumentTypes2 = $scope.lstDocumentTypesWHMBInspection;
					break;
				default:
					$scope.lstDocumentTypes = [];
					$scope.lstDocumentTypes1 = [];
					$scope.lstDocumentTypes2 = [];
			}
//			$scope.$apply();
		}
	};
	$scope.checkDocumentTypes = function(index) {
		if(index == 1){
			return $scope.lstDocumentTypes1 && $scope.lstDocumentTypes1.length > 0 ;
		}
		if(index == 2){
			return $scope.submission.prgrmId != '6' || $scope.document.lkpInfoResourceTypeId1 != '700002';
		}
		if(index == 3){
			return $scope.submission.prgrmId == '6' && $scope.document.lkpInfoResourceTypeId1 == '700002';
		}
	}
	$scope.whmbDocTypeChange = function(index){
		var language = $("html").attr("lang");
		console.log(index);
		console.log($scope.documents.document);
		if($scope.documents.document[index].lkpInfoResourceTypeId1 == 700001){
			$scope.lstDocumentTypes = language == 'fr' ? $scope.lstDocumentTypesWHMBExemtionF : $scope.lstDocumentTypesWHMBExemtion;
		} else {
			$scope.lstDocumentTypes = language == 'fr' ? $scope.lstDocumentTypesWHMBInspectionF : $scope.lstDocumentTypesWHMBInspection;
		}
	}
    $scope.lstPrograms= [
       {"id": "1", "name": "Consumer Product Safety"},      
       {"id": "2", "name": "Food and Nutrition Directorate"},
       {"id": "3", "name": "Health Products"},
       {"id": "6", "name": "Workplace Hazardous Products"}
    ];
    
    $scope.lstProgramsF= [
	   {"id": "2", "name": "Direction des aliments et de la nutrition"},
	   {"id": "3", "name": "Produits de santé"},
	   {"id": "1", "name": "Sécurité des produits de consommation"},
	   {"id": "6", "name": "Produits dangereux en milieu de travail"}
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
    
    $scope.lstDocumentTypesProductSafety= [                     
        {"id": "52023", "name": "Correspondence"},
        {"id": "520067", "name": "Cosmetic Notification"},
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
        {"id": "52020", "name": "Publicité sur le produit"},
        {"id": "52074", "name": "Rappel - Affaires Étrangères"},
        {"id": "52056", "name": "Rapport d'incident - Consommateur"},
        {"id": "52057", "name": "Rapport d'incident - Industrie"},      
        {"id": "52069", "name": "Spécifications du produit"}, 
        {"id": "52089", "name": "Autres documents"}
      ]; 
                                       
      $scope.lstDocumentTypesFood= [
          {"id": "52023", "name": "Correspondence"},                
          {"id": "52089", "name": "Other Documents"}                                 
      ];
                                       
      $scope.lstDocumentTypesFoodF= [
          {"id": "52023", "name": "Correspondance"},                
          {"id": "52089", "name": "Autres documents"}
      ];
      
      $scope.lstDocumentTypesHealthProducts= [
          {"id": "545688", "name": "Consolidated Recall Report"},
          {"id": "52023", "name": "Correspondence"},
          {"id": "538291", "name": "Image"},
          {"id": "542564", "name": "Image - Product Label"},
          {"id": "548669", "name": "Lab Analysis"},         
          {"id": "538292", "name": "Letter"},
          {"id": "52020", "name": "Product Advertisement"},   
          {"id": "545598", "name": "Recall Communication"},
          {"id": "545689", "name": "Recall Distribution Information"},
          {"id": "545599", "name": "Recall Risk Evaluation Report"},
          {"id": "545690", "name": "Recall Strategy"},
          {"id": "52087", "name": "Test Data"},
          {"id": "52089", "name": "Other Documents"}
     ];
                                       
     $scope.lstDocumentTypesHealthProductsF= [
         {"id": "548669", "name": "Analyse de laboratoire"},
         {"id": "545598", "name": "Communication de rappel"},
         {"id": "52023", "name": "Correspondance"},
         {"id": "52087", "name": "Données d'essai"},         
         {"id": "538291", "name": "Image"},
         {"id": "542564", "name": "Image - Étiquette du produit"},
         {"id": "545689", "name": "Information sur distribution du rappel"},
         {"id": "538292", "name": "Lettre"},
         {"id": "52020", "name": "Publicité sur le produit"},
         {"id": "545688", "name": "Rapport consolidé du rappel"},
         {"id": "545599", "name": "Rapport d'évaluation des risques liés au rappel"},
         {"id": "545690", "name": "Stratégie du rappel"},
         {"id": "52089", "name": "Autres documents"}
    ];
     
	$scope.lstDocumentTypesHazardousProductsPrimary = [
         {"id": "700001", "name": "Claim for Exemption"},
         {"id": "700002", "name": "Inspection"}
	];

	$scope.lstDocumentTypesHazardousProductsPrimaryF = [
         {"id": "700001", "name": "Demande de dérogation"},
         {"id": "700002", "name": "Inspection"}
	];

	$scope.lstDocumentTypesWHMBExemtion = [
		{"id": "700003", "name": "Authorization – Third Party"},
		{"id": "700004", "name": "Component SDS (Bilingual)"},
		{"id": "700005", "name": "Component SDS (English)"},
		{"id": "700006", "name": "Component SDS (French)"},
		{"id": "700007", "name": "Correspondence"},
		{"id": "700008", "name": "Cover Letter"},
		{"id": "700009", "name": "Label - Amended HPR (Bilingual)"},
		{"id": "700010", "name": "Label - Amended HPR (English)"},
		{"id": "700011", "name": "Label - Amended HPR (French)"},
		{"id": "700012", "name": "Label - Former HPR (Bilingual)"},
		{"id": "700013", "name": "Label - Former HPR (English)"},
		{"id": "700014", "name": "Label - Former HPR (French)"},
		{"id": "700015", "name": "Other Documents"},
		{"id": "700016", "name": "Product Composition"},
		{"id": "700017", "name": "Product SDS - Amended HPR (Bilingual)"},
		{"id": "700018", "name": "Product SDS - Amended HPR (English)"},
		{"id": "700019", "name": "Product SDS - Amended HPR (French)"},
		{"id": "700020", "name": "Product SDS - Former HPR (Bilingual)"},
		{"id": "700021", "name": "Product SDS - Former HPR (English)"},
		{"id": "700022", "name": "Product SDS - Former HPR (French)"},
		{"id": "700023", "name": "Toxicological Information"},
		{"id": "700024", "name": "Withdrawal Request"}
	];

	$scope.lstDocumentTypesWHMBExemtionF = [
		{"id": "700003", "name": "Autorisation de tiers"},
		{"id": "700015", "name": "Autres documents"},
		{"id": "700016", "name": "Composition du produit"},
		{"id": "700007", "name": "Correspondance"},
		{"id": "700024", "name": "Demande de retrait"},
		{"id": "700009", "name": "Étiquette - RPD modifié (bilingue)"},
		{"id": "700010", "name": "Étiquette - RPD modifié (anglais)"},
		{"id": "700011", "name": "Étiquette - RPD modifié (français)"},
		{"id": "700012", "name": "Étiquette - Version antérieure du RPD (bilingue)"},
		{"id": "700013", "name": "Étiquette - Version antérieure du RPD (anglais)"},
		{"id": "700014", "name": "Étiquette - Version antérieure du RPD (français)"},
		{"id": "700004", "name": "FDS du composant (bilingue)"},
		{"id": "700005", "name": "FDS du composant (anglais)"},
		{"id": "700006", "name": "FDS du composant (français)"},
		{"id": "700017", "name": "FDS du produit - RPD modifié (bilingue)"},
		{"id": "700018", "name": "FDS du produit - RPD modifié (anglais)"},
		{"id": "700019", "name": "FDS du produit - RPD modifié (français)"},
		{"id": "700020", "name": "FDS du produit - Version antérieure du RPD (bilingue)"},
		{"id": "700021", "name": "FDS du produit - Version antérieure du RPD (anglais)"}, 
		{"id": "700022", "name": "FDS du produit - Version antérieure du RPD (français)"},
		{"id": "700023", "name": "Information toxicologique"},
		{"id": "700008", "name": "Lettre de motivation"}
];

	$scope.lstDocumentTypesWHMBInspection = [
		{"id": "700025", "name": "Complaint"},
		{"id": "700026", "name": "Component SDS (Bilingual)"},
		{"id": "700027", "name": "Component SDS (English)"},
		{"id": "700028", "name": "Component SDS (French)"},
		{"id": "700029", "name": "Correspondence"},
		{"id": "700030", "name": "HPA Form - 2.1.1 – Compliance Verification Referral"},
		{"id": "700031", "name": "HPA Form - 3.1.1 – Internal HPA Inspection Report"},
		{"id": "700032", "name": "HPA Form - 3.2.1 – Receipt for Samples"},
		{"id": "700033", "name": "HPA Form - 3.3.1 – Notice of Inspection Letter"},
		{"id": "700034", "name": "HPA Form - 5.1.1 – HPA Inspection Results Letter"},
		{"id": "700035", "name": "HPA Form - 5.1.2 – Request for Information Related to an Inspection"},
		{"id": "700036", "name": "HPA Form - 5.1.3 – Completion of a Satisfactory HPA Inspection Letter"},
		{"id": "700037", "name": "HPA Form - 5.1.4 – Completion of an Unsatisfactory HPA Inspection Letter"},
		{"id": "700038", "name": "HPA Form - 5.1.5 – HPA Inspection Closing Letter"},
		{"id": "700039", "name": "HPA Form - 6.1.1 – Voluntary Consent for Destruction"},
		{"id": "700040", "name": "HPA Form - 6.2.1 – Notice of Seizure"},
		{"id": "700041", "name": "HPA Form - 6.2.2 – Under Seizure Tag"},
		{"id": "700042", "name": "HPA Form - 6.2.3 – Notice of Release"},
		{"id": "700043", "name": "HPA Form - 6.3.1 – Voluntary Forfeiture"},
		{"id": "700044", "name": "HPA Form - 6.3.2 – Destruction of Thing Seized"},
		{"id": "700045", "name": "HPA Form - 8.1.1 – Recommending a Ministerial Order under the HPA"},
		{"id": "700046", "name": "Label - Amended HPR (Bilingual)"},
		{"id": "700047", "name": "Label - Amended HPR (English)"},
		{"id": "700048", "name": "Label - Amended HPR (French)"},
		{"id": "700049", "name": "Label - Former HPR (Bilingual)"},
		{"id": "701000", "name": "Label - Former HPR (English)"},
		{"id": "701001", "name": "Label - Former HPR (French)"},
		{"id": "701002", "name": "Letter - HPR Classification Review Letter"},
		{"id": "701003", "name": "Letter – Warning Letter"},
		{"id": "701004", "name": "Other Documents"},
		{"id": "701005", "name": "Product Composition"},
		{"id": "701006", "name": "Product SDS - Amended HPR (Bilingual)"},
		{"id": "701007", "name": "Product SDS - Amended HPR (English)"},
		{"id": "701008", "name": "Product SDS - Amended HPR (French)"},
		{"id": "701009", "name": "Product SDS - Former HPR (Bilingual)"},
		{"id": "701010", "name": "Product SDS - Former HPR (English)"},
		{"id": "701011", "name": "Product SDS - Former HPR (French)"}
	];

	$scope.lstDocumentTypesWHMBInspectionF = [
		{"id": "701004", "name": "Autres documents"},
		{"id": "701005", "name": "Composition du produit"},
		{"id": "700029", "name": "Correspondance"},
		{"id": "700046", "name": "Étiquette - RPD modifié (bilingue)"},
		{"id": "700047", "name": "Étiquette - RPD modifié (anglais)"},
		{"id": "700048", "name": "Étiquette - RPD modifié (français)"},
		{"id": "700049", "name": "Étiquette - Version antérieure du RPD (bilingue)"},
		{"id": "701000", "name": "Étiquette - Version antérieure du RPD (anglais)"},
		{"id": "701001", "name": "Étiquette - Version antérieure du RPD (français)"},
		{"id": "700026", "name": "FDS du composant (bilingue)"},
		{"id": "700027", "name": "FDS du composant (anglais)"},
		{"id": "700028", "name": "FDS du composant (français)"},
		{"id": "701006", "name": "FDS du produit - RPD modifié (bilingue)"},
		{"id": "701007", "name": "FDS du produit - RPD modifié (anglais)"},
		{"id": "701008", "name": "FDS du produit - RPD modifié (français)"},
		{"id": "701009", "name": "FDS du produit - Version antérieure du RPD (bilingue)"},
		{"id": "701010", "name": "FDS du produit - Version antérieure du RPD (anglais)"},
		{"id": "701011", "name": "FDS du produit - Version antérieure du RPD (français)"},
		{"id": "700030", "name": "Formulaire LPD - 2.1.1 – Demande de vérification de la conformité"},
		{"id": "700031", "name": "Formulaire LPD - 3.1.1 – Rapport d'inspection menée en vertu de la LPD interne"},
		{"id": "700032", "name": "Formulaire LPD - 3.2.1 – Reçu d'échantillon"},
		{"id": "700033", "name": "Formulaire LPD - 3.3.1 – Lettre d'avis d'inspection"},
		{"id": "700034", "name": "Formulaire LPD - 5.1.1 – Lettre des résultats d'inspection menée en vertu de la LPD"},
		{"id": "700035", "name": "Formulaire LPD - 5.1.2 – Demande de renseignements concernant une inspection"},
		{"id": "700036", "name": "Formulaire LPD - 5.1.3 – Lettre de réalisation d'une inspection satisfaisante en menée vertu de la LPD"},
		{"id": "700037", "name": "Formulaire LPD - 5.1.4 – Lettre de réalisation d'une inspection insatisfaisante menée en vertu de la LPD"},
		{"id": "700038", "name": "Formulaire LPD - 5.1.5 – Lettre de clôture d'une inspection menée en vertu de la LPD"},
		{"id": "700039", "name": "Formulaire LPD - 6.1.1 – Consentement volontaire à la destruction"},
		{"id": "700040", "name": "Formulaire LPD - 6.2.1 – Avis de saisie"},
		{"id": "700041", "name": "Formulaire LPD - 6.2.2 – Bordereau de saisie"},
		{"id": "700042", "name": "Formulaire LPD - 6.2.3 – Avis de mainlevée de saisie"},
		{"id": "700043", "name": "Formulaire LPD - 6.3.1 – Confiscation sur consentement"},
		{"id": "700044", "name": "Formulaire LPD - 6.3.2 – Destruction d'une chose saisie"},
		{"id": "700045", "name": "Formulaire LPD - 8.1.1 – Recommandation d'un ordre ministériel en vertu de la LPD"},
		{"id": "701003", "name": "Lettre d’avertissement"},
		{"id": "701002", "name": "Lettre de l'examen de la classification selon le RPD"},
		{"id": "700025", "name": "Plainte"}
	];
    //----------------------------END OF LIST----------------------------------------------------------------------------------------
    
    //----------------------------START OF IMPORT/EXPORT FUNCTIONS---------------------------------------------------------------------------
    $scope.exportSections = ['form',
                              'report',
                              'submission',
                              'submitter',                                   
                              'documents'];

    $scope.exportExclusions = [{'section': 'submitter', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name':'lstState'}, {'name': 'region'}]}, 
                               {'section': 'form', 'fields': [{'name': 'instructions'}, {'name': 'assignCaseNo'}, {'name': 'submissionNo'},{'name':'formEnvironment'}]},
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
    	$scope.isAutoFillForDocumentType=true;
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
    var instructions="";
   	var language = $("html").attr("lang");
     	var languageId;     	 	
     	if (language == "en")
     	{ 
     		languageId = 512051;
     		formIdentifier="HCT-TSC-0001.08";
     		instructions = "To View this form please visit https://healthycanadians.gc.ca/apps/radar/HCT-TSC-0001.08.html and go to the final section to load the form.";
  	 	} 
     	else
     	{  
     		languageId = 512052;     		
     		formIdentifier="HCT-TSC-0002.08";
     		instructions = "Pour consulter ce formulaire, veuillez visiter https://canadiensensante.gc.ca/apps/radar/HCT-TSC-0002.08.html et allez à la dernière section pour charger le formulaire.";
  	 	} 
     $scope.form.instructions=instructions;
     $scope.form.formIdentifier=formIdentifier;
   	 $scope.form.formLang=languageId;
   	 $scope.submission.lkpCaseTypeId=535062;
   	 $scope.submission.lkpCaseSubtypeId=535063;
   	 $scope.submission.subjectDefId=1;
   	 $scope.submission.lkpSubmissionTypeId=1534;
   	 $scope.report.lkpPurposeId=545628;
   	 $scope.report.lkpReportTypeId=52387;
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