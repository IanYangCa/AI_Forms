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

    <div id="caseSubjectDelete_subjectXMeta">

        <h1><spring:message code="subject.subjectx.form.title.delete"
                            text="subject.subjectx.form.title.delete"/>&nbsp;${formBean.subjectDefName}</h1>
        <form:form action="${contextPath}/app/caseSubjectSubjectX.htm"
                   modelAttribute="formBean"
                   name="frm"
                   method="post"
                   onsubmit="return validate();">


            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <form:hidden path="subjectX.id"/>
            <form:hidden path="subjectX.caseId"/>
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

                <tr>
                    <td class="frm-lbl"><spring:message code="subject.subjectx.form.name"
                                                        text="subject.subjectx.form.name"/></td>
                    <td class="frm-fld"><strong>${formBean.subjectX.name}</strong></td>
                </tr>
            </table>

            <br/>

            <div class="button-container alignCenter">
                <table width="100%">
                    <tr>
                        <td align="center">
                 	<span class="caseEditPrompt">
                 	<spring:message code="subject.subjectx.form.prompt.delete"
                                    text="subject.subjectx.form.prompt.delete"/>
                 	</span>
                            <br/><br/>
                        </td>
                    </tr>
                    <tr>
                        <td align="center">
                            <input type="submit" name="cancel" id="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="deleteYes" id="deleteYes"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>
                        </td>
                    </tr>
                </table>
            </div>
        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>