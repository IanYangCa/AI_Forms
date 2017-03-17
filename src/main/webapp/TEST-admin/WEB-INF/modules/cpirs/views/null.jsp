<%-- 
    Document   : error
    Author     : Deepak Dutt
--%>

<%@include file="includes/header.jsp" %>

<div class="content">
    <h1><spring:message code="application.errorPage.header"/></h1>

    <div class="cpirs-errorpage-description">
        <spring:message code="application.errorPage.description"/>
    </div>

</div>
<%
    System.out.println("Null Error Handling Page");
%>
<%@include file="includes/footer.jsp" %>

