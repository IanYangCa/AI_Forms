<%@include file="includes/header.jsp" %>
<%@include file="archiveWizard_ProductIndexDisplay.jsp" %>


<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="weightedSearch_ProductList">

        <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
        %>
        <h1><spring:message code="weightedSearch_ProductList_archiveMode.header"
                            text="weightedSearch_ProductList_archiveMode.header"/></h1>
        <%
        } else {
        %>
        <h1><spring:message code="weightedSearch_ProductList.header" text="weightedSearch_ProductList.header"/></h1>
        <%
            }
        %>

        <form:form action="${contextPath}/app/weightedsearch_product.htm"
                   modelAttribute="weightedSearch_ProductFormBean"
                   name="frm"
                   method="post"
                   onsubmit="return validate();">

            <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
            %>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseProductForm.prompt.archivingText"
                                                         text="archiveWizard_CaseProductForm.prompt.archivingText"/></span>
            <span class="caseEditPrompt"><%=productIndex %> </span>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseProductForm.prompt.of"
                                                         text="archiveWizard_CaseProductForm.prompt.of"/></span>
            <span class="caseEditPrompt"><%=productListSize %> </span>
            <%} %>
            <br>

            <c:if test="${weightedSearch_ProductFormBean.lengthOfProducts >= 10}">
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
                            <input type="submit" name="skipProduct"
                                   value="<spring:message code="formButton.skip" text="formButton.skip"/>"/>
                            <%} %>

                            <%} %>

                        </td>
                        </tr>
                    </table>
                </div>
            </c:if>

            <br><br>
            <h><spring:message code="weightedSearch_ProductForm.programName"/>:</h>
            ${weightedSearch_ProductFormBean.programName}

            <!-- ---------------------------------------- -->
            <table class="form-table">
                <tr>
                    <td class="display-table-container width100">
                        <h2><spring:message code="weightedSearch_ProductList.subtitle.exactMatch"
                                            text="weightedSearch_ProductList.subtitle.exactMatch"/></h2>
                        <display:table
                                name="weightedSearch_listOfExactProducts"
                                pagesize="10000" id="wspfb"
                                >
                            <%@include file="includes/displayTagLanguageSelection.jsp" %>

                            <display:column property="brandName"
                                            sortable="false"
                                            titleKey="weightedSearch_ProductList.brandName"
                                    />
                            <display:column property="regulatoryId"
                                            sortable="false"
                                            titleKey="weightedSearch_ProductList.regulatoryId"
                                    />
                            <display:column property="productId"
                                            sortable="false"
                                            titleKey="weightedSearch_ProductList.productId"
                                    />
                            <display:column sortable="false"
                                            titleKey="displayTable.action.title">
                                <nobr>
                                    <a href="<%= request.getContextPath()%>/app/weightedsearch_product.htm?productId=${wspfb.productId}&action=detail">
                                        <spring:message code="formButton.view" text="formButton.view"/></a>
                                    | <a
                                        href="<%= request.getContextPath()%>/app/weightedsearch_product.htm?productId=${wspfb.productId}&action=select">
                                    <spring:message code="formButton.select" text="formButton.select"/></a>
                                </nobr>
                            </display:column>
                        </display:table>
                    </td>
                </tr>
            </table>
            <!-- ---------------------------------------- -->

            <table class="form-table">
                <tr>
                    <td class="display-table-container width100">
                        <h2><spring:message code="weightedSearch_ProductList.subtitle.linkedRecord"
                                            text="weightedSearch_ProductList.subtitle.linkedRecord"/></h2>
                        <display:table
                                name="weightedSearch_linkedProductReference"
                                pagesize="10000" id="wslpr"
                                >
                            <%@include file="includes/displayTagLanguageSelection.jsp" %>

                            <display:column property="brandName"
                                            sortable="false"
                                            titleKey="weightedSearch_ProductList.brandName"
                                    />
                            <display:column property="regulatoryId"
                                            sortable="false"
                                            titleKey="weightedSearch_ProductList.regulatoryId"
                                    />
                            <display:column property="id"
                                            sortable="false"
                                            titleKey="weightedSearch_ProductList.productId"
                                    />
                            <display:column sortable="false"
                                            titleKey="displayTable.action.title">


                                <nobr>
                                    <a href="<%= request.getContextPath()%>/app/weightedsearch_product.htm?productId=${wslpr.id}&action=detail">
                                        <spring:message code="formButton.view" text="formButton.view"/></a>
                                    | <a
                                        href="<%= request.getContextPath()%>/app/weightedsearch_product.htm?productId=${wslpr.id}&action=select">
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
                        <h2><spring:message code="weightedSearch_ProductList.subtitle.searchResults"
                                            text="weightedSearch_ProductList.subtitle.searchResults"/></h2>
                        <display:table
                                name="weightedSearch_listOfProducts"
                                pagesize="10000" id="wspfb"
                                >
                            <%@include file="includes/displayTagLanguageSelection.jsp" %>

                            <display:column property="brandName"
                                            sortable="false"
                                            titleKey="weightedSearch_ProductList.brandName"
                                    />
                            <display:column property="regulatoryId"
                                            sortable="false"
                                            titleKey="weightedSearch_ProductList.regulatoryId"
                                    />
                            <display:column property="score"
                                            sortable="false"
                                            titleKey="weightedSearch_ProductList.score"
                                    />
                            <display:column property="productId"
                                            sortable="false"
                                            titleKey="weightedSearch_ProductList.productId"
                                    />
                            <display:column sortable="false"
                                            titleKey="displayTable.action.title">
                                <nobr>
                                    <a href="<%= request.getContextPath()%>/app/weightedsearch_product.htm?productId=${wspfb.productId}&action=detail">
                                        <spring:message code="formButton.view" text="formButton.view"/></a>
                                    | <a
                                        href="<%= request.getContextPath()%>/app/weightedsearch_product.htm?productId=${wspfb.productId}&action=select">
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
                            <input type="submit" name="skipProduct"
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
        var firstLink = $("#wslpr").find("td:eq(3)");
        if (firstLink.length > 0) {
            firstLink.focus();
        }
        else {
            $("#searchagain").focus();
        }
    }
</script>