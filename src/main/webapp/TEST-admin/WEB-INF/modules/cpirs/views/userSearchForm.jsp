<%-- 
    Document   : userSearchForm
    Author     : Deepak Dutt, Diane Beauvais
--%>
<%
    request.setAttribute("selectedMenu", CpirsUIConstants.URL_USER_SEARCH);
%>
<%@include file="includes/header.jsp" %>
<script type="text/javascript">
    function setFocus() {
        document.getElementById("lastName").focus();
    }
    function resetForm(thisForm) {
        thisForm.action.value = '<%=CpirsUIConstants.CLEAR%>';
        thisForm.submit();
    }
</script>

<%
    request.removeAttribute("selectedMenu");
%>
<c:set var="actionURI">
    <%= request.getContextPath() + "/" + CpirsUIConstants.URL_USER_SEARCH%>
</c:set>
<div class="content">
    <div id="userSearchForm">
        <h1><spring:message code="userForm.formHeader.search"/></h1>
        <form:form title="User Search Form"
                   method="get"
                   action="${actionURI}"
                   modelAttribute="userFormBean"
                   enctype="application/x-www-form-urlencoded">

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="userForm.lastName"/></td>
                    <td class="frm-fld"><form:input path="lastName" tabindex="1"/></td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="error"><form:errors path="lastName"/></div>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="userForm.firstName"/></td>
                    <td class="frm-fld"><form:input path="firstName" tabindex="2"/></td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="error"><form:errors path="firstName"/></div>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="userForm.accountStatus"/></td>
                    <td class="frm-fld">
                        <form:select path="accountStatus"  tabindex="3" cssClass="medium-select">
                            <form:options items="${userFormBean.userStatusMap}"/>
                        </form:select>                                                     
                    </td>
                </tr>
                <tr>
                    <td colspan="2">
                        <br/>
                        <input type="hidden"
                               name="${CpirsUIConstants.ACTION}"
                               value="${CpirsUIConstants.SEARCH_RESULT}"/>

                        <div class="button-container alignCenter">
                        	<input type="submit" name="save" tabindex="4"
                                   value="<spring:message code="formButton.search"/>"
                                   title="<spring:message code="formButton.search"/>"/>
                            <input type="button" name="clear" tabindex="5" onclick="resetForm(this.form)"
                                   value="<spring:message code="formButton.clear"/>"
                                   title="<spring:message code="formButton.clear"/>"/>
                            <input type="button" onclick="window.location='<%= request.getContextPath()%>';"
                                   tabindex="6" value="<spring:message code="formButton.close"/>"
                                   title="<spring:message code="formButton.close"/>"/>
                        </div>
                    </td>
                </tr>
            </table>
        </form:form></div>
</div>
<%@include file="includes/footer.jsp" %>

