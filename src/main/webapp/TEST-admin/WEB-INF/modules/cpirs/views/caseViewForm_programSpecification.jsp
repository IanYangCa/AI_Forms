<%@ page import="hc.radar.domain.online.users.User" %>
<%@ page import="hc.radar.app.controller.CpirsHelper" %>
<%@ page import="hc.radar.app.controller.CaseViewProductSpecificationRow" %>
<%@ page import="java.lang.String" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>

<table class="form-table">
    <tr>
        <td class="display-table-container width100">
            <display:table
                    requestURI="caseview.htm"
                    name="caseViewFormBean.productSpecifications"
                    pagesize="10000" id="productSpecification"
                    partialList="false" sort="list" defaultsort="1" defaultorder="ascending"
                    decorator="hc.radar.app.util.TableDecoratorProdSpec">
                <%@include file="includes/displayTagLanguageSelection.jsp" %>
                <display:setProperty name="paging.banner.page.selected">&nbsp;</display:setProperty>

                <display:column property="orderKey" sortable="true" title=""
                                class="hidden" headerClass="hidden"/>

                <display:column property="dateSubmitted" sortable="true"
                                titleKey="caseViewForm.document.received.date"
                                decorator="hc.radar.app.util.ShortDateWrapper"
                        />

                <display:column sortable="true"
                                titleKey="caseViewForm.productSpecification.filename">

                    <%
                        CaseViewProductSpecificationRow caseViewProductSpecificationRow =
                                (CaseViewProductSpecificationRow) pageContext.getAttribute("productSpecification");
                        String fileUUID = caseViewProductSpecificationRow.getFile().getFileUUID();
                        boolean markedAsDeleted = caseViewProductSpecificationRow.isMarkedAsDeleted();
                        if (fileUUID.equals("0")) {
                    %>
                    ${productSpecification.file.fileName}
                    <% } 
                        else if (!markedAsDeleted) {%>
                    <a href="<%=request.getContextPath()%>/HtmlFormTemplateRetrieval?uuid=${productSpecification.file.fileUUID}&filename=${productSpecification.file.fileName}&caseId=${caseViewFormBean.id}&formId=${productSpecification.formIdentifier}" onclick="window.open(this.href); return false;"
												onkeypress="window.open(this.href); return false;">
                     ${productSpecification.fileNameHtmlExtension}</a>
                    <% } else {%>
                    ${productSpecification.file.fileName} - ${productSpecification.incidentId}
                    <% }%>

                    <br/>
                </display:column>

                <display:column property="validation"
                                sortable="true"
                                titleKey="caseViewForm.productSpecification.validation"
                                decorator="hc.radar.app.util.ShortTextWrapper"/>

                <display:column property="acceptedString"
                                sortable="true"
                                titleKey="caseViewForm.productSpecification.accepted"
                                decorator="hc.radar.app.util.ShortTextWrapper"/>

                <display:column sortable="false" titleKey="displayTable.action.title">

                    <!--
                    <a href="<%=request.getContextPath()%>/app/caseedit_productspecification.htm?action=productSpecificationSectionView&caseId=${caseViewFormBean.id}&incidentId=${productSpecification.incidentId}">
                    <spring:message code="caseViewForm.productSpecification.view"
                                    text="caseViewForm.productSpecification.view"/></a> |
                    -->

                    <c:choose>
                        <c:when test="${(productdisabledLink == '')}">

                            <%
                                User currentUser = CpirsHelper.getLoggedInUser();
                                CaseViewProductSpecificationRow caseViewProductSpecificationRow =
                                        (CaseViewProductSpecificationRow) pageContext.getAttribute("productSpecification");
                                boolean manualSubmission = caseViewProductSpecificationRow.isManualSubmission();

                                if ((currentUser != null)
                                        && (caseViewProductSpecificationRow != null)) {
                            %>

                            <a href="<%=request.getContextPath()%>/app/caseedit_productspecification.htm?action=productSpecificationSectionEdit&caseId=${caseViewFormBean.id}&incidentId=${productSpecification.incidentId}&productId=${caseViewFormBean.productId}&caseId=${caseViewFormBean.id}&formId=${productSpecification.formIdentifier}">
                                <spring:message code="caseViewForm.productSpecification.view"
                                                text="caseViewForm.productSpecification.view"/></a>

                            <c:choose>
                                <c:when test="${ (isAuthorized || isSuperUser) && (disabledLink != '1') }">
                                    <a href="<%=request.getContextPath()%>/app/caseedit_productspecification.htm?action=productSpecificationSectionDelete&caseId=${caseViewFormBean.id}&incidentId=${productSpecification.incidentId}&uuid=${productSpecification.file.fileUUID}&productId=${caseViewFormBean.productId}&caseId=${caseViewFormBean.id}&formId=${productSpecification.formIdentifier}">
                                        <spring:message code="caseViewForm.productSpecification.delete"
                                                        text="caseViewForm.productSpecification.delete"/></a>
                                </c:when>
                                <c:otherwise>
                                    <a style="text-decoration:none;color:#888"><spring:message
                                            code="caseViewForm.productSpecification.view"
                                            text="caseViewForm.productSpecification.view"/></a> |
                                    <a style="text-decoration:none;color:#888"><spring:message code="formButton.delete"
                                                                                               text="formButton.delete"/></a>
                                </c:otherwise>
                            </c:choose>
                            <% } else {%>
                            <a href="<%=request.getContextPath()%>/app/caseedit_productspecification.htm?action=productSpecificationSectionEdit&caseId=${caseViewFormBean.id}&incidentId=${productSpecification.incidentId}&caseId=${caseViewFormBean.id}&formId=${productSpecification.formIdentifier}">
                                <spring:message code="caseViewForm.productSpecification.view"
                                                text="caseViewForm.productSpecification.view"/></a>
                            |

                            <%
                                if (manualSubmission) {
                            %>
                            <a href="<%=request.getContextPath()%>/app/caseedit_productspecification.htm?action=productSpecificationSectionDelete&caseId=${caseViewFormBean.id}&incidentId=${productSpecification.incidentId}&uuid=${productSpecification.file.fileUUID}&productId=${caseViewFormBean.productId}&caseId=${caseViewFormBean.id}&formId=${productSpecification.formIdentifier}">
                                <spring:message code="caseViewForm.productSpecification.delete"
                                                text="caseViewForm.productSpecification.delete"/></a>
                            <% } else {%>
                            <a style="text-decoration:none;color:#888">
                                <spring:message code="formButton.delete" text="formButton.delete"/></a>
                            <% }%>
                            <% }%>

                        </c:when>
                        <c:otherwise>
                            <a href="<%=request.getContextPath()%>/app/caseedit_productspecification.htm?action=productSpecificationSectionEdit&caseId=${caseViewFormBean.id}&incidentId=${productSpecification.incidentId}&productId=${caseViewFormBean.productId}&caseId=${caseViewFormBean.id}&formId=${productSpecification.formIdentifier}">
                                <spring:message code="caseViewForm.productSpecification.view"
                                                text="caseViewForm.productSpecification.view"/></a>
                            |
                            <a style="text-decoration:none;color:#888">
                                <spring:message code="caseViewForm.productSpecification.delete"
                                                text="caseViewForm.productSpecification.delete"/></a>
                        </c:otherwise>
                    </c:choose>

                </display:column>

            </display:table></td>
    </tr>

    <tr>
        <td class="alignRight">
            <div class="button-container">
                <form action="<%= request.getContextPath()%>/app/caseedit_productspecification.htm" method="post">
                    <input type="hidden" name="caseId" id="caseId" value="${caseViewFormBean.id}">
                    <input type="hidden" name="incidentId" id="incidentId" value="">
                    <input type="hidden" name="dateSubmitted" id="dateSubmitted" value="">
                    <input type="hidden" name="accepted" id="accepted" value="false">
                    <input type="hidden" name="productId" id="productId" value="${caseViewFormBean.productId}">

                    <c:choose>
                        <c:when test="${caseViewFormBean.productExists && (productdisabledLink == '')}">
                            <input type="submit" name="productSpecificationSectionAdd"
                                   value="<spring:message code="formButton.add" text="formButton.add" />" ${disabled}/>
                        </c:when>
                        <c:otherwise>
                            <input type="submit" name="productSpecificationSectionAdd"
                                   value="<spring:message code="formButton.add" text="formButton.add" />"
                                   disabled='disabled' class='active'/>
                        </c:otherwise>
                    </c:choose>

                </form>
            </div>
        </td>
    </tr>
</table>
