<%@page import="hc.radar.app.controller.CaseViewFormBean" %>
<c:set var="dialogNoteTitleProductCategory">
	<spring:message code="dialog.note.title.productCategory"/>
</c:set>
<table class="form-table">
    <tr>
        <td class="display-table-container width100">
            <display:table
                    requestURI="caseview.htm"
                    name="caseViewFormBean.productCategories"
                    pagesize="10000" id="category"
                    partialList="false" sort="list" defaultsort="2" defaultorder="ascending"
                    decorator="hc.radar.app.util.TableDecoratorProdCategories">

                <%@include file="includes/displayTagLanguageSelection.jsp" %>
                <display:setProperty name="paging.banner.page.selected">&nbsp;</display:setProperty>

                <display:column sortable="true" titleKey="caseViewForm.category.title">
                    <a href="<%= request.getContextPath()%>/app/caseedit_productcategory.htm?caseId=${caseViewFormBean.id}&originalId=${category.id}&updateDate=${category.updateDateFormatted}&position=${category.position}&productId=${caseViewFormBean.productId}&prdctCategoryId=${category.noteTypeId }&action=view">
                            ${category.label}</a>
                </display:column>
                <display:column sortable="true" titleKey="caseViewForm.category.date"
                                decorator="hc.radar.app.util.ShortDateWrapper"
                                property="updateDate">
                </display:column>
                <display:column sortable="false" titleKey="caseViewForm.product.category.note.title">
                		<spring:message code="caseViewForm.case.category.note"/>&nbsp;(&nbsp;<span id="productCategoryNotes${category.position }">${category.totalNotes }</span>&nbsp;)
                </display:column>
            </display:table>
        </td>
    </tr>
    <tr>
        <td class="alignRight">
            <div class="button-container">
                <form action="<%= request.getContextPath()%>/app/caseedit_productcategory.htm" method="post">
                    <input type="hidden" name="caseId" id="caseId" value="${caseViewFormBean.id}">
                    <input type="hidden" name="action" id="action" value="add">
                    <input type="hidden" name="productId" id="productId" value="${caseViewFormBean.productId}">
                    <%
                        CaseViewFormBean formBeanY = (CaseViewFormBean) request.getAttribute("caseViewFormBean");
                        if (formBeanY.getProductSize() != 0 && formBeanY.getProductCategories().size() < 200) {
                    %>
                    <input type="submit" name="add" style="width: auto; overflow: visible;"
                           value="<spring:message code="formButton.add" text="formButton.add" />" ${productdisabled} />
                    <%
                    } else {
                    %>
                    <input type="submit" name="add" style="width: auto; overflow: visible;" class="active"
                           disabled="disabled"
                           value="<spring:message code="formButton.add" text="formButton.add" />" ${productdisabled} />
                    <%
                        }

                    %>
                </form>
            </div>
        </td>
    </tr>
</table>