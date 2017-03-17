<%@ page import="hc.radar.app.controller.CaseViewFormBean" %>
<%@include file="includes/header.jsp" %>


<script type="text/javascript">
    function setFocus() {
        $("#cancel").focus();
    }
</script>


<div id="archiveWizard_POP">
    <h1><spring:message code="archiveWizard.substancePeriodPermission.title" text="archiveWizard.substancePeriodPermission.title"/></h1>

    <form:form action="${contextPath}/app/caseArchiveWizard.htm"
               modelAttribute="caseArchiveWizardFormBean"
               name="frm"
               method="post">

        <table class="form-table">
            <tr>
                <span class="caseEditPrompt"><spring:message code="archiveWizard.substancePeriodPermission.text"
                                                             text="archiveWizard.substancePeriodPermission.text"/></span>
            </tr>
            <tr>
                <td align="center" class="display-table-container width100">
                    <display:table name="substancePeriodPermission" pagesize="10000" id="substancePeriodPermission">
                        <%@include file="includes/displayTagLanguageSelection.jsp" %>
                        <display:column property="descriptionEn"
                                        sortable="false"
                                        titleKey="caseViewForm.substancePeriodPermission.description.en">
                        </display:column>
                        <display:column property="permittedInEn"
                                        sortable="false"
                                        titleKey="caseViewForm.substancePeriodPermission.permitted.en">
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
                            code="caseEditForm.substancePeriodPermission.archiveWizard.question"
                            text="caseEditForm.substancePeriodPermission.archiveWizard.question"/></span>
                    <br/><br/>
                    <input type="hidden" name="id" id="id" value="${caseArchiveWizardFormBean.caseId}">
                    <input type="submit" name="archiveCancel"
                           value="<spring:message code="formButton.cancelArchival" text="formButton.cancelArchival"/>"/>
                    <input type="submit" name="substancePoPNo" id="cancel" style="width: auto; overflow: visible;"
                           value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                    <input type="submit" name="substancePoPYes" style="width: auto; overflow: visible;"
                           value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>

                </td>
            </tr>
        </table>

    </form:form>
</div>

<%@include file="includes/footer.jsp" %>