<%@ page import="hc.radar.domain.online.users.User" %>
<%@ page import="hc.radar.app.controller.CpirsHelper" %>
<%@ page import="hc.radar.app.service.CpirsServiceConstants" %>
<%@ page import="hc.radar.domain.online.note.Note" %>
<%@ page import="hc.radar.domain.online.lookup.Role" %>
<%@ page import="hc.radar.domain.online.task.BringForward" %>

<%@ page import="hc.radar.app.controller.CaseViewFormBean" %>
<%@ page import="hc.radar.app.controller.RelatedCaseBean" %>

<table class="form-table">
    <tr>
        <td class="display-table-container width100">
            <display:table
                    requestURI="caseview.htm"
                    name="caseViewFormBean.relatedCases"
                    sort="list"
                    defaultsort="1"
                    pagesize="10000"
                    partialList="false"
                    defaultorder="ascending"
                    id="relatedCase">

                <%@include file="includes/displayTagLanguageSelection.jsp" %>
                <display:setProperty name="paging.banner.page.selected">&nbsp;</display:setProperty>

                <%
                    User currentUser = CpirsHelper.getLoggedInUser();
                    boolean isPrivilegedUser = CpirsHelper.checkIfLoggedInUserHasRole(new String[]{CpirsServiceConstants.ROLE_ID_SU,
                            CpirsServiceConstants.ROLE_ID_ME, CpirsServiceConstants.ROLE_ID_ED});
                    RelatedCaseBean relatedCaseBean = (RelatedCaseBean) pageContext.getAttribute("relatedCase");
                    CaseViewFormBean caseViewFormBean = (CaseViewFormBean) request.getAttribute("caseViewFormBean");
                %>

                <display:column
                        sortable="true"
                        titleKey="caseViewForm.relatedCases.caseNo"
                        class="column-width-relatedCases-caseNo">
                    <%
                        if (relatedCaseBean.isActive()) {
                    %>
                    <a href="<%= request.getContextPath()%>/app/caseview.htm?cn=${relatedCase.caseNo}&id=${relatedCase.id}&action=view">
                            ${relatedCase.caseNo}</a>
                    <%
                    } else {
                    %>
                    <a href="<%= request.getContextPath()%>/app/caseview.htm?cn=${relatedCase.caseNo}&id=${relatedCase.id}&action=view">
                            ${relatedCase.caseNo}</a>
                    <span style='color: red;'>&nbsp;I</span>
                    <%}%>
                </display:column>
                <display:column property="type"
                                sortable="true"
                                titleKey="caseViewForm.relatedCases.type"
                                class="column-width-relatedCases-type"
                        />
                <display:column property="subType"
                                sortable="true"
                                titleKey="caseViewForm.relatedCases.subType"
                                class="column-width-relatedCases-subType"
                        />
                <display:column property="subjectName"
                                sortable="true"
                                titleKey="caseViewForm.relatedCases.subjectName"
                                class="column-width-relatedCases-sujectName"
                        />
                <display:column
                        sortable="true"
                        titleKey="caseViewForm.relatedCases.leadCase"
                        class="column-width-relatedCases-leadCase">
                    <a href="<%= request.getContextPath()%>/app/caseview.htm?cn=${relatedCase.leadCaseNo}&id=${relatedCase.leadCaseId}&action=view">
                            ${relatedCase.leadCaseNo}</a>
                </display:column>
                <display:column sortable="false"
                                titleKey="displayTable.action.title">
                    <%
                        if (relatedCaseBean.getLeadCaseNo() == null && isPrivilegedUser) {
                    %>
                    <a href="<%= request.getContextPath()%>/app/caseedit_casedelink.htm?id=${caseViewFormBean.id}&act_on=${relatedCase.id}">
                        <spring:message code="caseViewForm.relatedCases.deLink"
                                        text="caseViewForm.relatedCases.deLink"/></a>
                    <%
                    } else {
                    %>
                    <a style="text-decoration:none;color:#888">
                        <spring:message code="caseViewForm.relatedCases.deLink"
                                        text="caseViewForm.relatedCases.deLink"/></a>
                    <%
                        }
                        if (!caseViewFormBean.getId().equals(relatedCaseBean.getId())
                                && relatedCaseBean.getLeadCaseNo() == null
                                && isPrivilegedUser
                                && relatedCaseBean.isActive()
                                && caseViewFormBean.isActive()) {
                    %>
                    | <a
                        href="<%= request.getContextPath()%>/app/caseedit_casesync.htm?id=${caseViewFormBean.id}&act_on=${relatedCase.id}">
                    <spring:message code="caseViewForm.relatedCases.sync" text="caseViewForm.relatedCases.sync"/></a>
                    <%
                    } else {
                    %>
                    | <a style="text-decoration:none;color:#888">
                    <spring:message code="caseViewForm.relatedCases.sync" text="caseViewForm.relatedCases.sync"/></a>
                    <%
                        }
                        if (relatedCaseBean.getLeadCaseNo() != null && isPrivilegedUser) {
                    %>
                    | <a
                        href="<%= request.getContextPath()%>/app/caseedit_casedesync.htm?id=${caseViewFormBean.id}&act_on=${relatedCase.id}">
                    <spring:message code="caseViewForm.relatedCases.deSync"
                                    text="caseViewForm.relatedCases.deSync"/></a>
                    <%
                    } else {
                    %>
                    | <a style="text-decoration:none;color:#888">
                    <spring:message code="caseViewForm.relatedCases.deSync"
                                    text="caseViewForm.relatedCases.deSync"/></a>
                    <%}%>
                </display:column>
            </display:table>
        </td>
    </tr>
    <tr>
        <td class="alignRight">
            <div class="button-container">
                <table style="text-align: right;">
                    <tr>
                        <td style="width: 90%;">
                        </td>
                        <td class="alignRight">
                            <form action="<%= request.getContextPath()%>/app/caseedit_caselink.htm" method="post">
                                <input type="hidden" name="id" id="id" value="${caseViewFormBean.id}">
                                <input type="submit" name="link" style="width: auto; overflow: visible;"
                                       value="<spring:message code="caseViewForm.relatedCases.addLink" text="caseViewForm.relatedCases.addLink" />"
                                       class="active"
                                        <%
                                            boolean isPrivilegedUser = CpirsHelper.checkIfLoggedInUserHasRole(new String[]{CpirsServiceConstants.ROLE_ID_SU,
                                                    CpirsServiceConstants.ROLE_ID_ME, CpirsServiceConstants.ROLE_ID_ED});
                                            if (!isPrivilegedUser) {
                                        %>
                                       disabled="disabled""
                                <%}%>
                                />
                            </form>
                        </td>
                        <td class="alignRight">
                            <form action="<%= request.getContextPath()%>/app/caseedit_casedelink.htm?id=${caseViewFormBean.id}"
                                  method="post">
                                <input type="submit" name="deLinkAll" style="width: auto; overflow: visible;"
                                       value="<spring:message code="caseViewForm.relatedCases.deLinkAll" text="caseViewForm.relatedCases.deLinkAll" />"
                                       class="active"
                                        <%
                                            CaseViewFormBean caseViewFormBean = (CaseViewFormBean) request.getAttribute("caseViewFormBean");
                                            if (!caseViewFormBean.isExistLinkGroup() || !isPrivilegedUser) {
                                        %>
                                       disabled="disabled""
                                <%}%>
                                />
                            </form>
                        </td>
                        <td class="alignRight">
                            <form action="<%= request.getContextPath()%>/app/caseedit_casedesync.htm?id=${caseViewFormBean.id}"
                                  method="post">
                                <input type="submit" name="deSyncAll" style="width: auto; overflow: visible;"
                                       class="active"
                                       value="<spring:message code="caseViewForm.relatedCases.deSyncAll" text="caseViewForm.relatedCases.deSyncAll" />"
                                        <%
                                            if (!caseViewFormBean.isExistSyncGroup() || !isPrivilegedUser) {
                                        %>
                                       disabled="disabled""
                                <%}%>
                                />
                            </form>
                        </td>
                    </tr>
                </table>
            </div>
        </td>
    </tr>
</table>