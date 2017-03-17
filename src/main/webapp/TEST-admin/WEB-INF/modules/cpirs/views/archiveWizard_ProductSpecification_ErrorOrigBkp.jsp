<%@include file="includes/header.jsp" %>
<%@include file="archiveWizard_ContactIndexDisplay.jsp" %>

<script type="text/javascript">
    function setFocus() {
        $("#cancel").focus();
    }
</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="archiveWizard_ProductSpecification_Error">
        <h1><spring:message code="caseEditForm.productSpecification.archiveWizard.error.title"
                            text="caseEditForm.productSpecification.archiveWizard.error.title"/></h1>
        <form:form action="${contextPath}/app/archiveWizard_ProductSpecification_Error.htm"
                   modelAttribute="caseArchiveWizardFormBean"
                   name="frm"
                   method="post">
            <table width="100%">
                <tr>
                </tr>
                <tr>
                    <td align="center">
                        <span class="caseEditPrompt"><spring:message
                                code="caseEditForm.productSpecification.archiveWizard.error"
                                text="caseEditForm.productSpecification.archiveWizard.error"/></span>
                        <br/><br/>
                        <input type="submit" name="archiveCancel" id="cancel"
                               value="<spring:message code="formButton.cancel" text="formButton.cancel"/>"/>
                        <input type="submit" name="cancelProduct"
                               value="<spring:message code="formButton.ArchiveContact" text="formButton.ArchiveContact"/>"/>
                    </td>
                </tr>
            </table>
        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>