<%@ page import="hc.radar.domain.online.users.User" %>
<%@ page import="hc.radar.app.controller.CpirsHelper" %>
<%@ page import="hc.radar.app.service.CpirsServiceConstants" %>
<%@ page import="hc.radar.domain.online.note.Note" %>
<%@ page import="hc.radar.domain.online.lookup.Role" %>
<%@ page import="hc.radar.domain.online.task.BringForward" %>

<table class="form-table">

    <tr>
        <td class="display-table-container width100">
            <display:table
                    name="partialListTimer.list" sort="external" defaultsort="1"
                    pagesize="10000" partialList="true"
                    size="partialListTimer.totalSizeIntegerValue" id="timer">

                <%@include file="includes/displayTagLanguageSelection.jsp" %>

                <display:setProperty name="basic.msg.empty_list">
                    <div class="empty-list">
                        <spring:message code="help.timerList.empty"/>
                    </div>
                </display:setProperty>

                <display:setProperty name="paging.banner.item_name">
                    <spring:message code="item.timer"/>
                </display:setProperty>

                <display:setProperty name="paging.banner.items_name">
                    <spring:message code="item.timers"/>
                </display:setProperty>

                <display:setProperty name="paging.banner.page.selected">&nbsp;</display:setProperty>

                <display:column sortable="true"
                                titleKey="timerForm.sendTime"
                                decorator="hc.radar.app.util.ShortDateWrapper">
                    <a
                            href="<%= request.getContextPath()%>/app/timerview.htm?${CpirsUIConstants.ID}=${timer.id}&amp;fromCasePage=true&amp;${CpirsUIConstants.ACTION}=${CpirsUIConstants.VIEW}">
                            ${timer.sendTime}
                    </a>
                </display:column>
                <%
                    User currentUser = CpirsHelper.getLoggedInUser();
                    Role role = (Role) currentUser.getRoles().get(0);
                    String roleId = role.getRoleId();
                    if (roleId.equals(CpirsServiceConstants.ROLE_ID_SU)) {
                %>
                <display:column property="user.userName" sortable="true"
                                titleKey="caseViewForm.notes.creationUser"></display:column>
                <%
                    }
                %>
                <display:column property="content" sortable="false"
                                titleKey="timerForm.content"
                                decorator="hc.radar.app.util.ShortTextWrapper"></display:column>
                <display:column sortable="true" titleKey="timerForm.sent">
                    <c:if test="${timer.sent==false}">
                        <spring:message code="timerForm.false"/>
                    </c:if>
                    <c:if test="${timer.sent==true}">
                        <spring:message code="timerForm.true"/>
                    </c:if>
                </display:column>
            </display:table></td>
    </tr>
    <tr>
        <td class="alignRight">
            <div class="button-container">
                <form
                        action="<%= request.getContextPath()%>/app/timeredit_timerdetails.htm?caseId=${caseViewFormBean.id}&amp;fromCasePage=true"
                        method="post">
                    <input type="hidden" name="caseId" id="caseId"
                           value="${caseViewFormBean.id}"> <input type="submit"
                                                                  name="new"
                                                                  value="<spring:message code="formButton.add" text="formButton.add" />"
                ${disabled} />
                </form>
            </div>
        </td>
    </tr>
</table>