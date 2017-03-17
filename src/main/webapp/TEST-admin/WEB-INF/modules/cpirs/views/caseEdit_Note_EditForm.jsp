<%@include file="includes/header.jsp" %>

<c:set var="isEnglish" value="${! requestScope.isLocaleFrench }"/>

<script type="text/javascript">

    function setFocus()
    {
        ///$("#firstLink").focus();
        $("#effectiveDate").focus();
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

    <div id="caseEdit_CaseNote_EditForm">
    	<c:choose>
    	<c:when test='${noteFormBean.noteType == "case" }'>
	        <c:if test="${not empty noteFormBean.noteId}">
	            <h1><spring:message code="caseEditForm.caseNotes.title.edit" /></h1>
	        </c:if>
	        <c:if test="${empty noteFormBean.noteId}">
	            <h1><spring:message code="caseEditForm.caseNotes.title.add" /></h1>
	        </c:if>
    	</c:when>
    	<c:when test='${noteFormBean.noteType == "caseCategory" }'>
    		<h1>
		        <c:if test="${not empty noteFormBean.noteId}">
		            <spring:message code="caseEditForm.caseCategoryNotes.title.edit" />
		        </c:if>
		        <c:if test="${empty noteFormBean.noteId}">
		            <spring:message code="caseEditForm.caseCategoryNotes.title.add" />
		        </c:if>
				<category:display category="${noteFormBean.original}" full="true" separator=">"/>
	        </h1>
    	</c:when>
    	<c:when test='${noteFormBean.noteType == "caseGovernance" }'>
    		<h1>
		        <c:if test="${not empty noteFormBean.noteId}">
		            <spring:message code="caseEditForm.caseGovernanceNotes.title.edit" />
		        </c:if>
		        <c:if test="${empty noteFormBean.noteId}">
		            <spring:message code="caseEditForm.caseGovernanceNotes.title.add" />
		        </c:if>
				<category:display category="${noteFormBean.original}" full="true" separator=">"/>
	        </h1>
    	</c:when>
    	<c:when test='${noteFormBean.noteType == "product" }'>&nbsp;
	        <h1><spring:message code="caseEditForm.productNotes.viewNote"/>
	        </h1>
    	</c:when>
    	<c:when test='${noteFormBean.noteType == "productCategory" }'>&nbsp;
    		<h1>
		        <c:if test="${not empty noteFormBean.noteId}">
		            <spring:message code="caseEditForm.productCategoryNotes.editNote" />
		        </c:if>
		        <c:if test="${empty noteFormBean.noteId}">
		            <spring:message code="caseEditForm.productCategoryNotes.addNote" />
		        </c:if>
				<category:display category="${noteFormBean.original}" full="true" separator=">"/>
	        </h1>
    	</c:when>
    	<c:otherwise>
    	</c:otherwise>
    	</c:choose>
        <c:if test="${not empty noteFormBean.noteId}">
            <c:if test="${not empty noteFormBean.locker}">
                <div class="deepyellowBG"><spring:message
                        code="caseViewForm.caseLockedBy"/>&nbsp;${noteFormBean.locker}</div>
            </c:if>
            <c:if test="${((noteFormBean.createdUserId == currentUser.getId()) || isSuperUser) && (not empty noteFormBean.locker)}">
                <a href="${pageContext.request.contextPath }/app/caseedit_note.htm?caseId=${noteFormBean.caseId }&noteId=${noteFormBean.noteId }&noteType=${noteFormBean.noteType }&action=unlockView">
                    <spring:message code="caseViewForm.unlockCase"/>
                </a>
            </c:if>
        </c:if>

        <form:form action="${contextPath}/app/caseedit_note.htm"
                   modelAttribute="noteFormBean"
                   name="frm"
                   method="post">

            <span><spring:message code="general.form.mandatory.field" text="general.form.mandatory.field"/></span>
            </br>
            <span><spring:message code="general.form.date.format" text="general.form.date.format"/></span>

            <form:input path="caseId" id="caseId" type="hidden"/>
            <form:input path="caseNo" id="caseNo" type="hidden"/>
            <form:input path="noteId" id="noteId" type="hidden"/>
            <form:input path="id" id="id" type="hidden"/>
            <form:input path="originalId" id="originalId" type="hidden"/>
            <form:input path="noteType" id="noteType" type="hidden"/>
            <form:input path="noteTypeId" id="noteTypeId" type="hidden"/>
            <form:input path="from" id="from" type="hidden"/>
            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${noteFormBean.prompt }</strong></form:label>
            </p>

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
                <c:if test="${noteFormBean.noteId != null}">
                    <tr>
                        <td class="frm-lbl"><spring:message code="caseViewForm.notes.id"
                                                            text="caseViewForm.notes.id"/></td>
                        <td class="frm-fld">${noteFormBean.noteId}</td>
                    </tr>
                </c:if>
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
                    <td class="frm-lbl"><span class="required"> </span><spring:message
                            code="caseViewForm.notes.effectiveDate" text="caseViewForm.notes.effectiveDate"/></td>
                    <td class="frm-fld2"><form:input path="effectiveDate" id="effectiveDate" maxlength="255" cssClass="datePickerPlaceholderClass"/></td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="caseEditForm.caseNotes.content"
                                                        text="caseEditForm.caseNotes.content"/></td>
                    <td class="frm-fld" tabindex="2"><form:textarea path="caseNoteContent" id="caseNoteContent"
                                                                    type="text" row="20" cols="70"
                                                                    onkeyup="limitAreaFieldText(this,2000);"/></td>
                </tr>

                <tr>
                    <input type="hidden" name="createdUserId" id="createdUserId"
                           value="${noteFormBean.createdUserId}">
                    <input type="hidden" name="modifiedUserId" id="modifiedUserId"
                           value="${noteFormBean.modifiedUserId}">
                </tr>
                <tr><td colspan="2">
        		    <div class="button-container alignCenter">
                            <c:if test="${noteFormBean.noteId != null}">
                                <span class="caseEditPrompt"><spring:message code="caseEdit.form.prompt.edit"
                                                                             text="caseEdit.form.prompt.edit"/></span>
                                <br/><br/>
                            </c:if>
                            <c:if test="${noteFormBean.noteId == null}">
                                <span class="caseEditPrompt"><spring:message code="caseEdit.form.prompt.add.caseNote"
                                                                             text="caseEdit.form.prompt.add.caseNote"/></span>
                                <br/><br/>
                            </c:if>

                            <c:set var="disableBtn" value=" disabled='disabled'"/>
                            <c:if test="${(isSuperUser || isAuthorized) && empty caseEdit_CaseNoteFormBean.locker }">
                                <c:set var="disableBtn" value=""/>
                            </c:if>
                            <input type="submit" name="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="save"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>"
                                   class="active" ${disableBtn }/>
		            </div>
                </td></tr>
            </table>

            <br/>

        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>
<script type="text/javascript">
	var contextPath = "${contextPath}";
    function setFocus() {
        $("#effectiveDate").focus();
    }
    function limitAreaFieldText(targetField, maxSize) {
        if (targetField.value.length > maxSize) {
            targetField.value = targetField.value.substring(0, maxSize);
        }
    }
	
</script>
