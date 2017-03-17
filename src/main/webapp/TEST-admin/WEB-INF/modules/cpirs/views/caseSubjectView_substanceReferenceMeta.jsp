<%@include file="includes/header.jsp" %>
<%@include file="archiveWizard_SubstanceIndexDisplay.jsp" %>
<%@page import="hc.radar.app.controller.CpirsUIConstants" %>
<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {

    }
</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_CaseSubstanceReferenceViewForm">
        <form:form action="${contextPath}/app/caseSubjectSubstanceReference.htm"
                   modelAttribute="caseSubjectSubstanceReferenceFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">


            <form:hidden path="programId"/>
            <form:hidden path="programName"/>


            <%
                if ("ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
            %>
            <h1><spring:message code="caseViewForm.substance.edit.archiveWizard.substance.reference.title"
                                text="caseViewForm.substance.edit.archiveWizard.substance.reference.title"/></h1>
            <%
            } else {
            %>
            <h1><spring:message code="caseViewForm.substance.reference.view.title"
                                text="caseViewForm.substance.reference.view.title"/></h1>
            <%
                }
            %>
            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${caseProductReferenceFormBean.prompt}</strong></form:label>
            </p>


            <form:errors path="*" cssClass="formError" htmlEscape="false"/>


            <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
            %>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseSubstanceForm.prompt.archivingText"
                                                         text="archiveWizard_CaseSubstanceForm.prompt.archivingText"/></span>
            <span class="caseEditPrompt"><%=substanceIndex%> </span>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseSubstanceForm.prompt.of"
                                                         text="archiveWizard_CaseSubstanceForm.prompt.of"/></span>
            <span class="caseEditPrompt"><%=substanceListSize%> </span>
            <%} %>

            <table class="form-table">

                <tr>
                    <td class="frm-lbl"><spring:message code="caseForm.substance.programName"/>:</td>
                    <td class="frm-fld">${caseSubjectSubstanceReferenceFormBean.programName}</td>
                </tr>


                <tr>
                    <td class="frm-lbl"><spring:message code="caseForm.substance.caseNo"
                                                        text="caseForm.substance.caseNo"/></td>
                    <td class="frm-fld"><strong>${caseSubjectSubstanceReferenceFormBean.caseNo }</strong></td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseViewForm.substance.reference.regulatoryType"
                            text="caseViewForm.substance.reference.regulatoryType"/></td>
                    <td class="frm-fld">${fn:escapeXml(caseSubjectSubstanceReferenceFormBean.regulatoryTypeStr)}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseViewForm.substance.reference.regulatoryId"
                            text="caseViewForm.substance.reference.regulatoryId"/></td>
                    <td class="frm-fld">${fn:escapeXml(caseSubjectSubstanceReferenceFormBean.regulatoryId)}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseViewForm.substance.reference.regulatoryStatus"
                            text="caseViewForm.substance.reference.regulatoryStatus"/></td>
                    <td class="frm-fld">${fn:escapeXml(caseSubjectSubstanceReferenceFormBean.statusStr)}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseViewForm.substance.reference.name"
                            text="caseViewForm.substance.reference.name"/></td>
                    <td class="frm-fld">${fn:escapeXml(caseSubjectSubstanceReferenceFormBean.subjectDefName)}</td>
                </tr>

                </tr>
                <tr>
                </tr>
            </table>
            <br/>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <c:if test="${caseSubjectSubstanceReferenceFormBean.pageView != CpirsUIConstants.PAGE_VIEW}">
                            <td>
                                <input type="hidden" name="id" id="id"
                                       value="${caseSubjectSubstanceReferenceFormBean.caseId}">
                                <input type="hidden" name="referenceId" id="referenceId"
                                       value="${caseSubjectSubstanceReferenceFormBean.referenceLink}">
                                <input type="hidden" name="referenceLink" id="referenceLink" value="$referenceId">
                                <input type="hidden" name="subjectId" id="subjectId"
                                       value="${caseSubjectSubstanceReferenceFormBean.subjectId}">
                                <input type="hidden" name="caseId" id="caseId"
                                       value="${caseSubjectSubstanceReferenceFormBean.caseId}">
                                <input type="hidden" name="caseNo" id="caseNo"
                                       value="${caseSubjectSubstanceReferenceFormBean.caseNo}">
                                <input type="hidden" name="mode" id="mode"
                                       value="${caseSubjectSubstanceReferenceFormBean.mode}">
                                <input type="hidden" name="action" id="action" value="edit">
                                <input type="submit" name="canceltoSubstanceEdit"
                                       value="<spring:message code="formButton.back" text="formButton.back"/>"/>
                                <input type="submit" name="select" id="firstLink"
                                       value="<spring:message code="formButton.select" text="formButton.select"/>"/>
                            </td>
                        </c:if>

                        <c:if test="${caseSubjectSubstanceReferenceFormBean.pageView == CpirsUIConstants.PAGE_VIEW}">
                            <td>
                                <input type="hidden" name="id" id="id"
                                       value="${caseSubjectSubstanceReferenceFormBean.caseId}">
                                <input type="hidden" name="referenceId" id="referenceId"
                                       value="${caseSubjectSubstanceReferenceFormBean.referenceLink}">
                                <input type="hidden" name="referenceLink" id="referenceLink" value="$referenceId">
                                <input type="hidden" name="subjectId" id="subjectId"
                                       value="${caseSubjectSubstanceReferenceFormBean.subjectId}">
                                <input type="hidden" name="caseId" id="caseId"
                                       value="${caseSubjectSubstanceReferenceFormBean.caseId}">
                                <input type="hidden" name="caseNo" id="caseNo"
                                       value="${caseSubjectSubstanceReferenceFormBean.caseNo}">
                                <input type="hidden" name="mode" id="mode"
                                       value="${caseSubjectSubstanceReferenceFormBean.mode}">

                                <input type="submit" name="cancel" id="firstLink"
                                       value="<spring:message code="formButton.back" text="formButton.back"/>"/>

                            </td>
                        </c:if>
                    </tr>
                </table>
            </div>
        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>
<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#firstLink").focus();
    }
</script>