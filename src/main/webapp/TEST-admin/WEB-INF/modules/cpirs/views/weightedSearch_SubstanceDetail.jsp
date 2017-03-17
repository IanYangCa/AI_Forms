<%@include file="includes/header.jsp" %>
<%@include file="archiveWizard_SubstanceIndexDisplay.jsp" %>

<div class="content">
    <c:set var="contextPath">
        <%=request.getContextPath()%>
    </c:set>

    <div id="weightedSearch_SubstanceDetail">

        <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
        %>
        <h1><spring:message code="weightedSearch_SubstanceList_archiveMode.header"
                            text="weightedSearch_SubstanceList_archiveMode.header"/></h1>
        <%
        } else {
        %>
        <h1><spring:message code="weightedSearch_SubstanceList.detail" text="weightedSearch_SubstanceList.detail"/></h1>
        <%
            }
        %>

        <form:form action="${contextPath}/app/weightedsearch_substance.htm"
                   modelAttribute="weightedSearch_SubstanceDetail" name="frm"
                   method="post"
                   onsubmit="return validate();">

            <form:errors path="*" cssClass="formError" htmlEscape="false"/>

            <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
            %>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseSubstanceForm.prompt.archivingText"
                                                         text="archiveWizard_CaseSubstanceForm.prompt.archivingText"/></span>
            <span class="caseEditPrompt"><%=substanceIndex %> </span>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseSubstanceForm.prompt.of"
                                                         text="archiveWizard_CaseSubstanceForm.prompt.of"/></span>
            <span class="caseEditPrompt"><%=substanceListSize %> </span>
            <%} %>

            <table class="form-table">

                <tr>
                    <td class="frm-lbl"><spring:message code="weightedSearch_SubstanceForm.programName"/>:</td>
                    <td class="frm-fld">${programName}</td>
                </tr>

                <td class="frm-lbl">
                    <spring:message code="weightedSearch_SubstanceForm.regulatoryType"
                                    text="weightedSearch_SubstanceForm.regulatoryType"/>
                </td>
                <td class="frm-fld">
                    <form:label path="regulatoryType">${weightedSearch_SubstanceDetail.regulatoryTypeStr}</form:label>
                </td>
                </tr>

                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_SubstanceForm.regulatoryId"
                                        text="weightedSearch_SubstanceForm.regulatoryId"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="regulatoryId">${weightedSearch_SubstanceDetail.regulatoryId}</form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_SubstanceForm.regulatoryStatus"
                                        text="weightedSearch_SubstanceForm.regulatoryStatus"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="status">${weightedSearch_SubstanceDetail.statusStr}</form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_SubstanceForm.substanceName"
                                        text="weightedSearch_substanceForm.substanceName"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="name">${weightedSearch_SubstanceDetail.name}</form:label>
                    </td>
                </tr>
            </table>


            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td>

                            <input type="hidden" name="caseId" id="caseId" value="${caseId}">
                            <input type="hidden" name="subjectId" id="subjectId" value="${subjectId}">
                            <input type="submit" name="backDetail"
                                   value="<spring:message code="formButton.back" text="formButton.back"/>"/>
                            <input type="submit" name="select" id="select"
                                   value="<spring:message code="formButton.select" text="formButton.select"/>"/>

                        </td>
                    </tr>
                </table>
            </div>
        </form:form></div>
</div>
<%@include file="includes/footer.jsp" %>
<%@include file="includes/footer.jsp" %>
<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#select").focus();
    }
</script>