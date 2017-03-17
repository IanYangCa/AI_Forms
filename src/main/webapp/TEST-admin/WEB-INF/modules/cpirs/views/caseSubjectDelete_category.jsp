<%@include file="includes/header.jsp" %>


<script type="text/javascript">
    function setFocus() {
        $("#cancel").focus();
    }
    function validate() {
        return true;
    }
    $(document).ready(function () {

        var src = "${formBean.caseId}";
        case_tombstone_toggle(src, "${contextPath}");

    });


</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseSubjectDelete_category">

        <h1>
            <spring:message code="caseForm.delete" text="caseForm.delete"/>&nbsp;
            ${formBean.subjectDefName }&nbsp;
            <spring:message code="subject.title.category" text="subject.title.category"/>
        </h1>
        <form:form action="${contextPath}/app/caseSubjectCategory.htm"
                   modelAttribute="formBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">


            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <form:input path="caseId" id="caseId" type="hidden"/>
            <form:input path="position" id="position" type="hidden"/>
            <form:input path="originalId" id="originalId" type="hidden"/>


            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${formBean.prompt }</strong></form:label>
            </p>
            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.caseNo" text="caseViewForm.caseNo"/></td>
                    <td class="frm-fld">
                        <strong>${formBean.caseNo }</strong>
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

                <tr id="orig">
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseCategory_DeleteForm.original"
                                                        text="caseEdit_CaseCategory_DeleteForm.original"/></td>
                    <td class="frm-fld"><category:display category="${formBean.original}" full="true"/></td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseCategory_EditForm.updateDate"
                                        text="caseEdit_CaseCategory_EditForm.updateDate"/>
                    </td>
                    <td class="frm-fld">
                            ${formBean.updateDate}
                    </td>
                </tr>
            </table>
            <br/>

            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td align="center">
                            <span class="caseEditPrompt"><spring:message code="caseEdit.form.prompt.delete.category"
                                                                         text="caseEdit.form.prompt.delete.category"/></span>
                            <br/><br/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <c:set var="disableBtn" value="class='active' disabled='disabled'"/>
                            <c:if test="${isAuthorized}">
                                <c:set var="disableBtn" value=""/>
                            </c:if>
                            <input type="submit" name="cancel" id="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="delete" id="delete"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>" ${disableBtn }/>

                        </td>
                    </tr>
                </table>
            </div>
        </form:form>

    </div>
</div>
<%@include file="includes/footer.jsp" %>