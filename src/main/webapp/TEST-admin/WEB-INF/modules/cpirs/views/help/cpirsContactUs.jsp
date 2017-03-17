
<%
request.setAttribute(hc.radar.app.controller.CpirsUIConstants.WEB_PAGE_TITLE, "Title Here");
%>
<%-- The defined page title append with app.pageTitlePrefix propery in messages.property --%>
<%@include file="../includes/header.jsp" %>

<div class="content">
    <h1><spring:message code="helpFile.sampleContactUsHeader"/></h1><%--  see cpirsMessages.property  --%>
     
    <p><spring:message code="helpFile.sampleContactUsContent"/><p><%--  see cpirsMessages.property  --%>
    

</div>
<%@include file="../includes/footer.jsp" %>

