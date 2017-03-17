<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ page import="hc.radar.app.controller.CaseResourceFormBean" %>

<table class="form-table">
    <tr>
        <td class="display-table-container width100">
            <display:table
                    requestURI="caseview.htm"
                    name="caseViewFormBean.resources"
                    pagesize="100" id="caseResource"
                    partialList="false" sort="list" defaultsort="1" defaultorder="ascending"
                    decorator="hc.radar.app.util.TableDecoratorResource">
                <%@include file="includes/displayTagLanguageSelection.jsp" %>
                <display:setProperty name="paging.banner.page.selected">&nbsp;</display:setProperty>

                <display:column property="resourceName" sortable="true" titleKey="caseForm.resource.user">
                </display:column>
                <display:column property="resourceFunctionId" sortable="true" titleKey="caseForm.resource.function"
                                decorator="hc.radar.app.util.CategoryWrapper"/>
                <display:column property="resourceActivityId" sortable="true"
                                titleKey="caseForm.resource.state"
                                decorator="hc.radar.app.util.CategoryWrapper"/>
                <display:column property="resourceStatusId" sortable="true"
                                titleKey="caseForm.resource.status"
                                decorator="hc.radar.app.util.CategoryWrapper"/>
                <display:column sortable="false"
                                titleKey="displayTable.action.title">

                    <c:set var="loop" value="continue"/>
                    <c:forEach items="${loggedInUser.groups}" var="userGroup">
                        <c:if test="${loop == 'continue'}">
                            <c:choose>
                                <c:when test="${userGroup.id == caseResource.groupId}">
                                    <c:set var="resourceGroupEdit" value="true"/>
                                    <c:set var="loop" value="break"/>
                                </c:when>
                                <c:otherwise>
                                    <c:set var="resourceGroupEdit" value="false"/>
                                    <c:set var="loop" value="continue"/>
                                </c:otherwise>
                            </c:choose>
                        </c:if>
                    </c:forEach>

                    <c:choose>
                        <c:when test="${(!(caseResource.follower) && ((caseViewFormBean.resourceEdit) || (loggedInUser.id == caseResource.userId) || (resourceGroupEdit == 'true')) && (disabledLink == ''))}">
                            <a href="<%= request.getContextPath()%>/app/caseedit_caseresource.htm?caseId=${caseViewFormBean.id}&resourceId=${caseResource.resourceId}&action=edit&${caseViewFormBean.resourceEdit}">
                                <spring:message code="formButton.edit" text="formButton.edit"/></a> |
                            <a href="<%= request.getContextPath()%>/app/caseedit_caseresource.htm?caseId=${caseViewFormBean.id}&caseNo=${caseViewFormBean.caseNo}&resourceId=${caseResource.resourceId}&action=deleteView">
                                <spring:message code="formButton.delete" text="formButton.delete"/></a>
                        </c:when>
                        <c:otherwise>
                            <a style="text-decoration:none;color:#888"><spring:message code="formButton.edit"
                                                                                       text="formButton.edit"/></a> |
                            <a style="text-decoration:none;color:#888"><spring:message code="formButton.delete"
                                                                                       text="formButton.delete"/></a>
                        </c:otherwise>
                    </c:choose>

                </display:column>
            </display:table>

        </td>
    </tr>
    <tr>
        <td class="alignRight">
            <div class="button-container">
                <form action="<%= request.getContextPath()%>/app/caseedit_caseresource.htm" method="post">
                    <input type="hidden" name="caseId" id="caseId" value="${caseViewFormBean.id}"/>
                    <input type="hidden" name="caseNo" id="caseNo" value="${caseViewFormBean.caseNo}"/>
                    <input type="hidden" name="program" id="program" value="${caseViewFormBean.caseProgramId}"/>
                    <input type="submit" name="add" style="width: auto; overflow: visible;"
                           value="<spring:message code="formButton.add" text="formButton.add" />" ${disabled} />
                </form>
            </div>
        </td>
    </tr>
</table>
