<%@include file="views/includes/header.jsp" %>

<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#archiveNo").focus();
    }
</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>


    <div id="archiveWizard_launchForm">

        <h1><spring:message code="archiveWizard.launchPage.title" text="archiveWizard.launchPage.title"/></h1>
        <form:form action="${contextPath}/app/caseArchiveWizard.htm"
                   modelAttribute="caseArchiveWizardFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">

            <form:errors path="*" cssClass="formError" htmlEscape="false"/>

            <div class="button-container alignCenter">
                <table width="100%">
                    <tr>
                        <td>
                            <p>
                                <spring:message code="caseSearchForm.caseNo" text="caseSearchForm.caseNo"/>
                                ${caseArchiveWizardFormBean.caseNo }
                                <br>
                                <spring:message code="caseEdit_CaseProductForm.programName"/>:
                                ${caseArchiveWizardFormBean.programName}
                                <br><br>

                                <spring:message code="archiveWizard.launch1" text="archiveWizard.launch1"/>
                                <strong>${caseArchiveWizardFormBean.substanceListSize}</strong>
                                <spring:message code="archiveWizard.launch2_substance"
                                                text="archiveWizard.launch2_substance"/>
                                <strong>${caseArchiveWizardFormBean.contactListSize}</strong>
                                <spring:message code="archiveWizard.launch3" text="archiveWizard.launch3"/><br>

                                <spring:message code="archiveWizard.launch4" text="archiveWizard.launch4"/><br>
                            <ul>
                                <li class="discLI">
                                    <spring:message code="archiveWizard.launch5_substance"
                                                    text="archiveWizard.launch5_substance"/><br>
                                </li>

                                <li class="discLI">
                                    <spring:message code="archiveWizard.launch6_substance"
                                                    text="archiveWizard.launch6_substance"/><br>
                                </li>

                                <li class="discLI">
                                    <spring:message code="archiveWizard.launch7_substance"
                                                    text="archiveWizard.launch7_substance"/><br>
                                </li>

                                <li class="discLI">
                                    <spring:message code="archiveWizard.launch8" text="archiveWizard.launch8"/><br>
                                </li>

                                <li class="discLI">
                                    <spring:message code="archiveWizard.launch9_substance"
                                                    text="archiveWizard.launch9_substance"/><br>
                                </li>

                                <li class="discLI">
                                    <spring:message code="archiveWizard.launch10" text="archiveWizard.launch10"/><br>
                                </li>
                            </ul>


                            <br/><br/>
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td align="center">
                            <span class="caseEditPrompt"><spring:message code="caseEdit.form.prompt.archiveStart"
                                                                         text="caseEdit.form.prompt.archiveStart"/></span>
                            <br/><br/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <div class="button-container alignCenter">
                                <input type="hidden" name="caseId" id="caseId"
                                       value="${caseArchiveWizardFormBean.caseId}">
                                <input type="hidden" name="id" id="id" value="${caseArchiveWizardFormBean.caseId}">
                                <input type="hidden" name="caseNo" id="caseNo"
                                       value="${caseArchiveWizardFormBean.caseNo}">
                                <input type="submit" name="archiveCancel" id="archiveNo" value="<spring:message code="
                                       formButton.no" text="formButton.no"/>"/>
                                <input type="submit" name="archive" value="<spring:message code=" formButton.yes"
                                text="formButton.yes"/>"/>
                            </div>

                        </td>
                    </tr>
                </table>
            </div>
            <br/>

            <div class="button-container alignCenter">
                <table>
                </table>
            </div>
        </form:form>

    </div>
<%@include file="includes/footer.jsp" %>