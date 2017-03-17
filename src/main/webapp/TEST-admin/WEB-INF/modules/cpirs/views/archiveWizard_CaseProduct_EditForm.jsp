<%@include file="includes/header.jsp" %>

<script type="text/javascript">
    function setFocus() {
        $("#cancel").focus();
    }
</script>
<div class="content">

    <c:set var="contextPath">
            <%= request.getContextPath()%>
    </c:set>


    <div id="archiveWizard_caseProduct">

        <h1><spring:message code="caseEditForm.product.title" text="caseEditForm.product.title"/></h1>
        <form:form action="${contextPath}/app/caseArchiveWizard.htm"
                   modelAttribute="caseArchiveWizardFormBean"
                   method="post">

            <form:errors path="*" cssClass="formError" htmlEscape="disable" element="div"/>
            <table>
                <tr>
                    <td class="frm-lbl"><spring:message code="ProductIndex" text="ProductIndex"/></td>
                    <td class="frm-fld"><form:input path="productIndex" maxlength="10"/></td>
                    <td class="frm-lbl"><spring:message code="of" text="of"/></td>
                    <td class="frm-fld"><form:input path="productListSize" maxlength="10"/></td>
                </tr>
            </table>
            <br/>

            <div class="button-container alignCenter">
                <form:hidden path="programName"/>

                <form:hidden path="programId"/>

                <form:hidden path="caseId"/>
                <input type="hidden" name="id" id="id" value="${caseArchiveWizardFormBean.caseId}">
                <input type="submit" name="cancelProduct" id="cancel"
                       value="<spring:message code="formButton.cancelArchival" text="formButton.cancelArchival"/>"/>
                <input type="submit" name="archiveProduct"
                       value="<spring:message code="formButton.next" text="formButton.next"/>"/>
            </div>
        </form:form>

    </div>
<%@include file="includes/footer.jsp" %>