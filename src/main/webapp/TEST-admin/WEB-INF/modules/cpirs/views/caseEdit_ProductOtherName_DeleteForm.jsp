<%@include file="includes/header.jsp" %>

<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#cancel").focus();
    }
    $(document).ready(function () {

        var src = "${caseEdit_ProductOtherNameFormBean.caseId}";
        case_tombstone_toggle(src, "${contextPath}");

    });
</script>

<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_ProductOtherNameForm">

        <h1><spring:message code="caseEdit_ProductOtherNameForm.delete.title"
                            text="caseEdit_ProductOtherNameForm.delete.title"/></h1>
        <form:form action="${contextPath}/app/caseedit_productothername.htm"
                   modelAttribute="caseEdit_ProductOtherNameFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data">

            <form:input path="id" id="id" type="hidden"/>
            <form:input path="productId" id="productId" type="hidden"/>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_ProductOtherNameForm.caseNo"
                                                        text="caseEdit_ProductOtherNameForm.caseNo"/></td>
                    <td class="frm-fld">
                        <strong>${caseEdit_ProductOtherNameFormBean.caseNo}</strong>
                	<span class="button-container">
						<input type="button" value="<spring:message code="formButton.detail" text="formButton.detail"/>"
                               id="tombstone_btn"/>
					</span>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld">
                        <div id="tombstone_data"></div>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_ProductOtherNameForm.otherName"
                                                        text="caseEdit_ProductOtherNameForm.otherName"/></td>
                    <td class="frm-fld">${caseEdit_ProductOtherNameFormBean.otherName }</td>
                </tr>
            </table>
            <br/>

            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td align="center">
                            <span class="caseEditPrompt"><spring:message
                                    code="caseEdit.form.prompt.delete.productOtherName"
                                    text="caseEdit.form.prompt.delete.productOtherName"/></span>
                            <br/><br/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type="hidden" name="id" id="id" value="${caseEdit_ProductOtherNameFormBean.id}"/>
                            <input type="hidden" name="caseId" id="caseId"
                                   value="${caseEdit_ProductOtherNameFormBean.caseId}"/>
                            <input type="hidden" name="caseNo" id="caseNo"
                                   value="${caseEdit_ProductOtherNameFormBean.caseNo}"/>
                            <input type="submit" name="cancel" id="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="deleteConfirm" id="deleteConfirm"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>
                        </td>
                    </tr>
                </table>
            </div>
        </form:form>

    </div>
</div>
<%@include file="includes/footer.jsp" %>
