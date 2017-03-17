<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd">
<%@ taglib prefix="spring" uri="http://www.springframework.org/tags"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<%@ taglib prefix="form" uri="http://www.springframework.org/tags/form"%>

<jsp:include page="../includes/header.jsp" />

<c:set var="column0" value="leftColumn" />
<c:set var="column1" value="rightColumn" />
<c:set var="columnLeft" value="11" />
<c:set var="columnRight" value="12" />
<c:set var="labelName" value="nameEn" />
<c:set var="myLanguage" value="En" />
<c:if test="${isLocaleFrench}">
	<c:set var="column1" value="leftColumn" />
	<c:set var="column0" value="rightColumn" />
	<c:set var="columnLeft" value="12" />
	<c:set var="columnRight" value="11" />
	<c:set var="labelName" value="nameFr" />
	<c:set var="myLanguage" value="Fr" />
</c:if>
<c:set var="pageTitle" value="popForm.title.edit" />
<c:if test="${empty popForm.popId }">
	<c:set var="pageTitle" value="popForm.title.add" />
</c:if>

<div class="content">
	<h1>
		<spring:message code="${pageTitle}" />
	</h1>
	<c:if test="${not empty popForm.locker}">
		<div class="deepyellowBG">
			<spring:message code="caseViewForm.caseLockedBy" />
			&nbsp;${popForm.locker}
		</div>
	</c:if>
	<div>
		<span><b><spring:message
					code="general.form.mandatory.field" /></b></span> <br> <span><b><spring:message
					code="general.form.date.format" /></b></span> <br>
		<br>
	</div>
	<form:form modelAttribute="popForm"
		action="${pageContext.request.contextPath }/app/pop_addEdit.htm"
		onsubmit="deleteCookie(); return true;">
		<div>
			<form:errors path="*" cssClass="formError" htmlEscape="false" />
			<br>
			<br>
		</div>
		<form:hidden path="caseId" />
		<form:hidden path="popId" id="popId" />
		<form:hidden path="caseProgramId" />
		<form:hidden path="caseNo" />

		<div>
			<spring:message code="caseEdit_CaseMetaForm.caseNo" />
			<strong>${popForm.caseNo }</strong> <span class="button-container">
				<input type="button"
				value="<spring:message code="formButton.detail" text="formButton.detail"/>"
				id="tombstone_btn" tabindex="1" />
			</span>
		</div>
		<div id="tombstone_data" style="width: 97%"></div>
		<fieldset class="width95">
			<div class="leftColumn">
				<div class="form-row">
					<div class="floatLeft alignRight width30">
						<span class="required"><spring:message
								code="pop.label.startDate" />:&nbsp;</span>
					</div>
					<div class="form-field">
						<form:input path="startDate" tabindex="2"
							cssClass="datePickerPlaceholderClass" />
					</div>
				</div>
				<div class="form-row">
					<div class="floatLeft alignRight width30">
						<spring:message code="pop.label.endDate" />
						:&nbsp;
					</div>
					<div class="form-field">
						<form:input path="endDate" tabindex="10"
							cssClass="datePickerPlaceholderClass" />
					</div>
				</div>
			</div>
			<div class="rightColumn">
				<div class="form-row">
					<div class="floatLeft alignRight width30">
						<span class="required"><spring:message
								code="pop.label.popType" />:&nbsp;</span>
					</div>
					<div class="form-field">
						<input type="hidden" name="popTypeId" />
					</div>
				</div>
			</div>
		</fieldset>
		<fieldset class="width95">
			<div class="${column0}">
				<div class="form-row">
					<div class="frm-fld">
						<spring:message code="pop.label.description.en" />
						:&nbsp;
					</div>
					<div>
						<form:textarea path="descriptionEn" rows="2"
							cssClass="textareaH50 width95" tabindex="${columnLeft }" />
					</div>
				</div>
				<div class="form-row">
					<div class="frm-fld">
						<spring:message code="pop.label.permittedIn.en" />
						:&nbsp;
					</div>
					<div>
						<form:textarea path="permittedInEn" rows="2"
							cssClass="textareaH50 width95" tabindex="${columnLeft + 2}" />
					</div>
					<%--
				<div><input type="hidden" name="permittedInIdEn" ></div>
				 --%>
				</div>
				<div class="form-row">
					<div class="frm-fld">
						<spring:message code="pop.label.source.en" />
						:&nbsp;
					</div>
					<div>
						<form:textarea path="sourceEn" rows="2"
							cssClass="textareaH50 width95" tabindex="${columnLeft + 4}" />
					</div>
					<%--
				<div><input type="hidden" name="permittedSourceIdEn" ></div>
				 --%>
				</div>
				<div class="form-row">
					<div class="frm-fld">
						<spring:message code="pop.label.levelOfUse.en" />
						:&nbsp;
					</div>
					<div>
						<form:textarea path="levelOfUseEn" rows="2"
							cssClass="textareaH50 width95" tabindex="${columnLeft + 6}" />
					</div>
				</div>
				<div class="form-row">
					<div class="frm-fld">
						<spring:message code="pop.label.residue.en" />
						:&nbsp;
					</div>
					<div>
						<form:textarea path="residueEn" rows="2"
							cssClass="textareaH50 width95" tabindex="${columnLeft + 8}" />
					</div>
				</div>
				<div class="form-row">
					<div class="frm-fld">
						<spring:message code="pop.label.purposeOfUse.en" />
						:&nbsp;
					</div>
					<div>
						<form:textarea path="purposeOfUseEn" rows="2"
							cssClass="textareaH50 width95" tabindex="${columnLeft + 10}" />
					</div>
					<%--
				<div><input type="hidden" name="purposeUseIdEn" ></div>
				 --%>
				</div>
				<div class="form-row">
					<div class="frm-fld">
						<spring:message code="pop.label.endNote.en" />
						:&nbsp;
					</div>
					<div>
						<form:textarea path="endNoteEn" rows="2"
							cssClass="textareaH50 width95" tabindex="${columnLeft + 12}" />
					</div>
				</div>
			</div>
			<div class="${column1}">
				<div class="form-row">
					<div class="frm-fld">
						<spring:message code="pop.label.description.fr" />
						:&nbsp;
					</div>
					<div>
						<form:textarea path="descriptionFr" rows="2"
							cssClass="textareaH50 width95" tabindex="${columnRight }" />
					</div>
				</div>
				<div class="form-row">
					<div class="frm-fld">
						<spring:message code="pop.label.permittedIn.fr" />
						:&nbsp;
					</div>
					<div>
						<form:textarea path="permittedInFr" rows="2"
							cssClass="textareaH50 width95" tabindex="${columnRight + 2}" />
					</div>
					<%--
				<div><input type="hidden" name="permittedInIdFr" ></div>
				 --%>
				</div>
				<div class="form-row">
					<div class="frm-fld">
						<spring:message code="pop.label.source.fr" />
						:&nbsp;
					</div>
					<div>
						<form:textarea path="sourceFr" rows="2"
							cssClass="textareaH50 width95" tabindex="${columnRight + 4}" />
					</div>
					<%--
				<div><input type="hidden" name="permittedSourceIdFr" ></div>
				 --%>
				</div>
				<div class="form-row">
					<div class="frm-fld">
						<spring:message code="pop.label.levelOfUse.fr" />
						:&nbsp;
					</div>
					<div>
						<form:textarea path="levelOfUseFr" rows="2"
							cssClass="textareaH50 width95" tabindex="${columnRight + 6}" />
					</div>
				</div>
				<div class="form-row">
					<div class="frm-fld">
						<spring:message code="pop.label.residue.fr" />
						:&nbsp;
					</div>
					<div>
						<form:textarea path="residueFr" rows="2"
							cssClass="textareaH50 width95" tabindex="${columnRight + 8}" />
					</div>
				</div>
				<div class="form-row">
					<div class="frm-fld">
						<spring:message code="pop.label.purposeOfUse.fr" />
						:&nbsp;
					</div>
					<div>
						<form:textarea path="purposeOfUseFr" rows="2"
							cssClass="textareaH50 width95" tabindex="${columnRight + 10}" />
					</div>
					<%--
				<div><input type="hidden" name="purposeUseIdFr" ></div>
				 --%>
				</div>
				<div class="form-row">
					<div class="frm-fld">
						<spring:message code="pop.label.endNote.fr" />
						:&nbsp;
					</div>
					<div>
						<form:textarea path="endNoteFr" rows="2"
							cssClass="textareaH50 width95" tabindex="${columnRight + 12}" />
					</div>
				</div>
			</div>
		</fieldset>
		<div class="centerButtons button-container">
			<div>
				<span><b> <c:if test="${empty popForm.popId }">
							<spring:message code="pop.label.confirm.add" />
						</c:if> <c:if test="${not empty popForm.popId }">
							<spring:message code="caseEdit.form.prompt.edit" />
						</c:if></b> </span>
				<c:set var="disableBtn" value="disabled" />
				<c:if test="${empty popForm.locker }">
					<c:set var="disableBtn" value="" />
				</c:if>
				<input type="submit" name="cancel" tabindex="30"
					value='<spring:message code="formButton.no"/>'>
				<div class="buttonSpace"></div>
				<input type="submit" name="save" ${disableBtn } tabindex="31"
					value='<spring:message code="formButton.yes"/>'>
			</div>
		</div>
	</form:form>
</div>

<script type="text/javascript"
	src="${pageContext.request.contextPath}/resources/js/jquery.optionTree.js"></script>

<c:choose>
	<c:when test="${isLocaleFrench}">
		<script type="text/javascript">
			var pickerOpts = 
			{
				closeText: 'Fermer',
				prevText: 'Pr�c�dent',
				nextText: 'Suivant',
				currentText: 'Aujourd\'hui',
				monthNames: ['Janvier','F�vrier','Mars','Avril','Mai','Juin','Juillet','Ao�t','Septembre','Octobre','Novembre','D�cembre'],
				monthNamesShort: ['Janv.','F�vr.','Mars','Avril','Mai','Juin','Juil.','Ao�t','Sept.','Oct.','Nov.','D�c.'],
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
		</script>
		<br />
	</c:when>
	<c:otherwise>
		<script type="text/javascript">
			var pickerOpts = 
			{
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
		</script>
		<br />
	</c:otherwise>
</c:choose>

<spring:message code="pop.form.select.option" var="selectOption" />

<script type="text/javascript">
	$( "#startDate" ).datepicker(pickerOpts);
	$( "#endDate" ).datepicker(pickerOpts);
	
	function deleteCookie(){
		document.cookie = "newInstance=; expires=Thu, 01 Jan 1970 00:00:00 GMT"; 
	}
	function getCookie(cname) {
	    var name = cname + "=";
	    var ca = document.cookie.split(';');
	    for(var i=0; i<ca.length; i++) {
	        var c = ca[i].trim();
	        if (c.indexOf(name) == 0) return c.substring(name.length,c.length);
	    }
	    return "";
	} 
	function setFocus(){
		$("#tombstone_btn").focus();
		x = getCookie("newInstance");
		popId = $("#popId").val();
		if(( ! x || x == ""  ) && ( ! popId || popId == "")){
			history.go(-1);
		}
	}
	var programmeId = $('#caseProgramId').val();
    var categoryURL = '${pageContext.request.contextPath}/app/dropdownList.htm?programmeId=' + programmeId + '&language=${myLanguage}';
    
    var category = 
	function(element,preselect, initialString, jsonURL, tabindex) 
	{
	    var options = {
	            empty_value: '',
	            indexed: true,  // the data in tree is indexed by values (ids), not by labels
	            tabindex: tabindex,
	            on_each_change: jsonURL, // this file will be called with 'id' parameter, JSON data must be returned
	            set_value_on: 'each', // we will change input value when every select box changes
	            choose: function(level) {
	                return '${selectOption} ' + level;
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
		$.getJSON(jsonURL + initialString, function(tree) 
		{
            $(element).optionTree(tree, options).change(changeSelected);
		});

	};
	category($('input[name=popTypeId]'),{'popTypeId': [${popForm.popTypePreselected}]}, '&parent=535054', categoryURL, 3);
	case_tombstone_toggle(${popForm.caseId}, "${pageContext.request.contextPath}");
</script>

<jsp:include page="../includes/footer.jsp" />
