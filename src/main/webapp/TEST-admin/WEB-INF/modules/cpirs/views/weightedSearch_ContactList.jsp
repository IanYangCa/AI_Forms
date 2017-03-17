<%@include file="includes/header.jsp" %>
<%@include file="archiveWizard_ContactIndexDisplay.jsp" %>


<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="weightedSearch_ContactList">

        <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
        %>
        <h1><spring:message code="weightedSearch_ContactList_archiveMode.header"
                            text="weightedSearch_ContactList_archiveMode.header"/></h1>
        <%
        } else {
        %>
        <h1><spring:message code="weightedSearch_ContactList.header" text="weightedSearch_ContactList.header"/></h1>
        <%
            }
        %>

        <form:form action="${contextPath}/app/weightedsearch_contact.htm"
                   modelAttribute="weightedSearch_ContactFormBean"
                   name="frm"
                   method="post"
                   onsubmit="return validate();">

            <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
            %>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseContactForm.prompt.archivingText"
                                                         text="archiveWizard_CaseContactForm.prompt.archivingText"/></span>
            <span class="caseEditPrompt"><%=contactIndex %> </span>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseContactForm.prompt.of"
                                                         text="archiveWizard_CaseContactForm.prompt.of"/></span>
            <span class="caseEditPrompt"><%=contactListSize %> </span>
            <%} %>

            <c:if test="${weightedSearch_ContactFormBean.lengthOfContacts >= 10}">
                <div class="button-container alignCenter">
                    <table>
                        <tr>
                            <td>
                                <!-- <input type="submit" name="back" value="<spring:message code="formButton.back" text="formButton.back"/>"/>-->

                                <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
                                %>
                                <input type="submit" name="cancelArchive"
                                       value="<spring:message code="formButton.cancelArchival" text="formButton.cancelArchival"/>"/>
                                <%} %>

                                <input type="submit" name="searchagain" id="searchagain"
                                       value="<spring:message code="formButton.searchAgain" text="formButton.searchAgain"/>"/>

                                <%
                                    if (CpirsHelper.checkIfLoggedInUserHasRole(new String[]{
                                            CpirsServiceConstants.ROLE_ID_SU,
                                            CpirsServiceConstants.ROLE_ID_ME})) {
                                %>
                                <input type="submit" name="createNew"
                                       value="<spring:message code="formButton.createNew" text="formButton.createNew"/>"/>
                                <!-- <input type="submit" name="back" value="<spring:message code="formButton.back" text="formButton.back"/>"/> -->

                                <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
                                %>
                                <input type="submit" name="skipContact"
                                       value="<spring:message code="formButton.skip" text="formButton.skip"/>"/>
                                <%} %>

                                <%} %>
                            </td>
                        </tr>


                    </table>
                </div>
            </c:if>
            </table>

            <br><br>
            <h><spring:message code="weightedSearch_ContactForm.programName"/>:</h>
            ${weightedSearch_ContactFormBean.programName}

            <!-- -->
            <table class="form-table">
                <tr>
                    <td class="display-table-container width100">

                        <h2><spring:message code="weightedSearch_ProductList.subtitle.exactMatch"
                                            text="weightedSearch_ProductList.subtitle.exactMatch"/></h2>
                        <display:table
                                name="weightedSearch_listOfExactContacts"
                                sort="external" pagesize="10000" id="wslmr"
                                >
                            <%@include file="includes/displayTagLanguageSelection.jsp" %>

                            <display:column property="contactContextStr"
                                            sortable="false"
                                            titleKey="weightedSearch_ContactList.context"
                                    />
                            <display:column property="businessName"
                                            sortable="false"
                                            titleKey="weightedSearch_ContactList.businessName"
                                    />
                            <display:column property="provinceOrRegion"
                                            sortable="false"
                                            titleKey="weightedSearch_ContactList.region"
                                    />
                            <display:column property="name"
                                            sortable="false"
                                            titleKey="weightedSearch_ContactList.name"
                                    />
                            <display:column property="contactId"
                                            sortable="false"
                                            titleKey="weightedSearch_ContactList.contactId"
                                    />
                            <display:column sortable="false"
                                            titleKey="displayTable.action.title">
                                <nobr>
                                    <a href="<%= request.getContextPath()%>/app/weightedsearch_contact.htm?contactId=${wslmr.contactId}&programId=${wslcr.programId}&action=detail">
                                        <spring:message code="formButton.view" text="formButton.view"/></a>
                                    | <a
                                        href="<%= request.getContextPath()%>/app/weightedsearch_contact.htm?contactId=${wslmr.contactId}&programId=${wslcr.programId}&action=select">
                                    <spring:message code="formButton.select" text="formButton.select"/></a>
                                </nobr>
                            </display:column>
                        </display:table>
                    </td>
                </tr>
            </table>

            <!-- -->
            <table class="form-table">
                <tr>
                    <td class="display-table-container width100">

                        <h2><spring:message code="weightedSearch_ContactList.subtitle.linkedRecord"
                                            text="weightedSearch_ContactList.subtitle.linkedRecord"/></h2>
                        <display:table
                                name="weightedSearch_linkedContactReference"
                                sort="external" pagesize="10000" id="wslcr"
                                >
                            <%@include file="includes/displayTagLanguageSelection.jsp" %>

                            <display:column property="contactContextStr"
                                            sortable="false"
                                            titleKey="weightedSearch_ContactList.context"
                                    />
                            <display:column property="businessName"
                                            sortable="false"
                                            titleKey="weightedSearch_ContactList.businessName"
                                    />
                            <display:column property="provinceRegion"
                                            sortable="false"
                                            titleKey="weightedSearch_ContactList.region"
                                    />
                            <display:column property="name"
                                            sortable="false"
                                            titleKey="weightedSearch_ContactList.name"
                                    />
                            <display:column property="id"
                                            sortable="false"
                                            titleKey="weightedSearch_ContactList.contactId"
                                    />
                            <display:column sortable="false"
                                            titleKey="displayTable.action.title">
                                <nobr>
                                    <a href="<%= request.getContextPath()%>/app/weightedsearch_contact.htm?contactId=${wslcr.id}&programId=${wslcr.programId}&action=detail">
                                        <spring:message code="formButton.view" text="formButton.view"/></a>
                                    | <a
                                        href="<%= request.getContextPath()%>/app/weightedsearch_contact.htm?contactId=${wslcr.id}&programId=${wslcr.programId}&action=select">
                                    <spring:message code="formButton.select" text="formButton.select"/></a>
                                </nobr>
                            </display:column>
                        </display:table>
                    </td>
                </tr>
            </table>
            <br/>
            <table class="form-table">
                <tr>
                    <td class="display-table-container width100">
                        <h2><spring:message code="weightedSearch_ContactList.subtitle.searchResults"
                                            text="weightedSearch_ContactList.subtitle.searchResults"/></h2>
                        <display:table
                                name="weightedSearch_listOfContacts"
                                sort="external" pagesize="10000" id="wscfb"
                                >
                            <%@include file="includes/displayTagLanguageSelection.jsp" %>

                            <display:column property="contactContextStr"
                                            sortable="false"
                                            titleKey="weightedSearch_ContactList.context"
                                    />
                            <display:column property="businessName"
                                            sortable="false"
                                            titleKey="weightedSearch_ContactList.businessName"
                                    />
                            <display:column property="provinceOrRegion"
                                            sortable="false"
                                            titleKey="weightedSearch_ContactList.region"
                                    />
                            <display:column property="name"
                                            sortable="false"
                                            titleKey="weightedSearch_ContactList.name"
                                    />
                            <display:column property="score"
                                            sortable="false"
                                            titleKey="weightedSearch_ContactList.score"
                                    />
                            <display:column property="contactId"
                                            sortable="false"
                                            titleKey="weightedSearch_ContactList.contactId"
                                    />
                            <display:column sortable="false"
                                            titleKey="displayTable.action.title">
                                <nobr>
                                    <a href="<%= request.getContextPath()%>/app/weightedsearch_contact.htm?contactId=${wscfb.contactId}&action=detail">
                                        <spring:message code="formButton.view" text="formButton.view"/></a>
                                    | <a
                                        href="<%= request.getContextPath()%>/app/weightedsearch_contact.htm?contactId=${wscfb.contactId}&action=select">
                                    <spring:message code="formButton.select" text="formButton.select"/></a>
                                </nobr>
                            </display:column>
                        </display:table>
                    </td>
                </tr>
            </table>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td>
                            <!-- <input type="submit" name="back" value="<spring:message code="formButton.back" text="formButton.back"/>"/>-->

                            <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
                            %>
                            <input type="submit" name="cancelArchive"
                                   value="<spring:message code="formButton.cancelArchival" text="formButton.cancelArchival"/>"/>
                            <%} %>

                            <input type="submit" name="searchagain" id="searchagain"
                                   value="<spring:message code="formButton.searchAgain" text="formButton.searchAgain"/>"/>

                            <%
                                if (CpirsHelper.checkIfLoggedInUserHasRole(new String[]{
                                        CpirsServiceConstants.ROLE_ID_SU,
                                        CpirsServiceConstants.ROLE_ID_ME})) {
                            %>
                            <input type="submit" name="createNew"
                                   value="<spring:message code="formButton.createNew" text="formButton.createNew"/>"/>
                            <!-- <input type="submit" name="back" value="<spring:message code="formButton.back" text="formButton.back"/>"/> -->
                            <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
                            %>
                            <input type="submit" name="skipContact"
                                   value="<spring:message code="formButton.skip" text="formButton.skip"/>"/>
                            <%} %>
                            <%} %>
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
        var firstLink = $("#wslcr").find("td:eq(5)");
        if (firstLink.length > 0) {
            firstLink.focus();
        }
        else {
            $("#searchagain").focus();
        }

    }
</script>