<%@page import="hc.radar.app.controller.CaseViewFormBean" %>
<c:set var="dialogNoteTitleGovernanceCategory">
	<spring:message code="dialog.note.title.caseGovernance"/>
</c:set>
<table class="form-table">
    <tr>
        <td class="display-table-container width100">
            <display:table
                    requestURI="caseview.htm"
                    name="caseViewFormBean.caseGovernance"
                    pagesize="10000" id="category"
                    partialList="false" sort="list" defaultsort="2" defaultorder="ascending"
                    decorator="hc.radar.app.util.TableDecoratorGovCategories"
                    >
                <%@include file="includes/displayTagLanguageSelection.jsp" %>
                <display:setProperty name="paging.banner.page.selected">&nbsp;</display:setProperty>

                <display:column sortable="true" titleKey="caseViewForm.governances.title">
                    <a href="<%= request.getContextPath()%>/app/caseedit_casegovernance.htm?caseId=${caseViewFormBean.id}&caseNo=${caseViewFormBean.caseNo}&originalId=${category.id}&updateDate=${category.updateDateFormatted}&position=${category.position}&caseGovernanceId=${category.noteTypeId }&action=view">
                            ${category.label}</a>
                </display:column>
                <display:column sortable="true" titleKey="caseViewForm.category.date"
                                decorator="hc.radar.app.util.ShortDateWrapper"
                                property="updateDate">
                </display:column>
                <display:column sortable="false" titleKey="caseViewForm.case.governance.note.title">
                		<spring:message code="caseViewForm.case.category.note"/>&nbsp;(&nbsp;<span id="caseGovernanceNotes${category.position }">${category.totalNotes }</span>&nbsp;)
                </display:column>
            </display:table>
        </td>
    </tr>
    <tr>
        <td class="alignRight">
            <div class="button-container">
                <form action="<%= request.getContextPath()%>/app/caseedit_casegovernance.htm" method="post">
                    <input type="hidden" name="caseId" id="caseId" value="${caseViewFormBean.id}">
                    <input type="hidden" name="caseNo" id="caseNo" value="${caseViewFormBean.caseNo}">
                    <input type="hidden" name="action" id="action" value="add">
                    <%
                        CaseViewFormBean formBeanGovernance = (CaseViewFormBean) request.getAttribute("caseViewFormBean");
                        if (formBeanX.getCaseGovernance().size() < 100) {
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
