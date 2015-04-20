var formApp = angular.module('hcFormApp', ['angularFileUpload']);

formApp.config( [
          '$compileProvider',
          function( $compileProvider )
          {  
        	    $compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|data):/);
          }
      ]);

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

formApp.directive('documentMessage', function() {
	  return {
		link: function(scope, elem, attrs){  
			scope.DuplicationMsg_en = '******Duplicate file found.  File(s) have not been uploaded*****';
			scope.MimeTypeNotAcceptMsg_en = '******Mimetype is not accepted.  *****';
			scope.TotalFileSizeMaxExceedMsg_en = '****Maximum size limit has occured.  File(s) have not been uploaded.  Total file size cannot be greater than 100MB****';
			scope.SingleFileSizeMaxExceedMsg_en ='****Single file size limit has occured.  File(s) have not been uploaded. Single file cannot be greater than 6MB   ****';
			scope.FileUploadSuccessMsg_en='************File upload successful***********';
			
			scope.DuplicationMsg_fr = '******Un double de ce fichier a été trouvté.  Fichier(s) ne peut pas être téléchargé(s)***** (fr)';
			scope.MimeTypeNotAcceptMsg_fr = '******Type de fichier non accepté.  *****(fr)';
			scope.TotalFileSizeMaxExceedMsg_fr = '****Taille maximale permise atteinte.  Fichier(s) ne peut pas être téléchargé(s) .  Taille maximale permise ne peut excéder 100Mo****(fr)';
			scope.FileUploadSuccessMsg_fr='************Fichier téléchargé avec succès***********(fr)';
			scope.SingleFileSizeMaxExceedMsg_fr ='****Taille maximale permise atteinte pour un fichier.  Fichier ne peut pas être téléchargé. Taille maximale permise pour un fichier est de 6Mo   ****(fr)';

			scope.numFileUploadMsg_en ='Number of uploaded files: ';
			scope.totalFileSizeUploadMsg_en='Total file size of uploaded files: ';
			scope.maximumFileSizeMsg_en='(Maximum file size: 100MB)';
			scope.rejectedFilesMsg_en='Rejected Files: ';
			
			scope.numFileUploadMsg_fr ='Nombre de fichiers téléchargés :(fr)';
			scope.totalFileSizeUploadMsg_fr='Taille des fichiers téléchargés :(fr)';
			scope.maximumFileSizeMsg_fr='(Taille maximale permise 100 Mo)(fr)';
			scope.rejectedFilesMsg_fr='Fichiers rejetés : (fr)';
		  
		    var language = $( "html" ).attr("lang");
			if(language=='en')
			{
				scope.DuplicationMsg = scope.DuplicationMsg_en;
				scope.MimeTypeNotAcceptMsg = scope.MimeTypeNotAcceptMsg_en;
				scope.TotalFileSizeMaxExceedMsg = scope.TotalFileSizeMaxExceedMsg_en;
				scope.SingleFileSizeMaxExceedMsg =scope.SingleFileSizeMaxExceedMsg_en;
				scope.FileUploadSuccessMsg=scope.FileUploadSuccessMsg_en;
				
				scope.numFileUploadMsg =scope.numFileUploadMsg_en;
				scope.totalFileSizeUploadMsg=scope.totalFileSizeUploadMsg_en;
				scope.maximumFileSizeMsg=scope.maximumFileSizeMsg_en;
				scope.rejectedFilesMsg=scope.rejectedFilesMsg_en;
			}
			else if(language=='fr')
			{
				scope.DuplicationMsg = scope.DuplicationMsg_fr;
				scope.MimeTypeNotAcceptMsg = scope.MimeTypeNotAcceptMsg_fr;
				scope.TotalFileSizeMaxExceedMsg = scope.TotalFileSizeMaxExceedMsg_fr;
				scope.SingleFileSizeMaxExceedMsg =scope.SingleFileSizeMaxExceedMsg_fr;
				scope.FileUploadSuccessMsg=scope.FileUploadSuccessMsg_fr;
					
				scope.numFileUploadMsg =scope.numFileUploadMsg_fr;
				scope.totalFileSizeUploadMsg=scope.totalFileSizeUploadMsg_fr;
				scope.maximumFileSizeMsg=scope.maximumFileSizeMsg_fr;
				scope.rejectedFilesMsg=scope.rejectedFilesMsg_fr;

			}
		}
		  
	  };
	});


formApp.controller('hcFormCtrl', ['$scope', '$upload', function ($scope, $upload) {

    $scope.storeDocument = function (files) {
  	 
    	if (files && files.length) {
    		$scope.filesRejected.splice(1);
    	  	$scope.fileSuccessMessage={'successMessage':''};
    		$(files).each(function () {
    			$scope.fileCheckingError.splice(1); 
    			var reader = new FileReader();
    			var filename=this.name;
    			var size = this.size;
    			var type=this.type;		      	    
    			$scope.checkDuplicateFiles(filename);
    			$scope.checkMimeType(filename);
    			$scope.checkTotalSize(size,filename);
    			//Process file and store as dataURL into documents array
    			if($scope.fileCheckingError.length==1)
    			{
    				//Use fileReader to load the file and store into documents array
    				reader.onload = function(e)
    				{
    					$scope.checkDuplicateFilesDataURL(e);
    					if($scope.fileCheckingError.length==1)				        		
    					{	
    						$scope.totalFileSize.size=$scope.totalFileSize.size+ size;
    						$scope.fileSuccessMessage.successMessage=$scope.FileUploadSuccessMsg;
    						//$scope.apply is used to display the new uploaded file immediately 
    						$scope.$apply(function () {	$scope.documents.push({'fileName':filename,'fileDataUrl':e.target.result,'fileType': '','fileTitle':'','fileSize':size });});
    					}
			        	else
			        	{				        		
			        		$scope.$apply(function() {$scope.filesRejected.push({'filename':filename+ ' (' +size/1000+ 'KB)'});	});
			        	}
    				}
    				//Use fileReader to read as a dataURL
    				reader.readAsDataURL(this);
    			}
		        else
		        {
		        	$scope.filesRejected.push({'filename':filename+ ' (' +size/1000+ 'KB)'});
		        }	        
    	    });
        } 
    };
    
    // Start: handle adding/removing affected persons.
    $scope.affectedPersons = [
        {'incidentExperiencedDate': '', 'catGenderId': '', 'ageRange': '', 'ageYrs': '', 'ageMths': '', 'catIncidentTypeId': '', 'catInjuryTypeId': '', 'catTreatmentTypeId': '', 'catBodyPartId': ''}];
    
    $scope.addAffectedPerson = function () {
    	$scope.affectedPersons.push({'incidentExperiencedDate': '', 'catGenderId': '', 'ageRange': '', 'ageYrs': '', 'ageMths': '', 'catIncidentTypeId': '', 'catInjuryTypeId': '', 'catTreatmentTypeId': '', 'catBodyPartId': ''});
        $scope.totalAffectedPersons.size = $scope.affectedPersons.length;
    };
    
    $scope.$on('ngRepeatFinished', function(ngRepeatFinishedEvent) {
    	$("input[type=date]").trigger("wb-init.wb-date");
    });

    $scope.deleteAffectedPerson = function (index) {
        $scope.affectedPersons.splice(index, 1);
        $scope.totalAffectedPersons.size = $scope.affectedPersons.length;
    };
    
    $scope.totalAffectedPersons = {size:0};
    
    $scope.personCount = $scope.affectedPersons.length;
    
    $scope.incident = {};
    $scope.saveFirstIncidenType = function(obj) {
    	$scope.incident.catCaseSubtypeId = obj;
    }
    
    // End: handle adding/removing affected persons.
    
    // Start: handle adding/removing documents
    
    //Check if there are any duplicate files based on dataURL
    $scope.checkDuplicateFilesDataURL = function(e)
    {
  	    var isMatch=false;
    	angular.forEach($scope.documents, function(value, key) {
    		if(value.fileDataUrl==e.target.result)
	      	   	{			  
	      	   		
	      	   		return isMatch=true;			      	   		
	      	   	}
	      	});
			if(isMatch)
	    	{
	    		$scope.fileCheckingError.push({'errorMessage':$scope.DuplicationMsg});
	    	}
    }
     
    //Check if there are any duplicate files based on filename
    $scope.checkDuplicateFiles = function(filename)
    {
  	    var isMatch=false;
    	angular.forEach($scope.documents, function(value, key) {
    		if(value.fileName==filename)
	      	   	{		      	   		
	      	   		return isMatch=true;			      	   		
	      	   	}
	      	});
			if(isMatch)
	    	{
	    		$scope.fileCheckingError.push({'errorMessage':$scope.DuplicationMsg});
	    	}
    }
    //Check if the file extension is accepted	
    $scope.checkMimeType = function(filename)
    {	
	    var	isMatch=false;
	    angular.forEach($scope.fileExtensionList, function(value, key) {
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
  	  	if(isMatch)
  	    {  	  		
	    	$scope.fileCheckingError.push({'errorMessage':$scope.MimeTypeNotAcceptMsg});
  	    }
    }
    //Check if total size of all uploaded files exceeds 100MB or single file size exceeds 6MB
    $scope.checkTotalSize = function(size,filename)
    {
    	
	    if($scope.totalFileSize.size+ size>100000000 || size>6000000)
      	{  	    	
	    	if(size>6000000)
	    	{
	    		$scope.fileCheckingError.push({'errorMessage':	$scope.SingleFileSizeMaxExceedMsg});
	    	}
	    	else
	    	{
	    		$scope.fileCheckingError.push({'errorMessage':	$scope.TotalFileSizeMaxExceedMsg});
	    	}
      	}
    }
    
	$scope.fileCheckingError= [{'errorMessage':''}];
	$scope.fileSuccessMessage={'successMessage':''};
	$scope.totalFileSize={'size':0};
	$scope.filesRejected=[{'filename':''}];
	$scope.documents = [ {'fileName':'', 'fileDataUrl':'', 'fileType': '', 'fileTitle': '','fileSize':''}];      
	$scope.fileExtensionList=[
	    {'ext': '7Z,7ZIP,??,?Q,A,ACE,ADZ,AIN,ALX,ALZ,APK,APP,APZ,AR,ARC,ARJ,ASWCS,ATN,BA,BH'}, 
	    {'ext': 'BIX,BM,BOO,BUNDLF,BZ,BZ2,BZIP,BZIP2,CAR,CBR,CBZ,CEB,CP9,CPGZ,CPIO,CPT,DAR,DD,DEB,DGC'}, 
	    {'ext': 'DIST,EFW,EMZ,EX_,F,GCA,GZ,GZI,GZIP,HBC,HBC2,HBE,HKI,HKI1,HKI2,IIO,HKI3,ICE,IPK,J'}, 
	    {'ext': 'JGZ,KGB, LBR,LHA,LQR,LZ,LZH,LZM,LZMA,LZO,LZX,MINT,MPKG,MZP,NAR,NSIS,OB$,PACKAGE,PAQ7,PAQ8'}, 
	    {'ext': 'PAR2,PARTIMG,PEA,PI$,PIM,PIT,PIZ,PKG,PROPDESC,PTH,PUP,PWA,PZIP,QDA,QL$,RAR,RK,RNC,RPM,RTE'}, 
	    {'ext': 'RZ,RZS,S7Z,SBU,SEA,SEG1,SEN,SFARK,SHAR,SIS,SISX,SIT,SITX,SQX,TAF,TAR,TAR.GZ,TBZ2,TGZ,TLZ'}, 
	    {'ext': 'TLZMA,UC2,UHA,UU,VOL,VSI,WBA,WIM,WOT,XEF,XEZ,XMCDZ,XPI,Z,ZO1,ZIP,ZIPX,ZOO,ZPI,ZZ,_B,BAT,EXE,SH}'
	    	 }];
	
	        
    $scope.addDocument = function () {
    	$scope.documents.push( {'fileName':'', 'fileDataUrl':'', 'fileType': '', 'fileTitle': '','fileSize':''});              
    };

    $scope.deleteDocument = function (index){    	 
     	$scope.fileCheckingError.splice(1);
    	$scope.filesRejected.splice(1); 
    	$scope.fileSuccessMessage={'successMessage':''};
        var totalFileSizeTemp =$scope.totalFileSize.size;
        var currentSelectedFileSize = $scope.documents[index].fileSize;
        var totalFileSizeNew= totalFileSizeTemp - currentSelectedFileSize;
        $scope.totalFileSize.size =totalFileSizeNew;
      	if($scope.totalFileSize.size>100000000)
	    {
	      	$scope.fileCheckingError.push({'errorMessage':'****Maximum size limit has occured.  File(s) have not been uploaded.****.'});
	      	 $scope.totalFileSize.size =totalFileSizeTemp;
	    }
        $scope.documents.splice(index, 1);
    };
    
    $scope.deleteAllDocuments = function()
    {  
    	$scope.documents.splice(1);
    	$scope.totalFileSize.size= 0;
    	$scope.fileCheckingError.splice(1);
    	$scope.filesRejected.splice(1); 
    	$scope.fileSuccessMessage={'successMessage':''};
    }    
    // End: handle adding/removing documents.
    
    // Start: handle adding/removing devices 
    $scope.devices = [
        {'name': 'Diffuser Pump', 'code': 'q49587-X4', 'contacts': [{'first': 'Corey', 'last': 'Groves'}, {'first': 'Dude', 'last': 'Jones'}]},
        {'name': 'EKG', 'code': 'WRIFOWIRG-WW4-99X', 'contacts': []},
        {'name': 'Force Ventilator', 'code': 'w23984987', 'contacts': []},
        {'name': 'ET Vitals Monitor', 'code': 'SD38376-99E', 'contacts': []}
    ];
    
    $scope.addDevice = function () {
        $scope.devices.push({'name': '', 'code': '', 'contacts': []});
    };

    $scope.deleteDevice = function (index) {
        $scope.devices.splice(index, 1);
    };    
    // end: handle adding/removing devices  

    // Start: handle adding/removing contacts 
    $scope.addContact = function (device) {
        device.contacts.push({'first': '', 'last': ''});
    };

    $scope.deleteContact = function (device, index) {    	
        device.contacts.splice(index, 1);
    };
    // end: handle adding/removing contacts  
    
    //form Incident for Industry and Consumer
    $scope.lstReportTypes = [                           
        {"id": "52386", "name": "New"},
        {"id": "52387", "name": "Update"}
    ];  
                          
    $scope.lstReportTypesF = [                           
        {"id": "52386", "name": "Nouveau"},
        {"id": "52387", "name": "Mise à jour"}
    ];
   
    $scope.lstProductTypes = [                           
           {"id": "52180", "name": "Asbestos"},
           {"id": "52181", "name": "Booster Seat"},
           {"id": "52182", "name": "Candle"},
           {"id": "52183", "name": "Carpet"},
           {"id": "52184", "name": "Carriage, Stroller"},
           {"id": "52185", "name": "Cellulose Insulation"},
           {"id": "52186", "name": "Charcoal"},
           {"id": "52187", "name": "Chemical Product"},
           {"id": "52188", "name": "Child Restraint System"},
           {"id": "52189", "name": "Children's Sleepwear"},
           {"id": "52190", "name": "Children's Jewellery"},
           {"id": "52191", "name": "Cosmetic"},	
           {"id": "52192", "name": "Crib, Cradle, Bassinet"},
           {"id": "52193", "name": "Electrical"},
           {"id": "52194", "name": "Expansion Gate"},	
           {"id": "52195", "name": "Face Protector"},	
           {"id": "52196", "name": "Glass Door or Enclosure"},
           {"id": "52197", "name": "Glazed Ceramics or Glassware"},
           {"id": "52198", "name": "Hockey Helmet"},
           {"id": "52199", "name": "Infant Feeding Bottle Nipples"},
           {"id": "52200", "name": "Kettles"},
           {"id": "52201", "name": "Lead (Contact with Mouth)"},
           {"id": "52202", "name": "Lighter"},
           {"id": "52203", "name": "Matches"},
           {"id": "52204", "name": "Mattress"},
           {"id": "52205", "name": "Pacifier"},
           {"id": "52206", "name": "Playpen"},
           {"id": "52207", "name": "Science Education Set"},
           {"id": "52208", "name": "Smoke/Fire Alarm/Detector"},
           {"id": "52209", "name": "Soda Bottle"},	
           {"id": "52210", "name": "Surface Coating"},		
           {"id": "52211", "name": "Tent"},	
           {"id": "52212", "name": "Textile"},
           {"id": "52213", "name": "Toy"},
           {"id": "52214", "name": "Vinyl Toy"},
           {"id": "52215", "name": "Window Covering"},
           {"id": "52216", "name": "Other-Not On This List"}		
    ];
    
    $scope.lstProductTypesF = [ 
           {"id": "52208", "name": "Alarme  ou  détecteur de fumée  ou  d'incendie"},                    
           {"id": "52203", "name": "Allumettes"},
           {"id": "52180", "name": "Amiante"},
           {"id": "52194", "name": "Barrières extensibles"},
           {"id": "52190", "name": "Bijoux pour enfants"},          
           {"id": "52182", "name": "Bougie"},
           {"id": "52200", "name": "Bouilloires"},
           {"id": "52209", "name": "Bouteille de soda"},
           {"id": "52202", "name": "Briquet"},
           {"id": "52198", "name": "Casque de hockey"},
           {"id": "52197", "name": "Céramiques ou verre émaillés"},
           {"id": "52186", "name": "Charbon de bois"},
           {"id": "52191", "name": "Cosmétique"},
           {"id": "52215", "name": "Couvre-fenètres"},
           {"id": "52193", "name": "Électriques"},
           {"id": "52188", "name": "Ensemble de retenue d'enfant"},
           {"id": "52185", "name": "Isolant cellulosique"},
           {"id": "52213", "name": "Jouet"},
           {"id": "52214", "name": "Jouets en vinyle"},
           {"id": "52207", "name": "Kit d'expérience scientifique"},
           {"id": "52184", "name": "Landaus, poussettes"},
           {"id": "52192", "name": "Lits d'enfant et berceaux"},
           {"id": "52204", "name": "Matelas"},
           {"id": "52206", "name": "Parcs pour enfants"},
           {"id": "52201", "name": "Plomb (contact avec la bouche)"},
           {"id": "52196", "name": "Portes contenant du verre"},
           {"id": "52187", "name": "Produits chimiques"},
           {"id": "52195", "name": "Protection du visage"},
           {"id": "52210", "name": "Revêtement de surface"},
           {"id": "52181", "name": "Siège d'appoint"}, 
           {"id": "52205", "name": "Sucette"},
           {"id": "52183", "name": "Tapis"},
           {"id": "52211", "name": "Tente"},
           {"id": "52199", "name": "Tétines de biberon"},
           {"id": "52212", "name": "Textile"},
           {"id": "52189", "name": "Vêtements de nuit pour enfants"},
           {"id": "52216", "name": "Autres - pas sur cette liste"}		
        ];
      
    $scope.lstSex= [
         {"id": "52392", "name": "Female"},                
         {"id": "52393", "name": "Male"}
    ];
    
    $scope.lstSexF= [
        {"id": "52392", "name": "Femme"},                
        {"id": "52393", "name": "Homme"}
    ];
    
    $scope.lstIncidentType= [
         {"id": "51619", "name": "Death"},                
         {"id": "51620", "name": "Serious Injury"},
         {"id": "51621", "name": "Injury"},
         {"id": "51622", "name": "Product Defect"},
         {"id": "51623", "name": "Incorrect/Insufficient Information"},
         {"id": "51624", "name": "Recall"},
         {"id": "51625", "name": "Property Damage"},
         {"id": "52457", "name": "Incident, No Injury"},
         {"id": "51626", "name": "Other"}
    ];

    $scope.lstIncidentTypeF= [
        {"id": "51619", "name": "Mort"},                
        {"id": "51620", "name": "Blessure grave"},
        {"id": "51621", "name": "Blessure"},
        {"id": "51622", "name": "Défectuosité du produit"},
        {"id": "51623", "name": "Information inexacte ou insuffisante"},
        {"id": "51624", "name": "Rappel"},
        {"id": "51625", "name": "Dommages matériaux"},
        {"id": "52457", "name": "Incident sans dommage"},
        {"id": "51626", "name": "Autre"}
    ];
	
    $scope.lstInjury= [
        {"id": "52135", "name": "No Injury"},                
        {"id": "52136", "name": "Amputation"},
        {"id": "52138", "name": "Bruise/Abrasion/Contusion/Pinching"},
        {"id": "52139", "name": "Burn/Scald"},
        {"id": "52151", "name": "Choking"},
        {"id": "52140", "name": "Concussion"},
        {"id": "52141", "name": "Cut/Laceration"},
        {"id": "52144", "name": "Dislocation"},
        {"id": "52145", "name": "Drowning"},
        {"id": "52146", "name": "Electric Shock"},
        {"id": "52137", "name": "Fracture"},
        {"id": "511050", "name": "Inflammation/Irritation/Dermatitis"},
        {"id": "52152", "name": "Ingested Object"},
        {"id": "52148", "name": "Internal Organ Injury"},
        {"id": "52147", "name": "Piercing/puncturing/penetration"},
        {"id": "52153", "name": "Poisoning"},
        {"id": "52157", "name": "Strain / Sprain"},
        {"id": "52149", "name": "Strangulation"},
        {"id": "511051", "name": "Suffocation"},
        {"id": "52158", "name": "Other/Not Stated"}
      ];

    $scope.lstInjuryF= [
       {"id": "52135", "name": "Aucune blessure"},      
       {"id": "52136", "name": "Amputation"},
       {"id": "52139", "name": "Brûlure, ébouillantement"},
       {"id": "52146", "name": "Choc électrique"},
       {"id": "52140", "name": "Commotion"},
       {"id": "52141", "name": "Coupure, lacération"},
       {"id": "52138", "name": "Ecchymose, éraflure, contusion, pincement"},       
       {"id": "52153", "name": "Empoisonnement"},
       {"id": "52151", "name": "Étouffement"},
       {"id": "52149", "name": "Étranglement"},
       {"id": "52157", "name": "Foulure, entorse"},
       {"id": "52137", "name": "Fracture"},
       {"id": "511050", "name": "Inflammation, irritation, dermatite"},
       {"id": "52148", "name": "Lésion d'organe interne"},
       {"id": "52144", "name": "Luxation"},
       {"id": "52145", "name": "Noyade"},      
       {"id": "52152", "name": "Objet ingéré"},      
       {"id": "52147", "name": "Perçage, perforation, pénétration"},     
       {"id": "511051", "name": "Suffocation"},
       {"id": "52158", "name": "Autre, non spécifié"}
    ];
   
    
    $scope.lstTreatment= [
        {"id": "52299", "name": "None"},                
        {"id": "52300", "name": "First Aid"},
        {"id": "52301", "name": "Provincial Health Care Info Service"},
        {"id": "52302", "name": "Poison Control Centre"},
        {"id": "52303", "name": "Family Doctor"},
        {"id": "52304", "name": "Hospital-Emergency Room"},
        {"id": "52305", "name": "Hospital-Other"},
        {"id": "52306", "name": "Other Medical Professional"},
        {"id": "52307", "name": "Other"},
        {"id": "52308", "name": "Unknown"}
    ];
    
    $scope.lstTreatmentF= [
       {"id": "52299", "name": "Aucun"},
       {"id": "52305", "name": "Autre service d'un hôpital"},
       {"id": "52306", "name": "Autre professionnel de la santé"},
       {"id": "52302", "name": "Centre anti-poison"},
       {"id": "52303", "name": "Médecin de famille"},
       {"id": "52300", "name": "Premiers soins"},
       {"id": "52301", "name": "Service infosanté provincial"},
       {"id": "52304", "name": "Urgence d'un hôpital"},
       {"id": "52307", "name": "Autre"},
       {"id": "52308", "name": "Inconnu"}
    ];
      
    $scope.lstBodyPart= [
       {"id": "51581", "name": "25-50% of body"},                
       {"id": "51582", "name": "All parts of the body"},
       {"id": "51583", "name": "Ankle"},
       {"id": "51584", "name": "Arm"},
       {"id": "51585", "name": "Ear"},
       {"id": "51586", "name": "Elbow"},
       {"id": "51587", "name": "Eyeball"},
       {"id": "51588", "name": "Face (including eyelid, eye area and nose)"},
       {"id": "51589", "name": "Finger"},
       {"id": "51590", "name": "Foot"},                
       {"id": "51591", "name": "Hand"},
       {"id": "51592", "name": "Internal (use with aspiration and ingestion)"},
       {"id": "51593", "name": "Knee"},
       {"id": "51594", "name": "Leg"},
       {"id": "51595", "name": "Mouth"},
       {"id": "51596", "name": "Neck"},
       {"id": "51597", "name": "Not Recorded"},
       {"id": "51598", "name": "Pubic Region"},
       {"id": "51599", "name": "Shoulder (including clavicle, collarbone)"},                
       {"id": "51600", "name": "Toe"},
       {"id": "51601", "name": "Trunk"},
       {"id": "51602", "name": "Wrist"}    
      ];

    $scope.lstBodyPartF= [
       {"id": "51581", "name": "25-50% Du corps"},                
       {"id": "51582", "name": "Toutes les parties du corps"},
       {"id": "51584", "name": "Bras"},
       {"id": "51595", "name": "Bouche"},      
       {"id": "51583", "name": "Cheville"},
       {"id": "51596", "name": "Cou"},
       {"id": "51586", "name": "Coude"},
       {"id": "51589", "name": "Doigt"},
       {"id": "51599", "name": "Épaule (y compris la clavicule)"}, 
       {"id": "51593", "name": "Genou"},
       {"id": "51587", "name": "Globe oculaire"},
       {"id": "51592", "name": "Interne (à utiliser avec aspiration et ingestion)"},
       {"id": "51594", "name": "Jambe"},
       {"id": "51591", "name": "Main"},
       {"id": "51585", "name": "Oreille"},
       {"id": "51600", "name": "Orteil"},       
       {"id": "51590", "name": "Pied"},
       {"id": "51602", "name": "Poignet"}, 
       {"id": "51598", "name": "Région pubienne"},
       {"id": "51601", "name": "Tronc"},
       {"id": "51588", "name": "Visage (Y compris le contour des yeux, les paupi�res et le nez)"},
       {"id": "51597", "name": "Pas enregistré"} 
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
   
   //Industry
    
    $scope.lstProductFromWhom= [
       {"id": "52431", "name": "Distributor"},                
       {"id": "52432", "name": "Importer"},
       {"id": "52433", "name": "Manufacturer"},
       {"id": "52430", "name": "Retailer"}
    ];
    
    $scope.lstProductFromWhomF= [
      {"id": "52430", "name": "Détaillant"},                
      {"id": "52431", "name": "Distributeur"},
      {"id": "52433", "name": "Fabricant"},
      {"id": "52432", "name": "Importateur"}
     
    ];
    
    $scope.lstcbiClaim= [
      {"id": "52390", "name": "Yes"},                
      {"id": "52391", "name": "No"}
    ];

    $scope.lstcbiClaimF= [
      {"id": "52390", "name": "Oui"},                
      {"id": "52391", "name": "Non"}
    ]; 

    $scope.lstCorrectiveMeasure= [
       {"id": "52394", "name": "Yes"},                
       {"id": "52395", "name": "No"}
    ];
    
    $scope.lstCorrectiveMeasureF= [
      {"id": "52394", "name": "Oui"},                
      {"id": "52395", "name": "Non"}
    ];
    
    $scope.lstReporterType= [
      {"id": "51748", "name": "Distributor"},                
      {"id": "51749", "name": "Importer"},
      {"id": "51751", "name": "Manufacturer"},
      {"id": "51747", "name": "Retailer"}
   ];
                       
   $scope.lstReporterTypeF= [
      {"id": "51747", "name": "Détaillant"},                
      {"id": "51748", "name": "Distributeur"},
      {"id": "51751", "name": "Fabricant"},
      {"id": "51749", "name": "Importateur"}
   ];
          
    $scope.lstHowAwares= [
       {"id": "1182", "name": "Direct Experience"},                
       {"id": "1183", "name": "Consumer Report"},
       {"id": "1184", "name": "Trade Report"},
       {"id": "1185", "name": "Internal Testing"},
       {"id": "1186", "name": "Health Canada Notice"},
       {"id": "1187", "name": "Other"}
    ];
   
    $scope.lstHowAwaresF= [
       {"id": "1186", "name": "Avis de Santé Canada"},
       {"id": "1182", "name": "Expérience directe"}, 
       {"id": "1185", "name": "Essais internes"},
       {"id": "1183", "name": "Rapports de consommateur"},
       {"id": "1184", "name": "Rapports commerciaux"},            
       {"id": "1187", "name": "Autre"}
   ];
    //Consumer
    $scope.lstRelationshipTypes = [                           
        {"id": "51754", "name": "Self"},
        {"id": "51755", "name": "My child"},
        {"id": "51756", "name": "My parent"},
        {"id": "51757", "name": "My Spouse"},
        {"id": "51758", "name": "Other Relative"},
        {"id": "51759", "name": "My friend / neighbour / co-worker"},
        {"id": "51760", "name": "Professional relationship (client, student, patient)"},
        {"id": "51761", "name": "No relationship"}
   ];    
    
   $scope.lstRelationshipTypesF = [ 
        {"id": "51754", "name": "Personne elle-même"},
        {"id": "51759", "name": "Mon ami  ou  voisin  ou  collègue"},
        {"id": "51757", "name": "Mon conjoint"},
        {"id": "51755", "name": "Mon enfant"},
        {"id": "51756", "name": "Mes parents"},       
        {"id": "51758", "name": "Autre personne apparentée"},
        {"id": "51760", "name": "Relations professionnelles (client, étudiants, patients)"},
        {"id": "51761", "name": "Aucune relation"}
   ];
   
   $scope.lstPrdctFrmWhmConsumer= [
        {"id": "52401", "name": "Gift"},
        {"id": "52400", "name": "Promotional Item"},
        {"id": "52397", "name": "Purchased New"},                
        {"id": "52398", "name": "Purchased Used From Retailer"},
        {"id": "52399", "name": "Purchased Used From Person e.g. yard Sale"},    
        {"id": "52402", "name": "Other"}
  ];
                            
  $scope.lstPrdctFrmWhmConsumerF= [
        {"id": "52397", "name": "Achat neuf"},                
        {"id": "52398", "name": "Achat usagé chez un détaillant"},
        {"id": "52399", "name": "Achat usagé d'une personne ex. vente de garage"},
        {"id": "52400", "name": "Article promotionnel"},
        {"id": "52401", "name": "Cadeau"},
        {"id": "52402", "name": "Autre"}
  ];   
   
   $scope.lstAwarePrograms= [
        {"id": "937", "name": "Health Canada Website"},                
        {"id": "938", "name": "Other Web Search"},
        {"id": "939", "name": "Health Care Professional"},
        {"id": "940", "name": "Public Promotion e.g. Teddybear Picnic"},
        {"id": "941", "name": "Other"}
  ];
                                                  
  $scope.lstAwareProgramsF= [
       {"id": "940", "name": "Activité de promotion publique"},
       {"id": "939", "name": "Professionnel de la santé"},
       {"id": "938", "name": "Recherche sur un autre site Web"},
       {"id": "937", "name": "Site Web de Santé Canada"},             
       {"id": "941", "name": "Autre"}
  ];
                        
  $scope.lstIncidentReportedTo= [
       {"id": "52427", "name": "No"},                
       {"id": "52428", "name": "Yes - Manufacturer"},
       {"id": "52429", "name": "Yes - Retailer"}
  ];
                                                                       
  $scope.lstIncidentReportedToF= [
      {"id": "52427", "name": "Non"},                
      {"id": "52428", "name": "Oui - fabricant"},
      {"id": "52429", "name": "Oui - détaillant"}
  ];  
  
  //transport
  $scope.lstPrograms= [
      {"id": "1", "name": "Consumer Product Safety"},                
      {"id": "1", "name": "Cosmetics"},
      {"id": "2", "name": "Pre-market Food"},
      {"id": "3", "name": "Drugs and Natural Health Products"},
      {"id": "5", "name": "Medical Devices"}
  ];
  
  $scope.lstProgramsF= [
      {"id": "2", "name": "Alimentation pré-marché"},
      {"id": "1", "name": "Cosmétiques"},
      {"id": "5", "name": "Instruments médicaux"},
      {"id": "3", "name": "Médicaments et produits de santé naturels"},
      {"id": "1", "name": "Sécurité des produits de consommation"}               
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
                        
    //Food Market
    $scope.lstFoodTypes= [
       {"id": "527061", "name": "Food Additives"},                
       {"id": "531125", "name": "Infant Formula"},
       {"id": "531124", "name": "Novel Foods"},
       {"id": "531057", "name": "Supplemented Foods"}
    ]; 
    
    $scope.lstFdTypesF= [
       {"id": "527061", "name": "Additifs alimentaires"},
       {"id": "531057", "name": "Aliments enrichis"},
       {"id": "531125", "name": "Formules pour enfant"},
       {"id": "531124", "name": "Nouveaux aliments"}       
    ]; 
    
    $scope.lstFdSubTypesAdditive= [
       {"id": "531056", "name": "New Food Additive"},                
       {"id": "527063", "name": "Extension of Use"},
       {"id": "532061", "name": "Level of Use Change"}
    ]; 
    
    $scope.lstFdSubTypesAdditiveF= [
       {"id": "531056", "name": "Additif alimentaire nouveau"},                
       {"id": "527063", "name": "Élargissement d'utilisation"},
       {"id": "532061", "name": "Niveau de changement d'utilisation"}
    ];
   
    $scope.lstFdSubTypesFormula= [
       {"id": "531129", "name": "New Infant Formula"},                
       {"id": "531130", "name": "Major Change"},
       {"id": "531131", "name": "Minor Change"}
    ]; 
                                
    $scope.lstFdSubTypesFormulaF= [
      {"id": "531129", "name": "Nouvelle préparation pour nourrisson"},                
      {"id": "531130", "name": "Changement majeur"},
      {"id": "531131", "name": "Changement mineur"}
    ];
    
   $scope.lstFdSubTypesNovelFd= [
     {"id": "531126", "name": "GMO"},                
     {"id": "531128", "name": "New Novel Food"},
     {"id": "531127", "name": "Novel Process"}
   ]; 
                                                           
   $scope.lstlstFdSubTypesNovelFdF= [
     {"id": "531126", "name": "Organisme génétiquement modifié (OGM)"},                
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
    {"id": "531058", "name": "Boisson énergisante caféinée"},                
    {"id": "531059", "name": "Boisson énergisante non-caféinée"},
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
    {"id": "531062", "name": "Requérant"}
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
    {"id": "531067", "name": "Réponse a une déficience"},                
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
    {"id": "520052", "name": "Arrêt de la vente"}
  ];
  
  $scope.lstContactTypes= [
     {"id": "51748", "name": "Distributor"},
     {"id": "51749", "name": "Importer"},                
     {"id": "51751", "name": "Manufacturer"},     
     {"id": "51747", "name": "Retailer"}
  ];
  
  $scope.lstContactTypesF= [	
	{"id": "51747", "name": "Détaillant"},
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
	 {"id": "52023", "name": "Correspondance"},
	 {"id": "52060", "name": "Étiquette - Marché"},                
     {"id": "52061", "name": "Étiquette - Texte"},
     {"id": "52054", "name": "Image - Produit"},
     {"id": "52055", "name": "Information sur l'importation"},
     {"id": "52030", "name": "Preuve d'innocuité"},
     {"id": "52020", "name": "Publicité"},    
     {"id": "52069", "name": "Spécifications du produit"},
     {"id": "52089", "name": "Autre"}
  ];

  //all forms
   $scope.lstCountries = [
        {"id": "1", "name": "Canada"},                
        {"id": "2", "name": "United States"},
        {"id": "3", "name": "Other"}
   ];
                   
   $scope.lstCountriesF = [
         {"id": "1", "name": "Canada"},                
         {"id": "2", "name": "États-Unis"},
         {"id": "3", "name": "Autre"}
   ];
                   
   $scope.lstProvinces= [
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
   ];
                   
   $scope.lstProvincesF= [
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
    ];       

    $scope.lstStates= [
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
   ];
                   		
    $scope.lstStatesF= [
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
   ];

    $scope.lstSubmitOptions= [
       {"id": "1", "name": "Burn to CD/DVD and submit by post."},                
       {"id": "2", "name": "Print and submit by post."},   
       {"id": "0", "name": "Submit online."}
      ];
    
    $scope.lstSubmitOptionsF= [
      {"id": "1", "name": "Gravez-le sur un CD/DVD et envoyez-le par courrier."},                
      {"id": "2", "name": "Imprimez-le et envoyez-le par courrier."},   
      {"id": "0", "name": "Soumettez-le en ligne."}
    ];
    
    $scope.lstAgeRange= [
      {"id": "1", "name": "2 years old and less"},                
      {"id": "2", "name": "More than 2 years old"}
    ];
    
    $scope.lstAgeRangeF= [
      {"id": "1", "name": "2 ans et moins"},                
      {"id": "2", "name": "Plus de 2 ans"}
    ];

    $scope.exportModel = function () {
        var formData = {};
        formData.report = $scope.report;
        formData.submitter = $scope.submitter;
        formData.affectedPersons = $scope.affectedPersons;
        formData.incident = $scope.incident;
        formData.product = $scope.product;
        formData.productlbl = $scope.productlbl;
        formData.wheregotprdct = $scope.wheregotprdct;
        formData.corrective = $scope.corrective;
        /*formData.documents = $scope.documents;*/
        formData.admin = $scope.admin;
        var x2js = new X2JS();
        var xmlDoc = x2js.json2xml_str(formData);
        var xmlDoc = "<?xml version=\"1.0\" encoding=\"UTF-8\"?><package>" + xmlDoc + "</package>"
        alert(xmlDoc);
    };

    function X2JS(v){var q="1.1.5";v=v||{};h();r();function h(){if(v.escapeMode===undefined){v.escapeMode=true;}v.attributePrefix=v.attributePrefix||"_";v.arrayAccessForm=v.arrayAccessForm||"none";v.emptyNodeForm=v.emptyNodeForm||"text";if(v.enableToStringFunc===undefined){v.enableToStringFunc=true;}v.arrayAccessFormPaths=v.arrayAccessFormPaths||[];if(v.skipEmptyTextNodesForObj===undefined){v.skipEmptyTextNodesForObj=true;}if(v.stripWhitespaces===undefined){v.stripWhitespaces=true;}v.datetimeAccessFormPaths=v.datetimeAccessFormPaths||[];}var g={ELEMENT_NODE:1,TEXT_NODE:3,CDATA_SECTION_NODE:4,COMMENT_NODE:8,DOCUMENT_NODE:9};function r(){function x(z){var y=String(z);if(y.length===1){y="0"+y;}return y;}if(typeof String.prototype.trim!=="function"){String.prototype.trim=function(){return this.replace(/^\s+|^\n+|(\s|\n)+$/g,"");};}if(typeof Date.prototype.toISOString!=="function"){Date.prototype.toISOString=function(){return this.getUTCFullYear()+"-"+x(this.getUTCMonth()+1)+"-"+x(this.getUTCDate())+"T"+x(this.getUTCHours())+":"+x(this.getUTCMinutes())+":"+x(this.getUTCSeconds())+"."+String((this.getUTCMilliseconds()/1000).toFixed(3)).slice(2,5)+"Z";};}}function t(x){var y=x.localName;if(y==null){y=x.baseName;}if(y==null||y==""){y=x.nodeName;}return y;}function o(x){return x.prefix;}function p(x){if(typeof(x)=="string"){return x.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;").replace(/\//g,"&#x2F;");}else{return x;}}function j(x){return x.replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#x27;/g,"'").replace(/&#x2F;/g,"/");}function l(B,y,A){switch(v.arrayAccessForm){case"property":if(!(B[y] instanceof Array)){B[y+"_asArray"]=[B[y]];}else{B[y+"_asArray"]=B[y];}break;}if(!(B[y] instanceof Array)&&v.arrayAccessFormPaths.length>0){var x=0;for(;x<v.arrayAccessFormPaths.length;x++){var z=v.arrayAccessFormPaths[x];if(typeof z==="string"){if(z==A){break;}}else{if(z instanceof RegExp){if(z.test(A)){break;}}else{if(typeof z==="function"){if(z(B,y,A)){break;}}}}}if(x!=v.arrayAccessFormPaths.length){B[y]=[B[y]];}}}function a(C){var A=C.split(/[-T:+Z]/g);var B=new Date(A[0],A[1]-1,A[2]);var z=A[5].split(".");B.setHours(A[3],A[4],z[0]);if(z.length>1){B.setMilliseconds(z[1]);}if(A[6]&&A[7]){var y=A[6]*60+Number(A[7]);var x=/\d\d-\d\d:\d\d$/.test(C)?"-":"+";y=0+(x=="-"?-1*y:y);B.setMinutes(B.getMinutes()-y-B.getTimezoneOffset());}else{if(C.indexOf("Z",C.length-1)!==-1){B=new Date(Date.UTC(B.getFullYear(),B.getMonth(),B.getDate(),B.getHours(),B.getMinutes(),B.getSeconds(),B.getMilliseconds()));}}return B;}function n(A,y,z){if(v.datetimeAccessFormPaths.length>0){var B=z.split(".#")[0];var x=0;for(;x<v.datetimeAccessFormPaths.length;x++){var C=v.datetimeAccessFormPaths[x];if(typeof C==="string"){if(C==B){break;}}else{if(C instanceof RegExp){if(C.test(B)){break;}}else{if(typeof C==="function"){if(C(obj,y,B)){break;}}}}}if(x!=v.datetimeAccessFormPaths.length){return a(A);}else{return A;}}else{return A;}}function w(z,E){if(z.nodeType==g.DOCUMENT_NODE){var F=new Object;var x=z.childNodes;for(var G=0;G<x.length;G++){var y=x.item(G);if(y.nodeType==g.ELEMENT_NODE){var D=t(y);F[D]=w(y,D);}}return F;}else{if(z.nodeType==g.ELEMENT_NODE){var F=new Object;F.__cnt=0;var x=z.childNodes;for(var G=0;G<x.length;G++){var y=x.item(G);var D=t(y);if(y.nodeType!=g.COMMENT_NODE){F.__cnt++;if(F[D]==null){F[D]=w(y,E+"."+D);l(F,D,E+"."+D);}else{if(F[D]!=null){if(!(F[D] instanceof Array)){F[D]=[F[D]];l(F,D,E+"."+D);}}(F[D])[F[D].length]=w(y,E+"."+D);}}}for(var A=0;A<z.attributes.length;A++){var B=z.attributes.item(A);F.__cnt++;F[v.attributePrefix+B.name]=B.value;}var C=o(z);if(C!=null&&C!=""){F.__cnt++;F.__prefix=C;}if(F["#text"]!=null){F.__text=F["#text"];if(F.__text instanceof Array){F.__text=F.__text.join("\n");}if(v.escapeMode){F.__text=j(F.__text);}if(v.stripWhitespaces){F.__text=F.__text.trim();}delete F["#text"];if(v.arrayAccessForm=="property"){delete F["#text_asArray"];}F.__text=n(F.__text,D,E+"."+D);}if(F["#cdata-section"]!=null){F.__cdata=F["#cdata-section"];delete F["#cdata-section"];if(v.arrayAccessForm=="property"){delete F["#cdata-section_asArray"];}}if(F.__cnt==1&&F.__text!=null){F=F.__text;}else{if(F.__cnt==0&&v.emptyNodeForm=="text"){F="";}else{if(F.__cnt>1&&F.__text!=null&&v.skipEmptyTextNodesForObj){if((v.stripWhitespaces&&F.__text=="")||(F.__text.trim()=="")){delete F.__text;}}}}delete F.__cnt;if(v.enableToStringFunc&&(F.__text!=null||F.__cdata!=null)){F.toString=function(){return(this.__text!=null?this.__text:"")+(this.__cdata!=null?this.__cdata:"");};}return F;}else{if(z.nodeType==g.TEXT_NODE||z.nodeType==g.CDATA_SECTION_NODE){return z.nodeValue;}}}}function m(E,B,D,y){var A="<"+((E!=null&&E.__prefix!=null)?(E.__prefix+":"):"")+B;if(D!=null){for(var C=0;C<D.length;C++){var z=D[C];var x=E[z];if(v.escapeMode){x=p(x);}A+=" "+z.substr(v.attributePrefix.length)+"='"+x+"'";}}if(!y){A+=">";}else{A+="/>";}return A;}function i(y,x){return"</"+(y.__prefix!=null?(y.__prefix+":"):"")+x+">";}function s(y,x){return y.indexOf(x,y.length-x.length)!==-1;}function u(y,x){if((v.arrayAccessForm=="property"&&s(x.toString(),("_asArray")))||x.toString().indexOf(v.attributePrefix)==0||x.toString().indexOf("__")==0||(y[x] instanceof Function)){return true;}else{return false;}}function k(z){var y=0;if(z instanceof Object){for(var x in z){if(u(z,x)){continue;}y++;}}return y;}function b(z){var y=[];if(z instanceof Object){for(var x in z){if(x.toString().indexOf("__")==-1&&x.toString().indexOf(v.attributePrefix)==0){y.push(x);}}}return y;}function f(y){var x="";if(y.__cdata!=null){x+="<![CDATA["+y.__cdata+"]]>";}if(y.__text!=null){if(v.escapeMode){x+=p(y.__text);}else{x+=y.__text;}}return x;}function c(y){var x="";if(y instanceof Object){x+=f(y);}else{if(y!=null){if(v.escapeMode){x+=p(y);}else{x+=y;}}}return x;}function e(z,B,A){var x="";if(z.length==0){x+=m(z,B,A,true);}else{for(var y=0;y<z.length;y++){x+=m(z[y],B,b(z[y]),false);x+=d(z[y]);x+=i(z[y],B);}}return x;}function d(D){var x="";var B=k(D);if(B>0){for(var A in D){if(u(D,A)){continue;}var z=D[A];var C=b(z);if(z==null||z==undefined){x+=m(z,A,C,true);}else{if(z instanceof Object){if(z instanceof Array){x+=e(z,A,C);}else{if(z instanceof Date){x+=m(z,A,C,false);x+=z.toISOString();x+=i(z,A);}else{var y=k(z);if(y>0||z.__text!=null||z.__cdata!=null){x+=m(z,A,C,false);x+=d(z);x+=i(z,A);}else{x+=m(z,A,C,true);}}}}else{x+=m(z,A,C,false);x+=c(z);x+=i(z,A);}}}}x+=c(D);return x;}this.parseXmlString=function(z){var B=window.ActiveXObject||"ActiveXObject" in window;if(z===undefined){return null;}var A;if(window.DOMParser){var C=new window.DOMParser();var x=null;if(!B){try{x=C.parseFromString("INVALID","text/xml").childNodes[0].namespaceURI;}catch(y){x=null;}}try{A=C.parseFromString(z,"text/xml");if(x!=null&&A.getElementsByTagNameNS(x,"parsererror").length>0){A=null;}}catch(y){A=null;}}else{if(z.indexOf("<?")==0){z=z.substr(z.indexOf("?>")+2);}A=new ActiveXObject("Microsoft.XMLDOM");A.async="false";A.loadXML(z);}return A;};this.asArray=function(x){if(x instanceof Array){return x;}else{return[x];}};this.toXmlDateTime=function(x){if(x instanceof Date){return x.toISOString();}else{if(typeof(x)==="number"){return new Date(x).toISOString();}else{return null;}}};this.asDateTime=function(x){if(typeof(x)=="string"){return a(x);}else{return x;}};this.xml2json=function(x){return w(x);};this.xml_str2json=function(x){var y=this.parseXmlString(x);if(y!=null){return this.xml2json(y);}else{return null;}};this.json2xml_str=function(x){return d(x);};this.json2xml=function(y){var x=this.json2xml_str(y);return this.parseXmlString(x);};this.getVersion=function(){return q;};}
  }]);