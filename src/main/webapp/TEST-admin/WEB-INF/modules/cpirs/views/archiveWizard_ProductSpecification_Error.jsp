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

    <div id="archiveWizard_ProductSpecification_Error">
        <h1><spring:message code="archiveWizard.ProductSpecification.error.title"
                            text="archiveWizard.ProductSpecification.error.title"/></h1>
        <form:form action="${contextPath}/app/archiveWizard_ProductSpecification_Error.htm"
                   modelAttribute="caseArchiveWizardFormBean"
                   name="frm"
                   method="post">
            <table width="100%">
                <tr>
                </tr>
                <tr>
                    <td align="center">
                        <span class="caseEditPrompt"><spring:message code="archiveWizard.ProductSpecification.error"
                                                                     text="archiveWizard.ProductSpecification.error"/></span>
                        <br/><br/>
                        <%@include file="caseViewForm_programSpecification.jsp" %>

                        <input type="submit" name="archiveCancel" id="cancel"
                               value="<spring:message code="formButton.cancelArchival" text="formButton.cancelArchival"/>"/>
                        <input type="submit" name="cancelProduct"
                               value="<spring:message code="formButton.ArchiveContact" text="formButton.ArchiveContact"/>"/>
                    </td>
                </tr>
            </table>
        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>