<%@include file="includes/header.jsp" %>
<%@include file="archiveWizard_ProductIndexDisplay.jsp" %>

<script type="text/javascript">
    function setFocus() {
        $("#cancel").focus();
    }
</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="archiveWizard_SubjectUnsupported_Error">
        <h1><spring:message code="archiveWizard.subject.unsupported.error.title"
                            text="archiveWizard.subject.unsupported.error.title"/></h1>
        <form:form action="${pageContext.request.contextPath}/app/caseArchiveWizard.htm"
                   modelAttribute="caseArchiveWizardFormBean"
                   name="frm"
                   method="post">
            <table width="100%">
                <tr>
                </tr>
                <tr>
                    <td align="center">
                        <span class="caseEditPrompt"><spring:message code="archiveWizard.subject.unsupported.error"
                                                                     text="archiveWizard.subject.unsupported.error"/></span>
                        <br/><br/>

                        <input type="hidden" name="id" id="id" value="${caseArchiveWizardFormBean.caseId}">
                        <input type="submit" name="archiveCancel" id="cancel"
                               value="<spring:message code="formButton.cancelArchival" text="formButton.cancelArchival"/>"/>
                    </td>
                </tr>
            </table>
        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>