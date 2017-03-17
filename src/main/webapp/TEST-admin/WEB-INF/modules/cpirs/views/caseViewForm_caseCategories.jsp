<%@page import="hc.radar.app.controller.CaseViewFormBean" %>

<c:set var="dialogNoteTitleCaseCategory">
	<spring:message code="dialog.note.title.caseCategory"/>
</c:set>
<table class="form-table">
    <tr>
        <td class="display-table-container width100">
            <display:table
                    requestURI="caseview.htm"
                    name="caseViewFormBean.caseCategories"
                    pagesize="10000" id="category"
                    partialList="false" sort="list" defaultsort="2" defaultorder="ascending"
                    decorator="hc.radar.app.util.TableDecoratorCaseCategories"
                    >
                <%@include file="includes/displayTagLanguageSelection.jsp" %>
                <display:setProperty name="paging.banner.page.selected">&nbsp;</display:setProperty>

                <display:column sortable="true" titleKey="caseViewForm.category.title">
                    <a href="${contextPath}/app/caseedit_casecategory.htm?caseId=${caseViewFormBean.id}&caseNo=${caseViewFormBean.caseNo}&originalId=${category.id}&updateDate=${category.updateDateFormatted}&position=${category.position}&caseCategoryId=${category.noteTypeId }&action=view">
                            ${category.label}</a>
                </display:column>
                <display:column sortable="true" titleKey="caseViewForm.category.date"
                                decorator="hc.radar.app.util.ShortDateWrapper"
                                property="updateDate">
                </display:column>
                <display:column sortable="false" titleKey="caseViewForm.case.category.note.title">
                <%--
                	<a href="" onclick="launch('${dialogNoteTitleCaseCategory }', 'caseCategory', ${ category.noteTypeId}, ${caseViewFormBean.id}, ${category.position })" id="caseCategory${category.position }">
					</a>
                 --%>
                		<spring:message code="caseViewForm.case.category.note"/>&nbsp;(&nbsp;<span id="caseCategoryNotes${category.position }">${category.totalNotes }</span>&nbsp;)
                </display:column>
            </display:table>
        </td>
    </tr>
    <tr>
        <td class="alignRight">
            <div class="button-container">
                <form action="<%= request.getContextPath()%>/app/caseedit_casecategory.htm" method="post">
                    <input type="hidden" name="caseId" id="caseId" value="${caseViewFormBean.id}">
                    <input type="hidden" name="caseNo" id="caseNo" value="${caseViewFormBean.caseNo}">
                    <input type="hidden" name="action" id="action" value="add">
                    <%
                        CaseViewFormBean formBeanX = (CaseViewFormBean) request.getAttribute("caseViewFormBean");
                        if (formBeanX.getCaseCategories().size() < 100) {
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

