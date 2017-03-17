<%@page import="hc.radar.app.controller.TimerViewFormBean" %>
<%@page import="org.apache.commons.lang.StringUtils" %>
<%@page import="hc.radar.app.controller.CpirsHelper" %>
<%
    request.setAttribute("selectedMenu", CpirsUIConstants.URL_TIMER_VIEW);
%>
<%@include file="includes/header.jsp" %>
<script type="text/javascript">
    function setFocus() {
        $("#firstLink").focus();
    }
    function limitAreaFieldText(targetField, maxSize) {
        if (targetField.value.length > maxSize) {
            targetField.value = targetField.value.substring(0, maxSize);
        }
    }
    $(document).ready(function () {
        var src = "${timerViewFormBean.caseId}";
        case_tombstone_static(src, "${contextPath}");
    });
</script>

<% request.removeAttribute("selectedMenu"); %>

<c:set var="authorized" value="0" scope="session"/>

<div class="content">
    <h1><spring:message code="timerForm.view" text="timerForm.view"/></h1>
    <c:if test="${not empty timerViewFormBean.locker}">
        <div class="deepyellowBG"><spring:message
                code="caseViewForm.caseLockedBy"/>&nbsp;${timerViewFormBean.locker}</div>
    </c:if>
    <c:if test="${(timerViewFormBean.user.id == currentUserId || isSuperUser) && (not empty timerViewFormBean.locker)}">
        <a href="<%= request.getContextPath()%>/app/timeredit_timerdetails.htm?caseId=${timerViewFormBean.caseId }&id=${timerViewFormBean.id}&action=unlockView"
           id="firstLink">
            <spring:message code="caseViewForm.unlockCase"/>
        </a>
    </c:if>
    <br/>

    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="timerForm.label.user" text="timerForm.label.user"/></td>
            <td class="frm-fld">${timerViewFormBean.user.userName}</td>
        </tr>
        <tr>
            <td class="frm-lbl"><spring:message code="timerForm.label.sent" text="timerForm.label.sent"/></td>
            <td class="frm-fld">
                <c:if test="${timerViewFormBean.sent == true}"> <spring:message code="timerForm.true"/> </c:if>
                <c:if test="${timerViewFormBean.sent == false}"> <spring:message code="timerForm.false"/> </c:if>
            </td>
        </tr>
        <c:if test="${timerViewFormBean.caseId != null}">
            <tr>
                <td class="frm-lbl"><spring:message code="caseViewForm.caseNo" text="caseViewForm.caseNo"/></td>
                <td class="frm-fld"><strong>${timerViewFormBean.caseNo }</strong></td>

            </tr>
            <tr>
                <td class="frm-lbl"></td>
                <td class="frm-fld">
                    <div id="tombstone_data"></div>
                </td>
            </tr>
        </c:if>
        <tr>
            <td class="frm-lbl"><spring:message code="timerForm.label.sendTime" text="timerForm.label.sendTime"/></td>
            <td class="frm-fld">${timerViewFormBean.strSendTime}</td>
        </tr>
        <tr>
            <td class="frm-lbl"><spring:message code="timerForm.label.content" text="timerForm.label.content"/></td>
            <td class="frm-fld">${timerViewFormBean.content}</td>
        </tr>
    </table>
    <div class="button-container alignCenter">
        <table width="100%">
            <tr>
                <td>
                    <c:choose>
                        <c:when test="${(timerViewFormBean.user.id == currentUserId) && empty timerViewFormBean.locker}">
                            <a href="<%= request.getContextPath()%>/app/timeredit_timerdetails.htm?${CpirsUIConstants.ID}=${timerViewFormBean.id}&amp;${CpirsUIConstants.ACTION}=${CpirsUIConstants.EDIT}&amp;fromCasePage=${timerViewFormBean.fromCasePage}"
                               id="firstLink" title="<spring:message code="timerForm.link.edit"/>"><spring:message
                                    code="timerForm.link.edit"/></a>
                        </c:when>
                        <c:otherwise>
                            <input type="submit" name="edit" id="edit"
                                   value="<spring:message code="timerForm.link.edit"/>" class="active"
                                   disabled="disabled"/>
                        </c:otherwise>
                    </c:choose>
                </td>
                <td>
                    <c:choose>
                        <c:when test="${(timerViewFormBean.user.id == currentUserId) && empty timerViewFormBean.locker}">
                            <a href="<%= request.getContextPath()%>/app/timerdelete.htm?${CpirsUIConstants.ID}=${timerViewFormBean.id}&amp;fromCasePage=${timerViewFormBean.fromCasePage}"
                               title="<spring:message code="timerForm.link.delete"/>"><spring:message
                                    code="timerForm.link.delete"/></a>
                        </c:when>
                        <c:otherwise>
                            <input type="submit" name="delete" id="delete"
                                   value="<spring:message code="timerForm.link.delete"/>" class="active"
                                   disabled="disabled"/>
                        </c:otherwise>
                    </c:choose>
                </td>
                <td>
                    <input type="hidden" name="id" id="id" value="${timerViewFormBean.id}">
                    <input type="button" name="cancel" id="cancel" onclick="javascript:history.go(-1)"
                           value="<spring:message code="formButton.back"/>"
                           title="<spring:message code="formButton.back"/>"/>

                </td>

            </tr>
        </table>
    </div>
</div>
<%@include file="includes/footer.jsp" %>