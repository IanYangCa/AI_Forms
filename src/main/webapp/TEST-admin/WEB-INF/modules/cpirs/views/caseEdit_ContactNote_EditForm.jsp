<%@include file="includes/header.jsp" %>
<script type="text/javascript" src="<%=request.getContextPath() %>/resources/js/textAreaCheck.js"></script>
<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#effectiveDate").focus();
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

    <div id="caseEdit_ContactNoteEditForm">

        <h1><spring:message code="caseEditForm.contactNotes.editNote" text="caseEditForm.contactNotes.editNote"/></h1>
        <form:form action="${contextPath}/app/caseedit_contactnote.htm"
                   modelAttribute="contactNoteFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data">

            <span><spring:message code="general.form.mandatory.field" text="general.form.mandatory.field"/></span>
            </br>
            <span><spring:message code="general.form.date.format" text="general.form.date.format"/></span>

            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${contactNoteFormBean.prompt }</strong></form:label>
            </p>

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
                    <td class="frm-fld">${contactNoteFormBean.modifiedDate}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><span class="required"> </span><spring:message
                            code="caseViewForm.notes.effectiveDate" text="caseViewForm.notes.effectiveDate"/></td>
                    <td class="frm-fld2" maxlength="255"><form:input path="effectiveDate" id="effectiveDate"
                                                                     maxlength="1000" cssClass="datePickerPlaceholderClass"/></td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseView_CaseContactForm.title"
                            text="caseView_CaseContactForm.title"/></td>
                    <td class="frm-fld"><form:select path="contactId" style="width: 30em;"
                            >
                        <form:options items="${contactNoteFormBean.contactsMap}"/>
                    </form:select></td>

                </tr>

                <tr>
                    <td class="frm-lbl"><span class="required"> </span><spring:message code="caseViewForm.notes.content"
                                                                                       text="caseViewForm.notes.content"/>
                    </td>
                    <td><form:textarea path="content" id="content" type="text" row="20" cols="70"
                                       onkeyup="limitAreaFieldText(this,2000);"/></td>
                </tr>
                <tr>
                    <input type="hidden" name="createdUserId" id="createdUserId"
                           value="${contactNoteFormBean.createdUserId}">
                    <input type="hidden" name="modifiedUserId" id="modifiedUserId"
                           value="${contactNoteFormBean.modifiedUserId}">
                </tr>

            </table>

            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td align="center">
                            <span class="caseEditPrompt"><spring:message code="caseEdit.form.prompt.edit"
                                                                         text="caseEdit.form.prompt.edit"/></span>
                            <br/><br/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type="hidden" name="id" id="id" value="${contactNoteFormBean.id}">
                            <input type="hidden" name="caseId" id="caseId" value="${contactNoteFormBean.caseId}">
                            <input type="hidden" name="caseNo" id="caseNo" value="${contactNoteFormBean.caseNo}">
                            <input type="hidden" name="noteId" id="noteId" value="${contactNoteFormBean.noteId}">
                            <input type="submit" name="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="save"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>
                        </td>
                    </tr>
                </table>
            </div>
        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>