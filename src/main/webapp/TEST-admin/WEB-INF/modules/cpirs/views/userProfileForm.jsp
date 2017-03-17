<%@ page import="hc.radar.app.controller.CpirsHelper" %>
<%@ page import="hc.radar.app.controller.UserFormBean" %>
<%@ page import="hc.radar.app.service.CpirsServiceConstants" %>
<%@ taglib prefix="sec" uri="http://www.springframework.org/security/tags" %>
<script type="text/javascript">
    function setFocus() {
        document.getElementById('userName').focus();
    }
    function togglePasswordEdit(element) {
        var password = document.getElementById('password');
        var confirmPassword = document.getElementById('confirmPassword');
        if (element.checked) {
            password.disabled = false;
            confirmPassword.disabled = false;
            document.getElementById('lastName').focus();
        } else {
            password.disabled = true;
            confirmPassword.disabled = true;
            document.getElementById('password').focus();
        }
    }

</script>
<%
    request.setAttribute("selectedMenu", "/app/userprofile.htm");
%>
<%@include file="includes/header.jsp" %>
<% request.removeAttribute("selectedMenu"); %>
<c:set var="passwordExpireDate"><spring:message code="userForm.passwordExpiryDate"/></c:set>
<div class="content">
    <div id="userForm">
        <h1><spring:message code="userForm.formHeader.edit"/></h1>
        <form:form action="${contextPath}${CpirsUIConstants.URL_USER_PROFILE}" modelAttribute="userFormBean">
            <table class="form-table">
                <span><spring:message code="general.form.mandatory.field" text="general.form.mandatory.field"/></span>
                </br>
                <tr>
                    <td colspan="2">
                        <div class="help-text"><spring:message code="userForm.helpText.userName"/><br/>
                            <spring:message code="userForm.helpText.userName.change"/></div>
                    </td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="error"><form:errors path="userName"/></div>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <span class="required"/>
                        <spring:message code="userForm.userId"/>
                    </td>
                    <td class="frm-fld">
                        <form:input path="userName"
                                    id="userName" maxlength="30" style="width: 30em;" tabindex="1"/>
                    </td>
                </tr>

                <c:set var="passwordDisabled"
                       value='<%=request.getParameter("resetPassword") == null ? "true" : ""%>'/>
                <tr>
                    <td colspan="2">
                        <div class="help-text"><spring:message
                                code="userForm.helpText.password"/></div>
                    </td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="error"><form:errors path="password"/></div>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <span class="required"/>
                        <spring:message code="userForm.password"/>
                    </td>
                    <td class="frm-fld"><form:password tabindex="2" path="password"
                                                       disabled="${passwordDisabled}" id="password" maxlength="18"
                                                       autocomplete="off"/> <input
                            class="checkbox" type="checkbox" name="resetPassword" tabindex="2"
                            id="resetPassword" onclick="togglePasswordEdit(this);"
                            <%=request.getParameter("resetPassword") != null ? "checked" : "" %> /><label
                            for="resetPassword"><spring:message
                            code="userForm.resetPassword"/></label></td>
                </tr>

                <tr>
                    <td colspan="2">
                        <div class="help-text"><spring:message
                                code="userForm.helpText.confirmPassword"/></div>
                    </td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="error"><form:errors path="confirmPassword"/></div>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <span class="required"/>
                        <spring:message code="userForm.confirmPassword"/>
                    </td>

                    <td class="frm-fld"><form:password path="confirmPassword"
                                                       tabindex="3" disabled="${passwordDisabled}" id="confirmPassword"
                                                       maxlength="18" autocomplete="off"/></td>
                </tr>
                <sec:authorize ifAnyGranted="<%=CpirsServiceConstants.ROLE_ID_SU%>">
                    <tr>
                        <td colspan="2">
                            <div class="help-text"><spring:message code="userForm.helpText.dateFormat"/></div>
                        </td>
                    </tr>
                    <tr>
                        <td></td>
                        <td>
                            <div class="error"><form:errors path="passwordExpireDate"/></div>
                        </td>
                    </tr>
                    <tr>
                        <td class="frm-lbl">
                            <span class="required"/>
                            <spring:message code="userForm.passwordExpiryDate"/>
                        </td>
                        <td class="frm-fld"><form:input path="passwordExpireDate"
                                                        tabindex="3" cssClass="datePickerPlaceholderClass"/></td>
                    </tr>
                </sec:authorize>
                <sec:authorize ifNotGranted="<%=CpirsServiceConstants.ROLE_ID_SU%>">
                    <tr>
                        <td class="frm-lbl"><spring:message code="userForm.passwordExpiryDate"/></td>
                        <td class="frm-fld"><fmt:formatDate value="${userFormBean.passwordExpireDate}"
                                                            pattern="${CpirsUIConstants.DATE_FORMAT}"/></td>
                    </tr>
                </sec:authorize>

                <tr>
                    <td colspan="2">
                        <div class="help-text"><spring:message code="userForm.helpText.lastName"/></div>
                    </td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="error"><form:errors path="lastName"/></div>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"><span class="required"/><spring:message code="userForm.lastName"/></td>
                    <td class="frm-fld"><form:input path="lastName" tabindex="4" maxlength="40"
                                                    style="width: 30em;"/></td>
                </tr>


                <tr>
                    <td colspan="2">
                        <div class="help-text"><spring:message code="userForm.helpText.firstName"/></div>
                    </td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="error"><form:errors path="firstName"/></div>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"><span class="required"/><spring:message code="userForm.firstName"/></td>
                    <td class="frm-fld"><form:input path="firstName" tabindex="5" maxlength="40"
                                                    style="width: 30em;"/></td>
                </tr>

                <tr>
                    <td colspan="2">
                        <div class="help-text"><spring:message code="userForm.helpText.email"/></div>
                    </td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="error"><form:errors path="email"/></div>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"><span class="required"/><spring:message code="userForm.email"/></td>
                    <td class="frm-fld"><form:input path="email" tabindex="6" maxlength="60" style="width: 30em;"/></td>
                </tr>


                <tr>
                    <td class="frm-lbl"><spring:message code="userForm.language"/></td>
                    <td class="frm-fld"><form:select path="language" tabindex="7" items="${userFormBean.languageMap}"
                                                     cssClass="medium-select"/></td>
                </tr>


                <sec:authorize ifAnyGranted="<%=CpirsServiceConstants.ROLE_ID_SU%>">
                    <tr>
                        <td class="frm-lbl"></td>
                        <td class="frm-fld">
                            <hr/>
                        </td>
                    </tr>
                    <tr>
                        <td colspan="2">
                            <div class="help-text"><spring:message code="userForm.helpText.userGroup"/></div>
                        </td>
                    </tr>
                    <tr>
                        <td></td>
                        <td>
                            <div class="error"><form:errors path="programIDs"/></div>
                        </td>
                    </tr>
                    <tr>
                        <td class="frm-lbl">
                            <span class="required"/><spring:message code="userForm.program"/></td>
                        <td class="frm-fld">
                            <form:select path="selectedProgramIds" style="width: 30em;" tabindex="8">
                                <form:options items="${UserProgramsMap}"/>
                            </form:select>
                        </td>
                    </tr>

                    <tr>
                        <td class="frm-lbl"><spring:message code="userForm.group"/></td>
                        <td class="frm-fld">
                            <select name="groupIDs" tabindex="9" style="width: 30em;" style="select-group"
                                    multiple="multiple" size="3">
                                <option value=""><spring:message code="formField.option.selectValue"/></option>
                                <c:forEach items="${lookupGroup}" var="group">
                                    <option value="${group.value}"
                                            <c:forEach items="${userFormBean.groups}" var="selectedGroup">
                                                <c:if test="${selectedGroup.nameE == group.nameEn}">selected="selected"</c:if>
                                            </c:forEach> >
                                        <c:if test="${isLocaleFrench}">${group.nameFr}</c:if>
                                        <c:if test="${!isLocaleFrench}">${group.nameEn}</c:if>
                                    </option>
                                </c:forEach>
                            </select>
                        </td>
                    </tr>

                    <tr>
                        <td class="frm-lbl"><spring:message
                                code="userForm.accountStatus"/></td>
                        <td class="frm-fld"><form:select path="accountStatus"
                                                         tabindex="10" items="${mapUserStatus}"
                                                         cssClass="medium-select"/></td>
                    </tr>
                    <tr>
                        <td colspan="2">
                            <div class="help-text"><spring:message
                                    code="userForm.helpText.accountStatusRational"/></div>
                        </td>
                    </tr>
                    <tr>
                        <td></td>
                        <td>
                            <div class="error"><form:errors path="accountStatusRational"/></div>
                        </td>
                    </tr>
                    <tr>
                        <td class="frm-lbl"><spring:message
                                code="userForm.accountStatusRational"/></td>
                        <td class="frm-fld"><form:textarea path="accountStatusRational"
                                                           tabindex="11" cols="53" cssStyle="height:50px"
                                                           maxlength="255"/></td>
                    </tr>


                    <tr>
                        <td></td>
                        <td>
                            <div class="error"><form:errors path="roles"/></div>
                        </td>
                    </tr>
                    <tr>
                        <td class="frm-lbl">
                            <span class="required"/>
                            <spring:message code="userForm.role"/>
                            </span>
                        </td>
                        <td class="frm-fld">
                            <c:forEach items="${lookupRole}" var="role">
                                <div>
                                    <input class="radio" type="radio" tabindex="12"
                                           name="roleIds" value="${role.value}" id="${role.value}"
                                    <c:forEach items="${userFormBean.roles}"
                                               var="selectedRole">${selectedRole.id == role.value ? "checked" : ""}
                                    </c:forEach>>
                                    <label for="${role.value}">
                                        <c:choose>

                                            <c:when test="${isLocaleFrench}">
                                                ${role.nameFr}
                                            </c:when>
                                            <c:otherwise>
                                                ${role.nameEn}
                                            </c:otherwise>
                                        </c:choose> </label>
                                </div>
                            </c:forEach>
                        </td>
                    </tr>

                </sec:authorize>
                <sec:authorize ifNotGranted="<%=CpirsServiceConstants.ROLE_ID_SU%>">
                    <tr>
                        <td></td>
                        <td>
                            <div class="error"><form:errors path="programIDs"/></div>
                        </td>
                    </tr>

                    <tr>
                        <td class="frm-lbl"><span class="required"></span>
                            <spring:message code="userForm.program"/></td>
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
                        <td></td>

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
                </sec:authorize>
                <tr>
                    <td colspan="2" class="alignCenter">
                        <div class="button-container">
                            <input type="hidden" name="${CpirsUIConstants.ACTION}" value="${action}"/>
                            <table>
                                <tr>
                                        <spring:message code="caseEdit.form.prompt.edit"
                                                        text="caseEdit.form.prompt.edit"/></span>
                                    <br/><br/>
                                </tr>
                                <tr>
                                    <td>
                                        <div>
                                            <a href="<%= request.getContextPath() %>${CpirsUIConstants.URL_USER_PROFILE}"
                                               tabindex="13"
                                               title="<spring:message code="formButton.no"/>"><spring:message
                                                    code="formButton.no"/></a></div>
                                    </td>
                                    <td>
                                        <div><input type="submit" name="save" tabindex="14"
                                                    title="<spring:message code="formButton.yes"/>"
                                                    value="<spring:message code="formButton.yes"/>"/></div>
                                    </td>
                                    <td>
                                        <div><input type="reset" name="clear" tabindex="15"
                                                    title="<spring:message code="formButton.clear"/>"
                                                    value="<spring:message code="formButton.clear"/>"/></div>
                                    </td>
                                </tr>
                            </table>
                        </div>
                    </td>
                </tr>
            </table>
        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>
