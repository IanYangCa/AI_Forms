<%@page import="hc.radar.app.controller.TimerDeleteFormBean" %>
<%@page import="org.apache.commons.lang.StringUtils" %>
<%@page import="hc.radar.app.controller.CpirsHelper" %>
<%
    request.setAttribute("selectedMenu", CpirsUIConstants.URL_TIMER_DELETE);
%>
<%@include file="includes/header.jsp" %>
<script type="text/javascript">
    function setFocus() {
        $("#cancel").focus();
    }
    function limitAreaFieldText(targetField, maxSize) {
        if (targetField.value.length > maxSize) {
            targetField.value = targetField.value.substring(0, maxSize);
        }
    }

    $(document).ready(function () {
        var src = "${timerDeleteFormBean.caseId}";
        case_tombstone_toggle(src, "${contextPath}");

    });
</script>

<% request.removeAttribute("selectedMenu"); %>

<c:set var="authorized" value="0" scope="session"/>

<div class="content">
    <h1><spring:message code="timerForm.deleteTimer" text="timerForm.deleteTimer"/></h1>
    <c:if test="${not empty timerDeleteFormBean.locker}">
        <div class="deepyellowBG"><spring:message
                code="caseViewForm.caseLockedBy"/>&nbsp;${timerDeleteFormBean.locker}</div>
    </c:if>
    <c:if test="${(timerDeleteFormBean.user.id == currentUserId || isSuperUser) && (not empty timerDeleteFormBean.locker)}">
        <a href="<%= request.getContextPath()%>/app/timerdelete.htm?caseId=${timerDeleteFormBean.caseId }&id=${timerDeleteFormBean.id}&action=unlockDelete">
            <spring:message code="caseViewForm.unlockCase"/>
        </a>
    </c:if>
    <br/>

    <table class="form-table">
        <tr>
            <td class="frm-lbl2"><spring:message code="timerForm.label.user" text="timerForm.label.user"/></td>
            <td class="frm-fld2">${timerDeleteFormBean.user.userName}</td>
        </tr>
        <tr>
            <td class="frm-lbl2"><spring:message code="timerForm.label.sent" text="timerForm.label.sent"/></td>
            <td class="frm-fld2">
                <c:if test="${timerDeleteFormBean.sent == true}"> <spring:message code="timerForm.true"/> </c:if>
                <c:if test="${timerDeleteFormBean.sent == false}"> <spring:message code="timerForm.false"/> </c:if>
            </td>
        </tr>
        <c:if test="${timerDeleteFormBean.caseId != null}">
            <tr>
                <td class="frm-lbl2"><spring:message code="caseViewForm.caseNo" text="caseViewForm.caseNo"/></td>
                <td class="frm-fld">
                    <strong>${timerDeleteFormBean.caseNo}</strong>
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
            <td class="frm-lbl2"><spring:message code="timerForm.label.sendTime" text="timerForm.label.sendTime"/></td>
            <td class="frm-fld2">${timerDeleteFormBean.strSendTime}</td>
        </tr>
        <tr>
            <td class="frm-lbl2"><spring:message code="timerForm.label.content" text="timerForm.label.content"/></td>
            <td class="frm-fld">${timerDeleteFormBean.content}</td>
        </tr>
    </table>
    <div class="button-container alignCenter">
        <table width="100%">
            <tr>
                <td align="center">
                    <span class="caseEditPrompt"><spring:message code="timerForm.prompt.deleteTimer"
                                                                 text="timerForm.prompt.deleteTimer"/></span>
                    <br/><br/>
                </td>
            </tr>

        </table>

        <table width="100%">
            <tr>
                <td>
                    <div class="button-container alignCenter">
                        <form action="<%= request.getContextPath()%>/app/timerdelete.htm" method="post">
                            <input type="hidden" name="id" id="id" value="${timerDeleteFormBean.id}">
                            <input type="submit" name="cancel" id="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no" />"/>
                        </form>
                    </div>
                </td>
                <td>
                    <div class="button-container alignCenter">
                        <form action="<%= request.getContextPath()%>/app/timerdelete.htm" method="post">
                            <input type="hidden" name="id" id="id" value="${timerDeleteFormBean.id}">
                            <c:set var="disableBtn" value="class='active' disabled='disabled'"/>
                            <c:if test="${(timerDeleteFormBean.user.id == currentUserId) && empty timerDeleteFormBean.locker}">
                                <c:set var="disableBtn" value=""/>
                            </c:if>
                            <input type="submit" name="save" id="save"
                                   value="<spring:message code="formButton.yes" text="formButton.yes" />" ${disableBtn}/>
                        </form>
                    </div>
                </td>

            </tr>
        </table>
    </div>


</div>
<%@include file="includes/footer.jsp" %>