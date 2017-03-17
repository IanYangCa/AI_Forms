<%@include file="includes/header.jsp" %>

<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#cancel").focus();
    }
    $(document).ready(function () {

        var src = "${productNoteFormBean.caseId}";
        case_tombstone_toggle(src, "${contextPath}");

    });
</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_ProductNoteDeleteForm">

        <form:form action="${contextPath}/app/caseedit_productnote.htm"
                   modelAttribute="productNoteFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data">
            <h1><spring:message code="caseEditForm.productNotes.deleteNote"
                                text="caseEditForm.productNotes.deleteNote"/></h1>


            <table class="form-table">

                <tr>
                    <td class="frm-lbl"><spring:message code="caseSearchForm.caseNo" text="caseSearchForm.caseNo"/></td>
                    <td class="frm-fld">
                        <strong>${productNoteFormBean.caseNo }</strong>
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
                    <td class="frm-fld">${productNoteFormBean.noteId }</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.author"
                                                        text="caseViewForm.notes.author"/></td>
                    <td class="frm-fld">${productNoteFormBean.createdUser}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.modified"
                                                        text="caseViewForm.notes.modified"/></td>
                    <td class="frm-fld">${productNoteFormBean.modifiedDate }</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.effectiveDate"
                                                        text="caseViewForm.notes.effectiveDate"/></td>
                    <td class="frm-fld">${productNoteFormBean.effectiveDate}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.content"
                                                        text="caseViewForm.notes.content"/></td>
                    <td class="frm-fld">${productNoteFormBean.content }</td>
                </tr>
                <tr>
                    <input type="hidden" name="createdUserId" id="createdUserId"
                           value="${productNoteFormBean.createdUserId}">
                    <input type="hidden" name="modifiedUserId" id="modifiedUserId"
                           value="${productNoteFormBean.modifiedUserId}">
                    <input type="hidden" name="effectiveDate" id="effectiveDate"
                           value="${productNoteFormBean.effectiveDate}">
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
                            <input type="hidden" name="id" id="id" value="${productNoteFormBean.id}">
                            <input type="hidden" name="caseId" id="caseId" value="${productNoteFormBean.caseId}">
                            <input type="hidden" name="caseNo" id="caseNo" value="${productNoteFormBean.caseNo}">
                            <input type="hidden" name="noteId" id="noteId" value="${productNoteFormBean.noteId}">
                            <input type="submit" name="cancel" id="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="deleteConfirmed" id="deleteConfirmed"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>
                        </td>
                    </tr>
                </table>
            </div>
        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>