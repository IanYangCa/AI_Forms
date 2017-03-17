<%--      
    Document   : caseSearchResult
    Author     : Yufeng Chen
    modified by: Carolyn Chow
--%> 
<%
    request.setAttribute("selectedMenu", CpirsUIConstants.URL_CASE_SEARCH_FORM_ADVANCED);

    Locale locale = RequestContextUtils.getLocale(request);

%>
<%@include file="includes/header.jsp" %>

<%@page import="org.apache.commons.lang.StringUtils" %>
<script type="text/javascript">
    function noBack() {
        window.history.forward()
    }
    noBack();
    window.onload = noBack;
    window.onpageshow = function (evt) {
        if (evt.persisted)noBack()
    };
    window.onunload = function () {
        void(0)
    };
</script>

<%@page import="hc.radar.domain.online.cases.Case" %>
<script type="text/javascript">

</script>

<script type="text/javascript">
    $(document).ready(function () {

        var firstLink = $("#row").find("td:first a");
        if (firstLink.length > 0) {
            firstLink.focus();
        }
        else {
            $("#searchagain").focus();
        }
    });
    function setFocus() {
    }
</script>
<% request.removeAttribute("selectedMenu");%>

<c:set var="actionURI">
    <%= request.getContextPath() + "/" + CpirsUIConstants.URL_CASE_SEARCH_RESULT%>
</c:set>
<div class="content">
    <div class="display-table-container">

        <form:form action="${actionURI}"
                   name="frm"
                   method="get"
                   enctype="application/x-www-form-urlencoded">

            <util:message/>
            <h1>
                <spring:message code="caseSearchResult.formHeader.searchResult"/>
            </h1>

            <div class="button-container alignLeft">
                <input id="searchagain" type="submit" name="searchagain"
                       value="<spring:message code="formButton.searchAgain" text="formButton.searchAgain"/>"/>
            </div>
        
        <span class="error">
        <%
            String prompt = (String) session.getAttribute(CpirsUIConstants.CASE_SEARCH_SESSION_CASESEARCHRESULT_PROMPT);
            if (StringUtils.isNotBlank(prompt)) {
                out.write("<br/>" + prompt);
            }
        %>
        </span>

            <div><br/><spring:message code="caseSearchForm.caseSearchResultProgramNames"
                                      text="caseSearchForm.caseSearchResultProgramNames"/></div>
            <%
                String programNameList = (String) session.getAttribute(CpirsUIConstants.CASE_SEARCH_SESSION_CASESEARCHRESULT_PROGRAMME_NAME);
                if (StringUtils.isNotBlank(programNameList)) {
                    out.write(programNameList);
                }
            %>
            <display:table requestURI="${actionURI}"
                           name="sessionScope.Case_Search_Session_CaseSearchResult"
                           sort="list"
                           defaultsort="1"
                           defaultorder="descending"
                           pagesize="10"
                           id="row">
                <%@include file="includes/displayTagLanguageSelection.jsp" %>

                <c:if test="${partialList.totalSizeIntegerValue >= 10}">
                    <display:setProperty name="paging.banner.placement" value="both"/>
                </c:if>

                <display:setProperty name="basic.msg.empty_list">
                    <div class="empty-list">
                        <spring:message code="help.caseSearch.empty" text="help.caseSearch.empty"/>
                    </div>
                </display:setProperty>
                <display:setProperty name="paging.banner.item_name">
                    <spring:message code="item.case"/>
                </display:setProperty>
                <display:setProperty name="paging.banner.items_name">
                    <spring:message code="item.cases"/>
                </display:setProperty>

                <c:if test="${partialList.totalSizeIntegerValue < 11}">
                    <display:setProperty name="paging.banner.page.selected">&nbsp;</display:setProperty>
                </c:if>

                <display:column
                        sortable="true"
                        sortName="caseNo"
                        titleKey="caseSearchResult.caseNo">
                    <a href="caseview.htm?cn=${row.caseNo}&${CpirsUIConstants.ID}=${row.caseId}&${CpirsUIConstants.ACTION}=${CpirsUIConstants.VIEW}">${row.caseNo}</a>
                </display:column>

                <display:column
                        property="subjectName"
                        sortable="true"
                        sortName="subjectName"
                        titleKey="caseSearchResult.subjectName"
                        style="display:block;width:400px;word-wrap:break-word;">
                </display:column>

                <display:column
                        property="primaryOfficer"
                        sortable="true"
                        sortName="primaryOfficer"
                        titleKey="caseSearchResult.primaryOfficer">
                </display:column>

                <display:column
                        property="businessName"
                        sortable="true"
                        sortName="businessName"
                        titleKey="caseSearchResult.contactBusinessName">
                </display:column>

                <display:column 
            	property="receivedDate" 
            	sortable="true" 
            	sortName="receivedDate" 
            	titleKey="caseSearchResult.receivedDate">
            </display:column>         

            </display:table>


            <div class="button-container alignLeft">
                <input type="submit" name="searchagain"
                       value="<spring:message code="formButton.searchAgain" text="formButton.searchAgain"/>"/>
            </div>

        </form:form>
    </div>
</div>

<%@include file="includes/footer.jsp" %>

