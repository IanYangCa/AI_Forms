<%--
    Document   : changePasswordForm
    Author     : Deepak Dutt, Diane Beauvais
--%>
<%@ page import="hc.radar.app.controller.UserFormBean" %>
<%@include file="includes/header.jsp" %>
<script type="text/javascript">
    function setFocus() {
        document.getElementById("oldPassword").focus();
    }
</script>

<div class="content">
    <util:message/>
    <div id="changePasswordForm">
        <h1><spring:message code="changePasswordForm.formHeader"/></h1>
        <form:form action="" modelAttribute="userFormBean">
            <form:hidden path="id"/>
            <form:hidden path="userName"/>            
            <table border="0" cellpadding="0" cellspacing="0" class="form-table">
                <tr>
                    <td colspan="2">
                        <div class="form-required-msg"><spring:message code="label.fields.mandatory"/></div>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <div><input type="hidden" name="${CpirsUIConstants.ACTION}" value="${action}"/>
                        </div>
                        <spring:message code="userForm.userId"/></td>
                    <td class="frm-fld"><form:input path="userName" disabled="true"/></td>
                </tr>
                <tr>
                    <td class="frm-lbl"><span class="required"/><spring:message code="userForm.oldPassword"/></td>
                    <td class="frm-fld"><form:password path="oldPassword" autocomplete="off" tabindex="1"/></td>
                </tr>
                <tr>
                    <td colspan="2" align="center">
                        <div class="help-text">
                            <spring:message code="userForm.helpText.oldPassword"/>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="error"><form:errors path="oldPassword"/></div>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"><span class="required"/><spring:message code="userForm.newPassword"/></td>
                    <td class="frm-fld"><form:password path="password" autocomplete="off" tabindex="1"/></td>
                </tr>
                <tr>
                    <td colspan="2" align="center">
                        <div class="help-text">
                            <spring:message code="userForm.helpText.password"/>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="error"><form:errors path="password"/></div>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"><span class="required"/><spring:message code="userForm.confirmPassword"/></td>
                    <td class="frm-fld"><form:password path="confirmPassword" autocomplete="off" tabindex="2"/></td>
                </tr>
                <tr>
                    <td colspan="2" align="center">
                        <div class="help-text">
                            <spring:message code="userForm.helpText.confirmPassword"/>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="error"><form:errors path="confirmPassword"/></div>
                    </td>
                </tr>
                <tr>
                    <td colspan="2">
                        <br/>

                        <div class="button-container alignCenter">
<!--                             <div> -->
<%--                                 <input type="button" onClick="window.location='<%=request.getContextPath() %> --%>
<%--                                     ${CpirsUIConstants.URL_USER_PROFILE}';" tabindex="3" --%>
<%--                                        value="<spring:message code="formButton.cancel"/>" --%>
<%--                                        title="<spring:message code="formButton.cancel"/>"/> --%>
<!--                             </div> -->
							<div>
                                <a href="<%= request.getContextPath() %>${CpirsUIConstants.URL_USER_PROFILE}"
                                   tabindex="3"
                                   title="<spring:message code="formButton.cancel"/>"><spring:message code="formButton.cancel"/></a>
                            </div>
                                                    
                                                                                
                            &nbsp;
                            <div><input type="submit" name="save" tabindex="4"
                                        title="<spring:message code="formButton.save"/>"
                                        value="<spring:message code="formButton.save"/>"/></div>
                            &nbsp;
                            <div><input type="reset" tabindex="5" name="clear"
                                        title="<spring:message code="formButton.clear"/>"
                                        value="<spring:message code="formButton.clear"/>"/></div>

                        </div>
                    </td>
                </tr>
            </table>
        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>
