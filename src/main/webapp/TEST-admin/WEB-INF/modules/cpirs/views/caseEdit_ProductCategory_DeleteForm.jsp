<%@include file="includes/header.jsp" %>

<script type="text/javascript">

    function setFocus() 
    {
        $("#cancel").focus();
    }

    $(document).ready(function ()
    {
        var src = "${productCategoryFormBean.caseId}";
        case_tombstone_toggle(src, "${contextPath}");
    });

</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_ProductCategoryForm">

        <h1><spring:message code="caseEdit_ProductCategoryForm.delete.title"
                            text="caseEdit_ProductCategoryForm.delete.title"/></h1>
        <form:form action="${contextPath}/app/caseedit_productcategory.htm"
                   modelAttribute="productCategoryFormBean"
                   name="frm"
                   method="post">


            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <form:input path="caseId" id="caseId" type="hidden"/>
            <form:input path="position" id="position" type="hidden"/>
            <form:input path="id" id="id" type="hidden"/>
            <form:input path="productId" id="productId" type="hidden"/>
            <form:input path="prdctCategoryId" id="prdctCategoryId" type="hidden"/>


            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${productCategoryFormBean.prompt }</strong></form:label>
            </p>
            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.caseNo" text="caseViewForm.caseNo"/></td>
                    <td class="frm-fld">
                        <strong>${productCategoryFormBean.caseNo }</strong>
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
                <tr id="orig">
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseCategory_DeleteForm.original"
                                                        text="caseEdit_CaseCategory_DeleteForm.original"/></td>
                        <%--   <td class="frm-fld">${productCategoryFormBean.productCategories.label}</td>--%>
                    <td class="frm-fld"><category:display category="${productCategoryFormBean.original}"
                                                          full="true"/></td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_ProductCategory_EditForm.updateDate"
                                        text="caseEdit_ProductCategory_EditForm.updateDate"/>
                    </td>
                    <td class="frm-fld">
                            ${productCategoryFormBean.updateDate}
                    </td>
                </tr>
            </table>
            <br/>

            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td align="center">
                            <span class="caseEditPrompt"><spring:message code="caseEdit.form.prompt.delete.category"
                                                                         text="caseEdit.form.prompt.delete.category"/></span>
                            <br/><br/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <c:set var="disableBtn" value=" disabled='disabled'"/>
                            <c:if test="${isAuthorized}">
                                <c:set var="disableBtn" value=""/>
                            </c:if>
                            <input type="submit" name="cancel" id="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="delete" id="delete"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>"
                                   class="active" ${disableBtn }/>
                        </td>
                    </tr>
                </table>
            </div>
        </form:form>

    </div>
</div>
<%@include file="includes/footer.jsp" %>