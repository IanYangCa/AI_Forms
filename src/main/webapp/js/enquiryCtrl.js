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
				scope.submission.testMethods = {'lkpCategoryId':[]};
				if (language == "en") {
					showDocumentTypeMessageObject = scope.documentTypeMessagesArray;
				} else {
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
			commonCtrlMethods.updateCheckBoxValue($scope, checkBoxArrays);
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
	$scope.submission={'testMethods':{'lkpCategoryId':[]}};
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
	$scope.addCategory=function(object,target)
	{
		if(target == undefined || target == null){
			target = [];
		}
    	 angular.forEach(object, function(value) {
 		    if(value.isSelected) {
 		    	target.push(value.id);
 		    }
 		});	
	}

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
		{"id":"725001", "name":"Cosmetic Question"},
		{"id":"732000", "name":"Documentation Request"},
		{"id":"629905", "name":"Follow-Up On Customs/Border Decision"},
		{"id":"725002", "name":"Product Labelling Question"},
		{"id":"629910", "name":"Recalled Product Question"},
		{"id":"629911", "name":"Regulatory Requirements/Standards"},
		{"id":"-1", "name":"Test Method Request"},
		{"id":"629909", "name":"General Information Request"}
	];
	$scope.lstProgrammeConsumerF = [
		{"id":"732000", "name":"Demande de documentation"},
		{"id":"-1", "name":"Demande de méthode d'essai"},
		{"id":"725002", "name":"Question sur l'étiquetage des produits"},
		{"id":"725001", "name":"Question sur les cosmétiques"},
		{"id":"629911", "name":"Question sur les exigences réglementatires / normes"},
		{"id":"629910", "name":"Question sur un produit rappelé"},
		{"id":"629905", "name":"Suivi d’une décision douanière/frontalière"},
		{"id":"629909", "name":"Demande d'informations générales"}
	];
	$scope.lstTestMethodChemistrys = [
		{'id':'623901','name':'(C02.2.2) Determination of Total Lead in Surface Coating Materials in Consumer Products by Inductively Coupled Plasma Optical Emission Spectroscopy (ICP-OES) Effective 2024-11-27'},
		{'id':'623902','name':'(C02.3.1) Determination of Total Lead and Cadmium in Plastic Consumer Products by Inductively Coupled Plasma Optical Emission Spectroscopy (ICP-OES) Effective 2021-02-22'},
		{'id':'612862','name':'(C02.4.1) Determination of Total Lead and Cadmium in Metallic Consumer Products by Inductively Coupled Plasma Optical Emission Spectroscopy (ICP-OES) Effective 2019-03-15'},
		{'id':'612867','name':'(C05) Determination of Total Metals in Cosmetic Samples by Closed-Vessel Microwave Digestion and ICP-MS Analysis Effective 2022-06-08'},
		{'id':'612868','name':'(C07) Determination of Total Mercury in Surface Coating Materials, Applied Coatings, and Cosmetic Samples by Direct Mercury Analyzer Wide Range (DMA 80 WR) Effective 2023-07-19'},
		{'id':'669355','name':'(C08.1) Determination of Migratable Arsenic (As), Barium (Ba), Cadmium (Cd), Antimony (Sb), and Selenium (Se) in Applied Surface Coating Materials by ICP-OES Effective 2022-10-18'},
		{'id':'612870','name':'(C09) Determination of Leachable Lead in Kettles by ICP-MS Effective 2024-09-27'},
		{'id':'711013','name':'(C10.1)Determination of Migratable Lead and Cadmium from Glazed Ceramics and Glassware by ICP-OES Effective 2024-01-04'},
		{'id':'612872','name':'(C11.1) Determination of α-pinene, D-Limonene and α-terpineol in Consumer Products by Gas Chromatography-Mass Spectrometry (GC-MS) Effective 2020-07-08'},
		{'id':'612873','name':'(C11.2) Determination of Ethylene Glycol and Di-Ethylene Glycol in Consumer Products by Gas Chromatography-Mass Spectrometry (GC-MS) Effective 2020-08-10'},
		{'id':'623906','name':'(C13.1) Determination of the pH of Cosmetics and Similar Consumer Products using the PC-Titrate Instrument Effective 2021-05-05'},
		{'id':'612874','name':'(C14.2) Determination of Acid and Alkali Reserves of Consumer Products by Titration Effective 2020-06-29'},
		{'id':'612886','name':'(C23) Determination of the Flame Projection and Flashback of Consumer Products Enclosed in Pressurized Containers Effective 2021-05-13'},
		{'id':'612887','name':'(C23.1) Determination of the Flame Projection and Flashback of Consumer Products Enclosed in Pump-Spray Containers Effective 2021-05-13'},
		{'id':'612888','name':'(C23.2) Determination of the Flame Projection and Flashback of Cosmetic Products Effective 2021-05-13'},
		{'id':'612893','name':'(C27) Automatic Determination of the Kinematic Viscosity of Transparent and Opaque Liquids by miniAV Automatic Viscometer Effective 2021-04-22'},
		{'id':'612896','name':'(C29) Determination of Leakage in Child Resistant Containers Effective 2021-06-09'},
		{'id':'612897','name':'(C30) Determination of Boric Acid and Salts of Boric Acid in Toys by ICP-MS Effective 2019-12-13'},
		{'id':'614855','name':'(C34.3) Determination of Phthalates in Polyvinyl Chloride Consumer Products by GC/EI-MS Effective 2025-01-24'},
		{'id':'614860','name':'(C38.1) Determination of Tris (2-Chloroethyl) Phosphate (TCEP) in Polyurethane Children\'s Products and Similar Consumer Products by Accelerated Solvent Extraction (ASE) and GC-MS (C38.1) Effective 2024-06-28'},
		{'id':'614865','name':'(C42) Determination of para-Phenylenediamine (PPD) in cosmetics and similar consumer products by GC-MS Effective 2023-03-16'}
	];
	$scope.lstTestMethodChemistrysF = [
		{'id':'623901','name':'(C02.2.2) Détermination de la teneur totale en plomb de matériaux de revêtement de surface sur les produits de consommation par spectroscopie d\'émission optique à plasma à couplage inductif ICP-OES Mise en vigueur 2024-11-27'},
		{'id':'623902','name':"(C02.3.1) Détermination du plomb et du cadmium totaux dans les produits de consommation en plastique par spectroscopie d'émission optique à plasma à couplage inductif (ICP-OES) Mise en vigueur 2021-02-22"},
		{'id':'612862','name':"(C02.4.1) Détermination de la quantité totale de plomb et de cadmium dans les produits de consommation métalliques par Spectroscopie d'émission optique à plasma à couplage inductif (ICP-OES) Mise en vigueur 2019-03-15"},
		{'id':'612867','name':"(C05) Détermination de la teneur totale en métaux dans les produits cosmétiques par digestion par micro-ondes en récipient hermétique et analyse par ICP-MS. En vigueur 2022-06-08"},
		{'id':'612868','name':"(C07) Détermination de la teneur totale en mercure des matériaux de revêtement de surface, des revêtements appliqués et des échantillons de cosmétiques par analyseur de mercure direct à large éventail (DMA 80 WR) Mise en vigueur 2023-07-19"},
		{'id':'669355','name':"(C08.1) Détermination de la migration chimique de l'arsenic (As), du baryum (Ba), du cadmium (Cd), de l'antimoine (Sb) et du sélénium (Se) dans les revêtements appliqués avec un ICP-OES Mise en vigueur 2022-10-18"},
		{'id':'612870','name':"(C09) Mesure du plomb lixiviable dans les bouilloires par ICP-MS Mise en vigueur 2024-09-27"},
		{'id':'711013','name':'(C10.1) Détermination de la quantité de plomb et de cadmium migrables dans les produits céramiques émaillés et les produits de verre par spectrométrie d\'absorption atomique de flamme Mise en vigueur 2024-01-04'},
		{'id':'612872','name':'(C11.1) Analyse de l\'alpha-pinène, du D-limonène et de l\'alpha-terpinéol dans les produits de consommation par chromatographie en phase gazeuse-spectrométrie de masse (GC-MS), à l\'aide d\'extraction en phase solide Mise en vigueur 2020-07-08'},
		{'id':'612873','name':"(C11.2) Analyse de l'éthylène glycol et du diéthylène glycol dans produits de consommation par chromatographie en phase gazeuse-spectrométrie de masse GC-MS Mise en vigueur 2020-08-10"},
		{'id':'623906','name':'(C13.1) Détermination du pH des cosmétiques et des produits de consommation similaires à l\'aide de l\'instrument PC-Titrate Mise en vigueur 2021-05-05'},
		{'id':'612874','name':"(C14.2) Détermination des réserves acides et alcalines des Produits de consommation par titrage Mise en vigueur 2020-06-29"},
		{'id':'612886','name':"(C23) Détermination de la longueur de la projection de la flamme et du retour de flamme des produits de consommation emballés dans des contenants sous pression Mise en vigueur 2021-05-13"},
		{'id':'612887','name':"(C23.1) Analyse de la projection de la flamme et du retour de flamme des produits de consommation contenus dans un atomiseur Mise en vigueur 2021-05-13"},
		{'id':'612888','name':"(C23.2) Analyse de la projection de la flamme et du retour de flamme des produits cosmétiques Mise en vigueur 2021-05-13"},
		{'id':'612893','name':'(C27) Mesure de la viscosité cinématique des liquides transparents et opaques par viscosimètre automatique miniAV Mise en vigueur 2021-04-22'},
		{'id':'612896','name':"(C29) Analyse des fuites dans les emballages de sécurité pour les enfants Mise en vigueur 2021-06-09"},
		{'id':'612897','name':'(C30) Analyse de l\'acide borique et des sels d\'acide borique dans les jouets Mise en vigueur 2019-12-13'},
		{'id':'614855','name':'(C34.3) Détermination de la teneur en esters de phtalate des produits de consommation à base de poly(chlorure de vinyle) par GC-/EI-MS Mise en vigueur 2025-01-24'},
		{'id':'614860','name':"(C38.1) Détermination de la teneur de tris (2-chloroéthyle) phosphate dans les produits pour enfants en polyuréthane et des produits de consommation similaires par extraction accélérée de solvant et GC-MS Mise en vigueur 2024-06-28"},
		{'id':'614865','name':"(C42) Détermination de la para-Phénylènediamine (PPD) dans les cosmétiques et produits de consommation similaires par analyse GC-MS Mise en vigueur 2023-03-16"}
	];
	$scope.lstTestMethodFlammabilitys = [
		{'id':'614886','name':'(F02) Flammability of toys (dolls, plush toys, and soft toys) Effective 2024-11-22'},
		{'id':'614891','name':'(F17) Flammability of loose-fitting children\'s sleepwear Effective 2025-06-10'},
		{'id':'614892','name':'(F19) Test method for lighters Effective 2025-04-11'}
	];
	$scope.lstTestMethodFlammabilitysF = [
		{'id':'614886','name':'(F02) Inflammabilité des jouets (poupées, jouets en peluche et jouets mous) Mise en vigueur 2024-11-22'},
		{'id':'614891','name':'(F17) Inflammabilité des vêtements de nuit amples pour enfants Mise en vigueur 2025-06-10'},
		{'id':'614892','name':"(F19) Méthode d'essai des briquets Mise en vigueur 2025-04-11"}
	];
	$scope.lstTestMethodMechanicals = [
		{'id':'614894','name':'(M00.1) Small Components (consumer product including its components, parts or accessories) Effective 2024-02-26'},
		{'id':'614895','name':'(M00.2) Sharp Edges (consumer product including its components, parts or accessories) Effective 2025-01-24'},
		{'id':'614896','name':'(M00.3) Sharp Points (consumer product including its components, parts or accessories) Effective 2024-02-29'},
		{'id':'614897','name':'(M00.4) Eye / Nose Security - Dolls, Plush Toys and Soft Toys Effective 2025-04-03'},
		{'id':'614898','name':'(M01.1) Reasonably Foreseeable Use - Toys Effective 2024-03-11'},
		{'id':'614899','name':'(M03) Flexible Film Bags Effective 2025-01-15'},
		{'id':'614900','name':'(M04) Sound Level of Toys Effective 2025-07-25'},
		{'id':'614901','name':'(M05) Rattles Effective 2024-04-29'},
		{'id':'614902','name':'(M08) Playpens Effective 2022-01-12'},
		{'id':'614903','name':'(M09) Pacifiers and Other Similar Consumer Products Effective 2025-07-11'},
		{'id':'614904','name':'(M12.1) Cribs Effective 2024-09-11'},
		{'id':'614905','name':'(M12.2) Cradles Effective 2023-12-28'},
		{'id':'614906','name':'(M12.3) Bassinets Effective 2023-12-28'},
		{'id':'664954','name':'(M12.4) Accessories and Stands Effective 2023-12-28'},
		{'id':'632900','name':'(M22) Corded Window Coverings Effective 2023-10-25'}
	];
	$scope.lstTestMethodMechanicalsF = [
		{'id':'614894','name':'(M00.1) Petites pièces (produit de consommation incluant ses composants, pièces ou accessoires) Mise en vigueur 2024-02-26'},
		{'id':'614895','name':'(M00.2) Rebords acérés (produit de consommation incluant ses composants, pièces ou accessoires) Mise en vigueur 2025-01-24'},
		{'id':'614896','name':'(M00.3) Pointes aiguës (produit de consommation incluant ses composants, pièces ou accessoires) Mise en vigueur 2024-02-29'},
		{'id':'614897','name':'(M00.4) Sécurité des yeux et du nez – Poupées, jouets en peluche et jouets mous Mise en vigueur 2025-04-03'},
		{'id':'614898','name':'(M01.1) Usage raisonnablement prévisible - jouets Mise en vigueur 2024-03-11'},
		{'id':'614899','name':'(M03) Sacs de plastique souple Mise en vigueur 2025-01-15'},
		{'id':'614900','name':'(M04) Niveau sonore des jouets Mise en vigueur 2025-07-25'},
		{'id':'614901','name':'(M05) Hochets Mise en vigueur 2024-04-29'},
		{'id':'614902','name':'(M08) Parcs pour enfants Mise en vigueur 2022-01-12'},
		{'id':'614903','name':'(M09) Sucettes et autres produits de consommation semblables Mise en vigueur 2025-07-11'},
		{'id':'614904','name':"(M12.1) Lits d'enfant Mise en vigueur 2024-09-11"},
		{'id':'614905','name':'(M12.2) Berceaux Mise en vigueur 2023-12-28'},
		{'id':'614906','name':'(M12.3) Moïses Mise en vigueur 2023-12-28'},
		{'id':'664954','name':'(M12.4) Accessoires et soutiens Mise en vigueur 2023-12-28'},
		{'id':'632900','name':'(M22) Couvre fenêtres à cordes Mise en vigueur 2023-10-25'}
	];
	$scope.lstDocumentTypesFood= [
		{"id": "52023", "name": "Correspondence"},                
		{"id": "52089", "name": "Other Documents"}                                 
		];

	$scope.lstDocumentTypesFoodF= [
		{"id": "52023", "name": "Correspondance"},                
		{"id": "52089", "name": "Autres documents"}
		];

	$scope.lstDocumentTypesHP= [
		{"id":"", "name":""},
		{"id":"", "name":""}
	];
	$scope.lstDocumentTypesHPF= [
		{"id":"", "name":""},
		{"id":"", "name":""}
	];
	$scope.lstCosmeticQs = [
		{"id":"1", "name":"General Cosmetic Enquiry"},
		{"id":"2", "name":"Cosmetic Notification Follow-up"}
	];
	$scope.lstCosmeticQsF = [
		{"id":"1", "name":"Question générale sur les cosmétiques"},
		{"id":"2", "name":"Suivi sur une déclaration de cosmétique"}
	];

	$scope.lstDocumentReqs = [
		{"id":"1","name":"Advanced Notice of Importation (ANI)"},
		{"id":"2","name":"Children’s Sleepwear Flammability Guidelines"},
		{"id":"3","name":"Corded Window Covering Related Documents"},
		{"id":"5","name":"Importing, exporting or transhipping consumer products and cosmetics for commercial purposes"},
		{"id":"7","name":"Industry Guide to Second-hand Products"},
		{"id":"4","name":"Instrument Choice Framework"},
		{"id":"6","name":"Risk Assessment Framework"},
		{"id":"8","name":"Toys Age Classification Guidelines"},
		{"id":"9","name":"Other"}
	];
	$scope.lstDocumentReqsF = [
		{"id":"6","name":"Cadre d'évaluation des risques"},
		{"id":"4","name":"Cadre régissant le choix des instruments"},
		{"id":"3","name":"Documents relatifs aux couvre fenêtres à cordes"},
		{"id":"8","name":"Guide de classification par âge pour les jouets"},
		{"id":"7","name":"Guide destiné à l'industrie sur les produits usagés"},
		{"id":"5","name":"L'importation, l'exportation ou le transbordement de produits de consommation et de cosmétiques à des fins commerciales"},
		{"id":"1","name":"Préavis d’importation"},
		{"id":"2","name":"Vêtements de nuit pour enfants : Lignes directrices concernant les exigences en matière d’inflammabilité"},
		{"id":"9","name":"Autre"}
	];
	$scope.lstContactTypes = [
		{"id":"51746", "name":"Consumer"},
		{"id":"51748", "name":"Distributor"},
		{"id":"51749", "name":"Importer"},
		{"id":"51766", "name":"Laboratory"},
		{"id":"51751", "name":"Manufacturer"},
		{"id":"51753", "name":"Notifier"},
		{"id":"51768", "name":"Other Government Department"},
		{"id":"51769", "name":"Other"}
	];
	$scope.lstContactTypesF = [
		{"id":"51768", "name":"Autre ministère"},
		{"id":"51746", "name":"Consommateur"},
		{"id":"51753", "name":"Déclarant"},
		{"id":"51748", "name":"Distributeur"},
		{"id":"51751", "name":"Fabricant"},
		{"id":"51749", "name":"Importateur"},
		{"id":"51766", "name":"Laboratoire"},
		{"id":"51769", "name":"Autre"}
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

	$scope.exportExclusions = [
		{'section': 'submitter', 'fields': [{'name': 'lstCountry'}, {'name': 'otherCountry'}, {'name': 'lstProvince'}, {'name':'lstState'}, {'name': 'region'}]}, 
		{'section': 'form', 'fields': [{'name': 'instructions'}, {'name': 'assignCaseNo'}, {'name': 'submissionNo'},{'name':'formEnvironment'}]},
		{'section': 'report', 'fields': [{'name': 'caseNo'},{'name':'lkpPurposeId'}]},
		{'section': 'submission', 'fields': [{'name': 'testMethods'}]},
		{'section': 'documents.document', 'fields': [{'name': 'fileDataUrl'},{'name':'fileSize'}]}
	];

	$scope.nameSpace="http://www.hc-sc.gc.ca/schema/HCE-ESC-0001.08";
	var checkBoxArrays = 
		[ {'section': 'submission.docReqs', 'fields': {'name':'lkpCategoryId'},'scopeArrayE': 'lstDocumentReqs', 'scopeArrayF':'lstDocumentReqsF'},
		  {'section': 'submission.optCosmeticQ', 'fields': {'name':'lkpCategoryId'},'scopeArrayE': 'lstCosmeticQs', 'scopeArrayF':'lstCosmeticQsF'},
		  {'section': 'submission.testMethodChemicals', 'fields': {'name':'lkpCategoryId'},'scopeArrayE': 'lstTestMethodChemistrys', 'scopeArrayF':'lstTestMethodChemistrysF'},
		  {'section': 'submission.testMethodFlammabilitys', 'fields': {'name':'lkpCategoryId'},'scopeArrayE':'lstTestMethodFlammabilitys','scopeArrayF':'lstTestMethodFlammabilitysF'},
		  {'section': 'submission.testMethodMechanicals', 'fields': {'name':'lkpCategoryId'},'scopeArrayE':'lstTestMethodMechanicals','scopeArrayF':'lstTestMethodMechanicalsF'}
	  ];	

	$scope.formDataChange = function() {
		var language = $("html").attr("lang");
		$scope.saveHiddenFieldValues();
		if(!$scope.submission.docReqs){
			$scope.submission.docReqs = {};
		}
		if(!$scope.submission.testMethodChemicals){
			$scope.submission.testMethodChemicals = {};
		}
		if(!$scope.submission.testMethodFlammabilitys){
			$scope.submission.testMethodFlammabilitys = {};
		}
		if(!$scope.submission.testMethodMechanicals){
			$scope.submission.testMethodMechanicals = {};
		}
		$scope.submission.docReqs.lkpCategoryId = [];
		$scope.submission.testMethodChemicals.lkpCategoryId = [];
		$scope.submission.testMethodFlammabilitys.lkpCategoryId = [];
		$scope.submission.testMethodMechanicals.lkpCategoryId = [];
		if(language == 'fr'){
			$scope.addCategory($scope.lstDocumentReqsF, $scope.submission.docReqs.lkpCategoryId);
			$scope.addCategory($scope.lstTestMethodChemistrysF, $scope.submission.testMethodChemicals.lkpCategoryId);
			$scope.addCategory($scope.lstTestMethodFlammabilitysF, $scope.submission.testMethodFlammabilitys.lkpCategoryId);
			$scope.addCategory($scope.lstTestMethodMechanicalsF, $scope.submission.testMethodMechanicals.lkpCategoryId);
		} else {
			$scope.addCategory($scope.lstDocumentReqs, $scope.submission.docReqs.lkpCategoryId);
			$scope.addCategory($scope.lstTestMethodChemistrys, $scope.submission.testMethodChemicals.lkpCategoryId);
			$scope.addCategory($scope.lstTestMethodFlammabilitys, $scope.submission.testMethodFlammabilitys.lkpCategoryId);
			$scope.addCategory($scope.lstTestMethodMechanicals, $scope.submission.testMethodMechanicals.lkpCategoryId);
		}
		commonCtrlMethods.updateFormSaveUrlNOTIEBrowser($scope.exportSections,
				$scope.exportExclusions,
				$scope.nameSpace, $scope)
	};
	$scope.loadCheckboxes = function(arrays, idlsts){
		$(idlsts).each(function(){
			var val = this;
			$(arrays).each(function(){
				value = this;
				if(value.id == val){
					value.isSelected = true;
				} else {
					value.isSelected = false;
				}
			});
		});
	}
	$scope.importFormData = function() {
		$scope.isAutoFillForDocumentType=true;
		commonCtrlMethods.formDataImport($scope, checkBoxArrays);
	};

	$scope.formDataChangeIEBrowserOnly = function() {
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
		if($scope.prgrmId == 2)
			$scope.submitter.lkpContactContextId=51752;
		if($scope.submission.lkpCaseSubtypeId == -1){
			$scope.submission.optDocumentOther = null;
			$scope.submission.optCosmeticQ = null;
			$scope.submission.docReqs = null;
			$scope.submission.optDocumentOther = null;
			$scope.submission.testMethods = null;
			$scope.clearSelected($scope.lstDocumentReqs);
			$scope.clearSelected($scope.lstDocumentReqsF);
		} else if($scope.submission.lkpCaseSubtypeId == 732000){
			$scope.submission.optCosmeticQ = null;
			$scope.submission.testMethods = null;
			$scope.submission.testMethodChemicals = null;
			$scope.submission.testMethodFlammabilitys = null;
			$scope.submission.testMethodMechanicals = null;
			$scope.clearSelected($scope.lstTestMethodChemistrys);
			$scope.clearSelected($scope.lstTestMethodChemistrysF);
			$scope.clearSelected($scope.lstTestMethodFlammabilitys);
			$scope.clearSelected($scope.lstTestMethodFlammabilitysF);
			$scope.clearSelected($scope.lstTestMethodMechanicals);
			$scope.clearSelected($scope.lstTestMethodMechanicalsF);
		} else if($scope.submission.lkpCaseSubtypeId == 725001){
			$scope.submission.optDocumentOther = null;
			$scope.submission.docReqs = null;
			$scope.submission.testMethods = null;
			$scope.submission.testMethodChemicals = null;
			$scope.submission.testMethodFlammabilitys = null;
			$scope.submission.testMethodMechanicals = null;
			$scope.clearSelected($scope.lstDocumentReqs);
			$scope.clearSelected($scope.lstDocumentReqsF);
			$scope.clearSelected($scope.lstTestMethodChemistrys);
			$scope.clearSelected($scope.lstTestMethodChemistrysF);
			$scope.clearSelected($scope.lstTestMethodFlammabilitys);
			$scope.clearSelected($scope.lstTestMethodFlammabilitysF);
			$scope.clearSelected($scope.lstTestMethodMechanicals);
			$scope.clearSelected($scope.lstTestMethodMechanicalsF);
		} else {
			$scope.submission.optDocumentOther = null;
			$scope.submission.optCosmeticQ = null;
			$scope.submission.docReqs = null;
			$scope.submission.testMethods = null;
			$scope.submission.testMethodChemicals = null;
			$scope.submission.testMethodFlammabilitys = null;
			$scope.submission.testMethodMechanicals = null;
			$scope.clearSelected($scope.lstDocumentReqs);
			$scope.clearSelected($scope.lstDocumentReqsF);
			$scope.clearSelected($scope.lstTestMethodChemistrys);
			$scope.clearSelected($scope.lstTestMethodChemistrysF);
			$scope.clearSelected($scope.lstTestMethodFlammabilitys);
			$scope.clearSelected($scope.lstTestMethodFlammabilitysF);
			$scope.clearSelected($scope.lstTestMethodMechanicals);
			$scope.clearSelected($scope.lstTestMethodMechanicalsF);
		}
	}

	$scope.exportModel = function () {
		var language = $("html").attr("lang");
		var nameSpace = $scope.nameSpace;
		$scope.saveHiddenFieldValues();
		if(! $scope.submission.docReqs){
			$scope.submission.docReqs = {};
		}
		if(! $scope.submission.testMethodChemicals){
			$scope.submission.testMethodChemicals = {};
		}
		if(! $scope.submission.testMethodFlammabilitys){
			$scope.submission.testMethodFlammabilitys = {};
		}
		if(! $scope.submission.testMethodMechanicals){
			$scope.submission.testMethodMechanicals = {};
		}
		$scope.submission.docReqs.lkpCategoryId = [];
		$scope.submission.testMethodChemicals.lkpCategoryId = [];
		$scope.submission.testMethodFlammabilitys.lkpCategoryId = [];
		$scope.submission.testMethodMechanicals.lkpCategoryId = [];
		if (language=="en") {
			$scope.addCategory($scope.lstDocumentReqs, $scope.submission.docReqs.lkpCategoryId);
			$scope.addCategory($scope.lstTestMethodChemistrys, $scope.submission.testMethodChemicals.lkpCategoryId);
			$scope.addCategory($scope.lstTestMethodFlammabilitys, $scope.submission.testMethodFlammabilitys.lkpCategoryId);
			$scope.addCategory($scope.lstTestMethodMechanicals, $scope.submission.testMethodMechanicals.lkpCategoryId);
		} else if (language="fr") {
			$scope.addCategory($scope.lstDocumentReqsF, $scope.submission.docReqs.lkpCategoryId);
			$scope.addCategory($scope.lstTestMethodChemistrysF, $scope.submission.testMethodChemicals.lkpCategoryId);
			$scope.addCategory($scope.lstTestMethodFlammabilitysF, $scope.submission.testMethodFlammabilitys.lkpCategoryId);
			$scope.addCategory($scope.lstTestMethodMechanicalsF, $scope.submission.testMethodMechanicals.lkpCategoryId);
		}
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
	$scope.checkPoint = function(value){
		console.log("check me " + value);
		return true;
	};
	$scope.clearSelected = function(dropdownlist){
		angular.forEach(dropdownlist, function(item) {
		    if(item.isSelected) {
		    	item.isSelected = false;
		    }
		});	
	}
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
