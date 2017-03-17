<%@page import="hc.radar.app.controller.CaseViewFormBean" %>

<table class="form-table">
    <tr>
        <td class="display-table-container width100">
            <display:table
                    requestURI="caseview.htm"
                    name="caseViewFormBean.caseNumberCrossWalk"
                    pagesize="10000" id="caseNumberCrossWalkFormBean"
                    partialList="false" sort="list" defaultsort="1" defaultorder="ascending"
                    decorator="hc.radar.app.util.TableDecoratorNumCrossWalk">
                <%@include file="includes/displayTagLanguageSelection.jsp" %>
                <display:setProperty name="paging.banner.page.selected">&nbsp;</display:setProperty>

                <display:column
                        sortable="true"
                        sortName="SystemTypeID"
                        titleKey="caseViewForm.caseNumberCrossWalk.systemTypeID"
                        class="column-width-note-name"
                        >

                    <a href="<%= request.getContextPath()%>/app/caseedit_casenumbercrosswalk.htm?caseId=${caseViewFormBean.id}&caseNo=${caseViewFormBean.caseNo}&caseNumberCrossWalkId=${caseNumberCrossWalkFormBean.id}&action=view">${caseNumberCrossWalkFormBean.systemTypeID}</a>
                </display:column>
                <display:column property="val"
                                sortable="true"
                                titleKey="caseViewForm.caseNumberCrossWalk.systemID"
                                class="column-width-note-name"
                        />

            </display:table>
        </td>
    </tr>
    <tr>
        <td class="alignRight">
            <div class="button-container">
                <form action="<%= request.getContextPath()%>/app/caseedit_casenumbercrosswalk.htm" method="post">
                    <input type="hidden" name="caseId" id="caseId" value="${caseViewFormBean.id}">
                    <input type="hidden" name="caseNo" id="caseNo" value="${caseViewFormBean.caseNo}">
                    <input type="hidden" name="action" id="action" value="add">
                    <%
                        CaseViewFormBean formBeanZ = (CaseViewFormBean) request.getAttribute("caseViewFormBean");
                        if (formBeanZ.getCaseNumberCrossWalk() == null || formBeanZ.getCaseNumberCrossWalk().size() < 100) {
                    %>
                    <input type="submit" name="add" style="width: auto; overflow: visible;"
                           value="<spring:message code="formButton.add" text="formButton.add" />" ${disabled} />
                    <%
                    } else {
                    %>
                    <input type="submit" name="add" style="width: auto; overflow: visible;"
                           value="<spring:message code="formButton.add" text="formButton.add" />" class="active"
                           disabled="disabled"/>
                    <%
                        }
                    %>
                </form>

            </div>
        </td>
    </tr>
</table>
