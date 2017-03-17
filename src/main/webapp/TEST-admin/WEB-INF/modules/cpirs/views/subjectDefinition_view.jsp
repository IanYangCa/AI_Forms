<script type="text/javascript">
    function setFocus() {
        document.getElementById("edit").focus();
    }
</script>
<%@include file="includes/header.jsp" %>


<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="subjectDefinitionForm">
        <h1><spring:message code="subject.definition.form.view.title" text="subject.definition.form.view.title"/></h1>

        <table class="form-table">
            <tr>
                <td class="frm-lbl">
                    <spring:message code="subject.definition.form.id" text="subject.definition.form.id"/>
                </td>
                <td class="frm-fld">${formBean.subjectDefinition.id}</td>
            </tr>

            <tr>
                <td class="frm-lbl">
                    <spring:message code="subject.definition.form.enName" text="subject.definition.form.enName"/>
                </td>
                <td class="frm-fld">${formBean.subjectDefinition.enName}</td>
            </tr>

            <tr>
                <td class="frm-lbl">
                    <spring:message code="subject.definition.form.frName" text="subject.definition.form.frName"/>
                </td>
                <td class="frm-fld">${formBean.subjectDefinition.frName}</td>
            </tr>

            <tr>
                <td class="frm-lbl"><spring:message code="subject.definition.form.category"
                                                    text="subject.definition.form.category"/></td>
                <td class="frm-fld">
                    ${formBean.categoryStr}
                </td>
            </tr>

            <tr>
                <td class="frm-lbl"><spring:message code="subject.definition.form.regulatoryType"
                                                    text="subject.definition.form.regulatoryType"/></td>
                <td class="frm-fld">
                    ${formBean.regulatoryTypeStr}
                </td>
            </tr>

            <tr>
                <td class="frm-lbl"><spring:message code="subject.definition.form.status"
                                                    text="subject.definition.form.status"/></td>
                <td class="frm-fld">
                    ${formBean.statusStr}
                </td>
            </tr>

            <tr>
                <td class="frm-lbl"><spring:message code="subject.definition.form.effectiveDate"
                                                    text="subject.definition.form.effectiveDate"/></td>
                <td class="frm-fld">${formBean.effectiveDateStr}</td>
            </tr>

            <tr>
                <td class="frm-lbl"><spring:message code="subject.definition.form.expiryDate"
                                                    text="subject.definition.form.expiryDate"/></td>
                <td class="frm-fld">${formBean.expiryDateStr}</td>
            </tr>

        </table>


        <br/>
        <br/>

        <div class="button-container alignCenter">
            <table>
                <tr>
                    <td>
                        <a href="<%= request.getContextPath()%>/app/subjectdefinition.htm?id=${formBean.subjectDefinition.id}&amp;action=edit"
                           id="edit" title="<spring:message code="formButton.edit"/>">
                            <spring:message code="formButton.edit"/></a>
                    </td>
                    <td>
                        <a href="<%= request.getContextPath()%>/app/subjectdefinition.htm"
                           title="<spring:message code="formButton.cancel"/>"><spring:message
                                code="formButton.cancel"/></a>
                    </td>
                </tr>
            </table>
        </div>
    </div>
</div>
<%@include file="includes/footer.jsp" %>
