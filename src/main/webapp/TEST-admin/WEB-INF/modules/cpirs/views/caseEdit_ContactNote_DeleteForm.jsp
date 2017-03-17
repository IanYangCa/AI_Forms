<%@include file="includes/header.jsp" %>

<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#cancel").focus();
    }
    $(document).ready(function () {

        var src = "${contactNoteFormBean.caseId}";
        case_tombstone_toggle(src, "${contextPath}");

    });
</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_ContactNoteDeleteForm">

        <form:form action="${contextPath}/app/caseedit_contactnote.htm"
                   modelAttribute="contactNoteFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data">
            <h1><spring:message code="caseEditForm.contactNotes.deleteNote"
                                text="caseEditForm.contactNotes.deleteNote"/></h1>
            <c:if test="${not empty contactNoteFormBean.locker}">
                <div class="deepyellowBG"><spring:message
                        code="caseViewForm.caseLockedBy"/>&nbsp;${contactNoteFormBean.locker}</div>
            </c:if>
            <c:if test="${(sessionScope.isAuthorized || isSuperUser) && (not empty contactNoteFormBean.locker)}">
                <a href="<%= request.getContextPath()%>/app/caseedit_contactnote.htm?noteId=${contactNoteFormBean.noteId}&caseId=${contactNoteFormBean.caseId}&caseNo=${contactNoteFormBean.caseNo }&typeId=${contactNoteFormBean.contactId }&action=unlockDelete">
                    <spring:message code="caseViewForm.unlockCase"/>
                </a>
            </c:if>


            <table class="form-table">

                <tr>
                    <td class="frm-lbl"><spring:message code="caseSearchForm.caseNo" text="caseSearchForm.caseNo"/></td>
                    <td class="frm-fld">
                        <strong>${contactNoteFormBean.caseNo }</strong>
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
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.noteId"
                                                        text="caseViewForm.notes.noteId"/></td>
                    <td class="frm-fld">${contactNoteFormBean.noteId }</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.author"
                                                        text="caseViewForm.notes.author"/></td>
                    <td class="frm-fld">${contactNoteFormBean.createdUser}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.modified"
                                                        text="caseViewForm.notes.modified"/></td>
                    <td class="frm-fld">${contactNoteFormBean.modifiedDate }</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.effectiveDate"
                                                        text="caseViewForm.notes.effectiveDate"/></td>
                    <td class="frm-fld">${contactNoteFormBean.effectiveDate}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseViewForm.notes.contact.typeId"
                            text="caseViewForm.notes.contact.typeId"/></td>
                    <td class="frm-fld">${contactNoteFormBean.contactId}</td>

                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.content"
                                                        text="caseViewForm.notes.content"/></td>
                    <td class="frm-fld">${contactNoteFormBean.content }</td>
                </tr>
                <tr>
                    <input type="hidden" name="createdUserId" id="createdUserId"
                           value="${contactNoteFormBean.createdUserId}">
                    <input type="hidden" name="modifiedUserId" id="modifiedUserId"
                           value="${contactNoteFormBean.modifiedUserId}">
                    <input type="hidden" name="effectiveDate" id="effectiveDate"
                           value="${contactNoteFormBean.effectiveDate}">
                </tr>
            </table>

            <br/>

            <div class="button-container alignCenter">

                <table>

                    <tr>
                        <td align="center">
                            <span class="caseEditPrompt"><spring:message code="caseEdit.form.prompt.delete.note"
                                                                         text="caseEdit.form.prompt.delete.note"/></span>
                            <br/><br/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type="hidden" name="id" id="id" value="${contactNoteFormBean.id}">
                            <input type="hidden" name="caseId" id="caseId" value="${contactNoteFormBean.caseId}">
                            <input type="hidden" name="caseNo" id="caseNo" value="${contactNoteFormBean.caseNo}">
                            <input type="hidden" name="noteId" id="noteId" value="${contactNoteFormBean.noteId}">
                            <input type="hidden" name="contactId" id="contactId"
                                   value="${contactNoteFormBean.contactId}">
                            <c:set var="disableBtn" value="class='active' disabled='disabled'"/>
                            <c:if test="${(sessionScope.isAuthorized || isSuperUser) && empty contactNoteFormBean.locker }">
                                <c:set var="disableBtn" value=""/>
                            </c:if>
                            <input type="submit" name="cancel" id="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="deleteConfirmed" id="deleteConfirmed"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>" ${disableBtn }/>
                        </td>
                    </tr>
                </table>
            </div>
        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>