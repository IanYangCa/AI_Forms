<%@ page import="hc.radar.app.controller.CaseArchiveWizardFormBean" %>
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

    <div id="archiveWizard_Ingredient_Error">
        <h1><spring:message code="archiveWizard.productSpecification.Summary.title"
                            text="archiveWizard.productSpecification.Summary.title"/></h1>
        <form:form action="${contextPath}/app/caseArchiveWizard.htm"
                   modelAttribute="caseArchiveWizardFormBean"
                   name="frm"
                   method="post">
            <div class="button-container alignCenter">
                <table width="100%">
                    <tr>
                    </tr>
                    <tr>
                        <td align="center">
                            <spring:message code="archiveWizard_ProductSpecification_summary.prompt"
                                            text="archiveWizard_ProductSpecification_summary.prompt"/>
                            <%
                                String prodSpecValidation = (String) request.getSession().getAttribute("validation");
                                if ("passed".equalsIgnoreCase(prodSpecValidation)) {
                            %>
                            <spring:message code="archiveWizard_ProductSpecification_validation_Success"
                                            text="archiveWizard_ProductSpecification_validation_Success"/>
                            <%
                            } else if ("prodSpecError".equalsIgnoreCase(prodSpecValidation)) {
                            %>
                            <spring:message code="archiveWizard_ProductSpecification_validation_ProdSpec_Error"
                                            text="archiveWizard_ProductSpecification_validation_ProdSpec_Error"/>
                            <%
                            } else if ("ingredientError".equalsIgnoreCase(prodSpecValidation)) {
                            %>
                            <spring:message code="archiveWizard_ProductSpecification_validation_Ingredient_Error"
                                            text="archiveWizard_ProductSpecification_validation_Ingredient_Error"/>
                            <%
                                }
                            %>


                            <%
                                CaseArchiveWizardFormBean caseArchiveWizardFormBean = (CaseArchiveWizardFormBean) request.getSession().getAttribute("caseArchiveWizardFormBean");
                            %>
                            <br/><br/>
                            <br/><br/>
                            <input type="hidden" name="id" id="id" value="${caseArchiveWizardFormBean.caseId}">
                            <input type="submit" name="archiveCancel" id="cancel"
                                   value="<spring:message code="formButton.cancelArchival" text="formButton.cancelArchival"/>"/>
                            <input type="submit" name="archive"
                                   value="<spring:message code="formButton.nextStep" text="formButton.nextStep"/>"/>
                        </td>
                    </tr>
                </table>
            </div>
        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>