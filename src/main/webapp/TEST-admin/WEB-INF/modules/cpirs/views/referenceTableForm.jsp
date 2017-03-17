<%-- 
    Document   : newjspreferenceTableForm
   Author     : Deepak Dutt
--%>

<%@include file="includes/header.jsp" %>

<c:set var="languageSuffixPropertyName">${((isLocaleFrench)?'Fr':'En')}</c:set>
<c:set var="headerType" value='${action == CpirsUIConstants.SAVE ? "new":"edit"}'/>
<div class="content">
    <div id="referenceTableForm">
        <h1><spring:message code="referenceTable.${headerType}.${referenceTableName}"/></h1>
        <c:set var="urlReferenceTablePrefix"><%=request.getContextPath() %>${CpirsUIConstants.URL_REFERENCE_TABLES}
        </c:set>
        <form:form title="Reference Table Form" action="${urlReferenceTablePrefix}">
            <p>
                <form:hidden path="id"/>
                <input type="hidden" name="${CpirsUIConstants.REFERNCE_TABLE_NAME}" value="${referenceTableName}">
            </p>
            <table border="0" cellpadding="0" cellspacing="0" class="form-table">
                <tr>
                    <td colspan="2">
                        <div class="form-required-msg"><spring:message code="label.fields.mandatory"/></div>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"><span class="required"/><spring:message code="referenceTable.formFld.nameEn"/>:
                    </td>
                    <td class="frm-fld"><form:input path="nameEn"/></td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="error"><form:errors path="nameEn"/></div>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"><span class="required"/><spring:message code="referenceTable.formFld.nameFr"/>:
                    </td>
                    <td class="frm-fld"><form:input path="nameFr"/></td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="error"><form:errors path="nameFr"/></div>
                    </td>
                </tr>


                <tr>
                    <td colspan="2">
                        <div class="button-container">
                            <input type="hidden" name="${CpirsUIConstants.ACTION}" value="${action}"/>
                            <table>
                                <tr>
                                    <td>
                                        <div><input type="submit" name="save"
                                                    value="<spring:message code="formButton.save"/>"/></div>
                                    </td>
                                    <td>
                                        <div><input type="reset" name="clear"
                                                    value="<spring:message code="formButton.clear"/>"/></div>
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
        </form:form>

    </div>
</div>

<%@include file="includes/footer.jsp" %>
