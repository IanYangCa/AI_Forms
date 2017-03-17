<%@include file="includes/header.jsp" %>

<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#cancel").focus();
    }
    $(document).ready(function () {

        var src = "${caseProductFormBean.caseId}";
        case_tombstone_toggle(src, "${contextPath}");

    });
</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_CaseProductEditForm">
        <h1><spring:message code="caseEditForm.product.delete.title" text="caseEditForm.product.delete.title"/></h1>
        <form:form action="${contextPath}/app/caseedit_caseproduct.htm"
                   modelAttribute="caseProductFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">

            <form:errors path="*" cssClass="formError" htmlEscape="false"/>

            <table class="form-table">

                <tr>
                    <td class="frm-lbl"><spring:message code="caseSearchForm.caseNo" text="caseSearchForm.caseNo"/></td>
                    <td class="frm-fld">
                        <strong>${caseProductFormBean.caseNo }</strong>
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
                    <td class="frm-lbl"><spring:message code="caseEditForm.product.productId"
                                                        text="caseEditForm.product.productId"/></td>
                    <td class="frm-fld">${caseProductFormBean.productId}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.brandName"
                            text="caseEditForm.product.brandName"/></td>
                    <td class="frm-fld"><form:textarea path="product.brandName" id="mybrandName" type="text" rows="1" cols="70" maxlength="2000" readonly="true"/></td>
                </tr>
                <tr>
                <td class="frm-lbl"><spring:message
                        code="caseEditForm.product.notifierRef"
                        text="caseEditForm.product.notifierRef"/></td>
                <td class="frm-fld2" maxlength="1000" tabindex="31">${caseProductFormBean.product.notifierRef}</td>
                </tr>
                <tr>
                <td class="frm-lbl"><spring:message
                        code="caseEditForm.product.productLicenseNumber"
                        text="caseEditForm.product.productLicenseNumber"/></td>
                <td class="frm-fld2" maxlength="1000" tabindex="31">${caseProductFormBean.product.productLicenseNumber}</td>

                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.productRegulatoryIdType"
                            text="caseEditForm.product.productRegulatoryIdType"/></td>
                    <td class="frm-fld2" maxlength="255"
                        tabindex="31">${caseProductFormBean.product.regulatoryIdTypeString}</td>


                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.productRegulatoryId"
                            text="caseEditForm.product.productRegulatoryId"/></td>
                    <td class="frm-fld2" maxlength="255" tabindex="31">${caseProductFormBean.product.regulatoryId}</td>

                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.productStatusId"
                            text="caseEditForm.product.productStatusId"/></td>
                    <td class="frm-fld2" maxlength="255"
                        tabindex="31">${caseProductFormBean.product.statusIdString}</td>


                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.modelNumber"
                            text="caseEditForm.product.modelNumber"/></td>
                    <td class="frm-fld2" maxlength="1000" tabindex="32">${caseProductFormBean.product.modelNumber}</td>

                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.serialNumber"
                            text="caseEditForm.product.serialNumber"/></td>
                    <td class="frm-fld2" maxlength="1000" tabindex="33">${caseProductFormBean.product.serialNumber}</td>

                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.dateCode"
                            text="caseEditForm.product.dateCode"/></td>
                    <td class="frm-fld2" maxlength="1000" tabindex="34">${caseProductFormBean.product.dateCodes}</td>

                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.upc" text="caseEditForm.product.upc"/></td>
                    <td class="frm-fld2" maxlength="1000" tabindex="35">${caseProductFormBean.product.upc}</td>

                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.batchNumber" text="caseEditForm.product.batchNumber"/></td>
                    <td class="frm-fld2" maxlength="1000" tabindex="35">${caseProductFormBean.product.batchNumber}</td>

                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.certification"
                            text="caseEditForm.product.certification"/></td>
                    <td class="frm-fld2" maxlength="1000"
                        tabindex="36">${caseProductFormBean.product.certificationNumber}</td>

                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.originCountry"
                            text="caseEditForm.product.originCountry"/></td>
                    <td class="frm-fld2" maxlength="1000"
                        tabindex="36">${caseProductFormBean.product.originCountry}</td>

                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.containerSize"
                            text="caseEditForm.product.containerSize"/></td>
                    <td class="frm-fld2" maxlength="1000">${caseProductFormBean.product.containerSize}</td>
                                                                    
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.description"
                            text="caseEditForm.product.description"/></td>
                    <td class="frm-fld2" maxlength="1000" tabindex="36">${caseProductFormBean.product.description}</td>

                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.reference"
                            text="caseEditForm.product.reference"/></td>
                    <c:if test="${caseProductFormBean.product.referenceLink!=null && caseProductFormBean.product.referenceLink != 0}">
                        <td class="active" disabled="disabled" class="frm-fld2" maxlength="10"
                            tabindex="36">${caseProductFormBean.product.referenceLink}</td>
                    </c:if>
                </tr>

            </table>


            <br/>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td align="center">
                            <span class="caseEditPrompt"><spring:message code="caseEdit.form.prompt.delete.product"
                                                                         text="caseEdit.form.prompt.delete.product"/></span>
                            <br/><br/>
                        </td>
                    </tr>
                    <tr>

                        <td>

                            <input type="hidden" name="id" id="id" value="${caseProductFormBean.id}">
                            <input type="hidden" name="caseId" id="caseId" value="${caseProductFormBean.caseId}">
                            <input type="hidden" name="productId" id="productId"
                                   value="${caseProductFormBean.productId}">
                            <input type="hidden" name="caseNo" id="caseNo" value="${caseProductFormBean.caseNo}">
                            <input type="submit" name="cancel" id="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="delete" id="delete"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>

                        </td>
                    </tr>
                </table>
            </div>
        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>