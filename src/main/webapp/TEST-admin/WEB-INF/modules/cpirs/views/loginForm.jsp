<%@ page import="org.springframework.security.core.AuthenticationException" %>
<%@ page import="org.springframework.security.authentication.BadCredentialsException" %>
<%@ page import="org.springframework.security.authentication.InsufficientAuthenticationException" %>
<%@ page import="org.springframework.security.authentication.CredentialsExpiredException" %>
<%@ page import="org.springframework.security.authentication.AccountExpiredException" %>
<%@ page import="org.springframework.security.authentication.DisabledException" %>
<%@ page import="org.springframework.security.authentication.LockedException" %>
<%@ page import="org.springframework.security.authentication.AccountExpiredException" %>
<%@ page import="org.springframework.security.web.authentication.AbstractAuthenticationProcessingFilter" %>

<%@ taglib prefix="jndi" uri="http://radar.hc.gc.ca/taglib/jndi" %>

<%@include file="includes/header.jsp" %>
<script type="text/javascript">
    function setFocus() {
        document.forms['loginForm'].elements['j_username'].focus();
    }
</script>
<h1><spring:message code="loginFabel.header"/></h1>

<div class="content">
    <div id="loginForm">

        <util:message/>
        <form name="loginForm" action="<c:url value='/j_spring_security_check'/>"
              method="post">

            <p class="lightgreyBG"><spring:message code="login.disclaimer"/></p>

            <table class="form-table">
                <c:if test="${not empty param.login_error}">
                    <tr>
                        <td colspan="2" class='login-error'>
                            <% AuthenticationException authenticationException = ((AuthenticationException) session
                                    .getAttribute(AbstractAuthenticationProcessingFilter.SPRING_SECURITY_LAST_EXCEPTION_KEY));
                            %>
                            <%
                                if (authenticationException instanceof InsufficientAuthenticationException) {
                            %>
                            <spring:message code="login.error.loginMandatory"/>
                            <%
                            } else if (authenticationException instanceof BadCredentialsException) {
                            %>
                            <spring:message code="login.error.loginFailed"/>
                            <%
                            } else if (authenticationException instanceof DisabledException) {
                            %>
                            <spring:message code="login.error.disabledAccount" arguments="${sessionScope.EMAIL_TO}"/>
                            <%
                            } else if (authenticationException instanceof LockedException) {
                            %>
                            <spring:message code="login.error.disabledAccount" arguments="${sessionScope.EMAIL_TO}"/>
                            <%
                            } else if (authenticationException instanceof AccountExpiredException) {
                            %> <spring:message code="login.error.passwordExpired"
                                               arguments="${sessionScope.EMAIL_TO}"/> <%
                            }
                        %>

                        </td>
                    </tr>
                </c:if>

                <tr>
                    <td class="frm-lbl"><spring:message
                            code="loginForm.label.userName"/></td>
                    <td class="frm-fld"><input type="text" name="j_username" tabindex="1"/>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message
                            code="loginForm.label.password"/></td>

                    <td class="frm-fld"><input type="password" name="j_password" autocomplete="off" tabindex="2"/></td>
                </tr>

                <tr>
                    <td colspan="2">
                        <div class="button-container alignCenter"><input type="submit"
                                                                         tabindex="3"
                                                                         value="<spring:message code="loginForm.button.login"/>"
                                                                         title="<spring:message code="loginForm.button.login"/>"/>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colspan="2" class="alignCenter"><a
                            href="mailto:<jndi:lookup path="email_to"/>?subject=<spring:message code="cpirs.registernow.mail.subject"/> (<jndi:lookup path="application_environment"/>)&amp;body=<spring:message code="cpirs.registernow.mail.content"/>"
                            tabindex="5"
                            title="<spring:message code="cpirs.registernow.link" />"><spring:message
                            code="cpirs.registernow.link"/></a> &nbsp;&nbsp;<a
                            href="mailto:<jndi:lookup path="email_to"/>?subject=<spring:message code="cpirs.forgotPassword.mail.subject"/> (<jndi:lookup path="application_environment"/>)&amp;body=<spring:message code="cpirs.forgotPassword.mail.content"/>"
                            tabindex="5"
                            title="<spring:message code="cpirs.forgotPassword.link" />"><spring:message
                            code="cpirs.forgotPassword.link"/></a></td>

                </tr>
            </table>

        </form>
    </div>
</div>

<%@include file="includes/footer.jsp" %>
