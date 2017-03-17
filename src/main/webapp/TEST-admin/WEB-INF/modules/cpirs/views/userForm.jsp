<%--
    Document   : userForm
    Author     : Deepak Dutt, Diane Beauvais
--%>
<%
    request.setAttribute("selectedMenu", "user.htm?action=new");
    String slocale = RequestContextUtils.getLocale(request).toString();
%>
<%@include file="includes/header.jsp" %>
<script type="text/javascript">
	var warningPopUp = '0';
	var updateAccountConstant = "${CpirsUIConstants.UPDATE}";
    function setFocus() {
        $("#userName").focus();
    }
    function togglePasswordEdit(element) {
        var password = document.getElementById('password');
        var confirmPassword = document.getElementById('confirmPassword');
        if (element.checked) {
            password.disabled = false;
            confirmPassword.disabled = false;
        } else {
            password.disabled = true;
            confirmPassword.disabled = true;
        }
    }
    function toUpperCase(element) {
        var userNameObj = document.getElementById('userName');
        if (userNameObj) {
            userNameObj.value = userNameObj.value.toUpperCase();
        }
    }
    function limitText(limitField, limitNum) {
        if (limitField.value.length > limitNum) {
            limitField.value = limitField.value.substring(0, limitNum);
        }
    }

    $(document).ready(function () {
		var formAction = "${action}";
		if (formAction == updateAccountConstant) {
	    	$('#selectedProgramIds').on('mouseenter focus', function(event) {
	    		var myLocale = '<%= slocale%>';
	    		if (warningPopUp == '0'){
	    			if (myLocale == 'en'){
	    	    		alert("Warning: Changing the Programme selection will clear any associated selections in the Group drop down list below");				
	    			} else {
	    				alert("Avertissement :  Une modification de la sélection Programme efface toutes les sélections associées dans la liste déroulante pour Groupe présentée ci-dessous");
	    			}
	    			warningPopUp = '1';
	    		}
	    		$(this).off(event);
	    	})			
		}

        $('#selectedProgramIds').change(function () {
            var selectedValue = $('#selectedProgramIds').val();
            var dropDown = $('#groupIds').get(0);
            var servletUrl = '<%= request.getContextPath()%>/UserProgrammeGroupServlet?language=<%= slocale%>&programme=' + selectedValue;

            $.ajax({
                url: servletUrl,
                async: false,
                dataType: 'json',
                success: function (options) {
                    dropDown.length = 0;
                    $.each(options, function (key, value) {
                        var option = document.createElement("option");
                        option.value = key;
                        option.text = value;
                        dropDown.add(option, null);
                    });

                }
            });
        });

    });   
</script>


<%
    request.removeAttribute("selectedMenu");
%>
<c:set var="search"><%=request.getParameter("search")%>
</c:set>
<c:set var="languageSuffixPropertyName">${((isLocaleFrench)?'Fr':'En')}</c:set>
<c:set var="passwordExpireDate"><spring:message code="userForm.passwordExpiryDate"/></c:set>

<div class="content">
    <div id="userForm">
        <h1><c:if test="${action == CpirsUIConstants.SAVE}">
            <spring:message code="userForm.formHeader.new"/>
        </c:if><c:if test="${action == CpirsUIConstants.UPDATE}">
            <spring:message code="userForm.formHeader.edit"/>
        </c:if></h1>
        <form:form title="User Form" action="user.htm" modelAttribute="userFormBean">
        <div><form:hidden path="id"/></div>
        <table border="0" cellpadding="0" cellspacing="0" class="form-table">
            <span><spring:message code="general.form.mandatory.field" text="general.form.mandatory.field"/></span>
            </br>
            <tr>
                <td colspan="2">
                    <div class="help-text">
                        <spring:message code="userForm.helpText.userName"/>
                        <c:if test="${action == CpirsUIConstants.UPDATE}">
                            <br/><spring:message code="userForm.helpText.userName.change"/>
                        </c:if>

                    </div>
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
                    <form:input path="userName" tabindex="1"
                                readonly="${action == CpirsUIConstants.SAVE || userFormBean.superUser ? '' : 'true'}"
                                id="userName" onblur="toUpperCase();" maxlength="30" style="width: 30em;"/>
                </td>
            </tr>

            <c:if test="${action == CpirsUIConstants.SAVE}">
                <tr>
                    <td colspan="2">
                        <div class="help-text"><spring:message
                                code="userForm.helpText.password"/></div>
                    </td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="error">
                            <form:errors path="password"/></div>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <span class="required"/>
                        <spring:message code="userForm.password"/>
                    </td>
                    <td class="frm-fld"><form:password path="password"
                                                       tabindex="2" id="password" maxlength="18"
                                                       autocomplete="off"/></td>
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
                    <td class="frm-fld">
                        <form:password path="confirmPassword" tabindex="3"
                                       id="confirmPassword" maxlength="18" autocomplete="off"/>
                    </td>
                </tr>

            </c:if>
            <c:if test="${action == CpirsUIConstants.UPDATE}">
                <c:set var="passwordDisabled"
                       value='<%=request.getParameter("resetPassword") == null ? "true" : ""%>'/>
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
                    <td class="frm-fld">
                        <form:password path="password" disabled="${passwordDisabled}" id="password"/>
                        <input class="checkbox" type="checkbox" name="resetPassword"
                               id="resetPassword" onclick="togglePasswordEdit(this);"
                                <%=request.getParameter("resetPassword") != null ? "checked" : ""%> />
                        <label for="resetPassword"><spring:message code="userForm.resetPassword"/></label>
                    </td>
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
                                                       tabindex="3" disabled="${passwordDisabled}"
                                                       id="confirmPassword"/></td>
                </tr>


            </c:if>
            <tr>
                <td colspan="2" align="center">
                    <div class="help-text"><spring:message
                            code="userForm.helpText.dateFormat"/></div>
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
                                                tabindex="4" cssClass="datePickerPlaceholderClass"/></td>
            </tr>

            <tr>
                <td colspan="2">
                    <div class="help-text"><spring:message
                            code="userForm.helpText.lastName"/></div>
                </td>
            </tr>
            <tr>
                <td></td>
                <td>
                    <div class="error"><form:errors path="lastName"/></div>
                </td>
            </tr>

            <tr>
                <td class="frm-lbl">
                    <span class="required"/>
                    <spring:message code="userForm.lastName"/>
                </td>
                <td class="frm-fld"><form:input path="lastName" tabindex="4" maxlength="40" style="width: 30em;"/></td>
            </tr>

            <tr>
                <td colspan="2">
                    <div class="help-text"><spring:message
                            code="userForm.helpText.firstName"/></div>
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
                <td class="frm-fld"><form:input path="firstName" tabindex="5" maxlength="40" style="width: 30em;"/></td>
            </tr>

            <tr>
                <td colspan="2">
                    <div class="help-text"><spring:message
                            code="userForm.helpText.email"/></div>
                </td>
            </tr>
            <tr>
                <td></td>
                <td>
                    <div class="error"><form:errors path="email"/></div>
                </td>
            </tr>
            <tr>
                <td class="frm-lbl">
                    <span class="required"/>
                    <spring:message code="userForm.email"/>
                </td>
                <td class="frm-fld"><form:input path="email" tabindex="7" maxlength="60" style="width: 30em;"/><c:if
                        test="${action == CpirsUIConstants.SAVE || command.superUser }">
                    <input class="checkbox" type="checkbox" name="sendMail" tabindex="8"
                           id="sendMail"
                            <%=request.getParameter("sendMail") != null ? "checked"
                                    : ""%> />
                    <label for="sendMail"><spring:message
                            code="userForm.sendMailToUser"/></label>
                </c:if></td>
            </tr>

            <tr>
                <td class="frm-lbl"><spring:message code="userForm.language"/></td>
                <td class="frm-fld"><form:select path="language" tabindex="9"
                                                 items="${userFormBean.languageMap}" cssClass="medium-select"/></td>
            </tr>
            <tr>
                <td class="frm-lbl"></td>
                <td class="frm-fld">
                    <hr/>
                </td>
            </tr>

            <tr>
                <td colspan="2">
                    <div class="help-text"><spring:message code="userForm.helpText.userGroup"/><br/>
                    <span class="bg-warning"><spring:message code="userForm.warning.programme"/></span></div>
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
                    <span class="required"></span>
                    <spring:message code="userForm.program"/>
                </td>
                <td class="frm-fld">
                    <form:select path="selectedProgramIds" style="width: 30em;" tabindex="10">
                        <form:options items="${userFormBean.userProgrammeMap}"/>
                    </form:select>
                </td>
            </tr>
            <tr>
                <td colspan="2">
                    <div class="help-text"><spring:message
                            code="userForm.helpText.userGroup"/></div>
                </td>
            </tr>
            <tr>
                <td class="frm-lbl"><spring:message code="userForm.group"/></td>
                <td class="frm-fld">
                    <form:select path="groupIds" style="width: 30em;">
                        <form:options items="${userFormBean.groupMap}"/>
                    </form:select>

                </td>
            </tr>

            <tr>
                <td class="frm-lbl"><spring:message
                        code="userForm.accountStatus"/></td>
                <td class="frm-fld"><form:select path="accountStatus"
                                                 tabindex="12" items="${userFormBean.userStatusMap}" cssClass="medium-select"/></td>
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
                                                   tabindex="13" cols="53" cssStyle="height:50px"
                                                   onKeyDown="limitText(this,255);"
                                                   onKeyUp="limitText(this,255);"/></td>
            </tr>


            <tr>
                <td class="frm-lbl">
                    <span class="required"/>
                    <spring:message code="userForm.role"/>
                </td>
                <td class="frm-fld"><c:forEach items="${lookupRole}" var="role">
                    <div><input class="radio" type="radio" tabindex="14"
                                name="roleIds" value="${role.value}" <c:forEach items="${userFormBean.roles}"
                                                                                var="selectedRole">${selectedRole.id == role.value ? "checked" : ""}

                    </c:forEach>/> <c:choose>

                        <c:when test="${isLocaleFrench}">
                            ${role.nameFr}
                        </c:when>
                        <c:otherwise>
                            ${role.nameEn}
                        </c:otherwise>
                    </c:choose>
                    </div>
                </c:forEach></td>
            </tr>
            <tr>
                <td></td>
                <td>
                    <div class="error"><form:errors path="roles"/></div>
                </td>
            </tr>
            <tr>
                <td><input type="hidden" name="${CpirsUIConstants.ACTION}"
                           value="${action}"/> <input type="hidden"
                                                      name="${CpirsUIConstants.SEARCH_PARAMS}" value="${searchParams}"/>
                    <!--<c:set var="cancelURLParam">
				<c:choose>
					<c:when test="${not empty searchKey}">
                         ${contextPath}/${CpirsUIConstants.URL_USER_VIEW}&amp;${CpirsUIConstants.ID}=${userFormBean.id}&amp;${CpirsUIConstants.SEARCH}=${CpirsUIConstants.SEARCH_RESULT}&amp;${CpirsUIConstants.SEARCH_KEY}=${searchKey}
                    </c:when>
					<c:otherwise>
                         ${contextPath}
                    </c:otherwise>
				</c:choose>
			</c:set>-->
                </td>
            </tr>
            <tr>
                <td colspan="2" class="alignCenter">
                    <div class="button-container">
                        <table>
                            <tr>
                                <c:if test="${action == CpirsUIConstants.UPDATE}">
                                    <spring:message code="caseEdit.form.prompt.edit" text="caseEdit.form.prompt.edit"/></span>
                                </c:if>
                                <c:if test="${action == CpirsUIConstants.SAVE}">
                                    <spring:message code="userForm.form.prompt.add" text="userForm.form.prompt.add"/></span>
                                </c:if>
                            </tr>
                            <br/>
                            <tr>
                                <td>
                                    <div><a href="${cancelURLParam}" tabindex="15"
                                            title="<spring:message	code="formButton.no" />"><spring:message
                                            code="formButton.no"/></a></div>
                                </td>
                                <td>
                                    <div><input type="submit" name="save" tabindex="16"
                                                title="<spring:message code="formButton.yes"/>"
                                                value="<spring:message code="formButton.yes"/>"/></div>
                                </td>
                                <td>
                                    <div><input type="reset" name="clear" tabindex="17"
                                                title="<spring:message code="formButton.clear"/>"
                                                value="<spring:message code="formButton.clear"/>"/></div>
                                </td>
                            </tr>
                        </table>
                    </div>
                </td>
            </tr>
        </table>

    </div>
    </form:form></div>
</div>
<%@include file="includes/footer.jsp" %>

