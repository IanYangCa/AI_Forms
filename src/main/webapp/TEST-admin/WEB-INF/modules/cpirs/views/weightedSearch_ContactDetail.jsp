<%@include file="includes/header.jsp" %>
<%@include file="archiveWizard_ContactIndexDisplay.jsp" %>


<div class="content"><c:set var="contextPath">
    <%=request.getContextPath()%>
</c:set>

    <div id="weightedSearch_ContactDetail">

        <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
        %>
        <h1><spring:message code="weightedSearch_ContactForm.header_archiveMode.detail"
                            text="weightedSearch_ContactForm.header_archiveMode.detail"/></h1>
        <%
        } else {
        %>
        <h1><spring:message code="weightedSearch_ContactForm.header.detail"
                            text="weightedSearch_ContactForm.header.detail"/></h1>
        <%
            }
        %>

        <form:form action="${contextPath}/app/weightedsearch_contact.htm"
                   modelAttribute="weightedSearch_ContactDetail" name="frm"
                   method="post"
                   onsubmit="return validate();">

            <form:errors path="*" cssClass="formError" htmlEscape="false"/>

            <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
            %>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseContactForm.prompt.archivingText"
                                                         text="archiveWizard_CaseContactForm.prompt.archivingText"/></span>
            <span class="caseEditPrompt"><%= contactIndex%> </span>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseContactForm.prompt.of"
                                                         text="archiveWizard_CaseContactForm.prompt.of"/></span>
            <span class="caseEditPrompt"><%=contactListSize%> </span>
            <%} %>

            <table class="form-table">

                <tr>
                    <td class="frm-lbl"><spring:message code="weightedSearch_ContactForm.programName"/>:</td>
                    <td class="frm-fld">${programName}</td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseContactForm.contactContext"
                                        text="caseEdit_CaseContactForm.contactContext"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="contactContext">${weightedSearch_ContactDetail.contactContextStr}</form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseContactForm.businessName"
                                        text="caseEdit_CaseContactForm.businessName"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="businessName">${weightedSearch_ContactDetail.businessName}</form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseContactForm.alternateBusinessName"
                                        text="caseEdit_CaseContactForm.alternateBusinessName"/>
                    </td>
                    <td class="frm-fld">
                        <form:label
                                path="alternateBusinessName">${weightedSearch_ContactDetail.alternateBusinessName}</form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseContactForm.organizationIdentifier" text="caseEdit_CaseContactForm.organizationIdentifier"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="organizationIdentifier">${weightedSearch_ContactDetail.organizationIdentifier}</form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseContactForm.name" text="caseEdit_CaseContactForm.name"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="name">${weightedSearch_ContactDetail.name}</form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseContactForm.contactTitle"
                                        text="caseEdit_CaseContactForm.contactTitle"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="title">${weightedSearch_ContactDetail.title}</form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseContactForm.address"
                                        text="caseEdit_CaseContactForm.address"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="address">${weightedSearch_ContactDetail.address}</form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseContactForm.city" text="caseEdit_CaseContactForm.city"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="city">${weightedSearch_ContactDetail.city}</form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseContactForm.postal" text="caseEdit_CaseContactForm.postal"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="postalCode">${weightedSearch_ContactDetail.postalCode}</form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseContactForm.region" text="caseEdit_CaseContactForm.region"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="provinceRegion">${weightedSearch_ContactDetail.provinceRegion}</form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseContactForm.country"
                                        text="caseEdit_CaseContactForm.country"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="country">${weightedSearch_ContactDetail.country}</form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseContactForm.language"
                                        text="caseEdit_CaseContactForm.language"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="country">${weightedSearch_ContactDetail.languageStr}</form:label>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseContactForm.contactInfo1"
                                        text="caseEdit_CaseContactForm.contactInfo1"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="contactInfo1">
                            ${weightedSearch_ContactDetail.contactInfo1}
                            ${weightedSearch_ContactDetail.contactInfoTypeString1}
                        </form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseContactForm.contactInfo2"
                                        text="caseEdit_CaseContactForm.contactInfo2"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="contactInfo2">
                            ${weightedSearch_ContactDetail.contactInfo2}
                            ${weightedSearch_ContactDetail.contactInfoTypeString2}
                        </form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseContactForm.contactInfo3"
                                        text="caseEdit_CaseContactForm.contactInfo3"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="contactInfo3">
                            ${weightedSearch_ContactDetail.contactInfo3}
                            ${weightedSearch_ContactDetail.contactInfoTypeString3}
                        </form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseContactForm.contactInfo4"
                                        text="caseEdit_CaseContactForm.contactInfo4"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="contactInfo4">
                            ${weightedSearch_ContactDetail.contactInfo4}
                            ${weightedSearch_ContactDetail.contactInfoTypeString4}
                        </form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseContactForm.contactInfo5"
                                        text="caseEdit_CaseContactForm.contactInfo5"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="contactInfo5">
                            ${weightedSearch_ContactDetail.contactInfo5}
                            ${weightedSearch_ContactDetail.contactInfoTypeString5}
                        </form:label>
                    </td>
                </tr>
            </table>

            <%@include file="weightedSearch_NoteList.jsp" %>

            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td>
                            <input type="hidden" name="caseId" id="caseId" value="${caseId}">
                            <input type="hidden" name="contactId" id="contactId"
                                   value="${weightedSearch_ContactDetail.id}">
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
<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#select").focus();
    }
</script>