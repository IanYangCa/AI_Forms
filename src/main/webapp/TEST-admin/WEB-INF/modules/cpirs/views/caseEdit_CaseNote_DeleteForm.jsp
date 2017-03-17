<%@include file="includes/header.jsp" %>

<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#cancel").focus();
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

    <div id="caseEdit_CaseNote_DeleteForm">
        <h1><spring:message code="caseEditForm.caseNotes.title.delete" text="caseEditForm.caseNotes.title.delete"/></h1>
        <c:if test="${not empty caseEdit_CaseNoteFormBean.locker}">
            <div class="deepyellowBG"><spring:message
                    code="caseViewForm.caseLockedBy"/>&nbsp;${caseEdit_CaseNoteFormBean.locker}</div>
        </c:if>
        <c:if test="${((caseEdit_CaseNoteFormBean.createdUserId == currentUser.id) || isSuperUser) && (not empty caseEdit_CaseNoteFormBean.locker)}">
            <a href="${pageContext.request.contextPath }/app/caseedit_casenote.htm?caseId=${caseEdit_CaseNoteFormBean.caseId }&noteId=${caseEdit_CaseNoteFormBean.noteId }&action=unlockDelete">
                <spring:message code="caseViewForm.unlockCase"/>
            </a>
        </c:if>
        <form:form action="${contextPath}/app/caseedit_casenote.htm"
                   modelAttribute="caseEdit_CaseNoteFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data">
            <form:input path="caseId" id="caseId" type="hidden"/>
            <form:input path="caseNo" id="caseNo" type="hidden"/>
            <form:input path="noteId" id="noteId" type="hidden"/>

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
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.id" text="caseViewForm.notes.id"/></td>
                    <td class="frm-fld">${caseEdit_CaseNoteFormBean.noteId}</td>
                </tr>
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
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.effectiveDate"
                                                        text="caseViewForm.notes.effectiveDate"/></td>
                    <td class="frm-fld">${caseEdit_CaseNoteFormBean.effectiveDate}</td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="caseEditForm.caseNotes.content"
                                                        text="caseEditForm.caseNotes.content"/></td>
                    <td class="frm-fld">${caseEdit_CaseNoteFormBean.caseNoteContent}</td>
                </tr>

                <tr>
                    <input type="hidden" name="createdUserId" id="createdUserId"
                           value="${caseEdit_CaseNoteFormBean.createdUserId}">
                    <input type="hidden" name="modifiedUserId" id="modifiedUserId"
                           value="${caseEdit_CaseNoteFormBean.modifiedUserId}">
                    <input type="hidden" name="effectiveDate" id="effectiveDate"
                           value="${caseEdit_CaseNoteFormBean.effectiveDate}">
                </tr>
            </table>

            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td align="center">
                            <span class="caseEditPrompt"><spring:message code="caseEdit.form.prompt.delete.caseNote"
                                                                         text="caseEdit.form.prompt.delete.caseNote"/></span>
                            <br/><br/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type="hidden" name="id" id="id" value="${caseEdit_CaseNoteFormBean.id}">
                            <input type="hidden" name="caseId" id="caseId" value="${caseEdit_CaseNoteFormBean.caseId}">
                            <input type="hidden" name="caseNo" id="caseNo" value="${caseEdit_CaseNoteFormBean.caseNo}">
                            <input type="hidden" name="noteId" id="noteId" value="${caseEdit_CaseNoteFormBean.noteId}">

                            <c:set var="disableBtn" value=" disabled='disabled'"/>
                            <c:if test="${((caseEdit_CaseNoteFormBean.createdUserId == currentUser.id) || isSuperUser) && empty caseEdit_CaseNoteFormBean.locker }">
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