<%@ taglib prefix="spring" uri="http://www.springframework.org/tags" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="form" uri="http://www.springframework.org/tags/form" %>
<%@ taglib prefix="radar" uri="http://radar.hc.gc.ca/taglib/radar" %>  

<jsp:include page="../includes/header.jsp" />

<c:set var="contextPath" value="${pageContext.request.contextPath}"/>
<c:set var="myLanguage" value="En" />
<c:set var="programLabel" value="name_en" />
<c:set var="categoryLabel" value="nameEn" />
<c:if test="${isLocaleFrench}">
	<c:set var="programLabel" value="name_fr" />
	<c:set var="myLanguage" value="Fr" />
	<c:set var="categoryLabel" value="nameFr" />
</c:if>

<!--[if lte IE 8]>
<script src="${contextPath}/resources/wet/dist/js/jquery-ie.min.js"></script>
<script src="${contextPath}/resources/wet/dist/js/polyfills/html5shiv-min.js"></script>
<link rel="stylesheet" href="${contextPath}/resources/wet/dist/grids/css/util-ie-min.css" />
<link rel="stylesheet" href="${contextPath}/resources/wet/dist/js/css/pe-ap-ie-min.css" />
<link rel="stylesheet" href="${contextPath}/resources/wet/dist/theme-wet-boew/css/theme-ie-min.css" />
<noscript><link rel="stylesheet" href="${contextPath}/resources/wet/dist/theme-wet-boew/css/theme-ns-ie-min.css" /></noscript>
<![endif]-->
<!--[if gt IE 8]><!-->
<script src="${contextPath}/resources/js/jquery.min.js"></script>
<link rel="stylesheet" href="${contextPath}/resources/wet/dist/grids/css/util-min.css" />
<link rel="stylesheet" href="${contextPath}/resources/wet/dist/js/css/pe-ap-min.css" />
<link rel="stylesheet" href="${contextPath}/resources/wet/dist/theme-wet-boew/css/theme-min.css" />
<noscript><link rel="stylesheet" href="${contextPath}/resources/wet/dist/theme-wet-boew/css/theme-ns-min.css" /></noscript>
<!--<![endif]-->

<div class="content"> 
	<h1 style="background-color:#069; color:#fff; font-size:14.7167px; font-weight:700; margin:0 0 20px 0;"> <spring:message code="categoryLoader.title" /></h1>
	<form:form modelAttribute="categoryLoaderForm" method="POST" enctype="multipart/form-data" >
	<input type="hidden" name="startDate" id="startDate" />
	<form:hidden path="id" />
	<div class="span-5 polyfill"> 
		<div class="span-6">
			<p>
			<spring:message code="categoryLoader.note"/>
			</p>
		    <span><b><spring:message code="general.form.mandatory.field"/></b></span><br>
		   	<form:errors path="*" cssClass="formError" htmlEscape="false"/>
		</div>
	
	
		<h6 aria-expanded="true" style="-moz-user-select: none; font-style:normal;">
			<span class="required"><spring:message code="categoryForm.selectPrograms" /></span>
		</h6>
		<div class="span-6">
			<form:checkboxes path="programIds" items="${programs }" itemLabel="${programLabel }" itemValue="id" dir="false" element="label Class='form-checkbox'"/>
		</div>

		<h6 aria-expanded="true" style="-moz-user-select: none; font-style:normal;">
			<spring:message code="categoryLoader.label.select.parent"/>
		</h6>
		<div class="span-6">
			<div>
				<input type="hidden" name="parentId" />
			</div>
		</div>
		<h6 aria-expanded="true" style="-moz-user-select: none; font-style:normal;">
			<span class="required"><spring:message code="categoryLoader.label.select.file"/></span>
		</h6>
		<c:if test="${not empty categoryLoaderForm.categories}" >
			<spring:message code="categoryLoader.label.select.filename"/>: ${ categoryLoaderForm.spreadsheet.originalFilename}
		</c:if>
		<c:if test="${empty categoryLoaderForm.categories}" >
		<div class="span-6">
			<div>
				<input type="file" name="spreadsheet" size="60"/>
			</div>
		</div>
		<div class="span-2 button-container">
		    <input type="submit" name="cancel" value='<spring:message code="formButton.cancel"/>'  class="float-left">
					<div class="buttonSpace float-left">&nbsp;</div>
					<input type="submit" name="upload" value='<spring:message code="categoryLoad.button.load"/>' class="float-left">
		</div>
		</c:if>
	</div> 
	<c:if test="${not empty categoryLoaderForm.categories}" >
		<div class="span-5 polyfill-detailssummary polyfill"> 
			<h6 aria-expanded="true" style="-moz-user-select: none; font-style:normal;">
				<spring:message code="categoryForm.label.review" />
			</h6>
			<div class="span-2">
					<div class="menu-horizontal button-container">
					    <input type="submit" name="cancel" value='<spring:message code="formButton.cancel"/>'  class="float-left">
						<div class="buttonSpace float-left">&nbsp;</div>
					    <input type="submit" name="confirm" value='<spring:message code="formButton.confirm"/>'  class="float-left">
						<div class="buttonSpace float-left">&nbsp;</div>
					</div>
			</div>
			<div class="span-6">
					<div class="wet-boew-expandcollapseall" data-load="expandcollapseall"> 
					</div>
					<radar:displayTree items="${categoryLoaderForm.categories }" itemLabel="${categoryLabel }" open="true"/>
			</div>
		</div>	
	</c:if>
	</form:form>
</div>

<jsp:include page="../includes/footer.jsp" />
<%--
 --%>

<script type="text/javascript" src="${contextPath}/resources/js/jquery.optionTree.js"></script>

<spring:message code="categoryLoader.label.select.option.root" var="selectRoot"/>
<spring:message code="categoryLoader.label.select.option.level" var="selectLevel"/>

<script type="text/javascript">
function setFocus(){
	$("#programIds1").focus();
}
	var programmeId = '';
    var categoryURL = '${contextPath}/app/dropdownList.htm?programmeId=' + programmeId + '&language=${myLanguage}';
    var category = 
	function(element,preselect, initialString, jsonURL) {
	    var options = {
	            empty_value: '',
	            indexed: true,  // the data in tree is indexed by values (ids), not by labels
	            on_each_change: jsonURL, // this file will be called with 'id' parameter, JSON data must be returned
	            set_value_on: 'each', // we will change input value when every select box changes
	            choose: function(level) {
	            	if(level < 1){
		                return '${selectRoot}';
	            	}else{
		                return '${selectLevel} ' + level;
	            	}
	            },
	            preselect: preselect, // array of default values - if on any level option value will be in this list, it will be selected
	            									// be careful of variable types - '111' !== 111
	            preselect_only_once: true, // prevent auto selecting whole branch when user maniputales one of branch levels
	            get_parent_value_if_empty: true,
	            attr: "parent", // we'll use input id instead of name
	            select_class: 'vertical' // CSS class for select elements
	        };

		var changeSelected = function(){
			
	        myName = $(this).attr('name');
	        myVar = $('input[name=' + myName + ']');
	        myVal = $(this).val();
	        selected = [];
	        i = 0;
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
	 function loadjs(script_filename) {
		    var script = document.createElement('script');
		    script.setAttribute('type', 'text/javascript');
		    script.setAttribute('src', script_filename);
		    script.setAttribute('id', 'coolshell_script_id');
		 
		    script_id = document.getElementById('coolshell_script_id');
		    if(script_id){
		        document.getElementsByTagName('head')[0].removeChild(script_id);
		    }
		    document.getElementsByTagName('head')[0].appendChild(script);
	}
	 category($('input[name=parentId]'),{'parentId':${categoryLoaderForm.parentIds}}, '&parent=-99', categoryURL);
		(function($){
				$('.submenuTitle a').removeClass('ui-link');
				return ;
			}(jQuery)
		);
	$('.submenuItem').css({'margin':'0'});
	$('.menuset').css({'margin':'0'});
	$('.submenuSearch ul').css({'margin':'0'});
	setTimeout(function(){
		$('a.button').css({'back-ground-color':'#fff'});
		$('a.button').css({'border-width':'2px'});
		$('a.button').css({'border-style':'solid'});
		$('a.button').css({'color':'#000'});
	}, 1000);
</script>

<!-- ScriptsStart -->
<script src="${contextPath}/resources/wet/dist/js/settings.js"></script>
<!--[if lte IE 8]>
<script src="${contextPath}/resources/wet/dist/theme-wet-boew/js/theme-ie-min.js"></script>
<%-- script src="${contextPath}/resources/wet/dist/js/pe-ap-ie-min.js"></script>--%>
<script type="text/javascript">
	loadjs("${contextPath}/resources/wet/dist/js/pe-ap-ie-min.js");
	$('.submenuTitle a').attrchange(function(e, attrName){
		alert(e);
		alert(attrName);
		$(this).removeClass('ui-link');
	});
</script>
<![endif]-->
<!--[if gt IE 8]><!-->
<script src="${contextPath}/resources/wet/dist/theme-wet-boew/js/theme-min.js"></script>
<script src="${contextPath}/resources/wet/dist/js/pe-ap-min.js"></script>
<%--
 --%>
<script type="text/javascript">
<!--
<%--
	loadjs("${contextPath}/resources/wet/dist/js/pe-ap-min.js");
	$('.submenuTitle a').attrchange(function(e, attrName){
		alert(e);
		alert(attrName);
		$(this).removeClass('ui-link');
	});
 --%>
	//-->
</script>
<!--<![endif]-->
<!-- ScriptsEnd -->

