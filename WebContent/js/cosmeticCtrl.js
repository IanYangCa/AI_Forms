var formApp = angular.module('hcFormApp', ['angularFileUpload','commonCtrl']);

formApp.config( [
          '$compileProvider',
          function( $compileProvider )
          {  
        	    $compileProvider.aHrefSanitizationWhitelist(/^\s*(https?|data):/);
          }
      ]);
formApp.filter('getIngredientRangeById', function() {
	  return function(input, id) {	    
	    var len=input.length;
	    for (var count=0; count<len; count++) {
	      if (input[count].id == id) {	    	  
	        return input[count];
	      }
	    }
	    return null;
	  }
	});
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
				else if (language=='fr')
				{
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
		//update the upper and lower limit range values based on  selected value from the range code drop down menu
		$scope.rangeChange = function(ingredient,range)
		{
			var ingredientVar = $filter('getIngredientRangeById')($scope.lstRange, range);
			if(ingredientVar!=null)
			{
				ingredient.lowerlimit=parseFloat(ingredientVar.lower);
				ingredient.upperlimit=parseFloat(ingredientVar.upper);
			}
		}
		$scope.sameNotifierChange=function(index,submitter,contact)
		{
			if(contact.sameAsNotifier)
				{
				$scope.contacts[index].catContactContextId=submitter.catContactContextId;			
				$scope.contacts[index].organizationName=submitter.organizationName;
				$scope.contacts[index].address=submitter.address;
				$scope.contacts[index].city=submitter.city;
				$scope.contacts[index].postalCode=submitter.postalCode;
				$scope.contacts[index].lstCountry=submitter.lstCountry;
				$scope.contacts[index].otherCountry=submitter.otherCountry;
				$scope.contacts[index].country=submitter.country;
				$scope.contacts[index].lstProvince=submitter.lstProvince;
				$scope.contacts[index].lstState=submitter.lstState;				
				$scope.contacts[index].region=submitter.region;
				$scope.contacts[index].provinceRegion=submitter.provinceRegion;
				$scope.contacts[index].website=submitter.website;
				$scope.contacts[index].personName=submitter.personName;
				$scope.contacts[index].titleWithinOrganization=submitter.titleWithinOrganization;
				$scope.contacts[index].email=submitter.email;
				$scope.contacts[index].telephoneNumber=submitter.telephoneNumber;
				$scope.contacts[index].faxNumber=submitter.faxNumber;
			}		
		}
		$scope.storeDocument = function (files) {		   	 
			if (files && files.length) 
			{ 		      	    
				$scope.filesRejected.splice(1);
				$scope.fileSuccessMessage={'successMessage':''};
			    $(files).each(function () {	     			
				    var reader = new FileReader();
					var filename=this.name;
					var size = this.size;
					var type=this.type;
					var isMatch=false;		
					var errorMessage="";	    
					$scope.fileCheckingError.splice(1); 
					isMatch =commonCtrlMethods.checkDuplicateFiles(filename,$scope.documents);
					errorMessage=$scope.duplicationMsg;
					if(isMatch)
					{
						$scope.fileCheckingError.push({'errorMessage':errorMessage});
					};   
					isMatch = commonCtrlMethods.checkMimeType(filename,$scope.fileExtensionList);
					errorMessage=$scope.mimeTypeNotAcceptMsg;
					if(isMatch)
					{
						$scope.fileCheckingError.push({'errorMessage':errorMessage});
					};			
					var isSizeMaxExceed = commonCtrlMethods.checkTotalSize(size,filename,$scope.totalFileSize,$scope.fileCheckingError,$scope.singleFileSizeMaxExceedMsg,$scope.totalFileSizeMaxExceedMsg);
					if(isSizeMaxExceed==1)
					{
						$scope.fileCheckingError.push({'errorMessage':$scope.singleFileSizeMaxExceedMsg});
					}
					else if(isSizeMaxExceed==2)
					{
						$scope.fileCheckingError.push({'errorMessage':$scope.totalFileSizeMaxExceedMsg});
					};					      		
					//Process file and store as dataURL into documents array
					if($scope.fileCheckingError.length==1)
					{	
						//Use fileReader to load the file and store into documents array
						$scope.processFile(commonCtrlMethods,reader,filename,size,$scope.documents,$scope.duplicationMsg,$scope.fileCheckingError,$scope.totalFileSize,$scope.fileSuccessMessage,$scope.fileUploadSuccessMsg,$scope.filesRejected)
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
		//----------------------------START OF DOCUMENTS---------------------------------------------------------------------------
		 // Start: handle adding/removing documents  
	    $scope.fileCheckingError=[{'errorMessage':''}];
	    $scope.fileSuccessMessage={'successMessage':''};
	    $scope.totalFileSize={'size':0};
	    $scope.filesRejected=[{'filename':''}];
	    $scope.documents= [ {'fileName':'', 'fileDataUrl':'', 'fileType': '', 'fileTitle': '','fileSize':''}];   
	    $scope.processFile = function(commonCtrlMethods,reader,filename,size,documents,duplicationMsg,fileCheckingError,totalFileSize,fileSuccessMessage,fileUploadSuccessMsg,filesRejected)
	    {    	
	    	//Use fileReader to load the file and store into documents array
	        reader.onload = function(e)
	        {
	        	var isMatch =commonCtrlMethods.checkDuplicateFilesDataURL(e,documents);
	        	var errorMessage =duplicationMsg; 
	        	if(isMatch){fileCheckingError.push({'errorMessage':errorMessage});};        	
	        	if(fileCheckingError.length==1)				        		
		      	{	
	        		totalFileSize.size=totalFileSize.size+ size;
	        		fileSuccessMessage.successMessage=fileUploadSuccessMsg;
	        		//$scope.apply is used to display the new uploaded file immediately 					        		
	        		$scope.$apply(function () {documents.push({'fileName':filename,'fileDataUrl':e.target.result,'fileType': '','fileTitle':'','fileSize':size });})
		      	}
	        	else
	        	{				        		
	        		$scope.$apply(function() {filesRejected.push({'filename':filename+ ' (' +size/1000+ 'KB)'});	});
				}
		    }    	
	    }    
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
		      	fileCheckingError.push({'errorMessage':$scope.totalFileSizeMaxExceedMsg});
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
 
    //----------------------------END OF DOCUMENTS---------------------------------------------------------------------------
    
    //----------------------------START PRODUCTS---------------------------------------------------------------------------
    
$scope.otherProducts = [ {'name':''}];
    
    $scope.addOtherProduct = function () {
        $scope.otherProducts.push({'name': ''});        
    };
    
    $scope.deleteOtherProduct = function (index) {
        $scope.otherProducts.splice(index, 1);       
    };
    //----------------------------END OF PRODUCTS---------------------------------------------------------------------------
     
    //----------------------------START CONTACTS---------------------------------------------------------------------------
    
   $scope.contacts = [ {'sameAsNotifier':'', 'catContactContextId':'', 'organizationName':'', 'address':'', 'city':'', 'postalCode':'', 'lstCountry':'', 'otherCountry':'', 'country':'', 
    				'lstProvince':'', 'lstState':'', 'region':'', 'provinceRegion':'', 'website':'', 'personName':'', 'titleWithinOrganization':'', 'email':'', 'telephoneNumber':'', 'faxNumber':''}]; 
    
    $scope.addContact = function () {
        $scope.contacts.push({'sameAsNotifier':'', 'catContactContextId':'', 'organizationName':'', 'address':'', 'city':'', 'postalCode':'', 'lstCountry':'', 'otherCountry':'', 'country':'', 
			'lstProvince':'', 'lstState':'', 'region':'', 'provinceRegion':'', 'website':'', 'personName':'', 'titleWithinOrganization':'', 'email':'', 'telephoneNumber':'', 'faxNumber':''});        
    };
    
    $scope.deleteContact = function (index) {
        $scope.contacts.splice(index, 1);       
    };
    //----------------------------END OF CONTACTS---------------------------------------------------------------------------

    //----------------------------START INGREDIENTS---------------------------------------------------------------------------
    $scope.ingredients = [{}];
    
    $scope.addIngredient = function () {
        $scope.ingredients.push({'ingredientName': '', 'range': '', 'lowerlimit': '', 'upperlimit': '', 'mayContain': '', 'constantResultText': '', 'note': ''});        
    };
    
    $scope.deleteIngredient = function (index) {
        $scope.ingredients.splice(index, 1);       
    };
    //Call ajax sending selected ingredient name
    //Retrieve and set the returned values to the specific fields
    $scope.searchIngredient = function(index)
    {
        var language = $( "html" ).attr("lang");		
    	var name="water";
   		$scope.callAjax(name,index,language);   		
    }; 
    //Ajax call
    $scope.callAjax = function(name,index,language)
    {
    	var map = {};
    	map['index']=index;
    	map['language']=language;
		 $.ajax({
	         url: 'http://10.224.4.20:8086/cosmetic/service/substance/findSubstance',
	         async: true,
	         type:'GET',
	         map:map,
	         headers: {}, 
	         data: JSON.stringify({ name: "water"}),
	         dataType: 'json',
	         success: $scope.ajaxSuccess,
	         error: $scope.ajaxError	
		 });
    };
    //Ajax success method
    $scope.ajaxSuccess = function(data, status, headers, config,map)
    {
    	 var indexNew = this.map['index'];
    	 var language = this.map['language'];
         $scope.setIngredientsFromCosmeticValidation(indexNew,data,language);
    };  
    //Ajax error method
    $scope.ajaxError = function(xhr, ajaxOptions, thrownError)
    {  
    	//alert(xhr.toString() + thrownError + ajaxOptions);
    };
    //Set the retrieved cosmetic validation values to the hidden fields and the search result constant and note fields on the cosmetic form
    $scope.setIngredientsFromCosmeticValidation = function(indexNew,data,language)
    {
        var conditionText="";
		if(language=='en')
		{
			conditionText = data.conditions.text.en;
		}
		else if(language=="fr")
		{
			conditionText = data.conditions.text.fr;
		}
    	$scope.$apply(function() {    	
    		$scope.ingredients[indexNew].validationId=data.conditions.type;
    		$scope.ingredients[indexNew].constantResultText = data.conditions.id;
    		$scope.ingredients[indexNew].note=conditionText;
    	});
    	
    };
  //----------------------------END OF INGREDIENT---------------------------------------------------------------------------
    
//Cosmetic lists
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
    
    $scope.lstRange=[
       {"id": "1", "name": "1 = 30%-100%", "lower": "30", "upper":"100"},                
       {"id": "2", "name": "2 = 10%-30%", "lower": "10", "upper":"30"},                
       {"id": "3", "name": "3 = 3%-10%", "lower": "3", "upper":"10"}, 
       {"id": "4", "name": "4 = 1%-3%", "lower": "1", "upper":"3"}, 
       {"id": "5", "name": "5 = 0.3%-1%", "lower": "0.3","upper":"1"}, 
       {"id": "6", "name": "6 = 0.1%-0.3%", "lower": "0.1","upper":"0.3"}, 
       {"id": "7", "name": "7 = 0%-0.1%", "lower": "0","upper":"0.1"} 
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