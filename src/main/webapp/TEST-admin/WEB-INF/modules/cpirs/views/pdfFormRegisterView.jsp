<%@include file="includes/header.jsp" %>
<div class="content">
    <h1><spring:message code="formRegistry.view.title"/></h1>
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="formRegistry.formId"/></td>
            <td class="frm-fld">${formBean.formId}</td>
        </tr>
        <tr>
            <td class="frm-lbl"><spring:message code="formRegistry.description"/></td>
            <td class="frm-fld">${formBean.descriptionE}</td>
        </tr>
        <tr>
            <td class="frm-lbl"><spring:message code="formRegistry.descriptionF"/></td>
            <td class="frm-fld">${formBean.descriptionF}</td>
        </tr>
        <tr>
            <td class="frm-lbl"><spring:message code="formRegistry.status"/></td>
            <td class="frm-fld">${formBean.statusName}</td>
        </tr>
        <tr>
            <td class="frm-lbl"><spring:message code="formRegistry.comments"/></td>
            <td class="frm-fld">${formBean.commentsE}</td>
        </tr>
        <tr>
            <td class="frm-lbl"><spring:message code="formRegistry.commentsF"/></td>
            <td class="frm-fld">${formBean.commentsF}</td>
        </tr>
        <tr>
            <td class="frm-lbl"><spring:message code="formRegistry.programme"/></td>
            <td class="frm-fld">${formBean.programmeName}</td>
        </tr>
    </table>
    <br/><br/>

    <div class="button-container alignCenter">
        <table>
            <tr>
                <td>
                    <c:choose>
                        <c:when test="${action == CpirsUIConstants.VIEW}">
                            <a href="<%= request.getContextPath()%>/app/pdfformregister.htm?id=${formBean.id}&amp;action=edit"
                               title="<spring:message code="formButton.edit"/>"><spring:message
                                    code="formButton.edit"/></a>
                        </c:when>
                        <c:otherwise>
                            <a href="<%= request.getContextPath()%>/app/pdfformregister.htm?id=${formBean.id}&amp;action=save"
                               title="<spring:message code="formButton.save"/>"><spring:message
                                    code="formButton.save"/></a>
                        </c:otherwise>
                    </c:choose>
                </td>
                <td><a href="<%= request.getContextPath()%>/app/pdfformregister.htm"
                       title="<spring:message code="formButton.cancel"/>"><spring:message code="formButton.cancel"/></a>
                </td>
            </tr>
        </table>
    </div>
</div>
<%@include file="includes/footer.jsp" %>