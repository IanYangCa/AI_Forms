var formApp = angular.module('hcFormApp', ['angularFileUpload','commonCtrl']);

formApp.config( [
          '$compileProvider',
          function( $compileProvider )
          {  
        	    $compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|data):/);
          }
      ]);

//--- Detect change when the select drop down menu is chosen using cursor keys
formApp.directive("select", function() {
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


formApp.directive('onFinishRender', function ($timeout) {
    return {
    	restrict: 'A',
    	link: function (scope, element, attr) {
    		if (scope.$last === true) {
    			$timeout(function () {
    				scope.$emit('ngRepeatFinished');
    			});
    		}
    	}
    }
});

formApp.directive('commonMessageDisplay', function() {
	return {	
	restrict: 'A',
	controller: function($scope, commonCtrlLabels,commonCtrlMessages,commonCtrlArrays,commonCtrlDropDownListValues) 
		{
			var language = $( "html" ).attr("lang");			
			$scope.fileExtensionList=commonCtrlArrays.fileExtensionList;		
				if(language=='en')
				{
					$scope.duplicationMsg=commonCtrlMessages.duplicationMsg_en;
					$scope.mimeTypeNotAcceptMsg=commonCtrlMessages.mimeTypeNotAcceptMsg_en;
					$scope.totalFileSizeMaxExceedMsg=commonCtrlMessages.totalFileSizeMaxExceedMsg_en;
					$scope.singleFileSizeMaxExceedMsg=commonCtrlMessages.singleFileSizeMaxExceedMsg_en;
					$scope.fileUploadSuccessMsg=commonCtrlMessages.fileUploadSuccessMsg_en;
					
					$scope.numFileUploadMsg=commonCtrlLabels.numFileUploadMsg_en;
					$scope.totalFileSizeUploadMsg=commonCtrlLabels.totalFileSizeUploadMsg_en;
					$scope.maximumFileSizeMsg=commonCtrlLabels.maximumFileSizeMsg_en;
					$scope.rejectedFilesMsg=commonCtrlLabels.rejectedFilesMsg_en;
					$scope.fileNameMsg=commonCtrlLabels.fileNameMsg_en;
					
					$scope.lstCountries=commonCtrlDropDownListValues.lstCountries;
					$scope.lstProvinces=commonCtrlDropDownListValues.lstProvinces;
					$scope.lstStates=commonCtrlDropDownListValues.lstStates;
					$scope.lstSubmitOptions=commonCtrlDropDownListValues.lstSubmitOptions;
					$scope.lstAgeRange=commonCtrlDropDownListValues.lstAgeRange;
				
				}
				else if (language=='fr')				{
					
					$scope.duplicationMsg=commonCtrlMessages.duplicationMsg_fr;
					$scope.mimeTypeNotAcceptMsg=commonCtrlMessages.mimeTypeNotAcceptMsg_fr;
					$scope.totalFileSizeMaxExceedMsg=commonCtrlMessages.totalFileSizeMaxExceedMsg_fr;
					$scope.singleFileSizeMaxExceedMsg=commonCtrlMessages.singleFileSizeMaxExceedMsg_fr;
					$scope.fileUploadSuccessMsg=commonCtrlMessages.fileUploadSuccessMsg_fr;
					
					$scope.numFileUploadMsg=commonCtrlLabels.numFileUploadMsg_fr;
					$scope.totalFileSizeUploadMsg=commonCtrlLabels.totalFileSizeUploadMsg_fr;
					$scope.maximumFileSizeMsg=commonCtrlLabels.maximumFileSizeMsg_fr;
					$scope.rejectedFilesMsg=commonCtrlLabels.rejectedFilesMsg_fr;
					$scope.fileNameMsg=commonCtrlLabels.fileNameMsg_fr;
					
					$scope.lstCountriesF=commonCtrlDropDownListValues.lstCountriesF;
					$scope.lstProvincesF=commonCtrlDropDownListValues.lstProvincesF;
					$scope.lstStatesF=commonCtrlDropDownListValues.lstStatesF;  
					$scope.lstSubmitOptionsF=commonCtrlDropDownListValues.lstSubmitOptionsF;
					$scope.lstAgeRangeF=commonCtrlDropDownListValues.lstAgeRangeF;
					

				}
	   		}
		};
	});


	formApp.controller('hcFormCtrl', ['$scope', '$upload','$filter','commonCtrlMethods', function ($scope, $upload, $filter,commonCtrlMethods) {
	 $scope.populateCaseNumber = function (value) {
	    	if ((value != null) && (value == 52387)) {
	    		// Report type: "Update".
	    		$scope.report.caseNo = $scope.form.caseNo;
	    	} else {
	    		// Report type: "New".
	    		$scope.report.caseNo = "";
	    	}
	};
	
	//----------------------------START OF DOCUMENTS---------------------------------------------------------------------------
	//Note: the scope messages were passed in as parameters and not just commonCtrlMessages from commonCtrl.js because currently,
	//the messages are properly set based on language. 

	$scope.storeDocument = function (files) {commonCtrlMethods.storeDocument(files,$scope.filesRejected,$scope.fileSuccessMessage,
	$scope.fileCheckingError,$scope.duplicationMsg,$scope.fileExtensionList,$scope.mimeTypeNotAcceptMsg,$scope.totalFileSize,
	$scope.singleFileSizeMaxExceedMsg,$scope.totalFileSizeMaxExceedMsg,$scope.fileUploadSuccessMsg,$scope.documents,commonCtrlMethods,$scope);};
	// Start: handle adding/removing documents  
	$scope.fileCheckingError=[{'errorMessage':''}];
	$scope.fileSuccessMessage={'successMessage':''};
	$scope.totalFileSize={'size':0};
	$scope.filesRejected=[{'filename':''}];
	$scope.documents= [ {'fileName':'', 'fileDataUrl':'', 'fileType': '', 'fileTitle': '','fileSize':''}];
	$scope.addDocument = function () {commonCtrlMethods.addDocument($scope.documents);};
	$scope.deleteDocument = function (index){commonCtrlMethods.deleteDocument(index,$scope.fileCheckingError,$scope.filesRejected,$scope.fileSuccessMessage,$scope.totalFileSize,$scope.documents,$scope.totalFileSizeMaxExceedMsg);}
	$scope.deleteAllDocuments = function(){commonCtrlMethods.deleteAllDocuments($scope.documents,$scope.totalFileSize,$scope.fileCheckingError,$scope.filesRejected,$scope.fileSuccessMessage);}
	// End: handle adding/removing documents.
	//----------------------------END OF DOCUMENTS---------------------------------------------------------------------------
  
    //----------------------------START OF AFFECTED PERSON---------------------------------------------------------------------------
	$scope.incident = {};	
    $scope.incident.affectedPersons = [{order: 0}];
    $scope.incident.totalAffectedPersons = {size: 1};
    
    $scope.addAffectedPerson = function () {
    	var currentIndex = $scope.incident.affectedPersons.length;
    	$scope.incident.affectedPersons.push({order:currentIndex});
        $scope.incident.totalAffectedPersons.size = currentIndex + 1;
    };
    
    $scope.deleteAffectedPerson = function (index) {
        $scope.incident.affectedPersons.splice(index, 1);
        
        var index, currentSize = $scope.incident.affectedPersons.length;
        for (index = 0; index < currentSize; index++) {
        	$scope.incident.affectedPersons[index].order = index;
        }
        
        $scope.incident.totalAffectedPersons.size = currentSize;
    };
    
    $scope.resetAgeInMonthsAndYears = function (index) {
    	$scope.incident.affectedPersons[index].ageYrs = '';
    	$scope.incident.affectedPersons[index].ageMths = '';
    }
    
    $scope.populateAgeInMonths = function (value, index) {
		$scope.incident.affectedPersons[index].ageMths = value * 12;
	};
    
    // Comment out. Seems useless now.
    //$scope.personCount = $scope.incident.affectedPersons.length;    
   
    //----------------------------END OF AFFECTED PERSON---------------------------------------------------------------------------
    
         
     //----------------------------START OF DEVICES---------------------------------------------------------------------------    
     // Start: handle adding/removing devices.
   
	  $scope.devices = {};
	     $scope.devices.device=[{'organizations':[{}]}];
		// $scope.devices.device.organizations={};
	     $scope.addDevice = function () {
			$scope.devices.device.push({'organizations':[{}]});
	     };    
	         
	     $scope.deleteDevice = function (index) {
	         $scope.devices.device.splice(index, 1);         
	     }; 
     //----------------------------START ORGANIZATIONS---------------------------------------------------------------------------
	     $scope.addOrganization = function (index) {
			  $scope.devices.device[index].organizations.push({'organization':{'catContactContextId':'','organizationName':''}});
	     }; 

	     $scope.$on('ngRepeatFinished', function(ngRepeatFinishedEvent) {
	      	$("input[type=date]").trigger("wb-init.wb-date");
	     });
	      
	     $scope.deleteOrganization = function (index,parentIndex) {
	          $scope.devices.device[parentIndex].organizations.splice(index, 1);       
	     };       
      
     //----------------------------END OF ORGANIZATIONS-----------------------------------------------------------------------
     
     //----------------------------END OF DEVICES---------------------------------------------------------------------------
     
     //----------------------------START OF CALLING COMMON FUNCTIONS---------------------------------------------------------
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
 	 //----------------------------END OF CALLING COMMON FUNCTIONS-----------------------------------------------------------
     
     $scope.resetCorrectiveActionFields = function () {
     	$scope.investigation.investigativeActionsTimeline = '';
     	$scope.investigation.rootCause = '';
     	$scope.investigation.correctiveMeasureExplanation = '';
     	$scope.investigation.predictedFinalDate = '';
     }
     //----------------------------START OF LIST------------------------------------------------------------------------------
     
     $scope.lstReportTypes = [                           
        {"id": "52386", "name": "New"},
        {"id": "52387", "name": "Update"}
     ];  
                          
     $scope.lstReportTypesF = [                           
        {"id": "52386", "name": "Nouveau"},
        {"id": "52387", "name": "Mise à jour"}
     ];
     
     // Set the default value to the report type.
 	 $scope.report = {};
 	 $scope.report.catReportTypeId = $scope.lstReportTypes[0].id;
     
     $scope.lstReporterType= [
        {"id": "1", "name": "Agent"},       
        {"id": "2", "name": "Health Care Provider"},
        {"id": "3", "name": "Importer"},
        {"id": "4", "name": "Manufacturer"}
     ];
                              
     $scope.lstReporterTypeF= [
        {"id": "1", "name": "Agent"},           
        {"id": "4", "name": "Fabricant"},
        {"id": "2", "name": "Fournisseur de soins de santé"},
        {"id": "3", "name": "Importateur"}
     ];
    
     $scope.lstOnBehalfManufacturer= [
        {"id": "1", "name": "Yes"},                
        {"id": "0", "name": "No"}
     ];
     
     $scope.lstOnBehalfManufacturerF= [
        {"id": "1", "name": "Oui"},                
        {"id": "0", "name": "Non"}
     ];
   
     $scope.lstComplainantType= [
        {"id": "1", "name": "Consumer"},       
        {"id": "2", "name": "Health Care Provider"},
        {"id": "3", "name": "Other"}
     ];
                                                  
     $scope.lstComplainantTypeF= [
        {"id": "1", "name": "Consommateur"},       
        {"id": "2", "name": "Fournisseur de soins de santé"},
        {"id": "3", "name": "Autre"}
     ];
   
     $scope.lstOrganizationType= [
      {"id": "1", "name": "Importer"},       
      {"id": "2", "name": "Manufacturer"}
     ];
                                                                          
     $scope.lstOrganizationTypeF= [
        {"id": "1", "name": "Fabricant"},       
        {"id": "1", "name": "Importateur"}
     ];  
   
     $scope.lstWasReportedTo= [
        {"id": "1", "name": "Yes"},       
        {"id": "0", "name": "No"}
     ];
                                                                                                   
     $scope.lstWasReportedToF= [
        {"id": "1", "name": "Oui"},       
        {"id": "0", "name": "Non"}
     ]; 
   
     $scope.lstIncidentEnvironment= [
        {"id": "1", "name": "Home"},
        {"id": "2", "name": "Hospital"},
        {"id": "3", "name": "Nursing Home"},
        {"id": "4", "name": "Outpatient"},
        {"id": "5", "name": "Long Term Care"},
        {"id": "6", "name": "Unknown"}        
     ];
                                                                                                                         
     $scope.lstIncidentEnvironmentF= [
        {"id": "2", "name": "Hôpital"},       
        {"id": "1", "name": "Maison"},
        {"id": "3", "name": "Maison de repos"},
        {"id": "4", "name": "Service de consultation externe"},
        {"id": "5", "name": "Soins de longue durée "},
        {"id": "6", "name": "Inconnu"}        
     ];
   
   
     $scope.lstRelationshipToAffectedPrsn= [
        {"id": "1", "name": "Health Care Provider"},                                  
        {"id": "2", "name": "Patient"}, 
        {"id": "3", "name": "Other"}
     ];  
                                                  
     $scope.lstRelationshipToAffectedPrsnF= [
        {"id": "1", "name": "Fournisseur de soins de santé"},                                  
        {"id": "2", "name": "Patient"}, 
        {"id": "3", "name": "Autre"}
     ];
  
     $scope.lstGender = [
        {"id": "1", "name": "Female"},                
        {"id": "2", "name": "Male"},
        {"id": "3", "name": "Unknown"}
     ];
    
     $scope.lstGenderF= [
        {"id": "1", "name": "Femme"},                
        {"id": "2", "name": "Homme"},
        {"id": "3", "name": "Inconnu"}
     ];
    
     $scope.lstIncidentType= [
        {"id": "1", "name": "Death"},                
        {"id": "2", "name": "Serious Injury"},
        {"id": "3", "name": "Injury"},
        {"id": "4", "name": "Potential for Death or Serious Injury"},         
        {"id": "5", "name": "Unknown"}
     ];

     $scope.lstIncidentTypeF= [
        {"id": "1", "name": "Mort"},                
        {"id": "2", "name": "Blessure grave"},
        {"id": "3", "name": "Blessure"},
        {"id": "4", "name": "Possibilité de mort our de blessure grave"},       
        {"id": "5", "name": "Inconnu"}
     ];	
     
     $scope.lstWeightOptions= [
        {"id": "1", "name": "Kilograms"},                
        {"id": "2", "name": "Pounds"}
     ];
  
     $scope.lstWeightOptionsF= [
        {"id": "1", "name": "Kilogrammes"},              
        {"id": "2", "name": "Livres"}
     ];
  
     $scope.lstDocumentTypes= [
        {"id": "52020", "name": "Advertisement"},                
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
   
     $scope.lstDocumentTypesF= [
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
        {"id": "52020", "name": "Publicité"},
        {"id": "52074", "name": "Rappel - Affaires Étrangères"},
        {"id": "52056", "name": "Rapport d'incident - Consommateur"},
        {"id": "52057", "name": "Rapport d'incident - Industrie"},      
        {"id": "52069", "name": "Spécifications du produit"},
        {"id": "52089", "name": "Autre"}
     ];    
    
     $scope.lstReleaseInfo= [
        {"id": "52131", "name": "Yes"},
        {"id": "52132", "name": "No"},
        {"id": "52133", "name": "Not Assessed"}
     ]; 
                        
     $scope.lstReleaseInfoF= [
        {"id": "52131", "name": "Oui"},
        {"id": "52132", "name": "Non"},
        {"id": "52133", "name": "Non évaluée"}
     ];   
  
     $scope.lstDeviceClassifications= [
        {"id": "1", "name": "I"},
        {"id": "2", "name": "II"},
        {"id": "3", "name": "III"},
        {"id": "4", "name": "IV"}
     ];
     
     $scope.lstEmittingRadiation= [
        {"id": "1", "name": "Yes"},
        {"id": "2", "name": "No"}
     ]; 
                                            
     $scope.lstEmittingRadiationF= [
        {"id": "1", "name": "Oui"},
        {"id": "2", "name": "Non"}
     ]; 
    
     $scope.lstSingleUse= [
        {"id": "1", "name": "Yes"},
        {"id": "2", "name": "No"}
     ]; 
                                                                      
     $scope.lstSingleUseF= [
        {"id": "1", "name": "Oui"},
        {"id": "2", "name": "Non"}
     ];
    
     $scope.lstAvailableEvaluation= [
        {"id": "1", "name": "Yes"},
        {"id": "2", "name": "No"}
     ]; 
                                                                                        
     $scope.lstAvailableEvaluationF= [
        {"id": "1", "name": "Oui"},
        {"id": "2", "name": "Non"}
     ];
    
     $scope.lstDeviceOptions= [
        {"id": "1", "name": "Investigation Testing"},
        {"id": "2", "name": "Licensed"},
        {"id": "3", "name": "Not Applicable"},
        {"id": "4", "name": "Not Approved"},
        {"id": "4", "name": "Special Access"},
        {"id": "4", "name": "Unknown"}
     ]; 
    
     $scope.lstDeviceOptionsF= [
        {"id": "1", "name": "Essais expérimentaux"},
        {"id": "2", "name": "Homologué"},
        {"id": "3", "name": "Non applicable"},
        {"id": "4", "name": "Sans approbation"},
        {"id": "4", "name": "Accès spécial"},
        {"id": "4", "name": "Inconnu"}
     ]; 
    
  //----------------------------END OF LIST------------------------------------------------------------------------------
    
    $scope.exportModel = function () {
        var formData = {};
        formData.report = $scope.report;
        formData.submitter = $scope.submitter;
        formData.complainant = $scope.complainant;
        formData.incident = $scope.incident; 
        formData.affectedPersons = $scope.affectedPersons; 
        formData.devices = $scope.devices;        
        formData.investigation = $scope.investigation;
        /*formData.documents = $scope.documents;*/
        formData.admin = $scope.admin;
        formData.form = $scope.form;
        formData.submission = $scope.submission;
        var x2js = new X2JS();
        var xmlDoc = x2js.json2xml_str(formData);
        var xmlDoc = "<?xml version=\"1.0\" encoding=\"UTF-8\"?><package>" + xmlDoc + "</package>"
        alert(xmlDoc);
    };

    function X2JS(v){var q="1.1.5";v=v||{};h();r();function h(){if(v.escapeMode===undefined){v.escapeMode=true;}v.attributePrefix=v.attributePrefix||"_";v.arrayAccessForm=v.arrayAccessForm||"none";v.emptyNodeForm=v.emptyNodeForm||"text";if(v.enableToStringFunc===undefined){v.enableToStringFunc=true;}v.arrayAccessFormPaths=v.arrayAccessFormPaths||[];if(v.skipEmptyTextNodesForObj===undefined){v.skipEmptyTextNodesForObj=true;}if(v.stripWhitespaces===undefined){v.stripWhitespaces=true;}v.datetimeAccessFormPaths=v.datetimeAccessFormPaths||[];}var g={ELEMENT_NODE:1,TEXT_NODE:3,CDATA_SECTION_NODE:4,COMMENT_NODE:8,DOCUMENT_NODE:9};function r(){function x(z){var y=String(z);if(y.length===1){y="0"+y;}return y;}if(typeof String.prototype.trim!=="function"){String.prototype.trim=function(){return this.replace(/^\s+|^\n+|(\s|\n)+$/g,"");};}if(typeof Date.prototype.toISOString!=="function"){Date.prototype.toISOString=function(){return this.getUTCFullYear()+"-"+x(this.getUTCMonth()+1)+"-"+x(this.getUTCDate())+"T"+x(this.getUTCHours())+":"+x(this.getUTCMinutes())+":"+x(this.getUTCSeconds())+"."+String((this.getUTCMilliseconds()/1000).toFixed(3)).slice(2,5)+"Z";};}}function t(x){var y=x.localName;if(y==null){y=x.baseName;}if(y==null||y==""){y=x.nodeName;}return y;}function o(x){return x.prefix;}function p(x){if(typeof(x)=="string"){return x.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;").replace(/\//g,"&#x2F;");}else{return x;}}function j(x){return x.replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#x27;/g,"'").replace(/&#x2F;/g,"/");}function l(B,y,A){switch(v.arrayAccessForm){case"property":if(!(B[y] instanceof Array)){B[y+"_asArray"]=[B[y]];}else{B[y+"_asArray"]=B[y];}break;}if(!(B[y] instanceof Array)&&v.arrayAccessFormPaths.length>0){var x=0;for(;x<v.arrayAccessFormPaths.length;x++){var z=v.arrayAccessFormPaths[x];if(typeof z==="string"){if(z==A){break;}}else{if(z instanceof RegExp){if(z.test(A)){break;}}else{if(typeof z==="function"){if(z(B,y,A)){break;}}}}}if(x!=v.arrayAccessFormPaths.length){B[y]=[B[y]];}}}function a(C){var A=C.split(/[-T:+Z]/g);var B=new Date(A[0],A[1]-1,A[2]);var z=A[5].split(".");B.setHours(A[3],A[4],z[0]);if(z.length>1){B.setMilliseconds(z[1]);}if(A[6]&&A[7]){var y=A[6]*60+Number(A[7]);var x=/\d\d-\d\d:\d\d$/.test(C)?"-":"+";y=0+(x=="-"?-1*y:y);B.setMinutes(B.getMinutes()-y-B.getTimezoneOffset());}else{if(C.indexOf("Z",C.length-1)!==-1){B=new Date(Date.UTC(B.getFullYear(),B.getMonth(),B.getDate(),B.getHours(),B.getMinutes(),B.getSeconds(),B.getMilliseconds()));}}return B;}function n(A,y,z){if(v.datetimeAccessFormPaths.length>0){var B=z.split(".#")[0];var x=0;for(;x<v.datetimeAccessFormPaths.length;x++){var C=v.datetimeAccessFormPaths[x];if(typeof C==="string"){if(C==B){break;}}else{if(C instanceof RegExp){if(C.test(B)){break;}}else{if(typeof C==="function"){if(C(obj,y,B)){break;}}}}}if(x!=v.datetimeAccessFormPaths.length){return a(A);}else{return A;}}else{return A;}}function w(z,E){if(z.nodeType==g.DOCUMENT_NODE){var F=new Object;var x=z.childNodes;for(var G=0;G<x.length;G++){var y=x.item(G);if(y.nodeType==g.ELEMENT_NODE){var D=t(y);F[D]=w(y,D);}}return F;}else{if(z.nodeType==g.ELEMENT_NODE){var F=new Object;F.__cnt=0;var x=z.childNodes;for(var G=0;G<x.length;G++){var y=x.item(G);var D=t(y);if(y.nodeType!=g.COMMENT_NODE){F.__cnt++;if(F[D]==null){F[D]=w(y,E+"."+D);l(F,D,E+"."+D);}else{if(F[D]!=null){if(!(F[D] instanceof Array)){F[D]=[F[D]];l(F,D,E+"."+D);}}(F[D])[F[D].length]=w(y,E+"."+D);}}}for(var A=0;A<z.attributes.length;A++){var B=z.attributes.item(A);F.__cnt++;F[v.attributePrefix+B.name]=B.value;}var C=o(z);if(C!=null&&C!=""){F.__cnt++;F.__prefix=C;}if(F["#text"]!=null){F.__text=F["#text"];if(F.__text instanceof Array){F.__text=F.__text.join("\n");}if(v.escapeMode){F.__text=j(F.__text);}if(v.stripWhitespaces){F.__text=F.__text.trim();}delete F["#text"];if(v.arrayAccessForm=="property"){delete F["#text_asArray"];}F.__text=n(F.__text,D,E+"."+D);}if(F["#cdata-section"]!=null){F.__cdata=F["#cdata-section"];delete F["#cdata-section"];if(v.arrayAccessForm=="property"){delete F["#cdata-section_asArray"];}}if(F.__cnt==1&&F.__text!=null){F=F.__text;}else{if(F.__cnt==0&&v.emptyNodeForm=="text"){F="";}else{if(F.__cnt>1&&F.__text!=null&&v.skipEmptyTextNodesForObj){if((v.stripWhitespaces&&F.__text=="")||(F.__text.trim()=="")){delete F.__text;}}}}delete F.__cnt;if(v.enableToStringFunc&&(F.__text!=null||F.__cdata!=null)){F.toString=function(){return(this.__text!=null?this.__text:"")+(this.__cdata!=null?this.__cdata:"");};}return F;}else{if(z.nodeType==g.TEXT_NODE||z.nodeType==g.CDATA_SECTION_NODE){return z.nodeValue;}}}}function m(E,B,D,y){var A="<"+((E!=null&&E.__prefix!=null)?(E.__prefix+":"):"")+B;if(D!=null){for(var C=0;C<D.length;C++){var z=D[C];var x=E[z];if(v.escapeMode){x=p(x);}A+=" "+z.substr(v.attributePrefix.length)+"='"+x+"'";}}if(!y){A+=">";}else{A+="/>";}return A;}function i(y,x){return"</"+(y.__prefix!=null?(y.__prefix+":"):"")+x+">";}function s(y,x){return y.indexOf(x,y.length-x.length)!==-1;}function u(y,x){if((v.arrayAccessForm=="property"&&s(x.toString(),("_asArray")))||x.toString().indexOf(v.attributePrefix)==0||x.toString().indexOf("__")==0||(y[x] instanceof Function)){return true;}else{return false;}}function k(z){var y=0;if(z instanceof Object){for(var x in z){if(u(z,x)){continue;}y++;}}return y;}function b(z){var y=[];if(z instanceof Object){for(var x in z){if(x.toString().indexOf("__")==-1&&x.toString().indexOf(v.attributePrefix)==0){y.push(x);}}}return y;}function f(y){var x="";if(y.__cdata!=null){x+="<![CDATA["+y.__cdata+"]]>";}if(y.__text!=null){if(v.escapeMode){x+=p(y.__text);}else{x+=y.__text;}}return x;}function c(y){var x="";if(y instanceof Object){x+=f(y);}else{if(y!=null){if(v.escapeMode){x+=p(y);}else{x+=y;}}}return x;}function e(z,B,A){var x="";if(z.length==0){x+=m(z,B,A,true);}else{for(var y=0;y<z.length;y++){x+=m(z[y],B,b(z[y]),false);x+=d(z[y]);x+=i(z[y],B);}}return x;}function d(D){var x="";var B=k(D);if(B>0){for(var A in D){if(u(D,A)){continue;}var z=D[A];var C=b(z);if(z==null||z==undefined){x+=m(z,A,C,true);}else{if(z instanceof Object){if(z instanceof Array){x+=e(z,A,C);}else{if(z instanceof Date){x+=m(z,A,C,false);x+=z.toISOString();x+=i(z,A);}else{var y=k(z);if(y>0||z.__text!=null||z.__cdata!=null){x+=m(z,A,C,false);x+=d(z);x+=i(z,A);}else{x+=m(z,A,C,true);}}}}else{x+=m(z,A,C,false);x+=c(z);x+=i(z,A);}}}}x+=c(D);return x;}this.parseXmlString=function(z){var B=window.ActiveXObject||"ActiveXObject" in window;if(z===undefined){return null;}var A;if(window.DOMParser){var C=new window.DOMParser();var x=null;if(!B){try{x=C.parseFromString("INVALID","text/xml").childNodes[0].namespaceURI;}catch(y){x=null;}}try{A=C.parseFromString(z,"text/xml");if(x!=null&&A.getElementsByTagNameNS(x,"parsererror").length>0){A=null;}}catch(y){A=null;}}else{if(z.indexOf("<?")==0){z=z.substr(z.indexOf("?>")+2);}A=new ActiveXObject("Microsoft.XMLDOM");A.async="false";A.loadXML(z);}return A;};this.asArray=function(x){if(x instanceof Array){return x;}else{return[x];}};this.toXmlDateTime=function(x){if(x instanceof Date){return x.toISOString();}else{if(typeof(x)==="number"){return new Date(x).toISOString();}else{return null;}}};this.asDateTime=function(x){if(typeof(x)=="string"){return a(x);}else{return x;}};this.xml2json=function(x){return w(x);};this.xml_str2json=function(x){var y=this.parseXmlString(x);if(y!=null){return this.xml2json(y);}else{return null;}};this.json2xml_str=function(x){return d(x);};this.json2xml=function(y){var x=this.json2xml_str(y);return this.parseXmlString(x);};this.getVersion=function(){return q;};}
  }]);