<%-- 
    Document   : userView
    Author     : Deepak Dutt, Diane Beauvais
--%>
<%@ page import="hc.radar.app.controller.CpirsHelper" %>
<%@ page import="hc.radar.app.controller.UserFormBean" %>

<% request.setAttribute("selectedMenu", "user.htm"); %>

<%@include file="includes/header.jsp" %>
<script type="text/javascript">
    function setFocus() {
        $("#edit").focus();
    }
</script>
<% request.removeAttribute("selectedMenu"); %>
<c:set var="search"><%=request.getParameter("search")%>
</c:set>

<div class="content">
    <util:message/>
    <div id="userForm">
        <h1><spring:message code="userForm.formHeader.view"/></h1>

        <div class="formPrompt">${userFormBean.prompt}</div>

        <table class="form-table">
            <tr>
                <td class="frm-lbl"><spring:message code="userForm.userId"/></td>
                <td class="frm-fld">${userFormBean.userName}</td>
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
                <td class="frm-lbl lightgreyBG"><spring:message code="userForm.alerts"/></td>
                <td class="frm-fld lightgreyBG">
                    <spring:message code="userForm.userAlert.count"/>
                    ${userFormBean.timerCount}</br><spring:message code="userForm.ruleAlert.count"/>${userFormBean.alertCount}
                    <div class="button-container">
                        <c:choose>
                            <c:when test="${userFormBean.unsubscribeAlerts == true}">
                                <a href="<%= request.getContextPath() %>/${CpirsUIConstants.URL_USER_SEARCH}?${CpirsUIConstants.ID}=${userFormBean.id}&amp;${CpirsUIConstants.SEARCH_KEY}=${unsubscribeKey}"
                                   title="<spring:message code="formButton.unsubscribe.alerts"/>"><spring:message
                                        code="formButton.unsubscribe.alerts"/></a>
                            </c:when>
                            <c:otherwise>
                                <a style="text-decoration:none;color:#888"
                                   title="<spring:message code="formButton.unsubscribe.alerts"/>"><spring:message
                                        code="formButton.unsubscribe.alerts"/></a>
                            </c:otherwise>
                        </c:choose>
                    </div>
                </td>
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
                <td class="frm-lbl"><spring:message code="userForm.accountStatusRational"/></td>
                <td class="frm-fld">${userFormBean.accountStatusRational}</td>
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
                                        <c:if test="${isProfileEditable}">
                                            <div>
                                                <c:choose>
                                                    <c:when test="${CpirsUIConstants.DELETE == action}">
                                                        <form action="user.htm" method="post">
                                                            <div>
                                                                <input type="hidden" name="id" value="${userFormBean.id}"/>
                                                                <input type="hidden" name="${CpirsUIConstants.ACTION}"
                                                                       value="${CpirsUIConstants.DELETE}"/>
                                                                <input type="submit" name="edit"
                                                                       value="<spring:message code="formButton.delete"/>"/>
                                                            </div>
                                                        </form>
                                                    </c:when>
                                                    <c:otherwise>
                                                        <div>
                                                            <c:set var="editURLParam">
                                                                <c:choose>
                                                                    <c:when test="${not empty searchKey}">
                                                                        ${searchKey}
                                                                    </c:when>
                                                                </c:choose>
                                                            </c:set>
                                                            <a href="<%= request.getContextPath() %>/${CpirsUIConstants.URL_USER_EDIT}&amp;${CpirsUIConstants.ID}=${userFormBean.id}&amp;${CpirsUIConstants.SEARCH_KEY}=${editURLParam}"
                                                               id="edit"
                                                               title="<spring:message code="formButton.edit"/>"><spring:message
                                                                    code="formButton.edit"/></a>
                                                        </div>
                                                    </c:otherwise>
                                                </c:choose>
                                            </div>
                                        </c:if>
                                    </td>
                                    <td>
                                        <div>
                                            <c:set var="closeURLParam">
                                                <c:choose>
                                                    <%--
                                                    <c:when test="${not empty searchKey}">
                                                        ${contextPath}${CpirsUIConstants.URL_USER_SEARCH}?${CpirsUIConstants.ACTION}=${search}&amp;${CpirsUIConstants.SEARCH_KEY}=${searchKey}
                                                    </c:when> --%>
                                                    <c:when test="${not empty searchKey}">
                                                        ${contextPath}${CpirsUIConstants.URL_USER_SEARCH}?${CpirsUIConstants.ACTION}=${search}&amp;${CpirsUIConstants.SEARCH_KEY}=${searchKey}
                                                    </c:when>
                                                    <c:otherwise>
                                                        ${contextPath}/
                                                    </c:otherwise>
                                                </c:choose>
                                            </c:set>
                                            <a href="<%= request.getContextPath() %>/${CpirsUIConstants.URL_USER_SEARCH}?${CpirsUIConstants.SEARCH_KEY}=${cancelSearchKey}"
                                               title="<spring:message code="formButton.cancel"/>"><spring:message
                                                    code="formButton.cancel"/></a>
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
<%!
    private String buildGetStr(HttpServletRequest request) {

        String encoding = "UTF-8";
        StringBuffer sb = new StringBuffer();
        try {
            sb.append("accountStatus=" + (request.getParameter("accountStatus") != null ? URLEncoder.encode(request.getParameter("accountStatus"), encoding) : ""));
        } catch (Exception e) {
        }
        try {
            sb.append("&lastName=" + (request.getParameter("lastName") != null ? URLEncoder.encode(request.getParameter("lastName"), encoding) : ""));
        } catch (Exception e) {
        }
        try {
            sb.append("&firstName=" + (request.getParameter("firstName") != null ? URLEncoder.encode(request.getParameter("firstName"), encoding) : ""));
        } catch (Exception e) {
        }


        return sb.toString();
    }
%>