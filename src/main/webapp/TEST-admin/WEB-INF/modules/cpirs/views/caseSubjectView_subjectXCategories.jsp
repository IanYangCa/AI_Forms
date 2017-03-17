<%@page import="hc.radar.app.controller.CaseViewFormBean" %>
<table class="form-table">
    <tr>
        <td class="display-table-container width100">
            <display:table
                    requestURI="caseview.htm"
                    name="caseViewFormBean.subjectCategories"
                    pagesize="10000" id="category"
                    partialList="false" sort="list" defaultsort="1" defaultorder="ascending"
                    decorator="hc.radar.app.util.TableDecoratorUserDefCategories">
                >
                <%@include file="includes/displayTagLanguageSelection.jsp" %>

                <display:column
                        sortable="true" titleKey="caseViewForm.category.title">
                    <a href="<%= request.getContextPath()%>/app/caseSubjectCategory.htm?caseId=${caseViewFormBean.id}&originalId=${category.id}&updateDate=${category.updateDateFormatted}&position=${category.position}&action=view">
                            ${category.label}</a>
                </display:column>
                <display:column sortable="true" titleKey="caseViewForm.category.date"
                                decorator="hc.radar.app.util.ShortDateWrapper"
                                property="updateDate">
                </display:column>
            </display:table>
        </td>
    </tr>
    <tr>
        <td class="alignRight">
            <div class="button-container">
                <form action="<%= request.getContextPath()%>/app/caseSubjectCategory.htm" method="post">
                    <input type="hidden" name="caseId" id="caseId" value="${caseViewFormBean.id}">
                    <input type="hidden" name="action" id="action" value="add">
                    <%
                        CaseViewFormBean formBeanY = (CaseViewFormBean) request.getAttribute("caseViewFormBean");
                        if (!(formBeanY.getSubjectX() == null && formBeanY.getSubstanceSubject() == null) && formBeanY.getSubjectCategories().size() < 10) {
                    %>
                    <input type="submit" name="add" style="width: auto; overflow: visible;"
                           value="<spring:message code="formButton.add" text="formButton.add" />" ${disabled} />
                    <%
                    } else {
                    %>
                    <input type="submit" name="add" style="width: auto; overflow: visible;" class="active"
                           disabled="disabled"
                           value="<spring:message code="formButton.add" text="formButton.add" />" ${disabled} />
                    <%
                        }
                    %>
                </form>
            </div>
        </td>
    </tr>
</table>