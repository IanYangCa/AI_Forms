<%@ page import="hc.radar.domain.online.users.User" %>
<%@page isErrorPage="true" contentType="text/html" %>
<%@include file="includes/header.jsp" %>

<%
    try {
        Map m = CpirsHelper.getContext();
        String email_to = (String) m.get(CpirsHelper.EMAIL_TO);
        request.getSession().setAttribute("EMAIL_TO1", email_to);
    } catch (Exception e) {
    }
%>

<div class="content">
    <h1><spring:message code="application.errorPage.header"/></h1>

    <div class="cpirs-errorpage-description">
        <spring:message code="application.errorPage.description"
                        arguments="${sessionScope.EMAIL_TO}, ${CURRENT_USER}, ${LoggedInUser.lastName}, ${caseViewFormBean.caseNo}, ${CURRENT_DATE}"
                        htmlEscape="false"/>
    </div>

</div>

<%
    System.out.println("JSP Error Handling Page");
    System.out.println(exception);
    exception.printStackTrace();

%>
<%@include file="includes/footer.jsp" %>

