<%-- 
    Document   : userSearchResult
    Author     : Deepak Dutt, Diane Beauvais
--%>
<%@page import="hc.radar.app.controller.CpirsHelper" %>
<%
    CpirsHelper helper = new CpirsHelper();
    int segLength = 35;

    request.setAttribute("selectedMenu", CpirsUIConstants.URL_USER_SEARCH);
%>
<%@include file="includes/header.jsp" %>

<script type="text/javascript">
    $(document).ready(function () {

        var firstLink = $("#user").find("td:first a");
        if (firstLink.length > 0) {
            firstLink.focus();
        }
        else {
            $("#searchAgain").focus();
        }
    });
    function setFocus() {
    }
</script>
<% request.removeAttribute("selectedMenu"); %>
<c:set var="userId"><spring:message code="userForm.userId"/></c:set>
<c:set var="lastName"><spring:message code="userForm.lastName"/></c:set>
<c:set var="firstName"><spring:message code="userForm.firstName"/></c:set>
<c:set var="email"><spring:message code="userForm.email"/></c:set>
<c:set var="accountStatus"><spring:message code="userForm.accountStatus"/></c:set>
<c:set var="languageSuffixPropertyName">${((isLocaleFrench)?'Fr':'En')}</c:set>

<div class="content">


    <util:message/>
    <h1><spring:message code="userForm.formHeader.searchResult"/></h1>

    <div class="button-container alignLeft"><br/>
        <a href="<%= request.getContextPath() + "/" + CpirsUIConstants.URL_NEW_SEARCH%>&amp;${CpirsUIConstants.SEARCH_KEY}=${searchKey}"
           id="searchAgain" title="<spring:message code="formButton.searchAgain"/>"><spring:message
                code="formButton.searchAgain"/></a>
    </div>
    <div class="display-table-container">
        <display:table requestURI="user.htm" name="partialList.list"
                       sort="external" defaultsort="1" pagesize="10" id="user"
                       partialList="true"
                       size="partialList.totalSizeIntegerValue">
            <%@include file="includes/displayTagLanguageSelection.jsp" %>
            <c:if test="${partialList.totalSizeIntegerValue>=10}">
                <display:setProperty name="paging.banner.placement" value="both"/>
            </c:if>

            <display:setProperty name="basic.msg.empty_list">
                <div class="empty-list">
                    <spring:message code="help.userSearch.empty"/>
                </div>
            </display:setProperty>
            <display:setProperty name="paging.banner.item_name">
                <spring:message code="item.user"/>
            </display:setProperty>
            <display:setProperty name="paging.banner.items_name">
                <spring:message code="item.users"/>
            </display:setProperty>
            <c:if test="${partialList.totalSizeIntegerValue < 11}">
                <display:setProperty name="paging.banner.page.selected">&nbsp;</display:setProperty>
            </c:if>

            <display:column sortable="true" sortName="userName" title="${userId}">
                <a href="user.htm?${CpirsUIConstants.ID}=${user.id}&amp;${CpirsUIConstants.ACTION}=${CpirsUIConstants.VIEW}&amp;${CpirsUIConstants.SEARCH}=${CpirsUIConstants.SEARCH_RESULT}&amp;${CpirsUIConstants.SEARCH_KEY}=${searchKey}"
                   id="my${user.userName}">${user.userName}</a>
            </display:column>
            <display:column property="lastName" sortable="true" sortName="lastName"
                            title="${lastName}"></display:column>
            <display:column property="firstName" sortable="true" sortName="firstName"
                            title="${firstName}"></display:column>
            <display:column property="email" sortable="true" sortName="email" title="${email}"></display:column>
            <display:column sortable="false" title="${accountStatus}">
                <c:if test="${isLocaleFrench}">
                    <c:if test="${user.internalAccountStatus != CpirsUIConstants.INTERNAL_ACCOUNT_STATUS_ACTIVE}">
                        <a name="inactiveFr">${CpirsUIConstants.INTERNAL_ACCOUNT_STATUS_INACTIVE_FRENCH}</a>
                    </c:if>
                    <c:if test="${user.internalAccountStatus == CpirsUIConstants.INTERNAL_ACCOUNT_STATUS_ACTIVE}">
                        <a name="activeFr">${CpirsUIConstants.INTERNAL_ACCOUNT_STATUS_ACTIVE_FRENCH}</a>
                    </c:if>
                </c:if>
                <c:if test="${!isLocaleFrench}">
                    <a name="active">${user.internalAccountStatus}</a>
                </c:if>
            </display:column>
        </display:table>
    </div>
    <c:if test="${partialList.totalSizeIntegerValue >= 10}">
        <div class="button-container alignLeft"><br/>
            <a href="<%= request.getContextPath() + "/" + CpirsUIConstants.URL_NEW_SEARCH%>&amp;${CpirsUIConstants.SEARCH_KEY}=${searchKey}"
               id="searchAgain" title="<spring:message code="formButton.searchAgain"/>"><spring:message
                    code="formButton.searchAgain"/></a>
        </div>
    </c:if>
</div>
<%@include file="includes/footer.jsp" %>

