<%@include file="includes/header.jsp" %>

<script type="text/javascript">
    function setFocus() {
        $("#cancel").focus();
    }
</script>
<div class="content">

    <c:set var="contextPath">
            <%= request.getContextPath()%>
    </c:set>


    <div id="archiveWizard_caseContact">

        <h1><spring:message code="caseEdit_CaseContactForm.title" text="caseEdit_CaseContactForm.title"/></h1>
        <form:form action="${contextPath}/app/caseArchiveWizard.htm"
                   modelAttribute="caseArchiveWizardFormBean"
                   name="frm"
                   method="post">

            <form:errors path="*" cssClass="formError" htmlEscape="false"/>

            <tr>
                <td class="frm-lbl"><spring:message code="contactIndex" text="contactIndex"/></td>
                <td class="frm-fld"><form:input path="contactIndex" maxlength="10"/></td>
                <td class="frm-lbl"><spring:message code="of" text="of"/></td>
                <td class="frm-fld"><form:input path="contactListSize" maxlength="10"/></td>
            </tr>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td>

                            <input type="hidden" name="caseId" id="caseId" value="${caseArchiveWizardFormBean.caseId}">
                            <input type="hidden" name="id" id="id" value="${caseArchiveWizardFormBean.caseId}">
                            <input type="hidden" name="caseNo" id="caseNo" value="${caseArchiveWizardFormBean.caseNo}">
                            <input type="submit" name="cancelContact" id="cancel"
                                   value="<spring:message code="formButton.cancelArchival" text="formButton.cancelArchival"/>"/>
                            <input type="submit" name="archiveContact"
                                   value="<spring:message code="formButton.next" text="formButton.next"/>"/>
                        </td>
                    </tr>
                </table>
            </div>
        </form:form>

    </div>
<%@include file="includes/footer.jsp" %>