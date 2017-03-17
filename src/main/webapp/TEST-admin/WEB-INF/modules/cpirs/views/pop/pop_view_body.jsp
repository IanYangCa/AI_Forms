<%@ taglib prefix="spring" uri="http://www.springframework.org/tags" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="form" uri="http://www.springframework.org/tags/form" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<%@ taglib prefix="fn"  uri="http://java.sun.com/jsp/jstl/functions"  %>

<script type="text/javascript" src="${pageContext.request.contextPath}/resources/js/radar_case_tombstone.js"></script>

<c:set var="column0" value="leftColumn"/>
<c:set var="column1" value="rightColumn"/>
<c:if test="${isLocaleFrench}">
	<c:set var="column1" value="leftColumn"/>
	<c:set var="column0" value="rightColumn"/>
</c:if>

<div class="content">
	<h1>
		<c:if test="${not empty deleteConfirm }">
			<spring:message code="popForm.title.delete" />
			<c:set var="actionView" value="unlockDelete" />
		</c:if>
		<c:if test="${empty deleteConfirm }">
			<spring:message code="popForm.title.view" />
			<c:set var="actionView" value="unlockView" />
		</c:if>
	</h1>
	<c:if test="${not empty popForm.locker}">
		<div class="deepyellowBG"><spring:message code="caseViewForm.caseLockedBy"/>&nbsp;${popForm.locker}</div>
	</c:if>	
	<c:if test="${isSuperUser && (not empty popForm.locker)}">
		<a href="${pageContext.request.contextPath }/app/pop_view.htm?caseId=${popForm.caseId }&popId=${popForm.popId }&caseProgramId=${popForm.caseProgramId }&action=${actionView}" id="firstLink">
			<spring:message code="caseViewForm.unlockCase"/>
		</a>
		<br />	
	</c:if>	
    <span><spring:message code="caseEdit_CaseMetaForm.caseNo"/><strong>${popForm.caseNo }</strong>
	    <span class="button-container">
			<input type="button" value="<spring:message code="formButton.detail" text="formButton.detail"/>" id="tombstone_btn" tabindex="1"/>
		</span>
    </span>
    <div id="tombstone_data" style="width:97%"></div>
    
	<fieldset class="width95">
		<div class="leftColumn">
			<div class="form-row">
				<div class="alignRight width30 floatLeft"><spring:message code="pop.label.startDate"/>:&nbsp;</div>
				<div class="form-field">${popForm.startDate}</div>
			</div>
			<div class="form-row">
				<div class="alignRight width30 floatLeft"><spring:message code="pop.label.endDate"/>:&nbsp;</div>
				<div class="form-field">${popForm.endDate}</div>
			</div>
		</div>
		<div class="rightColumn">
			<div class="form-row">
				<div class="alignRight width30 floatLeft"><spring:message code="pop.label.popType"/>:&nbsp;</div>
				<div class="form-field">${fn:escapeXml(popForm.popTypeDesc)} </div>
			</div>
		</div>
	</fieldset>
	<fieldset class="width95">
		<div class="${column0}">
			<div class="form-row">
				<div class="frm-fld"><spring:message code="pop.label.description.en"/>:&nbsp;</div>
				<div><b>${fn:escapeXml(popForm.descriptionEn)}</b></div>
			</div>
			<div class="form-row">
				<div class="frm-fld"><spring:message code="pop.label.permittedIn.en"/>:&nbsp;</div>
				<div>${fn:escapeXml(popForm.permittedInEn)}</b></div>
			</div>
			<div class="form-row">
				<div class="frm-fld"><spring:message code="pop.label.source.en"/>:&nbsp;</div>
				<div><b>${fn:escapeXml(popForm.sourceEn)}</b></div>
			</div>
			<div class="form-row">
				<div class="frm-fld"><spring:message code="pop.label.levelOfUse.en"/>:&nbsp;</div>
				<div><b>${fn:escapeXml(popForm.levelOfUseEn)}</b></div>
			</div>
			<div class="form-row">
				<div class="frm-fld"><spring:message code="pop.label.residue.en"/>:&nbsp;</div>
				<div><b>${fn:escapeXml(popForm.residueEn)}</b></div>
			</div>
			<div class="form-row">
				<div class="frm-fld"><spring:message code="pop.label.purposeOfUse.en"/>:&nbsp;</div>
				<div><b>${fn:escapeXml(popForm.purposeOfUseEn)}</b></div>
			</div>
			<div class="form-row">
				<div class="frm-fld"><spring:message code="pop.label.endNote.en"/>:&nbsp;</div>
				<div><b>${fn:escapeXml(popForm.endNoteEn)}</b></div>
			</div>
		</div>
		<div class="${column1}">
			<div class="form-row">
				<div class="frm-fld"><spring:message code="pop.label.description.fr"/>:&nbsp;</div>
				<div><b>${fn:escapeXml(popForm.descriptionFr)}</b></div>
			</div>
			<div class="form-row">
				<div class="frm-fld"><spring:message code="pop.label.permittedIn.fr"/>:&nbsp;</div>
				<div><b>${fn:escapeXml(popForm.permittedInFr)}</b></div>
			</div>
			<div class="form-row">
				<div class="frm-fld"><spring:message code="pop.label.source.fr"/>:&nbsp;</div>
				<div><b>${fn:escapeXml(popForm.sourceFr)}</b></div>
			</div>
			<div class="form-row">
				<div class="frm-fld"><spring:message code="pop.label.levelOfUse.fr"/>:&nbsp;</div>
				<div><b>${fn:escapeXml(popForm.levelOfUseFr)}</b></div>
			</div>
			<div class="form-row">
				<div class="frm-fld"><spring:message code="pop.label.residue.fr"/>:&nbsp;</div>
				<div><b>${fn:escapeXml(popForm.residueFr)}</b></div>
			</div>
			<div class="form-row">
				<div class="frm-fld"><spring:message code="pop.label.purposeOfUse.fr"/>:&nbsp;</div>
				<div><b>${fn:escapeXml(popForm.purposeOfUseFr)}</b></div>
			</div>
			<div class="form-row">
				<div class="frm-fld"><spring:message code="pop.label.endNote.fr"/>:&nbsp;</div>
				<div><b>${fn:escapeXml(popForm.endNoteFr)}</b></div>
			</div>
		</div>
	</fieldset>
	<form:form modelAttribute="popForm">
		<form:hidden path="caseId" />
		<form:hidden path="popId" />
		<form:hidden path="caseProgramId" />
		<form:hidden path="caseAuthorized" />
		<div class="centerButtons button-container">
			<div>

               	<c:set var="disableBtn" value="disabled='disabled'" />
               	<c:if test="${isSuperUser || ( empty popForm.locker && popForm.caseAuthorized)}">
                	<c:set var="disableBtn" value="" />
               	</c:if>
               	<c:choose>
				<c:when test="${empty deleteConfirm }">
<script type="text/javascript">
    $("#tombstone_btn").toggle(false);
	case_tombstone_static(${popForm.caseId}, "${pageContext.request.contextPath}");
</script>
					<div class="buttonSpace"></div>
					<input type="submit" name="edit" id="firstLink" class="active" ${disableBtn } value='<spring:message code="formButton.edit"/> '>
					<div class="buttonSpace"></div>
					<input type="submit" name="delete" ${disableBtn } class="active" value='<spring:message code="formButton.delete"/> '>
					<div class="buttonSpace"></div>
					<input type="submit" name="clone" ${disableBtn } class="active" value='<spring:message code="formButton.case.clone"/> '>
					<div class="buttonSpace"></div>
					<input type="submit" name="back" id="firstLink" class="active" value='<spring:message code="formButton.back"/> '>
				</c:when>

				<c:otherwise>
<script type="text/javascript">
    $("#tombstone_btn").toggle(true);
	case_tombstone_toggle(${popForm.caseId}, "${pageContext.request.contextPath}");
</script>
					<span><b><spring:message code="pop.label.confirm.delete"/></b></span>
					<div class="buttonSpace"></div>
					<input type="submit" name="cancel" id="firstLink" class="active" value='<spring:message code="formButton.no"/> '>
					<div class="buttonSpace"></div>
					<input type="submit" name="deleteConfirm" class="active" ${disableBtn } value='<spring:message code="formButton.yes"/> '>
				</c:otherwise>
               	</c:choose>

			</div>
		</div>
	</form:form>
</div>


<script type="text/javascript">
	function setFocus()
	{
		$("#firstLink").focus();
	}
 </script>
