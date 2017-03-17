<%@include file="includes/header.jsp" %>
<c:set var="locale" value="${pageContext.response.locale}"/>
<div class="content">
    <div class="display-table-container">
        <util:message/>
        <h1><spring:message code="formRegistry.list.title"/></h1>

        <display:table requestURI="pdfformregister.htm" name="formList"
                       defaultsort="1" defaultorder="ascending" pagesize="10" id="form"
                       partialList="false">
            <%@include file="includes/displayTagLanguageSelection.jsp" %>

            <display:setProperty name="basic.msg.empty_list">
                <div class="empty-list">No forms at this time, come back again soon.</div>
            </display:setProperty>

            <display:column sortable="true" sortName="formId" titleKey="formRegistry.list.formId">
                <a href="pdfformregister.htm?${CpirsUIConstants.ID}=${form.id}&amp;${CpirsUIConstants.ACTION}=${CpirsUIConstants.VIEW}">${form.formId}</a>
            </display:column>
            <c:choose>
                <c:when test="${locale eq 'fr'}">
                    <display:column property="descriptionF" titleKey="formRegistry.list.description"/>
                </c:when>
                <c:otherwise>
                    <display:column property="descriptionE" titleKey="formRegistry.list.description"/>
                </c:otherwise>
            </c:choose>
            <display:column property="progammeId" sortable="true" titleKey="formRegistry.list.programme"/>
            <display:column property="statusName" sortable="true" titleKey="formRegistry.list.status"/>
        </display:table>
    </div>
    <div class="button-container alignCenter">
        <table>
            <tr>
                <td>
                    <a href="pdfformregister.htm?${CpirsUIConstants.ACTION}=${CpirsUIConstants.NEW}"
                       title="<spring:message code="formRegistry.button.add"/>"><spring:message
                            code="formRegistry.button.add"/></a>
                </td>
            </tr>
        </table>
    </div>
</div>

<%@include file="includes/footer.jsp" %>