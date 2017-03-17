<%@ page import="hc.radar.domain.online.users.User" %>
<%@ page import="hc.radar.app.controller.CpirsHelper" %>
<%@ page import="hc.radar.app.service.CpirsServiceConstants" %>

<%@include file="includes/header.jsp" %>

<c:set var="isEnglish" value="${! requestScope.isLocaleFrench }"/>

<script type="text/javascript">

    function setFocus()
    {
        $("#firstLink").focus();
    }

    $(document).ready(function ()
    {
        var src = "${noteFormBean.caseId}";
        case_tombstone_toggle(src, "${contextPath}");
    });

</script>

<div class="content">

	<c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_CaseNote_ViewForm">
    	<c:choose>
    	<c:when test='${noteFormBean.noteType == "case" }'>
	        <h1><spring:message code="caseEditForm.caseNotes.title.view"/></h1>
    	</c:when>
    	<c:when test='${noteFormBean.noteType == "caseCategory" }'>
	        <h1><spring:message code="caseEditForm.caseCategoryNotes.title.view"/>&nbsp;
					<category:display category="${noteFormBean.original}" full="true" separator=">"/>
	        </h1>
    	</c:when>
    	<c:when test='${noteFormBean.noteType == "caseGovernance" }'>&nbsp;
	        <h1><spring:message code="caseEditForm.caseGovernanceNotes.title.view"/>
					<category:display category="${noteFormBean.original}" full="true" separator=">"/>
	        </h1>
    	</c:when>
    	<c:when test='${noteFormBean.noteType == "product" }'>&nbsp;
	        <h1><spring:message code="caseEditForm.productNotes.viewNote"/>
	        </h1>
    	</c:when>
    	<c:when test='${noteFormBean.noteType == "productCategory" }'>&nbsp;
	        <h1><spring:message code="caseEditForm.productCategoryNotes.viewNote"/>
					<category:display category="${noteFormBean.original}" full="true" separator=">"/>
	        </h1>
    	</c:when>
    	<c:otherwise>
	        <h1><spring:message code="Unsupported Note Type" text="Unsupported note type: ${noteFormBean.noteType}"/></h1>
    	</c:otherwise>
    	</c:choose>
        <c:if test="${not empty noteFormBean.locker}">
            <div class="deepyellowBG"><spring:message
                    code="caseViewForm.caseLockedBy"/>&nbsp;${noteFormBean.locker}</div>
        </c:if>
        <c:if test="${isSuperUser && (not empty noteFormBean.locker)}">
            <a href="${contextPath }/app/caseedit_note.htm?caseId=${noteFormBean.caseId }&caseNo=${noteFormBean.caseNo }&noteType=${noteFormBean.noteType }&noteId=${noteFormBean.noteId }&from=${noteFormBean.from }&noteTypeId=${noteFormBean.noteTypeId }&action=unlockView"
               id="firstLink">
                <spring:message code="caseViewForm.unlockCase"/>
            </a>
        </c:if>
        <form:form action="${contextPath}/app/caseedit_note.htm"
                   modelAttribute="noteFormBean"
                   name="frm"
                   method="post">
            <form:input path="caseId" type="hidden"/>
            <form:input path="caseNo" type="hidden"/>
            <form:input path="noteId" type="hidden"/>
            <form:input path="noteTypeId" type="hidden"/>
            <form:input path="id" type="hidden"/>
            <form:input path="originalId" type="hidden"/>
            <form:input path="viewType" type="hidden"/>
            <form:input path="noteType" type="hidden"/>
            <form:input path="createdUserId" type="hidden"/>
            <form:input path="modifiedUserId" type="hidden"/>
            <form:input path="from" type="hidden"/>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.caseNo"/></td>
                    <td class="frm-fld"><strong>${noteFormBean.caseNo}</strong>
		            	<span class="button-container">
		            		<input type="button" value="<spring:message code="formButton.detail" text="formButton.detail"/>"
                           		id="tombstone_btn"/>
				        </span>
                    </td>
                </tr>
                <tr>
                    <td colspan="2">
                        <div id="tombstone_data"></div>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.id"/></td>
                    <td class="frm-fld">${noteFormBean.noteId}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.author"/></td>
                    <td class="frm-fld">${noteFormBean.caseNoteCreatedUser}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.modified"/></td>
                    <td class="frm-fld">${noteFormBean.caseNoteModifiedS}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.effectiveDate"/></td>
                    <td class="frm-fld">${noteFormBean.effectiveDate}</td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="caseEditForm.caseNotes.content"
                    									text="caseEditForm.caseNotes.content"/></td>
                    <!--  
                    <td class="frm-fld"><pre><c:out value="${noteFormBean.caseNoteContent}"/></pre></td>
                    -->
                     <td class="frm-fld"><span style="white-space:pre">${noteFormBean.caseNoteContent}</span></td>
                </tr>

                <tr><td colspan="2">
        		    <div class="button-container alignCenter">
                         <c:choose>
                             <c:when test="${(isSuperUser || isAuthorized) && empty noteFormBean.locker }">
                                 <input type="submit" name="edit" id="edit" value='<spring:message code="formButton.edit"/>' class="active"/>
                                 <input type="submit" name="delete" id="delete" value='<spring:message code="formButton.delete"/>' class="active"/>
                             </c:when>
                             <c:otherwise>
                                 <input type="submit" name="edit" id="edit" value='<spring:message code="formButton.edit"/>' class="active" disabled="disabled"/>
                                 <input type="submit" name="delete" id="delete" value='<spring:message code="formButton.delete"/>' class="active" disabled="disabled"/>
                             </c:otherwise>
                         </c:choose>
                         <input type="submit" name="cancel" id="firstLink" value='<spring:message code="formButton.back" />'/>
		            </div>
                </td></tr>
            </table>

            <br/>

        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>

