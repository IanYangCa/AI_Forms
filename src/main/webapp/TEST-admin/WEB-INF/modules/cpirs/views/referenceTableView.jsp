<%--
    Document   : referenceTableView
    Author     : Deepak Dutt
--%>

<%@include file="includes/header.jsp" %>

<div class="content">
    <div id="referenceTableForm">
        <h1><spring:message code="referenceTable.${referenceTableName}"/></h1>
        <c:set var="urlReferenceTablePrefix"><%=request.getContextPath()%>${CpirsUIConstants.URL_REFERENCE_TABLES}
        </c:set>
        <p><input type="hidden" name="${CpirsUIConstants.REFERNCE_TABLE_NAME}" value="${referenceTableName}"/></p>
        <table border="0" cellpadding="0" cellspacing="0" class="form-table">
            <tr>
                <td class="frm-lbl"><spring:message code="referenceTable.formFld.nameEn"/>:</td>
                <td class="frm-fld">${command.nameEn}</td>
            </tr>
            <tr>
                <td class="frm-lbl"><spring:message code="referenceTable.formFld.nameFr"/>:</td>
                <td class="frm-fld">${command.nameFr}</td>
            </tr>
            <tr>
                <td colspan="2">
                    <div class="button-container">
                        <input type="hidden" name="${CpirsUIConstants.ACTION}" value="${action}"/>
                        <table>
                            <tr>
                                <td>
                                    <div>
                                        <a href="${urlReferenceTablePrefix}?${CpirsUIConstants.ACTION}=${CpirsUIConstants.EDIT}&amp;${CpirsUIConstants.REFERNCE_TABLE_NAME}=${referenceTableName}&amp;${CpirsUIConstants.ID}=${command.id}"><spring:message
                                                code="formButton.edit"/></a></div>
                                </td>
                                <td>
                                    <div>
                                        <a href="${urlReferenceTablePrefix}?${CpirsUIConstants.ACTION}=${CpirsUIConstants.LIST}&amp;${CpirsUIConstants.REFERNCE_TABLE_NAME}=${referenceTableName}"><spring:message
                                                code="formButton.cancel"/></a></div>
                                </td>
                            </tr>
                        </table>
                    </div>
                </td>
            </tr>
        </table>
    </div>
</div>

<%@include file="includes/footer.jsp" %>