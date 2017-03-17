<%@page import="org.apache.commons.lang.StringUtils" %>  
<%@page import="hc.radar.domain.online.lookup.Role" %>
<%@page import="hc.radar.domain.online.users.User" %>
<%@page import="java.util.List" %>
<%@page import="hc.radar.app.util.MatchedFieldHighlight" %>
  
<% 

    String slocale = RequestContextUtils.getLocale(request).toString();
    String getContextPath = request.getContextPath();
    String fromSearchAgain = CpirsUIConstants.SEARCh_AGAIN_SEARCH;
    request.setAttribute("selectedMenu", "caseSearchQuick.htm");
%>

<%@include file="includes/header.jsp" %>
<script type="text/javascript" src="<%=request.getContextPath() %>/resources/js/jquery.dataTables.min.js"></script>
<script type="text/javascript" src="<%=request.getContextPath() %>/resources/js/errorReturnToLoginPage.js"></script>
<script type="text/javascript" src="<%=request.getContextPath() %>/resources/js/quickSearch.js"></script>
<link type="text/css" href="<%=request.getContextPath() %>/resources/radar/css/cpirs.css" rel="stylesheet"/>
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

<script type="text/javascript">
    var dataStoragdataStorage;
    var sProcesssingEn = "a";
    var sProcesssingFr = "ha";
    var sProcessing = "<spring:message code='caseSearchForm.quickSearch.sProcessing' text='caseSearchForm.quickSearch.sProcessing' javaScriptEscape='true' />";
    var sInfo = "<spring:message code='caseSearchForm.quickSearch.sInfo' text='caseSearchForm.quickSearch.sInfo' javaScriptEscape='true' />";
    var sInfoEnd = "<spring:message code='caseSearchForm.quickSearch.sInfoEnd' text='caseSearchForm.quickSearch.sInfoEnd' javaScriptEscape='true' />";
    var noInfo = "<spring:message code='caseSearchForm.quickSearch.noInfo' text='caseSearchForm.quickSearch.noInfo' javaScriptEscape='true' />";
    var firstButton = "<spring:message code='caseSearchForm.quickSearch.firstButton' text='caseSearchForm.quickSearch.firstButton' javaScriptEscape='true' />";
    var lastButton = "<spring:message code='caseSearchForm.quickSearch.lastButton' text='caseSearchForm.quickSearch.lastButton' javaScriptEscape='true' />";
    var nextButton = "<spring:message code='caseSearchForm.quickSearch.nextButton' text='caseSearchForm.quickSearch.nextButton' javaScriptEscape='true' />";
    var previousButton = "<spring:message code='caseSearchForm.quickSearch.previousButton' text='caseSearchForm.quickSearch.previousButton' javaScriptEscape='true' />";
    var searchField = "<spring:message code='caseSearchForm.quickSearch.searchField' text='caseSearchForm.quickSearch.searchField' javaScriptEscape='true' />";
    var emptyTable = "<spring:message code='caseSearchForm.quickSearch.emptyTable' text='caseSearchForm.quickSearch.emptyTable' javaScriptEscape='true' />";
    var searchValue = "<spring:message code='caseSearchForm.quickSearch.searchValue' text='caseSearchForm.quickSearch.searchValue' javaScriptEscape='true' />";
    var searchTitle = "<spring:message code='caseSearchForm.quickSearch.searchTitle' text='caseSearchForm.quickSearch.searchTitle' javaScriptEscape='true' />";
    var searchName = "<spring:message code='caseSearchForm.quickSearch.searchName' text='caseSearchForm.quickSearch.searchName' javaScriptEscape='true' />";
    var sSearchComplete = "<spring:message code='caseSearchForm.quickSearch.sSearchComplete' text='caseSearchForm.quickSearch.sSearchComplete' javaScriptEscape='true' />";
    var timeStampKeyValue = "col_timeStamp";
    var sLengthMenu = "<spring:message code='caseSearchForm.quickSearch.sLengthMenu' text='caseSearchForm.quickSearch.sLengthMenu' javaScriptEscape='true' />";
    var sLengthMenuEnd = "<spring:message code='caseSearchForm.quickSearch.sLengthMenuEnd' text='caseSearchForm.quickSearch.sLengthMenuEnd' javaScriptEscape='true' />";
    var sSearchInProgress = "<spring:message code='caseSearchForm.quickSearch.sSearchInProgress' text='caseSearchForm.quickSearch.sSearchInProgress' javaScriptEscape='true' />";
    var sQuickTextlenghError = "<spring:message code='caseSearchForm.quickSearch.sQuickTextlenghError' text='caseSearchForm.quickSearch.sQuickTextlenghError' javaScriptEscape='true' />";
    var fromSearch = "${caseSearchFormBeanQuick.action}";

    var slocale = '<%=slocale%>';
    var getContextPath = '<%=getContextPath%>';
    var fromSearchAgain = '<%=fromSearchAgain%>';
</script>
<% request.removeAttribute("selectedMenu"); %>

<c:set var="actionURI">
    <%= request.getContextPath() + CpirsUIConstants.URL_CASE_SEARCH_FORM_QUICK%>
</c:set>

<div id="caseSearchFormQuickSearch">
    <h1><spring:message code="caseSearchForm.formHeader.search.quick"/></h1>

    <form:form title="" modelAttribute="caseSearchFormBeanQuick" method="post" action="${actionURI}"
               enctype="application/x-www-form-urlencoded;charset=UTF-8">
        <form:errors path="*" cssClass="formError" htmlEscape="false"/>
        <span class="error">${caseSearchFormBeanQuick.prompt}</span>

        <div class="form-table">
            <div>
                <div id="isActiveQuickSearch" style="display:block">
                    <h2 style="background-color:#DFEFFC"><spring:message
                            code="caseSearchForm.subheader.caseSearchActiveType"
                            text="caseSearchForm.subheader.caseSearchActiveType"/></h2>
                    <form:radiobutton id="caseQuickSearchActiveNotActive" path="caseQuickSearchActive" value="2"
                                      tabindex="1"/><spring:message code="caseSearchForm.caseQuickSearchActiveNotActive"
                                                                    text="caseSearchForm.caseQuickSearchActiveNotActive"/>
                    &nbsp;&nbsp;&nbsp;<form:radiobutton id="caseQuickSearchActive" path="caseQuickSearchActive"
                                                        value="1" tabindex="2"/><spring:message
                        code="caseSearchForm.caseQuickSearchActive" text="caseSearchForm.caseSearchActive"/>
                    &nbsp;&nbsp;&nbsp;<form:radiobutton id="caseQuickSearchNotActive" path="caseQuickSearchActive"
                                                        value="0" tabindex="3"/><spring:message
                        code="caseSearchForm.caseQuickSearchNotActive" text="caseSearchForm.caseQuickSearchNotActive"/>
                </div>
            </div>
            <div>

                <div>
                    <h2 style="background-color:#DFEFFC"><spring:message code="caseSearchForm.subheader.searchCriteria"
                                                                         text="caseSearchForm.subheader.searchCriteria"/></h2>

                    <div id="div_CaseSearchQuick">

                        <div>
                            <div>
                                <div class="caseSearchTipsText">
                                    <span class="caseSearchTypePrompt"><spring:message
                                            code="caseSearchForm.quickSearch.promptTips"
                                            text="caseSearchForm.quickSearch.promptTips"/></span>
                                </div>
                                <div class="caseSearchTipsNumber left-div">
                                    <span class="caseSearchTypePrompt"><spring:message
                                            code="caseSearchForm.quickSearch.promptOne"
                                            text="caseSearchForm.quickSearch.promptOne"/></span>
                                </div>
                                <div class="caseSearchTips left-div">
                                    <span class="caseSearchTypePrompt"><spring:message
                                            code="caseSearchForm.quickSearch.prompt"
                                            text="caseSearchForm.quickSearch.prompt"/></span>
                                </div>
                            </div>
                            <div>
                                <div class="caseSearchTips">&nbsp;</div>
                                <div class="caseSearchTipsNumber left-div">
                                    <span class="caseSearchTypePrompt"><spring:message
                                            code="caseSearchForm.quickSearch.promptTwo"
                                            text="caseSearchForm.quickSearch.promptTwo"/></span>
                                </div>
                                <div class="caseSearchTips left-div">
                                    <span class="caseSearchTypePrompt"><spring:message
                                            code="caseSearchForm.quickSearch.prompt1"
                                            text="caseSearchForm.quickSearch.prompt1"/></span>
                                </div>
                            </div>
                            <div>
                                <div class="caseSearchTips">&nbsp;</div>
                                <div class="caseSearchTipsNumber left-div">
                                    <span class="caseSearchTypePrompt"><spring:message
                                            code="caseSearchForm.quickSearch.promptThree"
                                            text="caseSearchForm.quickSearch.promptThree"/></span>
                                </div>
                                <div class="caseSearchTips left-div">
                                    <span class="caseSearchTypePrompt"><spring:message
                                            code="caseSearchForm.quickSearch.prompt2"
                                            text="caseSearchForm.quickSearch.prompt2"/></span>
                                </div>
                            </div>
                            <div>
                                <div class="caseSearchTips">&nbsp;</div>
                                <div class="caseSearchTipsNumber left-div">
                                    <span class="caseSearchTypePrompt"><spring:message
                                            code="caseSearchForm.quickSearch.promptFour"
                                            text="caseSearchForm.quickSearch.promptFour"/></span>
                                </div>
                                <div class="caseSearchTips left-div">
                                    <span class="caseSearchTypePrompt"><spring:message
                                            code="caseSearchForm.quickSearch.prompt3"
                                            text="caseSearchForm.quickSearch.prompt3"/></span>
                                </div>
                            </div>
                           
                        </div>
                    </div>
                    <br>
					<br>
                    <div>
                        <div>
                            <%@include file="caseSearchForm_ProgrammeQuick.jsp" %>
                        </div>
                    </div>
                    <br>

                    <div id="div_CaseSearchQuickTextInput">
                        <div class="quickTextlenghError" id="quickTextlenghError"></div>
                        <div>
                            <div class="left-div"><spring:message code="caseSearchForm.caseSearchQuickPrompt"
                                                                  text="caseSearchForm.caseSearchQuickPrompt"/></div>
                            <div class="left-div"><form:input path="quickText" size="50" tabindex="5"/></div>
                            <div id="submitButtons" class="button-container divMargin">
                                <input id="searchButton" type="button" name="button"
                                       value="<spring:message code="formButton.search" text="formButton.search"/>"
                                       title="<spring:message code="formButton.clear"/>" tabindex="6"/>
                            </div>
 
                        </div>
                        <br>

                        <div>
                            <div class="quickSearchProgressMsg" id="quickSearchProgressMsg"></div>
                        </div>

                    </div>

                    <div id="quickSearchResultsTable">
                        <table id="table_id">
                            <thead>
                            <tr>
                                <th id=caseNo><spring:message code="caseSearchResult.caseNo"
                                                              text="caseSearchResult.caseNo"/></th>
                                <th id=caseSubject><spring:message code="caseSearchResult.caseSubject"
                                                                   text="caseSearchResult.caseSubject"/></th>
                                <th id=primaryOfficer><spring:message code="caseSearchResult.primaryOfficer"
                                                                      text="caseSearchResult.primaryOfficer"/></th>
                                <th id=contactBusinessName><spring:message code="caseSearchResult.contactBusinessName"
                                                                           text="caseSearchResult.contactBusinessName"/></th>
                                 <th id=receivedDate><spring:message code="caseSearchResult.receivedDate" text="caseSearchResult.receivedDate"/></th> 
                                <th class="quickSearchDataTableCol6"><spring:message code="caseSearchResult.caseNo"
                                                                                     text="caseSearchResult.caseNo"/></th>
                                <th class="quickSearchDataTableCol6"><spring:message code="caseSearchResult.caseId"
                                                                                     text="caseSearchResult.caseId"/></th>
                            </tr>
                            </thead>
                            <tbody>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
        <input id='caseID' type='hidden' name='caseID'>
    </form:form>
</div>
<%@include file="includes/footer.jsp" %>
