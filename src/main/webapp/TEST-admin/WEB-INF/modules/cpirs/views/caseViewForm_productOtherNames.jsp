<%@page import="hc.radar.app.controller.CaseViewFormBean" %>
<table class="form-table">
    <tr>
        <td class="display-table-container width100">
            <display:table
                    requestURI="caseview.htm"
                    name="caseViewFormBean.productOtherNames"
                    pagesize="10000" id="productOtherName"
                    partialList="false" sort="list" defaultsort="1" defaultorder="ascending"
                    decorator="hc.radar.app.util.TableDecoratorProdAlias">

                <%@include file="includes/displayTagLanguageSelection.jsp" %>
                <display:setProperty name="paging.banner.page.selected">&nbsp;</display:setProperty>

                <display:column property="id" sortable="true" title=""
                                class="hidden" headerClass="hidden"/>
                <display:column property="productId" sortable="true" title=""
                                class="hidden" headerClass="hidden"/>
                <display:column
                        sortable="true"
                        titleKey="caseViewForm.productOtherNames.productOtherName">
                    <a href="<%= request.getContextPath()%>/app/caseedit_productothername.htm?productId=${productOtherName.productId}&caseId=${caseViewFormBean.id}&id=${productOtherName.id}&action=view">
                            ${productOtherName.otherName }
                    </a>
                </display:column>

            </display:table>
        </td>
    </tr>
    <tr>
        <td class="alignRight">
            <div class="button-container">
                <form action="<%= request.getContextPath()%>/app/caseedit_productothername.htm" method="post">
                    <input type="hidden" name="action" id="action" value="add"/>
                    <input type="hidden" name="caseId" id="caseId" value="${caseViewFormBean.id}"/>
                    <input type="hidden" name="productId" id="productId" value="${caseViewFormBean.productId}"/>
                    <input type="hidden" name="caseNo" id="caseNo" value="${caseViewFormBean.caseNo}"/>

                    <c:choose>
                        <c:when test="${!empty caseViewFormBean.productLockedBy}">
                            <input type="submit" name="add" style="width: auto; overflow: visible;" class="active"
                                   disabled="disabled"
                                   value="<spring:message code="formButton.add" text="formButton.add" />" ${productdisabled} />
                        </c:when>
                        <c:when test="${caseViewFormBean.productSize!=0 && caseViewFormBean.productSize!=0}">
                            <input type="submit" name="add" style="width: auto; overflow: visible;"
                                   value="<spring:message code="formButton.add" text="formButton.add" />" ${productdisabled} />
                        </c:when>
                        <c:otherwise>
                            <input type="submit" name="add" style="width: auto; overflow: visible;" class="active"
                                   disabled="disabled"
                                   value="<spring:message code="formButton.add" text="formButton.add" />" ${productdisabled} />
                        </c:otherwise>
                    </c:choose>
                </form>
            </div>
        </td>
    </tr>
</table>
