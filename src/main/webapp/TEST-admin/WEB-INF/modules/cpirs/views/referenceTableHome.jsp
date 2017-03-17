<%-- 
    Document   : referenceConfigurationHome
    Author     : Deepak Dutt
--%>


<% request.setAttribute("selectedMenu", CpirsUIConstants.URL_REFERENCE_TABLES);%>
<%@include file="includes/header.jsp" %>
<% request.removeAttribute("selectedMenu");%>

<div class="content">
    <util:message/>
    <h1><spring:message code="referencetableHome.formHeader"/></h1>

    <div class="table-name-list">
        <c:set var="urlReferenceTablePrefix"><%=request.getContextPath() %>${CpirsUIConstants.URL_REFERENCE_TABLES}?${CpirsUIConstants.ACTION}=${CpirsUIConstants.LIST}&amp;${CpirsUIConstants.REFERNCE_TABLE_NAME}=</c:set>


        <a href="${urlReferenceTablePrefix}GROUP"><spring:message code="referenceTable.GROUP"/></a><br>

    </div>
</div>
<%@include file="includes/footer.jsp" %>
