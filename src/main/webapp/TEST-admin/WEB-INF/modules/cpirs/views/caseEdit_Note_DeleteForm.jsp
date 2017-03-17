<%@include file="includes/header.jsp" %>

<script type="text/javascript">

    function setFocus()
    {
        ///$("#firstLink").focus();
        $("#cancel").focus();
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

    <div id="caseEdit_CaseNote_DeleteForm">
    	<c:choose>
    	<c:when test='${noteFormBean.noteType == "case" }'>
	        <h1><spring:message code="caseEditForm.caseNotes.title.delete"/></h1>
    	</c:when>
    	<c:when test='${noteFormBean.noteType == "caseCategory" }'>
	        <h1><spring:message code="caseEditForm.caseCategoryNotes.title.delete"/>&nbsp;
					<category:display category="${noteFormBean.original}" full="true" separator=">"/>
	        </h1>
    	</c:when>
    	<c:when test='${noteFormBean.noteType == "caseGovernance" }'>&nbsp;
	        <h1><spring:message code="caseEditForm.caseGovernanceNotes.title.delete"/>
					<category:display category="${noteFormBean.original}" full="true" separator=">"/>
	        </h1>
    	</c:when>
    	<c:when test='${noteFormBean.noteType == "product" }'>&nbsp;
	        <h1><spring:message code="caseEditForm.productNotes.deleteNote"/>
	        </h1>
    	</c:when>
    	<c:when test='${noteFormBean.noteType == "productCategory" }'>&nbsp;
	        <h1><spring:message code="caseEditForm.productCategoryNotes.deleteNote"/>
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
        <c:if test="${((noteFormBean.createdUserId == currentUser.id) || isSuperUser) && (not empty caseEdit_CaseNoteFormBean.locker)}">
            <a href="${contextPath }/app/caseedit_casenote.htm?caseId=${noteFormBean.caseId }&noteId=${noteFormBean.noteId }&action=unlockDelete">
                <spring:message code="caseViewForm.unlockCase"/>
            </a>
        </c:if>
        <form:form action="${contextPath}/app/caseedit_note.htm"
                   modelAttribute="noteFormBean"
                   name="frm"
                   method="post">
            <form:input path="caseId" id="caseId" type="hidden"/>
            <form:input path="caseNo" id="caseNo" type="hidden"/>
            <form:input path="noteId" id="noteId" type="hidden"/>
            <form:input path="id" id="id" type="hidden"/>
            <form:input path="originalId" id="originalId" type="hidden"/>
            <form:input path="noteType" id="noteType" type="hidden"/>
            <form:input path="noteTypeId" id="noteTypeId" type="hidden"/>
            <form:input path="from" id="from" type="hidden"/>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.caseNo"
                                                        text="caseViewForm.notes.caseNo"/></td>
                    <td class="frm-fld">
                        <strong>${noteFormBean.caseNo}</strong>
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
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.id" text="caseViewForm.notes.id"/></td>
                    <td class="frm-fld">${noteFormBean.noteId}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.author"
                                                        text="caseViewForm.notes.author"/></td>
                    <td class="frm-fld">${noteFormBean.caseNoteCreatedUser}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.modified"
                                                        text="caseViewForm.notes.modified"/></td>
                    <td class="frm-fld">${noteFormBean.caseNoteModifiedS}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.effectiveDate"
                                                        text="caseViewForm.notes.effectiveDate"/></td>
                    <td class="frm-fld">${noteFormBean.effectiveDate}</td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="caseEditForm.caseNotes.content"
                                                        text="caseEditForm.caseNotes.content"/></td>
                    <td class="frm-fld">${noteFormBean.caseNoteContent}</td>
                </tr>

                <tr>
                    <input type="hidden" name="createdUserId" id="createdUserId"
                           value="${noteFormBean.createdUserId}">
                    <input type="hidden" name="modifiedUserId" id="modifiedUserId"
                           value="${noteFormBean.modifiedUserId}">
                    <input type="hidden" name="effectiveDate" id="effectiveDate"
                           value="${noteFormBean.effectiveDate}">
                </tr>
            </table>

            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td align="center">
                            <span class="caseEditPrompt"><spring:message code="caseEdit.form.prompt.delete.caseNote"/></span>
                            <br/><br/>
                        </td>
                    </tr>
                    <tr>
                        <td>

                            <c:set var="disableBtn" value=" disabled='disabled'"/>
                            <c:if test="${((noteFormBean.createdUserId == currentUser.id) || isSuperUser) && empty noteFormBean.locker }">
                                <c:set var="disableBtn" value=""/>
                            </c:if>
                            <input type="submit" name="cancel" id="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="deleteConfirmed" id="deleteConfirmed"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>"
                                   class="active" ${disableBtn }/>
                        </td>
                    </tr>
                </table>
            </div>
        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>
<script type="text/javascript">
	var contextPath = "${contextPath}";
    function setFocus() {
        $("#cancel").focus();
    }
	///case_tombstone(${noteFormBean.caseId}, true, false);
</script>
