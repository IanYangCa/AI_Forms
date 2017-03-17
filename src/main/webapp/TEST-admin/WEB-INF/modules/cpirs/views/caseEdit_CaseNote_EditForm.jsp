<%@include file="includes/header.jsp" %>

<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#effectiveDate").focus();
    }
    function limitAreaFieldText(targetField, maxSize) {
        if (targetField.value.length > maxSize) {
            targetField.value = targetField.value.substring(0, maxSize);
        }
    }
    $(document).ready(function () {

        var src = "${caseEdit_CaseNoteFormBean.caseId}";
        case_tombstone_toggle(src, "${contextPath}");

    });
</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_CaseNote_EditForm">
        <c:if test="${not empty caseEdit_CaseNoteFormBean.noteId}">
            <h1><spring:message code="caseEditForm.caseNotes.title.edit" text="caseEditForm.caseNotes.title.edit"/></h1>
            <c:if test="${not empty caseEdit_CaseNoteFormBean.locker}">
                <div class="deepyellowBG"><spring:message
                        code="caseViewForm.caseLockedBy"/>&nbsp;${caseEdit_CaseNoteFormBean.locker}</div>
            </c:if>
            <c:if test="${((caseEdit_CaseNoteFormBean.createdUserId == currentUser.getId()) || isSuperUser) && (not empty caseEdit_CaseNoteFormBean.locker)}">
                <a href="${pageContext.request.contextPath }/app/caseedit_casenote.htm?caseId=${caseEdit_CaseNoteFormBean.caseId }&noteId=${caseEdit_CaseNoteFormBean.noteId }&action=unlockView">
                    <spring:message code="caseViewForm.unlockCase"/>
                </a>
            </c:if>
        </c:if>

        <c:if test="${empty caseEdit_CaseNoteFormBean.noteId}">
            <h1><spring:message code="caseEditForm.caseNotes.title.add" text="caseEditForm.caseNotes.title.add"/></h1>
        </c:if>
        <form:form action="${contextPath}/app/caseedit_casenote.htm"
                   modelAttribute="caseEdit_CaseNoteFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">

            <span><spring:message code="general.form.mandatory.field" text="general.form.mandatory.field"/></span>
            </br>
            <span><spring:message code="general.form.date.format" text="general.form.date.format"/></span>

            <form:input path="caseId" id="caseId" type="hidden"/>
            <form:input path="caseNo" id="caseNo" type="hidden"/>
            <form:input path="noteId" id="noteId" type="hidden"/>
            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${caseEdit_CaseNoteFormBean.prompt }</strong></form:label>
            </p>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.caseNo"
                                                        text="caseViewForm.notes.caseNo"/></td>
                    <td class="frm-fld">
                        <strong>${caseEdit_CaseNoteFormBean.caseNo}</strong>
            	<span class="button-container">
		            <input type="button" value="<spring:message code="formButton.detail" text="formButton.detail"/>"
                           id="tombstone_btn"/>
		        </span>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld">
                        <div id="tombstone_data"></div>
                    </td>
                </tr>
                <c:if test="${caseEdit_CaseNoteFormBean.noteId != null}">
                    <tr>
                        <td class="frm-lbl"><spring:message code="caseViewForm.notes.id"
                                                            text="caseViewForm.notes.id"/></td>
                        <td class="frm-fld">${caseEdit_CaseNoteFormBean.noteId}</td>
                    </tr>
                </c:if>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.author"
                                                        text="caseViewForm.notes.author"/></td>
                    <td class="frm-fld">${caseEdit_CaseNoteFormBean.caseNoteCreatedUser}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.modified"
                                                        text="caseViewForm.notes.modified"/></td>
                    <td class="frm-fld">${caseEdit_CaseNoteFormBean.caseNoteModified}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><span class="required"></span><spring:message
                            code="caseViewForm.notes.effectiveDate" text="caseViewForm.notes.effectiveDate"/></td>
                    <td class="frm-fld" tabindex="1"><form:input path="effectiveDate" id="effectiveDate" size="20"
                                                                 maxlength="10" cssClass="datePickerPlaceholderClass"/></td>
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
                           value="${caseEdit_CaseNoteFormBean.createdUserId}">
                    <input type="hidden" name="modifiedUserId" id="modifiedUserId"
                           value="${caseEdit_CaseNoteFormBean.modifiedUserId}">
                </tr>
            </table>

            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td align="center">
                            <c:if test="${caseEdit_CaseNoteFormBean.noteId != null}">
                                <span class="caseEditPrompt"><spring:message code="caseEdit.form.prompt.edit"
                                                                             text="caseEdit.form.prompt.edit"/></span>
                                <br/><br/>
                            </c:if>
                            <c:if test="${caseEdit_CaseNoteFormBean.noteId == null}">
                                <span class="caseEditPrompt"><spring:message code="caseEdit.form.prompt.add.caseNote"
                                                                             text="caseEdit.form.prompt.add.caseNote"/></span>
                                <br/><br/>
                            </c:if>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type="hidden" name="id" id="id" value="${caseEdit_CaseNoteFormBean.id}">
                            <input type="hidden" name="caseId" id="caseId" value="${caseEdit_CaseNoteFormBean.caseId}">
                            <input type="hidden" name="caseNo" id="caseNo" value="${caseEdit_CaseNoteFormBean.caseNo}">
                            <input type="hidden" name="noteId" id="noteId" value="${caseEdit_CaseNoteFormBean.noteId}">

                            <c:set var="disableBtn" value=" disabled='disabled'"/>
                            <c:if test="${((caseEdit_CaseNoteFormBean.createdUserId == currentUser.getId()) || isSuperUser) && empty caseEdit_CaseNoteFormBean.locker }">
                                <c:set var="disableBtn" value=""/>
                            </c:if>
                            <input type="submit" name="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="save"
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