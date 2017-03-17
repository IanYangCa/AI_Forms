/**
 * 
 */
	
  	$(document).ready(function() {
  		
		var arrayDivValues=[];		
		var arrayValues;	
		var categoryRoot;
		var servletName;
		var isActive ="";
		var programmeId =$('#caseProgrammeId');
		var keyValue;
		$('#caseSearchActiveNotActive').focus();

		var servletUrl ="";	
	
  		//This method will display a calendar when various date fields are selected
		var pickerOptsEn = {
			closeText: 'Done', // Display text for close link
			prevText: 'Prev', // Display text for previous month link
			nextText: 'Next', // Display text for next month link
			currentText: 'Today', // Display text for current month link
			monthNames: ['January','February','March','April','May','June','July','August','September','October','November','December'], // Names of months for drop-down and formatting
			monthNamesShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], // For formatting
			dayNames: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], // For formatting
			dayNamesShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], // For formatting
			dayNamesMin: ['Su','Mo','Tu','We','Th','Fr','Sa'], // Column headings for days starting at Sunday
			weekHeader: 'Wk', // Column header for week of the year
			dateFormat: 'yy-mm-dd', // See format options on parseDate
			firstDay: 0, // The first day of the week, Sun = 0, Mon = 1, ...
			isRTL: false, // True if right-to-left language, false if left-to-right
			showMonthAfterYear: false, // True if the year select precedes month, false for month then year
			yearSuffix: '' // Additional text to append to the year in the month headers
			};	
		var pickerOptsFr = {
			closeText: 'Fermer',
			prevText: 'PrÃ©cÃ©dent',
			nextText: 'Suivant',
			currentText: 'Aujourd\'hui',
			monthNames: ['Janvier','FÃ©vrier','Mars','Avril','Mai','Juin','Juillet','AoÃ»t','Septembre','Octobre','Novembre','DÃ©cembre'],
			monthNamesShort: ['Janv.','FÃ©vr.','Mars','Avril','Mai','Juin','Juil.','AoÃ»t','Sept.','Oct.','Nov.','DÃ©c.'],
			dayNames: ['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'],
			dayNamesShort: ['Dim.','Lun.','Mar.','Mer.','Jeu.','Ven.','Sam.'],
			dayNamesMin: ['D','L','M','M','J','V','S'],
			weekHeader: 'Sem.',
			dateFormat: 'yy-mm-dd',
			firstDay: 1,
			isRTL: false,
			showMonthAfterYear: false,
			yearSuffix: ''
			};	
		if(pickerOpts=='pickerOptsEn')
		{
			$("[id*='DateS']" ).datepicker(pickerOptsEn);
			$("[id*='DateE']" ).datepicker(pickerOptsEn);
		}
		else if(pickerOpts=='pickerOptsFr')
		{
			$("[id*='DateS']" ).datepicker(pickerOptsFr);
			$("[id*='DateE']" ).datepicker(pickerOptsFr);
		}

		//Used to automatically fill corresponding date field that is empty if the chosen date field is filled.
		//Example: If the case startdate start date is filled and the case startdate end date is empty the case startdate end date will be
		//automatically filled with the value from the case startdate start date.
		$( "#caseReceivedDateS" ).change(function(){fillEmptyDateField($('#caseReceivedDateE'),$('#caseReceivedDateS'));});
		$( "#caseReceivedDateE" ).change(function(){fillEmptyDateField($('#caseReceivedDateS'),$('#caseReceivedDateE'));});	
		$( "#caseClosedDateS" ).change(function(){fillEmptyDateField($('#caseClosedDateE'),$('#caseClosedDateS'));});
		$( "#caseClosedDateE" ).change(function(){fillEmptyDateField($('#caseClosedDateS'),$('#caseClosedDateE'));});
		$( "#caseCategoryEffectiveDate" ).change(function(){fillEmptyDateField($('#caseCategoryEffectiveDate'));});
		$( "#caseCategoryEffectiveDateStartDateS" ).change(function(){fillEmptyDateField($('#caseCategoryEffectiveDateStartDateE'),$('#caseCategoryEffectiveDateStartDateS'));});
		$( "#caseCategoryEffectiveDateStartDateE" ).change(function(){fillEmptyDateField($('#caseCategoryEffectiveDateStartDateS'),$('#caseCategoryEffectiveDateStartDateE'));});
		$( "#caseGovernanceEffectiveDateStartDateS" ).change(function(){fillEmptyDateField($('#caseGovernanceEffectiveDateStartDateE'),$('#caseGovernanceEffectiveDateStartDateS'));});
		$( "#caseGovernanceEffectiveDateStartDateE" ).change(function(){fillEmptyDateField($('#caseGovernanceEffectiveDateStartDateS'),$('#caseGovernanceEffectiveDateStartDateE'));});	
		$( "#productCategoryEffectiveDateStartDateS" ).change(function(){fillEmptyDateField($('#productCategoryEffectiveDateStartDateE'),$('#productCategoryEffectiveDateStartDateS'));});
		$( "#productCategoryEffectiveDateStartDateE" ).change(function(){fillEmptyDateField($('#productCategoryEffectiveDateStartDateS'),$('#productCategoryEffectiveDateStartDateE'));});
		$( "#contactNoteEffectiveDateE" ).change(function(){fillEmptyDateField($('#contactNoteEffectiveDateS'),$('#contactNoteEffectiveDateE'));});
		$( "#contactNoteEffectiveDateS" ).change(function(){fillEmptyDateField($('#contactNoteEffectiveDateE'),$('#contactNoteEffectiveDateS'));});
		$( "#productNoteEffectiveDateE" ).change(function(){fillEmptyDateField($('#productNoteEffectiveDateS'),$('#productNoteEffectiveDateE'));});
		$( "#productNoteEffectiveDateS" ).change(function(){fillEmptyDateField($('#productNoteEffectiveDateE'),$('#productNoteEffectiveDateS'));});
		$( "#caseNoteEffectiveDateS" ).change(function(){fillEmptyDateField($('#caseNoteEffectiveDateE'),$('#caseNoteEffectiveDateS'));});
		$( "#caseNoteEffectiveDateE" ).change(function(){fillEmptyDateField($('#caseNoteEffectiveDateS'),$('#caseNoteEffectiveDateE'));});	
		$( "#userDefinedEffectiveDateStartDateS" ).change(function(){fillEmptyDateField($('#userDefinedEffectiveDateStartDateE'),$('#userDefinedEffectiveDateStartDateS'));});
		$( "#userDefinedEffectiveDateStartDateE" ).change(function(){fillEmptyDateField($('#userDefinedEffectiveDateStartDateS'),$('#userDefinedEffectiveDateStartDateE'));});		
		$( "#caseSubstanceEffectiveDateStartDateS" ).change(function(){fillEmptyDateField($('#caseSubstanceEffectiveDateStartDateE'),$('#caseSubstanceEffectiveDateStartDateS'));});
		$( "#caseSubstanceEffectiveDateStartDateE" ).change(function(){fillEmptyDateField($('#caseSubstanceEffectiveDateStartDateS'),$('#caseSubstanceEffectiveDateStartDateE'));});	
		$( "#periodOfPermissionStartDateS" ).change(function(){fillEmptyDateField($('#periodOfPermissionStartDateE'),$('#periodOfPermissionStartDateS'));});
		$( "#periodOfPermissionStartDateE" ).change(function(){fillEmptyDateField($('#periodOfPermissionStartDateS'),$('#periodOfPermissionStartDateE'));});	
		$( "#periodOfPermissionEndDateS" ).change(function(){fillEmptyDateField($('#periodOfPermissionEndDateE'),$('#periodOfPermissionEndDateS'));});
		$( "#periodOfPermissionEndDateE" ).change(function(){fillEmptyDateField($('#periodOfPermissionEndDateS'),$('#periodOfPermissionEndDateE'));});	
		
		//This method automatically fills either the start or end date which ever one is empty with the value from the date field that has a value
		function fillEmptyDateField(fieldNameValueToChange,fieldName )
		{
			if(!fieldNameValueToChange.val()){fieldNameValueToChange.val(fieldName.val());}
		}	
		
		//This method processes a dialog box that will appear if the programme drop down list has multiple option values.
		//This is the text shown in the dialog box

		var buttons = {};

		//Only filter when user changes programme or when user clicks on search again button to do another search
		//Open a dialog box to change programme parent for all category drop down menus
		//Filter drop down values if the advanced search programme drop down is clicked
 
       	programmeId.focus(function() {}).change(function() 
       	{    
       		changeFields(true);   
       	});
	
	function changeFields()
	{
		var userDefinedVal=$("#caseUserDefinedSubjectType").val();
		var isExpiredValue=0;
		if(!programmeId.val())
		{
			selectedProgrammeIdValue="";
		}
		else
		{
			selectedProgrammeIdValue=programmeId.val();
		}	
		filterCategoryDropDownFieldsSingleLevel(selectedProgrammeIdValue);

		var caseCatIdStr="'" + $('#caseCatId').val() +"'";
		var caseGovCatIdStr="'" + $('#caseGovCatId').val() +"'";
		var casePeriodOfPermCatIdStr="'" + $('#casePeriodOfPermCatId').val() +"'";
		var caseProdCatIdStr="'" + $('#caseProdCatId').val() +"'";
		var caseSubstanceCatIdStr="'" + $('#caseSubstanceCatId').val() +"'";
		
		
		//Create drop down
   	    var categoryURL = getContextPath + '/app/dropdownList.htm?programmeId=' + selectedProgrammeIdValue + '&language=' + slocale;
   	    
    callAjaxPreselected($('input[name=caseCatId]'), caseCategoryRoot,selectedProgrammeIdValue, categoryURL);
    callAjaxPreselected($('input[name=caseGovCatId]'), caseGovernanceRoot,selectedProgrammeIdValue, categoryURL);
    callAjaxPreselected($('input[name=casePeriodOfPermCatId]'), casePeriodOfPermissionRoot,selectedProgrammeIdValue, categoryURL);
    callAjaxPreselected($('input[name=caseProdCatId]'), productCategoryRoot,selectedProgrammeIdValue, categoryURL);
    callAjaxPreselected($('input[name=caseSubstanceCatId]'), substanceCategoryRoot,selectedProgrammeIdValue, categoryURL);
    callAjax(userDefinedVal,selectedProgrammeIdValue,categoryURL,$('input[name=caseUserDefineSubCatId]'),"1");
	}


	//NEW ajax call to retrieve preselected values
	function callAjaxPreselected(elementName, parentRoot,programId, categoryURL)
	{	
		var dataNew="";
		var elementNameStr=elementName.val();
		 var elementNameAttr=elementName.attr('name');
		 if(!elementName.val())
		 {
			 elementNameStr="0";
		 }
		//Retrieve the preselected values		
	   	 var categoryPreselectedURL = getContextPath + '/app/dropdownListPreselect.htm?id='+elementNameStr + '&parent='+parentRoot; 
	 
	 	var preselectedValue;
	 	var map = {};
	 	map['parentRoot']=parentRoot;
	 	map['programId']=programId;
	 	map['slocale']=slocale;
	 	map['elementNameAttr']=elementNameAttr;
	 	map['getContextPath']=getContextPath;
	 	
	 	$.ajax({url: categoryPreselectedURL,     
			cache: false,
			map: map,
			success: function(options) { 
				var dataNew="";		
			if(options)
	      	{
						
				
		      	$.each(options, function(key, value) {	
					if(key=="1")
	      			{
						
						dataNew= value;
	      			}
		      	});		      
	      	}
				
				var categoryURL = this.map['getContextPath'] + '/app/dropdownList.htm?programmeId=' + this.map['programId'] + '&language=' + this.map['slocale'] ;				
				dataNew = dataNew.replace(/'/g, '"').replace(/(^[,\s]+)|([,\s]+$)/g, '');
				$('input[name=' +this.map['elementNameAttr'] + ']').val(""); //Used to remove value in hidden input when the preselected value does not exist in the newly selected category list.
		 		category($('input[name=' +this.map['elementNameAttr'] + ']'),JSON.parse('{"' + this.map['elementNameAttr'] + '":['+ dataNew + ']}'), '&parent='+this.map['parentRoot'], categoryURL, $('input[name=' +this.map['elementNameAttr'] + ']').attr("tabindex")-1);		    	
      		
			}
		});
	
	}		
	
	//end of call ajax to retrieve preselected values	

	//The following code will be processed when the "yes" button is selected from the programme selection dialog box.
	//Essentially the newly selected programme value is used to filter all single level drop down menus.
	function filterCategoryDropDownFieldsSingleLevel(selectedProgrammeIdValue)
	{		
			//List of drop downs that call categoryList servlet 
			setCategoryDropDownSingleLevel($('#caseTypeId'),$('#caseTypeId').val(),caseTypeIdRoot,selectedProgrammeIdValue,categoryList,isActive);
			setCategoryDropDownSingleLevel($('#casePriorityId'),$('#casePriorityId').val(),casePriorityIdRoot,selectedProgrammeIdValue,categoryList,isActive);
			setCategoryDropDownSingleLevel($('#caseActivityId'),$('#caseActivityId').val(),caseActivityIdRoot,selectedProgrammeIdValue,categoryList,isActive);
			setCategoryDropDownSingleLevel($('#caseStatusId'),$('#caseStatusId').val(),caseStatusIdRoot,selectedProgrammeIdValue,categoryList,isActive);
			setCategoryDropDownSingleLevel($('#caseOutcomeId'),$('#caseOutcomeId').val(),caseOutcomeIdRoot,selectedProgrammeIdValue,categoryList,isActive);
			setCategoryDropDownSingleLevel($('#contactContext'),$('#contactContext').val(),contactContextIdRoot,selectedProgrammeIdValue,categoryList,isActive);	
			setCategoryDropDownSingleLevel($('#productRegulatoryTypeId'),$('#productRegulatoryTypeId').val(),productRegulatoryTypeRoot,selectedProgrammeIdValue,categoryList,isActive);	
			setCategoryDropDownSingleLevel($('#productStatusTypeId'),$('#productStatusTypeId').val(),productStatusTypeRoot,selectedProgrammeIdValue,categoryList,isActive);	
			setCategoryDropDownSingleLevel($('#productSpecificationMayContainTypeId'),$('#productSpecificationMayContainTypeId').val(),productSpecificationMayContainTypeRoot,selectedProgrammeIdValue,categoryList,isActive);	
			setCategoryDropDownSingleLevel($('#productSpecificationValidationTypeId'),$('#productSpecificationValidationTypeId').val(),productSpecificationStatusTypeRoot,selectedProgrammeIdValue,categoryList,isActive);	
			setCategoryDropDownSingleLevel($('#substanceRegulatoryTypeId'),$('#substanceRegulatoryTypeId').val(),substanceRegulatoryTypeRoot,selectedProgrammeIdValue,categoryList,isActive);	
			setCategoryDropDownSingleLevel($('#substanceStatusTypeId'),$('#substanceStatusTypeId').val(),substanceStatusTypeRoot,selectedProgrammeIdValue,categoryList,isActive);		
			setCategoryDropDownSingleLevel($('#primaryContactId'),$('#primaryContactId').val(),primaryContactRoot,selectedProgrammeIdValue,categoryList,isActive);	
			setCategoryDropDownSingleLevel($('#resourceFunctionTypeId'),$('#resourceFunctionTypeId').val(),resourceFunctionTypeRoot,selectedProgrammeIdValue,categoryList,isActive);	
			setCategoryDropDownSingleLevel($('#resourceActivityTypeId'),$('#resourceActivityTypeId').val(),resourceActivityTypeRoot,selectedProgrammeIdValue,categoryList,isActive);	
			setCategoryDropDownSingleLevel($('#resourceStatusTypeId'),$('#resourceStatusTypeId').val(),resourceStatusTypeRoot,selectedProgrammeIdValue,categoryList,isActive);	  	
			setCategoryDropDownSingleLevel($('#contactInfoTypeId'),$('#contactInfoTypeId').val(),contactTypeInfoRoot,selectedProgrammeIdValue,categoryList,isActive);	
			setCategoryDropDownSingleLevel($('#caseNumberSystemIDType'),$('#caseNumberSystemIDType').val(),caseNoCrossWalkRoot,selectedProgrammeIdValue,categoryList,isActive);	
		
			//List of drop downs that do not call categoryList servlet
			setCategoryDropDownSingleLevel($('#documentFileExtensionTypeId'),$('#documentFileExtensionTypeId').val(),"",selectedProgrammeIdValue,documentFileExtensionTypeServlet,isActive);	
			setCategoryDropDownSingleLevel($('#caseUserDefinedSubjectType'),$('#caseUserDefinedSubjectType').val(),"",selectedProgrammeIdValue,userDefinedSubjectListServlet,isActive);	
			setCategoryDropDownSingleLevel($('#caseNoteAuthor'),$('#caseNoteAuthor').val(),"",selectedProgrammeIdValue,caseNoteAuthorServlet,isActive);	
			setCategoryDropDownSingleLevel($('#contactNoteAuthor'),$('#contactNoteAuthor').val(),"",selectedProgrammeIdValue,contactNoteAuthorServlet,isActive);	
			setCategoryDropDownSingleLevel($('#productNoteAuthor'),$('#productNoteAuthor').val(),"",selectedProgrammeIdValue,productNoteAuthorServlet,isActive);	
			setCategoryDropDownSingleLevel($('#resourceId'),$('#resourceId').val(),"",selectedProgrammeIdValue,resourceList,isActive);
			setCategoryDropDownSingleLevel($('#primaryOfficer'),$('#primaryOfficer').val(),"",selectedProgrammeIdValue,primaryOfficerList,isActive);
	
			//List of drop downs that call category root values from a different drop down
			setCategoryDropDownSingleLevel($('#caseSubTypeId'),$('#caseSubTypeId').val(),$('#caseTypeId').val(),selectedProgrammeIdValue,categoryList,isActive);
			setCategoryDropDownSingleLevel($('#caseUserDefinedRegulatoryTypeId'),$('#caseUserDefinedRegulatoryTypeId').val(),$('#caseUserDefinedSubjectType').val(),selectedProgrammeIdValue,userDefinedRegulatoryTypeListServlet,isActive);	
			setCategoryDropDownSingleLevel($('#caseUserDefinedStatusTypeId'),$('#caseUserDefinedStatusTypeId').val(),$('#caseUserDefinedSubjectType').val(),selectedProgrammeIdValue,userDefinedStatusListServlet,isActive);		
	}	
	//-----------------Track when options from multi-level drop down menus are selected----------------
	$('#caseTypeId').change(function() {setCategoryDropDownSingleLevel($('#caseSubTypeId'),null,$(this).val(),programmeId.val(),categoryList,isActive);});
	$('#caseUserDefinedSubjectType').change(function() 
	{
		var programmeIdVal;
		if(!programmeId.val())
		{
			programmeIdVal="";
		}
		else
		{
			programmeIdVal=programmeId.val();
		}	
		 var categoryURL = getContextPath + '/app/dropdownList.htm?programmeId=' + programmeIdVal + '&language=' + slocale;
		var userDefinedVal=$("#caseUserDefinedSubjectType").val();
		setCategoryDropDownSingleLevel($('#caseUserDefinedRegulatoryTypeId'),null,$(this).val(),programmeIdVal,userDefinedRegulatoryTypeListServlet,isActive);
		setCategoryDropDownSingleLevel($('#caseUserDefinedStatusTypeId'),null,$(this).val(),programmeIdVal,userDefinedStatusListServlet,isActive);
		var servletUrl = getContextPath +'/' + userDefinedCategoryListServlet + '?language=' + slocale + '&parentId=' + userDefinedVal; 	
		callAjax(userDefinedVal,programmeIdVal,categoryURL,$('input[name=caseUserDefineSubCatId]'),"0");
	});
	
	function callAjax(userDefinedVal,programId,categoryURL,element,fromChangeProgram)
	{	
		var elementNameAttr=element.attr('name');
		var servletUrl = getContextPath +'/' + userDefinedCategoryListServlet + '?language=' + slocale + '&parentId=' + userDefinedVal;
		var mapPassedValues = {};
		var programIdVal=programId;
		mapPassedValues['programId']=programIdVal;
		mapPassedValues['slocale']=slocale;
		mapPassedValues['elementNameAttr']=elementNameAttr;
		mapPassedValues['getContextPath']=getContextPath;
		mapPassedValues['fromChangeProgram']=fromChangeProgram;
		
		$.ajax({
      	url: servletUrl,
      	async: true,
      	cache: false,
      	maps: mapPassedValues,      	
      	success:function(options)
      	{
      		var userDefinedRoot=null;
      		var categoryURL = this.maps['getContextPath'] + '/app/dropdownList.htm?programmeId=' + this.maps['programId'] + '&language=' + this.maps['slocale'];
      		if(options)
      		{
	      		$.each(options, function(key, value) 
	      		{	    		
	      			if(key=="1")
	      			{
	      				userDefinedRoot= value;
	      			}
	      		});	
      		}			
			if(this.maps['fromChangeProgram']=="1")
		    {
				callAjaxPreselected($('input[name=' +this.maps['elementNameAttr'] + ']')	, userDefinedRoot,this.maps['programId'], categoryURL); 
			}
			else
			{
				caseUserDefineSubCatIdPreselect = caseUserDefineSubCatIdPreselect.replace(/'/g, '"').replace(/(^[,\s]+)|([,\s]+$)/g, '');
				category($('input[name=' +this.maps['elementNameAttr'] + ']'),JSON.parse('{"' + this.maps['elementNameAttr'] + '":['+ caseUserDefineSubCatIdPreselect + ']}'), '&parent='+userDefinedRoot, categoryURL, $('input[name=' +this.maps['elementNameAttr'] + ']').attr("tabindex")-1);	 
			}
			$("option:contains(---Expired---)").css("color", "red");  
			$("option:contains(---Expiré---)").css("color", "red"); 	
      	}
		});	 
	}	
	
	function setCategoryDropDownSingleLevel(fieldId,fieldIdValuePrev,selectedValue,selectedProgrammeIdValue,servletMethodName, isExpiredValue)
	{			
		servletUrl =getServletUrl(selectedProgrammeIdValue,selectedValue,servletMethodName,isExpiredValue,fieldIdValuePrev);	
		return setPicklistOptions(servletUrl,fieldId,fieldIdValuePrev);
	}

	function getServletUrl(selectedProgrammeIdValue, selectedValue,servletMethodName,isExpiredValue,fieldIdValuePrev)
	{
		var isExpiredValue = isExpiredValue;
		var fieldIdValuePrev=fieldIdValuePrev;		
		if(selectedProgrammeIdValue=="")
		{
			return servletUrl = getContextPath + '/' + servletMethodName + '?language=' + slocale + '&parentId=' + selectedValue + '&isExpired=' + isExpiredValue + '&previouslySelectedValue=' + fieldIdValuePrev;	
		}
		else
		{
			return servletUrl =getContextPath + '/' + servletMethodName + '?language=' + slocale + '&parentId=' + selectedValue + '&programId='+ selectedProgrammeIdValue + '&isExpired=' + isExpiredValue + '&previouslySelectedValue=' + fieldIdValuePrev;				
		}	
	}

	function setPicklistOptions(servletUrl,fieldId,fieldIdValuePrev)	
	{
	var fieldId=fieldId;
	var fieldIdValuePrev=fieldIdValuePrev;	
	$.ajax({
			 url: servletUrl,
			 async: true,
			 dataType: 'json',
			 success: function (options) {
	    $('>option', fieldId).remove(); 
			    if (options) {	
					fieldId.append($('<option/>').text(""));
					$.each(options, function(key, value) {
						//If a value was previously selected before user selected blank value for the program picklist, preserve the selected value		
						if(key==fieldIdValuePrev)
						{
							fieldId.append($('<option/>').val(key).text(value).attr("selected", true));
						}
						else
						{			
					    	fieldId.append($('<option/>').val(key).text(value));
					    }
					});
			    }
		 }
	});
	
	$("option:contains(---Expired---)").css("color", "red");  
	$("option:contains(---Expiré---)").css("color", "red"); 	
	}

	$('#accordion').multiAccordion({active: false }); 
	$('#accordionCase').multiAccordion({active: false });
	$('#accordionProduct').multiAccordion({active: false });
	$('#accordionContact').multiAccordion({active: false });
	$('#accordionSubstance').multiAccordion({active: false });
	$('#accordionUserDefined').multiAccordion({active: false });
	
	pageSetupPostAccordion(); 
	
	$(".searchButtonAdv").click(function (){ pageCleanupSearch();});
	function pageSetupPostAccordion() {
		var cookies = document.cookie.split( ';' );
		var cookieName = '';
		var cookieValue = '';
  		var regex = new RegExp('\\bui-state-active\\b');

		for (var cookieId in cookies)
		{
			var cookie = cookies[cookieId].split('=');
			if(cookie[0]!=null && cookie[1]!=null)
			{
					cookieName = cookie[0].replace(/^\s+|\s+$/g, '');
					cookieValue = cookie[1].replace(/^\s+|\s+$/g, '');
					
						if(cookieName=="RADAR_TABPOS_2") {
						var tabIds = cookieValue.split(':'); 
						for(var tabId in tabIds) {
							var tab = document.getElementById(tabIds[tabId]);
							if(!regex.test(tab.className)) {
								tab.click();
							}
						}				
					}
			}
		}
	}  	
  	function pageCleanupSearch() {
  	
  		var cookieValue = "";
 		var accordionList=document.getElementById("accordion").getElementsByTagName('h3');
  			cookieValue =setCookies(accordionList,cookieValue);
    		accordionList=document.getElementById("accordionCase").getElementsByTagName('h3');
    		cookieValue =setCookies(accordionList,cookieValue);
    		accordionList=document.getElementById("accordionProduct").getElementsByTagName('h3');
    		cookieValue =setCookies(accordionList,cookieValue);
    		accordionList=document.getElementById("accordionSubstance").getElementsByTagName('h3');
    		cookieValue =setCookies(accordionList,cookieValue);
    		accordionList=document.getElementById("accordionUserDefined").getElementsByTagName('h3');
    		cookieValue =setCookies(accordionList,cookieValue);
    		accordionList=document.getElementById("accordionContact").getElementsByTagName('h3');
    		cookieValue =setCookies(accordionList,cookieValue);

  	  		if(cookieValue.length>0) {
  	  			cookieValue = cookieValue.substring(0,cookieValue.length-1);
  	  		
  	  			var cookieName = "RADAR_TABPOS_2";
  	  			var expireDate=new Date();
  				expireDate.setDate(expireDate.getDate() + 1);
  	  			document.cookie = cookieName + "=" + cookieValue + "; expires="+expireDate.toUTCString();
  	  		}
  	}
 		
  		 $("img.openAlltables").on("click keydown",function (event) {
  		
  			if(event.type == "click" || event.keyCode == 13)
  			{
	    		var accordionList=document.getElementById("accordion").getElementsByTagName('h3');
	    		openElements(accordionList);
	    		accordionList=document.getElementById("accordionCase").getElementsByTagName('h3');
	    		openElements(accordionList);
	    		accordionList=document.getElementById("accordionProduct").getElementsByTagName('h3');
	    		openElements(accordionList);
	    		accordionList=document.getElementById("accordionSubstance").getElementsByTagName('h3');
	    		openElements(accordionList);
	    		accordionList=document.getElementById("accordionUserDefined").getElementsByTagName('h3');
	    		openElements(accordionList);
	    		accordionList=document.getElementById("accordionContact").getElementsByTagName('h3');
	    		openElements(accordionList);
	    		event.preventDefault();
	     		event.stopPropagation();
			    return false;
  			}
    		//return false;
    		
  		  });
  		 		
  		 $("img.closeAlltables").on("click keydown",function (event) {
  		
  			if(event.type == "click" || event.keyCode == 13)
  	  		{
	     		var accordionList=document.getElementById("accordion").getElementsByTagName('h3');
	     		closeElements(accordionList);
	     		accordionList=document.getElementById("accordionCase").getElementsByTagName('h3');
	     		closeElements(accordionList);
	     		accordionList=document.getElementById("accordionProduct").getElementsByTagName('h3');
	     		closeElements(accordionList);
	     		accordionList=document.getElementById("accordionSubstance").getElementsByTagName('h3');
	     		closeElements(accordionList);
	     		accordionList=document.getElementById("accordionUserDefined").getElementsByTagName('h3');
	     		closeElements(accordionList);
	     		accordionList=document.getElementById("accordionContact").getElementsByTagName('h3');
	     		closeElements(accordionList);   
	     		event.preventDefault();
	     		event.stopPropagation();
			    return false;
  	  		}
     		//return false;
   		  });
  		 
  		 function setCookies(accordionList,cookieValue)
  		 {
  			var regex = new RegExp('\\bui-state-active\\b');
  	  		for(var controlIndex in accordionList) {
  	  			if(regex.test(accordionList[controlIndex].className)) {
  	  				cookieValue += accordionList[controlIndex].id + ":";
  	  			}
  	  		}
  	  		return cookieValue;
  		 }
  		 
  		 function openElements(accordionList)
  		 {
  			var regex = new RegExp('\\bui-state-active\\b');
    		for(var controlIndex in accordionList) {    			
    			if(!regex.test(accordionList[controlIndex].className)) {    				
    				var accordionHeader = accordionList[controlIndex];    				
    				if(accordionHeader.click) 
    				{
    					accordionHeader.click();
    				}    					
    			}
    		}
  		 }
  		 function closeElements(accordionList)
  		 {
  			var regex = new RegExp('\\bui-state-active\\b');
  	  		for(var controlIndex in accordionList) {
  	  			if(regex.test(accordionList[controlIndex].className)) {
  	  				var accordionHeader = accordionList[controlIndex];
  	  				if(accordionHeader.click) accordionHeader.click();
  	  			}
  	  		} 
  		 }				
   		// new drop down organization
   	    var category = 
   		function(element,preselect, initialString, jsonURL, tabindex) {
   		    var options = {
   		            empty_value: '',
   		            indexed: true,  // the data in tree is indexed by values (ids), not by labels
   		            tabindex: tabindex,
   		            on_each_change: jsonURL, // this file will be called with 'id' parameter, JSON data must be returned
   		            set_value_on: 'each', // we will change input value when every select box changes
   		            choose: function() {
   		                return ' ';
   		            },
   		            preselect: preselect, // array of default values - if on any level option value will be in this list, it will be selected
   		            									// be careful of variable types - '111' !== 111
   		            preselect_only_once: true, // prevent auto selecting whole branch when user maniputales one of branch levels
   		            get_parent_value_if_empty: true,
   		            attr: "parent", // we'll use input id instead of name
   		            select_class: 'vertical' // CSS class for select elements
   		        };

   			var changeSelected = function(){
   				
   		        var myName = $(this).attr('name');
   		        var myVar = $('input[name=' + myName + ']');
   		        var myVal = $(this).val();
   		        var selected = [];
   		        var i = 0;
   		       
   		        if(myVal == undefined || ! myVal){
   		        	$(this).siblings('select').find(':selected').each(function(){
   		        		if($(this).val()){
   		        			$(myVar).val($(this).val());
   		        			selected[i++] = "'" + $(this).val() + "'";
   		        		
   	   		        		}
   		        	});
   		        	
   		        }
   		    
   			}
  
   			$.getJSON(jsonURL + initialString, function(tree) { 
   	            	$(element).optionTree(tree, options).change(changeSelected);
   			});

   		};
   		
   		var categoryURL = getContextPath + '/app/dropdownList.htm?programmeId=' + programmeId.val() + '&language=' + slocale;    	
   		caseCatIdPreselect = caseCatIdPreselect.replace(/'/g, '"').replace(/(^[,\s]+)|([,\s]+$)/g, '');
    	caseGovCatIdPreselect=caseGovCatIdPreselect.replace(/'/g, '"').replace(/(^[,\s]+)|([,\s]+$)/g, '');
    	casePeriodOfPermCatIdPreselect=casePeriodOfPermCatIdPreselect.replace(/'/g, '"').replace(/(^[,\s]+)|([,\s]+$)/g, '');
    	caseProdCatIdPreselect=caseProdCatIdPreselect.replace(/'/g, '"').replace(/(^[,\s]+)|([,\s]+$)/g, '');
    	caseSubstanceCatIdPreselect=caseSubstanceCatIdPreselect.replace(/'/g, '"').replace(/(^[,\s]+)|([,\s]+$)/g, '');
    	
  	 	category($('input[name=caseCatId]'),	JSON.parse('{"caseCatId":['+ caseCatIdPreselect + ']}'), '&parent='+caseCategoryRoot, categoryURL, $('input[name=caseCatId]').attr("tabindex")-1);
		category($('input[name=caseGovCatId]'),JSON.parse('{"caseGovCatId":['+ caseGovCatIdPreselect + ']}'), '&parent='+caseGovernanceRoot, categoryURL, $('input[name=caseGovCatId]').attr("tabindex")-1);
		category($('input[name=casePeriodOfPermCatId]'),JSON.parse('{"casePeriodOfPermCatId":['+ casePeriodOfPermCatIdPreselect + ']}'), '&parent='+casePeriodOfPermissionRoot, categoryURL, $('input[name=casePeriodOfPermCatId]').attr("tabindex")-1);
		category($('input[name=caseProdCatId]'),JSON.parse('{"caseProdCatId":['+ caseProdCatIdPreselect + ']}'), '&parent='+productCategoryRoot, categoryURL, $('input[name=caseProdCatId]').attr("tabindex")-1);
		category($('input[name=caseSubstanceCatId]'),JSON.parse('{"caseSubstanceCatId":['+ caseSubstanceCatIdPreselect + ']}'), '&parent='+substanceCategoryRoot, categoryURL, $('input[name=caseSubstanceCatId]').attr("tabindex")-1);
		callAjax(caseUserDefinedSubjectTypePreselect,programmeId.val(),categoryURL,$('input[name=caseUserDefineSubCatId]'),"0");
		
  	});

