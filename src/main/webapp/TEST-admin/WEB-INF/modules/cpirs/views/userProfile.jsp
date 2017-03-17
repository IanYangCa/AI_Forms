<%-- 
    Document   : userProfile
    Author     : cDeepak Dutt, Diane Beauvais
--%>
<%@ page import="hc.radar.app.controller.CpirsHelper" %>
<%@ page import="hc.radar.app.controller.UserFormBean" %>

<%
    request.setAttribute("selectedMenu", "/app/userprofile.htm");
%>
<%@include file="includes/header.jsp" %>
<script type="text/javascript">
    function setFocus() {
        $("#edit").focus();
    }
</script>
<% request.removeAttribute("selectedMenu"); %>
<div class="content">
    <div id="userForm">
        <util:message/>
        <h1><spring:message code="userForm.formHeader.view"/></h1>
        <table class="form-table">
            <tr>
                <td class="frm-lbl"><spring:message code="userForm.userId"/></td>
                <td class="frm-fld">${userFormBean.userName}</td>
            </tr>
            <tr>
                <td class="frm-lbl"><spring:message code="userForm.password"/></td>
                <td class="frm-fld"><a href="${contextPath}${CpirsUIConstants.URL_CHANGE_PASSWORD}"
                                       title="<spring:message code="userProfile.password.changePassword"/>"><spring:message
                        code="userProfile.password.changePassword"/></a></td>
            </tr>
            <tr>
                <td class="frm-lbl"><spring:message code="userForm.passwordExpiryDate"/></td>
                <td class="frm-fld"><fmt:formatDate value="${userFormBean.passwordExpireDate}"
                                                    pattern="${CpirsUIConstants.DATE_FORMAT}"/></td>
            </tr>
            <tr>
                <td class="frm-lbl"><spring:message code="userForm.lastName"/></td>
                <td class="frm-fld">${userFormBean.lastName}</td>
            </tr>
            <tr>
                <td class="frm-lbl"><spring:message code="userForm.firstName"/></td>
                <td class="frm-fld">${userFormBean.firstName}</td>
            </tr>
            <tr>
                <td class="frm-lbl"><spring:message code="userForm.email"/></td>
                <td class="frm-fld">${userFormBean.email}</td>
            </tr>
            <tr>
                <td class="frm-lbl"><spring:message code="userForm.language"/></td>
                <td class="frm-fld">${userFormBean.language}</td>
            </tr>
            <tr>
                <td class="frm-lbl"><spring:message code="userForm.program"/></td>
                <td class="frm-fld">
                    <c:forEach items="${userFormBean.programs}" var="selectedProgram">
                        <div>
                            <c:choose>
                                <c:when test="${isLocaleFrench}">
                                    ${selectedProgram.name_fr}
                                </c:when>
                                <c:otherwise>
                                    ${selectedProgram.name_en}
                                </c:otherwise>
                            </c:choose>
                        </div>
                    </c:forEach>
                </td>
            </tr>
            <tr>
                <td class="frm-lbl"><spring:message code="userForm.group"/></td>
                <td class="frm-fld">
                    <c:forEach items="${userFormBean.groups}" var="selectedGroup">
                        <div>
                            <c:choose>
                                <c:when test="${isLocaleFrench}">
                                    ${selectedGroup.nameF}
                                </c:when>
                                <c:otherwise>
                                    ${selectedGroup.nameE}
                                </c:otherwise>
                            </c:choose>
                        </div>
                    </c:forEach>
                </td>
            </tr>
            <tr>
                <td class="frm-lbl"><spring:message code="userForm.accountStatus"/></td>
                <td class="frm-fld">${userFormBean.accountStatus}</td>
            </tr>

            <tr>
                <td class="frm-lbl"><spring:message code="userForm.role"/></td>
                <td class="frm-fld">
                    <c:forEach items="${userFormBean.roles}" var="selectedRole">
                        <div>
                            <c:choose>
                                <c:when test="${isLocaleFrench}">
                                    ${selectedRole.nameFr}
                                </c:when>
                                <c:otherwise>
                                    ${selectedRole.nameEn}
                                </c:otherwise>
                            </c:choose>
                        </div>
                    </c:forEach>
                </td>
            </tr>
            <tr>
                <td class="frm-lbl"><spring:message code="userForm.createdDate"/></td>
                <td class="frm-fld"><fmt:formatDate value="${userFormBean.createdDate}"
                                                    pattern="${CpirsUIConstants.DATE_LONG_FORMAT}"/></td>
            </tr>
            <tr>
                <td class="frm-lbl"><spring:message code="userForm.modifiedDate"/></td>
                <td class="frm-fld"><fmt:formatDate value="${userFormBean.modifiedDate}"
                                                    pattern="${CpirsUIConstants.DATE_LONG_FORMAT}"/></td>
            </tr>
            <tr>
                <td colspan="2">
                    <div class="button-container">
                        <div class="alignCenter">
                            <table>
                                <tr>
                                    <td>
                                        <div>
                                            <a href="<%= request.getContextPath() %>${CpirsUIConstants.URL_USER_PROFILE_EDIT}&amp;${CpirsUIConstants.ID}=${userFormBean.id}"
                                               id="edit"
                                               title="<spring:message code="formButton.edit"/>"><spring:message
                                                    code="formButton.edit"/></a>
                                        </div>

                                    </td>
                                    <td>
                                        <div>
                                            <a href="<%= request.getContextPath() %>/"
                                               title="<spring:message code="formButton.close"/>"><spring:message
                                                    code="formButton.close"/></a>
                                        </div>
                                    </td>
                                </tr>
                            </table>
                        </div>
                    </div>
                </td>
            </tr>

        </table>
    </div>
</div>
<%@include file="includes/footer.jsp" %>
