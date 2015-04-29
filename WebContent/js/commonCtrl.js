
angular.module('commonCtrl', []);
 
angular.module('commonCtrl').factory('commonCtrlDropDownListValues', function () {
	
	return{		 
		lstCountries : [
	      {"id": "1", "name": "Canada"},                
	      {"id": "2", "name": "United States"},
	      {"id": "3", "name": "Other"}
	    ],	    
		lstCountriesF : [
			{"id": "1", "name": "Canada"},                
			{"id": "2", "name": "États-Unis"},
			{"id": "3", "name": "Autre"}
		],
		lstProvinces : [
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
	    ],
      	lstProvincesF : [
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
	    ], 
	    lstStates: [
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
      ],
                		
      lstStatesF : [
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
       ],

	 	lstSubmitOptions : [
	    {"id": "1", "name": "Burn to CD/DVD and submit by post."},                
	    {"id": "2", "name": "Print and submit by post."},   
	    {"id": "0", "name": "Submit online."}
	   ],
 
	   lstSubmitOptionsF : [
	   {"id": "1", "name": "Gravez-le sur un CD/DVD et envoyez-le par courrier."},                
	   {"id": "2", "name": "Imprimez-le et envoyez-le par courrier."},   
	   {"id": "0", "name": "Soumettez-le en ligne."}
	   ],
	
	   lstAgeRange: [
	   {"id": "1", "name": "2 years old and less"},                
	   {"id": "2", "name": "More than 2 years old"}
	    ],                
	   lstAgeRangeF:[
	   {"id": "1", "name": "2 ans et moins"},                
	   {"id": "2", "name": "Plus de 2 ans"}
	   ]
	};
	});
angular.module('commonCtrl').factory('commonCtrlMethods', function () 
{		
		return{	
			checkDuplicateFilesDataURL:function(e,documents)
			{
				var isMatch=false;
				angular.forEach(documents, function(value, key) 
				{
				    if(value.fileDataUrl==e.target.result)
				    {	
				       	return isMatch=true;
				    }
			    });
				return isMatch;
			},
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
			checkMimeType:function(filename,fileExtensionList)
			{	
				var isMatch=false;
				angular.forEach(fileExtensionList, function(value, key) 
				{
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
				return isMatch;
			},
			checkTotalSize:function(size,filename,totalFileSize)
			{
				//To specify that the file size of single file is greater than 6 mb set numResult to 1
				//To specify that the file size of the total files uploaded is greater than 100mb set numResult to 2
				var isSizeExceeded =false; 
				
			  if(size>6000000)				 
			  {
				  return 1;
			  }
			  else if(totalFileSize.size+ size>100000000)
			  {
			  	return 2;
			  }
			}
		};
});

angular.module('commonCtrl').factory('commonCtrlMessages', function () {
	return{
		duplicationMsg_en : '******Duplicate file found.  File(s) have not been uploaded*****',
		mimeTypeNotAcceptMsg_en : '******Mimetype is not accepted.  *****',
		totalFileSizeMaxExceedMsg_en : '****Maximum size limit has occured.  File(s) have not been uploaded.  Total file size cannot be greater than 100MB****',
		singleFileSizeMaxExceedMsg_en :'****Single file size limit has occured.  File(s) have not been uploaded. Single file cannot be greater than 6MB   ****',
		fileUploadSuccessMsg_en:'************File upload successful***********',
		
		duplicationMsg_fr : '******Un double de ce fichier a été trouvté.  Fichier(s) ne peut pas être téléchargé(s)***** (fr)',
		mimeTypeNotAcceptMsg_fr : '******Type de fichier non accepté.  *****(fr)',
		totalFileSizeMaxExceedMsg_fr : '****Taille maximale permise atteinte.  Fichier(s) ne peut pas être téléchargé(s) .  Taille maximale permise ne peut excéder 100Mo****(fr)',
		singleFileSizeMaxExceedMsg_fr :'****Taille maximale permise atteinte pour un fichier.  Fichier ne peut pas être téléchargé. Taille maximale permise pour un fichier est de 6Mo****(fr)',
		fileUploadSuccessMsg_fr:'************Fichier téléchargé avec succès***********(fr)'
	};
});
	
angular.module('commonCtrl').factory('commonCtrlLabels', function () {
	return{	
		numFileUploadMsg_en :'Number of uploaded files: ',
		totalFileSizeUploadMsg_en:'Total file size of uploaded files: ',
		maximumFileSizeMsg_en:'(Maximum file size: 100MB)',
		rejectedFilesMsg_en:'Rejected Files: ',
		fileNameMsg_en:'Filename',

		numFileUploadMsg_fr :'Nombre de fichiers téléchargés :(fr)',
		totalFileSizeUploadMsg_fr:'Taille des fichiers téléchargés :(fr)',
		maximumFileSizeMsg_fr:'(Taille maximale permise 100 Mo)(fr)',
		rejectedFilesMsg_fr:'Fichiers rejetés : (fr)',
		fileNameMsg_fr:'Nom de fichier(fr)',
	};
});
angular.module('commonCtrl').factory('commonCtrlArrays', function () {
	return{	
   
		fileExtensionList:[
    {'ext': '7Z,7ZIP,??,?Q,A,ACE,ADZ,AIN,ALX,ALZ,APK,APP,APZ,AR,ARC,ARJ,ASWCS,ATN,BA,BH'}, 
    {'ext': 'BIX,BM,BOO,BUNDLF,BZ,BZ2,BZIP,BZIP2,CAR,CBR,CBZ,CEB,CP9,CPGZ,CPIO,CPT,DAR,DD,DEB,DGC'}, 
    {'ext': 'DIST,EFW,EMZ,EX_,F,GCA,GZ,GZI,GZIP,HBC,HBC2,HBE,HKI,HKI1,HKI2,IIO,HKI3,ICE,IPK,J'}, 
    {'ext': 'JGZ,KGB, LBR,LHA,LQR,LZ,LZH,LZM,LZMA,LZO,LZX,MINT,MPKG,MZP,NAR,NSIS,OB$,PACKAGE,PAQ7,PAQ8'}, 
    {'ext': 'PAR2,PARTIMG,PEA,PI$,PIM,PIT,PIZ,PKG,PROPDESC,PTH,PUP,PWA,PZIP,QDA,QL$,RAR,RK,RNC,RPM,RTE'}, 
    {'ext': 'RZ,RZS,S7Z,SBU,SEA,SEG1,SEN,SFARK,SHAR,SIS,SISX,SIT,SITX,SQX,TAF,TAR,TAR.GZ,TBZ2,TGZ,TLZ'}, 
    {'ext': 'TLZMA,UC2,UHA,UU,VOL,VSI,WBA,WIM,WOT,XEF,XEZ,XMCDZ,XPI,Z,ZO1,ZIP,ZIPX,ZOO,ZPI,ZZ,_B,BAT,EXE,SH}'
    	 }]

	};
});
