<%@include file="includes/header.jsp" %>
<%@ page import="hc.radar.app.controller.CpirsUIConstants" %>
<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#sendTime").focus();
    }
    function limitAreaFieldText(targetField, maxSize) {
        if (targetField.value.length > maxSize) {
            targetField.value = targetField.value.substring(0, maxSize);
        }
    }
    $(document).ready(function () {

        var src = "${timerDetailsFormBean.caseId}";
        case_tombstone_toggle(src, "${contextPath}");

    });
</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="timerEdit_timerDetailsForm">

        <c:if test="${timerDetailsFormBean.newTimer==true}">
            <h1><spring:message code="timerForm.addTimer.title" text="timerForm.addTimer.title"/></h1>
        </c:if>
        <c:if test="${timerDetailsFormBean.newTimer!=true}">
            <h1><spring:message code="timerForm.details.title" text="timerForm.details.title"/></h1>
            <c:if test="${not empty timerDetailsFormBean.locker}">
                <div class="deepyellowBG"><spring:message
                        code="caseViewForm.caseLockedBy"/>&nbsp;${timerDetailsFormBean.locker}</div>
            </c:if>
            <c:if test="${(timerViewFormBean.user.id == currentUserId || isSuperUser) && (not empty timerDetailsFormBean.locker)}">
                <a href="<%= request.getContextPath()%>/app/timeredit_timerdetails.htm?caseId=${timerDetailsFormBean.caseId }&id=${timerDetailsFormBean.id}&action=unlockView"
                   id="firstLink">
                    <spring:message code="caseViewForm.unlockCase"/>
                </a>
            </c:if>
        </c:if>

        <form:form action="${contextPath}/app/timeredit_timerdetails.htm"
                   modelAttribute="timerDetailsFormBean"
                   name="frm"
                   method="post"
                   onsubmit="return validate();">

            <span><spring:message code="general.form.mandatory.field" text="general.form.mandatory.field"/></span>
            </br>
            <span><spring:message code="general.form.date.format" text="general.form.date.format"/></span>

            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <form:input path="userName" id="userName" type="hidden"/>
            <form:input path="sent" id="sent" type="hidden"/>

            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${timerDetailsFormBean.prompt}</strong></form:label>
            </p>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl2"><spring:message code="timerForm.label.user" text="timerForm.label.user"/></td>
                    <td class="frm-fld2">${timerDetailsFormBean.userName}</td>
                </tr>
                <tr>
                    <td class="frm-lbl2"><spring:message code="timerForm.label.sent" text="timerForm.label.sent"/></td>
                    <td class="frm-fld2">
                        <c:if test="${timerDetailsFormBean.sent == true}"> <spring:message code="timerForm.true"/>
                        </c:if>
                        <c:if test="${timerDetailsFormBean.sent == false}"> <spring:message code="timerForm.false"/>
                        </c:if>
                    </td>
                </tr>
                <c:if test="${timerDetailsFormBean.caseId != null && timerDetailsFormBean.caseId.length() != 0}">
                    <tr>
                        <td class="frm-lbl2"><spring:message code="caseViewForm.caseNo"
                                                             text="caseViewForm.caseNo"/></td>
                        <td class="frm-fld">
                            <strong>${timerDetailsFormBean.caseNo }</strong>
            		<span class="button-container">
		            <input type="button" value="<spring:message code="formButton.detail" text="formButton.detail"/>"
                           id="tombstone_btn"/>
		            </span>
                        </td>
                    </tr>
                    <tr>
                        <td class="frm-lbl2"></td>
                        <td class="frm-fld2">
                            <div id="tombstone_data"></div>
                        </td>
                    </tr>
                </c:if>
                <tr>
                    <td class="frm-lbl2">
                        <span class="required"></span>
                        <spring:message code="timerForm.label.sendTime" text="timerForm.label.sendTime"/>
                    </td>
                    <td class="frm-fld">
                        <input type="text" path="sendTime" id="sendTime" name="sendTime" maxlength="1000" class="datePickerPlaceholderClass"
                               value="${timerDetailsFormBean.strSendTime}"/>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl2">
                        <span class="required"></span>
                        <spring:message code="timerForm.label.content" text="timerForm.label.content"/>
                    </td>
                    <td class="frm-fld2">
                        <form:textarea path="content" id="content" rows="20" cols="70"
                                       onkeyup="limitAreaFieldText(this,2000);"/>
                    </td>
                </tr>
            </table>
            <br/>

            <div class="button-container alignCenter">
                <table width="100%">
                    <tr>
                        <td align="center">
                            <c:if test="${timerDetailsFormBean.newTimer==true}">
                                <span class="caseEditPrompt"><spring:message code="timerForm.prompt.addTimer"
                                                                             text="timerForm.prompt.addTimer"/></span>
                            </c:if>
                            <c:if test="${timerDetailsFormBean.newTimer!=true}">
                                <span class="caseEditPrompt"><spring:message code="caseEdit.form.prompt.edit"
                                                                             text="caseEdit.form.prompt.edit"/></span>
                            </c:if>

                            <br/><br/>
                        </td>
                    </tr>
                </table>
                <table width="100%">

                    <tr>
                        <td>
                            <input type="submit" name="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no" />"/>
                        </td>
                        <td>
                            <input type="hidden" name="id" id="id" value="${timerDetailsFormBean.id}">
                            <input type="hidden" name="caseId" id="caseId" value="${timerDetailsFormBean.caseId}">
                            <c:set var="disableBtn" value="class='active' disabled='disabled'"/>

                            <c:choose>
                                <c:when test="${ (timerDetailsFormBean.newTimer == true) && (empty timerDeleteFormBean.locker) }">
                                    <c:set var="disableBtn" value=""/>
                                </c:when>
                                <c:otherwise>
                                    <c:if test="${ (timerDetailsFormBean.user.id == currentUserId) && empty timerDeleteFormBean.locker}">
                                        <c:set var="disableBtn" value=""/>
                                    </c:if>
                                </c:otherwise>
                            </c:choose>

                            <input type="submit" name="save"
                                   value="<spring:message code="formButton.yes" text="formButton.yes" />" ${disableBtn}/>
                        </td>

                    </tr>
                </table>
            </div>


        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>