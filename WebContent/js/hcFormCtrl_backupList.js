//Consumer
//form1.hidden_fields.ddlConsumerIndustryTypeCode.rawValue = "51746";  //Consumer
//form1.hidden_fields.ddlProgramCode.rawValue = "1"; //Consumer Product Safety	
//form1.hidden_fields.ddlCaseTypeCode.rawValue = "51605"; //Incident-Consumer
//form1.hidden_fields.ddlSubjectTypeCode.rawValue = "1"; //Product
//

//Transport

//form1.hidden_fields.ddlSubjectTypeCode.rawValue = "1"; //Product
//form1.hidden_fields.ddlCaseTypeCode.rawValue = "535062"; //Transport form
//form1.hidden_fields.ddlCaseSubTypeCode.rawValue = "535063"; //Transport form
//set the default report type code as Update
//form1.hidden_fields.ddlReportTypeCode.rawValue = "52387"; //Update
//set the consumer industry type code as 
//form1.hidden_fields.ddlConsumerIndustryTypeCode.rawValue = "51746"; //Consumer but why this?

//FOOD
//form1.sfNotifier.ddlNotifierContactTypeCode = 531062; //Petitioner Requ�rant
//form1.hidden_fields.ddlProgramCode.rawValue = "2"; Food

//Cosmetic
//form1.hidden_fields.ddlProgramCode = "1";	
//form1.hidden_fields.ddlCaseTypeCode = "51609";	
//	form1.hidden_fields.ddlSubjectTypeCode = "1";
//form1.sfNotifier.ddlNotifierContactTypeCode = 51753;  Notifier
//case "New":							
//		form1.hidden_fields.ddlNotificationTypeCode.rawValue = "520050";
//		form1.hidden_fields.ddlCaseSubTypeCode.rawValue = "51678"; 
//case "Modification":					
//		form1.hidden_fields.ddlNotificationTypeCode.rawValue = "520051";
//		form1.hidden_fields.ddlCaseSubTypeCode.rawValue = "51679";
//case "Arr�t de la vente":					
//		form1.hidden_fields.ddlNotificationTypeCode.rawValue = "520052";
//		form1.hidden_fields.ddlCaseSubTypeCode.rawValue = "51680";

var formApp = angular.module('hcFormApp', []);

formApp.controller('hcFormCtrl', function ($scope) {
   
    
    $scope.affectedpersons = [ 
        {'incidentdate': '', 'sex': '', 'agerange': '', 'ageyear': '', 'agemonth': '', 'incidenttype': '', 'injury': '', 'treatment': '', 'bodypart': ''}];                 
  
    $scope.addAffectedPerson = function () {
    	$scope.affectedpersons.push({'incidentdate': '', 'sex': '', 'agerange': '', 'ageyear': '', 'agemonth': '', 'incidenttype': '', 'injury': '', 'treatment': '', 'bodypart': ''});
    };

    $scope.deleteAffectedPerson = function (index) {
        $scope.affectedpersons.splice(index, 1);
    };
    
    $scope.documents = [ {'loadFile':'', 'doctype': '', 'title': ''}];    
    
    $scope.addDocument = function () {
        $scope.affectedpersons.push({'loadFile':'', 'doctype': '', 'title': ''});
    };

    $scope.deleteDocument = function (index) {
        $scope.affectedpersons.splice(index, 1);
    };   
   
    //Transport
    $scope.lstPrograms= [
       {"id": "1", "name": "Consumer Product Safety"},                
       {"id": "1", "name": "Cosmetics"},
       {"id": "2", "name": "Pre-market Food"},
       {"id": "3", "name": "Drugs and Natural Health Products"},
       {"id": "5", "name": "Medical Devices"}
    ];
    $scope.lstProgramsF= [
       {"id": "1", "name": "S�curit� des produits de consommation"},                
       {"id": "1", "name": "Cosm�tiques"},
       {"id": "2", "name": "Alimentation pr�-march�"},
       {"id": "3", "name": "M�dicaments et produits de sant� naturels"},
       {"id": "5", "name": "Instruments m�dicaux"}
    ];     
    
    //Food Market
    $scope.lstFoodTypes= [
       {"id": "527061", "name": "Food Additives"},                
       {"id": "531125", "name": "Infant Formula"},
       {"id": "531124", "name": "Novel Foods"},
       {"id": "531057", "name": "Supplemented Foods"}
    ]; 
    
    $scope.lstFdTypesF= [
       {"id": "527061", "name": "Additifs alimentaires"},                
       {"id": "531125", "name": "Formules pour enfant"},
       {"id": "531124", "name": "Nouveaux aliments"},
       {"id": "531057", "name": "Aliments enrichis"}
    ]; 
    
    $scope.lstFdSubTypesAdditive= [
       {"id": "531056", "name": "New Food Additive"},                
       {"id": "527063", "name": "Extension of Use"},
       {"id": "532061", "name": "Level of Use Change"}
    ]; 
    
    $scope.lstFdSubTypesAdditiveF= [
       {"id": "531056", "name": "Additif alimentaire nouveau"},                
       {"id": "527063", "name": "�largissement d'utilisation"},
       {"id": "532061", "name": "Niveau de changement d'utilisation"}
    ];
   
    $scope.lstFdSubTypesFormula= [
       {"id": "531129", "name": "New Infant Formula"},                
       {"id": "531130", "name": "Major Change"},
       {"id": "531131", "name": "Minor Change"}
    ]; 
                                
    $scope.lstFdSubTypesFormulaF= [
      {"id": "531129", "name": "Nouvelle pr�paration pour nourrisson"},                
      {"id": "531130", "name": "Changement majeur"},
      {"id": "531131", "name": "Changement mineur"}
    ];
    
   $scope.lstFdSubTypesNovelFd= [
     {"id": "531126", "name": "GMO"},                
     {"id": "531128", "name": "New Novel Food"},
     {"id": "531127", "name": "Novel Process"}
   ]; 
                                                           
   $scope.lstlstFdSubTypesNovelFdF= [
     {"id": "531126", "name": "Organisme g�n�tiquement modifi� (OGM)"},                
     {"id": "531127", "name": "Processus pour produits nouveaux"},
     {"id": "531128", "name": "Produit nouveau"}
   ];
   
   $scope.lstFdSubTypesSuppFd= [
     {"id": "531058", "name": "CED"},                
     {"id": "531059", "name": "Non-CED"},
     {"id": "531060", "name": "Meal Replacement"},
     {"id": "531061", "name": "Nutrition Supplements"}
   ]; 
                                                                                       
  $scope.lstlstFdSubTypesSuppFdF= [
    {"id": "531058", "name": "Boisson �nergisante caf�in�e"},                
    {"id": "531059", "name": "Boisson �nergisante non-caf�in�e"},
    {"id": "531061", "name": "Substitut de nutrition"},
    {"id": "531060", "name": "Substitut de repas"}
  ];
  
  $scope.lstWhoAreYouFd= [
     {"id": "51746", "name": "Consumer"},                
     {"id": "531063", "name": "Consultant"},
     {"id": "51751", "name": "Manufacturer"},
     {"id": "531062", "name": "Petitioner"}
  ];
  
  $scope.lstWhoAreYouFdF= [
    {"id": "51746", "name": "Consommateurs"},                
    {"id": "531063", "name": "Consultant"},
    {"id": "51751", "name": "Fabricant"},
    {"id": "531062", "name": "Requ�rant"}
  ];
  
  $scope.lstSubjectTypes= [
    {"id": "1", "name": "Product"},                
    {"id": "2", "name": "Substance"}
  ];
  
  $scope.lstSubjectTypesF= [
    {"id": "1", "name": "Produit"},                
    {"id": "2", "name": "Substance"}
  ];
  
  $scope.lstDocumentTypesFd= [
    {"id": "531067", "name": "Response to Deficiency"},                
    {"id": "531068", "name": "Submission Package"}
  ];
                         
  $scope.lstDocumentTypesFd= [
    {"id": "531067", "name": "R�ponse a une d�ficience"},                
    {"id": "531068", "name": "Soumission"}
  ];
  
  //Cosmetic
  $scope.lstNotificationTypes= [
	{"id": "520050", "name": "New"},
    {"id": "520051", "name": "Amendment"},                
    {"id": "520052", "name": "Discontinue Sale"}
    
  ];
  
  $scope.lstNotificationTypesF= [
    {"id": "520050", "name": "Nouvelle"},
    {"id": "520051", "name": "Modification"},                
    {"id": "520052", "name": "Arr�t de la vente"}
  ];
  
  $scope.lstContactTypes= [
     {"id": "51748", "name": "Distributor"},
     {"id": "51749", "name": "Importer"},                
     {"id": "51751", "name": "Manufacturer"},     
     {"id": "51747", "name": "Retailer"}
  ];
  
  $scope.lstContactTypesF= [	
	{"id": "51747", "name": "D�taillant"},
    {"id": "51748", "name": "Distributeur"},                    
    {"id": "51751", "name": "Fabricant"},
    {"id": "51749", "name": "Importateur"}   
  ];
  
  $scope.lstDocumentTypesCosme= [
     {"id": "52020", "name": "Advertisement"},                
     {"id": "52023", "name": "Correspondence"},
     {"id": "52030", "name": "Evidence of Safety"},
     {"id": "52054", "name": "Image - Product"},
     {"id": "52055", "name": "Import Information"},
     {"id": "52060", "name": "Label - Marketplace"},                
     {"id": "52061", "name": "Label - Text"},
     {"id": "52069", "name": "Product Specifications"},
     {"id": "52089", "name": "Other"}
  ];
                                                   
  $scope.lstDocumentTypesCosmeF= [
     {"id": "52020", "name": "Publicit�"},                
     {"id": "52023", "name": "Correspondance"},
     {"id": "52030", "name": "Preuve d'innocuit�"},
     {"id": "52054", "name": "Image - Produit"},
     {"id": "52055", "name": "Information sur l'importation"},
     {"id": "52060", "name": "�tiquette - March�"},                
     {"id": "52061", "name": "�tiquette - Texte"},
     {"id": "52069", "name": "Sp�cifications du produit"},
     {"id": "52089", "name": "Autre"}
  ];
  });

 