<%@ page import="hc.radar.app.controller.CaseViewFormBean" %>
<%@include file="includes/header.jsp" %>


<script type="text/javascript">
    function setFocus() {
        $("#cancel").focus();
    }
</script>


<div id="archiveWizard_PON">
    <h1><spring:message code="archiveWizard.productOtherName.title" text="archiveWizard.productOtherName.title"/></h1>

    <form:form action="${contextPath}/app/caseArchiveWizard.htm"
               modelAttribute="caseArchiveWizardFormBean"
               name="frm"
               method="post">

        <table class="form-table">
            <tr>
                <span class="caseEditPrompt"><spring:message code="archiveWizard.productOtherName.text"
                                                             text="archiveWizard.productOtherName.text"/></span>
            </tr>
            <tr>
                <td align="center" class="display-table-container width100">
                    <display:table name="productOtherNames" pagesize="10000" id="productOtherName">
                        <%@include file="includes/displayTagLanguageSelection.jsp" %>
                        <display:column property="otherName"
                                        sortable="false"
                                        titleKey="caseViewForm.productOtherNames.productOtherName">
                        </display:column>
                    </display:table>
                </td>
            </tr>
            <tr>
                <td>
                </td>
            </tr>
            <tr>
                <td>
                    <span class="caseEditPrompt"><spring:message
                            code="caseEditForm.productOtherName.archiveWizard.question"
                            text="caseEditForm.productOtherName.archiveWizard.question"/></span>
                    <br/><br/>
                    <input type="hidden" name="id" id="id" value="${caseArchiveWizardFormBean.caseId}">
                    <input type="submit" name="archiveCancel"
                           value="<spring:message code="formButton.cancelArchival" text="formButton.cancelArchival"/>"/>
                    <input type="submit" name="ponNo" id="cancel" style="width: auto; overflow: visible;"
                           value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                    <input type="submit" name="ponYes" style="width: auto; overflow: visible;"
                           value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>

                </td>
            </tr>
        </table>

    </form:form>
</div>

<%@include file="includes/footer.jsp" %>