<%-- 
    Document   : referenceTableList
    Author     : Deepak Dutt
--%>

<% request.setAttribute("selectedMenu", CpirsUIConstants.URL_REFERENCE_TABLES);%>
<%@include file="includes/header.jsp" %>
<% request.removeAttribute("selectedMenu");%>
<style type="text/css">
    .button-container {
        text-align: right;
    }
</style>
<div class="content">
    <util:message/>
    <h1><spring:message code="referenceTable.${referenceTableName}"/></h1>
    <%--<c:set var="tableFldLabelId"><spring:message code="referenceTable.fldid.${referenceTableName}"/></c:set>--%>
    <c:set var="tableFldLabelEn"><spring:message code="referenceTable.formFld.nameEn"/></c:set>
    <c:set var="tableFldLabelFr"><spring:message code="referenceTable.formFld.nameFr"/></c:set>

    <c:set var="languageSuffixPropertyName">${((isLocaleFrench)?'Fr':'En')}</c:set>

    <c:set var="urlReferenceTablePrefix"><%=request.getContextPath() %>${CpirsUIConstants.URL_REFERENCE_TABLES}?${CpirsUIConstants.ACTION}=${CpirsUIConstants.LIST}&amp;${CpirsUIConstants.REFERNCE_TABLE_NAME}=${referenceTableName}
    </c:set>
    <c:set var="urlReferenceTableEditPrefix"><%=request.getContextPath() %>${CpirsUIConstants.URL_REFERENCE_TABLES}?${CpirsUIConstants.ACTION}=${CpirsUIConstants.EDIT}&amp;${CpirsUIConstants.REFERNCE_TABLE_NAME}=${referenceTableName}
    </c:set>
    <c:set var="urlReferenceTableViewPrefix"><%=request.getContextPath() %>${CpirsUIConstants.URL_REFERENCE_TABLES}?${CpirsUIConstants.ACTION}=${CpirsUIConstants.VIEW}&amp;${CpirsUIConstants.REFERNCE_TABLE_NAME}=${referenceTableName}
    </c:set>
    <c:set var="urlNewItem"><%=request.getContextPath() %>${CpirsUIConstants.URL_REFERENCE_TABLES}?${CpirsUIConstants.ACTION}=${CpirsUIConstants.NEW}&amp;${CpirsUIConstants.REFERNCE_TABLE_NAME}=${referenceTableName}
    </c:set>

    <div class="display-table-container">
        <c:if test="${!empty partialList}">
            <display:table requestURI="${urlReferenceTablePrefix}" name="partialList.list" sort="external"
                           defaultsort="1" pagesize="10" id="referenceTable" partialList="true"
                           size="partialList.totalSizeIntegerValue">
                <%@include file="includes/displayTagLanguageSelection.jsp" %>
                <c:if test="${partialList.totalSizeIntegerValue>=10}">
                    <display:setProperty name="paging.banner.placement" value="both"/>
                </c:if>

                <display:setProperty name="basic.msg.empty_list">
                    <div class="empty-list">
                        <spring:message code="helpreferenceTableList.empty"/>
                    </div>
                </display:setProperty>
                <display:setProperty name="paging.banner.item_name">
                    <spring:message code="referenceTable.${referenceTableName}"/>
                </display:setProperty>
                <display:setProperty name="paging.banner.items_name">
                    <spring:message code="referenceTable.${referenceTableName}"/>
                </display:setProperty>
                <c:if test="${partialList.totalSizeIntegerValue < 11}">
                    <display:setProperty name="paging.banner.page.selected">&nbsp;</display:setProperty>
                </c:if>


                <display:column sortable="true" sortName="nameEn"
                                title="${isLocaleFrench ? tableFldLabelFr : tableFldLabelEn}">
                    <a href="${urlReferenceTableEditPrefix}&amp;${CpirsUIConstants.ID}=${referenceTable.id}">
                        <c:choose>
                            <c:when test="${isLocaleFrench}">
                                ${referenceTable.nameFr}
                            </c:when>
                            <c:otherwise>
                                ${referenceTable.nameEn}
                            </c:otherwise>
                        </c:choose>
                    </a>
                </display:column>
                <display:column>
                    <a href="${urlReferenceTableViewPrefix}&amp;${CpirsUIConstants.ID}=${referenceTable.id}">
                        <spring:message code="displayTable.action.link.view"/>
                    </a>
                </display:column>
                <display:column>
                    <a href="${urlReferenceTableEditPrefix}&amp;${CpirsUIConstants.ID}=${referenceTable.id}">
                        <spring:message code="displayTable.action.link.edit"/>
                    </a>
                </display:column>
            </display:table>
        </c:if>
    </div>


    <div class="button-container new-button">
        <table>
            <tr>
                <td>
                    <a href="${urlNewItem}">
                        <spring:message code="formButton.new"/>
                    </a>
                </td>
            </tr>
        </table>
    </div>
</div>
<%@include file="includes/footer.jsp" %>
