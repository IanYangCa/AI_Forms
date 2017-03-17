<%
    request.setAttribute("selectedMenu", CpirsUIConstants.URL_MYTIMER);
%>
<%
    request.setAttribute("sortedFieldName", "sendTime");
%>
<%@include file="includes/header.jsp" %>
<%@ taglib prefix="sec" uri="http://www.springframework.org/security/tags" %>

<% request.removeAttribute("selectedMenu");%>
<c:set var="id"><spring:message code="timerForm.id"/></c:set>
<c:set var="user"><spring:message code="timerForm.user"/></c:set>
<c:set var="sendTime"><spring:message code="timerForm.sendTime"/></c:set>
<c:set var="content"><spring:message code="timerForm.content"/></c:set>
<c:set var="sent"><spring:message code="timerForm.sent"/></c:set>
<c:set var="caseId"><spring:message code="caseForm.caseNo"/></c:set>
<c:set var="alertNameTitle"><spring:message code="myAlerts.columnTitle.name"/></c:set>
<div class="content">
    <div class="display-table-container">

        <util:message/>
        <h1>
            <spring:message code="myAlerts.formHeader"/>
        </h1>

        <div class="formPrompt">${promptMsg}</div>
        <display:table requestURI="mytimer.htm" name="partialListTimer.list"
                       sort="external" defaultsort="1" pagesize="10" partialList="true"
                       size="partialListTimer.totalSizeIntegerValue"
                       id="directTimer">

            <%@include file="includes/displayTagLanguageSelection.jsp" %>

            <c:if test="${partialListTimer.totalSizeIntegerValue>=10}">
                <display:setProperty name="paging.banner.placement" value="both"/>
            </c:if>

            <display:setProperty name="basic.msg.empty_list">
                <div class="empty-list">
                    <spring:message code="help.timerList.empty"/>
                </div>
            </display:setProperty>
            <display:setProperty name="paging.banner.item_name">
                <spring:message code="item.timer"/>
            </display:setProperty>
            <display:setProperty name="paging.banner.items_name">
                <spring:message code="item.timers"/>
            </display:setProperty>
            <c:if test="${partialListTimer.totalSizeIntegerValue < 11}">
                <display:setProperty name="paging.banner.page.selected">&nbsp;</display:setProperty>
            </c:if>
            <display:column property="sendTime" sortable="true" sortName="sendTime" title="${sendTime}"
                            decorator="hc.radar.app.util.ShortDateWrapper">
            </display:column>
            <display:column sortable="true" sortName="content" title="${content}">
                <a href="timerview.htm?${CpirsUIConstants.ID}=${directTimer.id}&amp;${CpirsUIConstants.ACTION}=${CpirsUIConstants.VIEW}&amp;fromCasePage=false">${directTimer.content}</a>
            </display:column>
            <display:column property="caseId" sortable="true" sortName="caseId" title="${caseId}"
                            decorator="hc.radar.app.util.CaseNoWrapper">
                <a href="caseview.htm?${CpirsUIConstants.ID}=${directTimer.caseId}&amp;${CpirsUIConstants.ACTION}=${CpirsUIConstants.VIEW}"></a>
            </display:column>
            <display:column sortable="true" sortName="sent" title="${sent}">
                <c:if test="${directTimer.sent==false}">
                    <spring:message code="timerForm.false"/>
                </c:if>
                <c:if test="${directTimer.sent==true}">
                    <spring:message code="timerForm.true"/>
                </c:if>
            </display:column>
        </display:table>
    </div>
    <div class="button-container">
        <table>
            <tr>
                <td>
                    <div>
                        <%--<a href="timeredit_timerdetails.htm?${CpirsUIConstants.ACTION}=${CpirsUIConstants.NEW}" title="<spring:message code="myTimer.button.createTimer"/>"><spring:message code="myTimer.button.createTimer"/></a> --%>
                        <form action="<%= request.getContextPath()%>/app/timeredit_timerdetails.htm" method="post">
                            <input type="submit" name="new" id="addMyTimer"
                                   value="<spring:message code="myTimer.button.createTimer" text="myTimer.button.createTimer" />"/>
                        </form>
                    </div>
                </td>
            </tr>
        </table>
        <br/><br/>
    </div>

    <div class="display-table-container">
        <util:message/>
        <h1><spring:message code="myAlerts.formHeader.subscriptionList"/></h1>

        <h2><spring:message code="myAlerts.formSubHeader.defaultAlerts"/></h2>
        <display:table requestURI="mytimer.htm" name="defaultAlertsList"
                       defaultsort="1" defaultorder="ascending" pagesize="0" id="form"
                       partialList="false">
            <%@include file="includes/displayTagLanguageSelection.jsp" %>

            <display:setProperty name="basic.msg.empty_list">
                <div class="empty-list"><spring:message code="alerts.emptyList"/></div>
            </display:setProperty>
            <display:column property="alertName" title="${alertNameTitle}" style="width: 50em;"/>
            <display:column property="description" titleKey="myAlerts.columnTitle.description" style="width: 50em;"/>
        </display:table>
        <h2><spring:message code="myAlerts.formSubHeader.addedAlerts"/></h2>

        <div><span class="error">${countAlerts}</span></div>
        <display:table requestURI="mytimer.htm" name="ruleSubscriptions"
                       defaultsort="1" defaultorder="ascending" pagesize="0" id="form"
                       partialList="false">
            <%@include file="includes/displayTagLanguageSelection.jsp" %>

            <display:setProperty name="basic.msg.empty_list">
                <div class="empty-list"><spring:message code="alerts.emptyList"/></div>
            </display:setProperty>
            <c:choose>
                <c:when test="${locale eq 'fr'}">
                    <display:column sortable="true" sortProperty="alertName" title="${alertNameTitle}"
                                    style="width: 50em;">
                        <a href="alertsubscription.htm?${CpirsUIConstants.ID}=${form.id}&amp;${CpirsUIConstants.ACTION}=${CpirsUIConstants.VIEW}">${form.alertName}</a>
                    </display:column>
                </c:when>
                <c:otherwise>
                    <display:column sortable="true" sortProperty="alertName" title="${alertNameTitle}"
                                    style="width: 50em;">
                        <a href="alertsubscription.htm?${CpirsUIConstants.ID}=${form.id}&amp;${CpirsUIConstants.ACTION}=${CpirsUIConstants.VIEW}">${form.alertName}</a>
                    </display:column>
                </c:otherwise>
            </c:choose>
            <c:choose>
                <c:when test="${locale eq 'fr'}">
                    <display:column property="description" titleKey="myAlerts.columnTitle.description"
                                    style="width: 50em;"/>
                </c:when>
                <c:otherwise>
                    <display:column property="description" titleKey="myAlerts.columnTitle.description"
                                    style="width: 50em;"/>
                </c:otherwise>
            </c:choose>
        </display:table>
    </div>
    <div class="button-container">
        <table>
            <tr>
                <td>
                    <div>
                        <a href="alertsubscription.htm?${CpirsUIConstants.ACTION}=${CpirsUIConstants.NEW}"
                           title="<spring:message code="myAlerts.formSubscription.button.add"/>"><spring:message
                                code="myAlerts.formSubscription.button.add"/></a>
                        <a href="<%= request.getContextPath() %>/"
                           title="<spring:message code="formButton.close"/>"><spring:message
                                code="formButton.close"/></a>
                    </div>
                </td>
            </tr>
        </table>
    </div>
</div>

<%@include file="includes/footer.jsp" %>
<script type="text/javascript">
    $(document).ready(function () {

        var firstLink = $("#directTimer").find("td:first a");
        if (firstLink.length > 0) {
            firstLink.focus();
        }
        else {
            $("#addMyTimer").focus();
        }
    });
    function setFocus() {
    }
</script>