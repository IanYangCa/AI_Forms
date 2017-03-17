<%@include file="includes/header.jsp" %>


<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {

    }

</script>

<c:set var="locale" value="${pageContext.response.locale}"/>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseTemplateList">
        <h1><spring:message code="alertSubscription.header" text="alertSubscription.header"/></h1>
        <form:form action="${contextPath}/app/alertsubscription.htm"
                   modelAttribute="ruleSubscriptions"
                   name="frm"
                   id="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">
            <form:errors path="*" cssClass="formError" htmlEscape="false"/>

            <!-- <input type="text" name="filterList" tabindex="1" maxlength="40" /> -->
            <%-- 	<input type="hidden" name="alertList" id="alertList" value="${ruleSubscriptions}">	 --%>
            <!-- <input type="submit" name="filter" value="filter"/> -->
            <div class="display-table-container">
                <display:table requestURI="alertsubscription.htm"
                               name="ruleSubscriptions"
                               defaultsort="2"
                               defaultorder="ascending"
                               pagesize="0"
                               id="alertRow"
                               partialList="false">
                    <%@include file="includes/displayTagLanguageSelection.jsp" %>

                    <display:setProperty name="basic.msg.empty_list">
                        <div class="empty-list"><spring:message code="alerts.emptyAddList"/></div>
                    </display:setProperty>

                    <display:column sortable="false" titleKey="">
                        <input type="checkbox" name="selectedItems" id="selectedItems" value="${alertRow.id}"/>
                    </display:column>
                    <c:choose>
                        <c:when test="${locale eq 'fr'}">
                            <display:column property="alertName" sortProperty="alertName" sortable="true"
                                            titleKey="myAlerts.columnTitle.name"/>
                        </c:when>
                        <c:otherwise>
                            <display:column property="alertName" sortProperty="alertName" sortable="true"
                                            titleKey="myAlerts.columnTitle.name"/>
                        </c:otherwise>
                    </c:choose>
                    <c:choose>
                        <c:when test="${locale eq 'fr'}">
                            <display:column property="description" sortProperty="description" sortable="true"
                                            titleKey="myAlerts.columnTitle.description"/>
                        </c:when>
                        <c:otherwise>
                            <display:column property="description" sortProperty="description" sortable="true"
                                            titleKey="myAlerts.columnTitle.description"/>
                        </c:otherwise>
                    </c:choose>
                </display:table>
            </div>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td><spring:message code="alertSubscription.confirm" text="alertSubscription.confirm"/>
                            <br/><br/>
                            <input type="submit" name="cancel" id="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="save"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>
                        </td>
                    </tr>
                </table>
            </div>

        </form:form>

    </div>
</div>

<%@include file="includes/footer.jsp" %>
<script type="text/javascript">
    $(document).ready(function () {

        var firstLink = $("#alertRow").find("input:checkbox:first");
        if (firstLink.length > 0) {
            firstLink.focus();
        }
        else {
            $("#cancel").focus();
        }
    });
</script>