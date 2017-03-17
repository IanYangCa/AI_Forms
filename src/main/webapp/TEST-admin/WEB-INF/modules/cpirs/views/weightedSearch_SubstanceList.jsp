<%@include file="includes/header.jsp" %>
<%@include file="archiveWizard_SubstanceIndexDisplay.jsp" %>

<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="weightedSearch_SubstanceList">

        <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
        %>
        <h1><spring:message code="weightedSearch_SubstanceList_archiveMode.header"
                            text="weightedSearch_SubstanceList_archiveMode.header"/></h1>
        <%
        } else {
        %>
        <h1><spring:message code="weightedSearch_SubstanceList.header" text="weightedSearch_SubstanceList.header"/></h1>
        <%
            }
        %>

        <form:form action="${contextPath}/app/weightedsearch_substance.htm"
                   modelAttribute="weightedSearch_SubstanceFormBean"
                   name="frm"
                   method="post"
                   onsubmit="return validate();">

            <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
            %>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseSubstanceForm.prompt.archivingText"
                                                         text="archiveWizard_CaseSubstanceForm.prompt.archivingText"/></span>
            <span class="caseEditPrompt"><%=substanceIndex %> </span>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseSubstanceForm.prompt.of"
                                                         text="archiveWizard_CaseSubstanceForm.prompt.of"/></span>
            <span class="caseEditPrompt"><%=substanceListSize %> </span>
            <%} %>
            <br>

            <c:if test="${weightedSearch_SubstanceFormBean.lengthOfSubstances >= 10}">
                <div class="button-container alignCenter">
                    <table>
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
                            <!--  <input type="submit" name="back" value="<spring:message code="formButton.back" text="formButton.back"/>"/> -->
                            <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
                            %>
                            <input type="submit" name="skipSubstance"
                                   value="<spring:message code="formButton.skip" text="formButton.skip"/>"/>
                            <%} %>

                            <%} %>

                        </td>
                        </tr>
                    </table>
                </div>
            </c:if>

            <br><br>
            <h><spring:message code="weightedSearch_SubstanceForm.programName"/>:</h>
            ${weightedSearch_SubstanceFormBean.programName}

            <!-- -->
            <table class="form-table">
                <tr>
                    <td class="display-table-container width100">
                        <h2><spring:message code="weightedSearch_SubstanceList.subtitle.exactMatch"
                                            text="weightedSearch_SubstanceList.subtitle.exactMatch"/></h2>
                        <display:table
                                name="weightedSearch_listOfExactSubjects"
                                pagesize="10000" id="wsles"
                                >
                            <%@include file="includes/displayTagLanguageSelection.jsp" %>

                            <display:column property="name"
                                            sortable="false"
                                            titleKey="weightedSearch_SubstanceList.substanceName"
                                    />
                            <display:column property="regulatoryId"
                                            sortable="false"
                                            titleKey="weightedSearch_SubstanceList.regulatoryId"
                                    />
                            <display:column property="subjectId"
                                            sortable="false"
                                            titleKey="weightedSearch_SubstanceList.subjectId"
                                    />
                            <display:column sortable="false"
                                            titleKey="displayTable.action.title">

                                <nobr>
                                    <a href="<%= request.getContextPath()%>/app/weightedsearch_substance.htm?subjectId=${wsles.subjectId}&action=detail">
                                        <spring:message code="formButton.view" text="formButton.view"/></a>
                                    | <a
                                        href="<%= request.getContextPath()%>/app/weightedsearch_substance.htm?subjectId=${wsles.subjectId}&action=select">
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
                        <h2><spring:message code="weightedSearch_SubstanceList.subtitle.linkedRecord"
                                            text="weightedSearch_SubstanceList.subtitle.linkedRecord"/></h2>
                        <display:table
                                name="weightedSearch_linkedSubstanceReference"
                                pagesize="10000" id="wslsr"
                                >
                            <%@include file="includes/displayTagLanguageSelection.jsp" %>

                            <display:column property="name"
                                            sortable="false"
                                            titleKey="weightedSearch_SubstanceList.substanceName"
                                    />
                            <display:column property="regulatoryId"
                                            sortable="false"
                                            titleKey="weightedSearch_SubstanceList.regulatoryId"
                                    />
                            <display:column property="id"
                                            sortable="false"
                                            titleKey="weightedSearch_SubstanceList.subjectId"
                                    />
                            <display:column sortable="false"
                                            titleKey="displayTable.action.title">

                                <nobr>
                                    <a href="<%= request.getContextPath()%>/app/weightedsearch_substance.htm?subjectId=${wslsr.id}&action=detail">
                                        <spring:message code="formButton.view" text="formButton.view"/></a>
                                    | <a
                                        href="<%= request.getContextPath()%>/app/weightedsearch_substance.htm?subjectId=${wslsr.id}&action=select">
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
                        <h2><spring:message code="weightedSearch_SubstanceList.subtitle.searchResults"
                                            text="weightedSearch_SubstanceList.subtitle.searchResults"/></h2>
                        <display:table
                                name="weightedSearch_listOfSubstances"
                                pagesize="10000" id="wslos"
                                >
                            <%@include file="includes/displayTagLanguageSelection.jsp" %>
                            <display:column property="name"
                                            sortable="false"
                                            titleKey="weightedSearch_SubstanceList.substanceName"
                                    />
                            <display:column property="regulatoryId"
                                            sortable="false"
                                            titleKey="weightedSearch_SubstanceList.regulatoryId"
                                    />
                            <display:column property="score"
                                            sortable="false"
                                            titleKey="weightedSearch_SubstanceList.score"
                                    />
                            <display:column property="subjectId"
                                            sortable="false"
                                            titleKey="weightedSearch_SubstanceList.subjectId"
                                    />
                            <display:column sortable="false"
                                            titleKey="displayTable.action.title">
                                <nobr>


                                    <a href="<%= request.getContextPath()%>/app/weightedsearch_substance.htm?subjectId=${wslos.subjectId}&action=detail">
                                        <spring:message code="formButton.view" text="formButton.view"/></a>
                                    | <a
                                        href="<%= request.getContextPath()%>/app/weightedsearch_substance.htm?subjectId=${wslos.subjectId}&action=select">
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
                            <!--  <input type="submit" name="back" value="<spring:message code="formButton.back" text="formButton.back"/>"/> -->

                            <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
                            %>
                            <input type="submit" name="skipSubstance"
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
        var firstLink = $("#wslsr").find("td:eq(3)");
        if (firstLink.length > 0) {
            firstLink.focus();
        }
        else {
            $("#searchagain").focus();
        }
    }
</script>