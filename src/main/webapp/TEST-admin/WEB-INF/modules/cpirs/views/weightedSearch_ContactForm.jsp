<%@include file="includes/header.jsp" %>
<%@include file="archiveWizard_ContactIndexDisplay.jsp" %>


<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="weightedSearch_ContactForm.jsp">

        <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
        %>
        <h1><spring:message code="weightedSearch_ContactForm_archiveMode.header"
                            text="weightedSearch_ContactForm_archiveMode.header"/></h1>
        <%
        } else {
        %>
        <h1><spring:message code="weightedSearch_ContactForm.header" text="weightedSearch_ContactForm.header"/></h1>
        <%
            }
        %>

        <!--  <h1><spring:message code="weightedSearch_ContactForm.header" text="weightedSearch_ContactForm.header"/></h1> -->

        <form:form action="${contextPath}/app/weightedsearch_contact.htm"
                   modelAttribute="weightedSearch_ContactFormBean"
                   name="frm"
                   method="post"
                   onsubmit="return validate();">

            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <form:hidden path="referenceLink"/>

            <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
            %>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseContactForm.prompt.archivingText"
                                                         text="archiveWizard_CaseContactForm.prompt.archivingText"/></span>
            <span class="caseEditPrompt"><%= contactIndex%> </span>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseContactForm.prompt.of"
                                                         text="archiveWizard_CaseContactForm.prompt.of"/></span>
            <span class="caseEditPrompt"><%= contactListSize%> </span>
            <%} %>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl">&nbsp;</td>
                    <td width="40%">&nbsp;</td>
                    <td width="40%">
                        <spring:message code="weightedSearch_ContactForm.subtitle.weight"
                                        text="weightedSearch_ContactForm.subtitle.weight"/>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="weightedSearch_ContactForm.programName"/>:</td>
                    <td class="frm-fld">${weightedSearch_ContactFormBean.programName}</td>
                </tr>

                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ContactForm.businessName"
                                        text="weightedSearch_ContactForm.businessName"/>
                    </td>
                    <td class="frm-fld3">
                        <form:input path="businessName" id="businessName" maxlength="60" style="width: 30em;"/>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="businessNameWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ContactFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ContactForm.legalName"
                                        text="weightedSearch_ContactForm.legalName"/>
                    </td>
                    <td class="frm-fld3">
                        <form:input path="legalName" maxlength="60" style="width: 30em;"/>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="legalNameWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ContactFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ContactForm.contextId"
                                        text="weightedSearch_ContactForm.contextId"/>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="contextId" style="width: 30em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ContactFormBean.contextTypeMap}"/>
                        </form:select>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="contextWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ContactFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ContactForm.name" text="weightedSearch_ContactForm.name"/>
                    </td>
                    <td class="frm-fld3">
                        <form:input path="name" maxlength="50" style="width: 25em;"/>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="nameWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ContactFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ContactForm.title"
                                        text="weightedSearch_ContactForm.title"/>
                    </td>
                    <td class="frm-fld3">
                        <form:input path="title" maxlength="50" style="width: 25em;"/>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="titleWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ContactFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ContactForm.address"
                                        text="weightedSearch_ContactForm.address"/>
                    </td>
                    <td class="frm-fld3">
                        <form:input path="address" maxlength="100" style="width: 30em;"/>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="addressWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ContactFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ContactForm.city" text="weightedSearch_ContactForm.city"/>
                    </td>
                    <td class="frm-fld3">
                        <form:input path="city" maxlength="50" style="width: 25em;"/>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="cityWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ContactFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ContactForm.provinceOrRegion"
                                        text="weightedSearch_ContactForm.provinceOrRegion"/>
                    </td>
                    <td class="frm-fld3">
                        <form:input path="provinceOrRegion" maxlength="50" style="width: 25em;"/>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="provinceOrRegionWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ContactFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ContactForm.postalCode"
                                        text="weightedSearch_ContactForm.postalCode"/>
                    </td>
                    <td class="frm-fld3">
                        <form:input path="postalCode" maxlength="10" style="width: 10em;"/>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="postalCodeWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ContactFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>
                 <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ContactForm.organizationIdentifier"
                                        text="weightedSearch_ContactForm.organizationIdentifier"/>
                    </td>
                    <td class="frm-fld3">
                        <form:input path="organizationIdentifier" maxlength="10" style="width: 10em;"/>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="organizationIdentifierWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ContactFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ContactForm.countryId"
                                        text="weightedSearch_ContactForm.countryId"/>
                    </td>
                    <td class="frm-fld3">
                        <form:input path="country" maxlength="10" style="width: 10em;"/>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="countryWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ContactFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>
            </table>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td>
                            <input type="hidden" name="caseId" id="caseId"
                                   value="${weightedSearch_ContactFormBean.caseId}">
                            <input type="hidden" name="contactId" id="contactId"
                                   value="${weightedSearch_ContactFormBean.contactId}">

                            <%
                                if ("ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
                            %>
                            <input type="submit" name="cancelArchive"
                                   value="<spring:message code="formButton.cancelArchival" text="formButton.cancelArchival"/>"/>

                            <%
                            } else {
                            %>
                            <input type="submit" name="back"
                                   value="<spring:message code="formButton.back" text="formButton.back"/>"/>
                            <!-- <input type="submit" name="search" value="<spring:message code="formButton.nextStep" text="formButton.nextStep"/>"/> -->
                            <%
                                }
                            %>
                            <input type="submit" name="search"
                                   value="<spring:message code="formButton.nextStep" text="formButton.nextStep"/>"/>
                            <input type="submit" name="clear"
                                   value="<spring:message code="formButton.clearPage" text="formButton.clearPage"/>"/>


                        </td>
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
        $("#businessName").focus();
    }
</script>