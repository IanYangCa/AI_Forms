<%@include file="includes/header.jsp" %>
<%@include file="archiveWizard_ProductIndexDisplay.jsp" %>


<div class="content">
    <c:set var="contextPath">
        <%=request.getContextPath()%>
    </c:set>

    <div id="weightedSearch_ProductDetail">

        <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
        %>
        <h1><spring:message code="weightedSearch_ProductForm.header_archiveMode.detail"
                            text="weightedSearch_ProductForm.header_archiveMode.detail"/></h1>
        <%
        } else {
        %>
        <h1><spring:message code="weightedSearch_ProductForm.header.detail"
                            text="weightedSearch_ProductForm.header.detail"/></h1>
        <%
            }
        %>

        <form:form action="${contextPath}/app/weightedsearch_product.htm"
                   modelAttribute="weightedSearch_ProductDetail" name="frm"
                   method="post"
                   onsubmit="return validate();">

            <form:errors path="*" cssClass="formError" htmlEscape="false"/>

            <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
            %>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseProductForm.prompt.archivingText"
                                                         text="archiveWizard_CaseProductForm.prompt.archivingText"/></span>
            <span class="caseEditPrompt"><%=productIndex %> </span>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseProductForm.prompt.of"
                                                         text="archiveWizard_CaseProductForm.prompt.of"/></span>
            <span class="caseEditPrompt"><%=productListSize %> </span>
            <%} %>

            <table class="form-table">

                <tr>
                    <td class="frm-lbl"><spring:message code="weightedSearch_ProductForm.programName"/>:</td>
                    <td class="frm-fld">${programName}</td>
                </tr>


                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.brandName"
                                        text="weightedSearch_ProductForm.brandName"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="brandName">${weightedSearch_ProductDetail.brandName}</form:label>
                    </td>
                </tr>
				
				<tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.productLicenseNumber"
                                        text="weightedSearch_ProductForm.productLicenseNumber"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="regulatoryId">${weightedSearch_ProductDetail.productLicenseNumber}</form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.regulatoryIdType"
                                        text="weightedSearch_ProductForm.regulatoryIdType"/>
                    </td>
                    <td class="frm-fld">
                        <form:label
                                path="regulatoryIdType">${weightedSearch_ProductDetail.regulatoryIdTypeString}</form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.regulatoryId"
                                        text="weightedSearch_ProductForm.regulatoryId"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="regulatoryId">${weightedSearch_ProductDetail.regulatoryId}</form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.statusId"
                                        text="weightedSearch_ProductForm.statusId"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="statusId">${weightedSearch_ProductDetail.statusIdString}</form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.modelNumber"
                                        text="weightedSearch_ProductForm.modelNumber"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="modelNumber">${weightedSearch_ProductDetail.modelNumber}</form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.serialNumber"
                                        text="weightedSearch_ProductForm.serialNumber"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="serialNumber">${weightedSearch_ProductDetail.serialNumber}</form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.dateCodes"
                                        text="weightedSearch_ProductForm.dateCodes"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="dateCodes">${weightedSearch_ProductDetail.dateCodes}</form:label>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.upc" text="weightedSearch_ProductForm.upc"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="upc">${weightedSearch_ProductDetail.upc}</form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.batchNumber"
                                        text="weightedSearch_ProductForm.batchNumber"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="batchNumber">${weightedSearch_ProductDetail.batchNumber}</form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.certificationNumber"
                                        text="weightedSearch_ProductForm.certificationNumber"/>
                    </td>
                    <td class="frm-fld">
                        <form:label
                                path="certificationNumber">${weightedSearch_ProductDetail.certificationNumber}</form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.originCountry"
                                        text="weightedSearch_ProductForm.originCountry"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="originCountry">${weightedSearch_ProductDetail.originCountry}</form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.containerSize"
                                        text="weightedSearch_ProductForm.containerSize"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="originCountry">${weightedSearch_ProductDetail.containerSize}</form:label>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.description"
                                        text="weightedSearch_ProductForm.description"/>
                    </td>
                    <td class="frm-fld">
                        <form:label path="description">${weightedSearch_ProductDetail.description}</form:label>
                    </td>
                </tr>
            </table>

            <%@include file="weightedSearch_NoteList.jsp" %>

            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td>

                            <input type="hidden" name="caseId" id="caseId" value="${caseId}">
                            <input type="hidden" name="productId" id="productId"
                                   value="${weightedSearch_ProductDetail.id}">
                            <input type="submit" name="backDetail"
                                   value="<spring:message code="formButton.back" text="formButton.back"/>"/>
                            <input type="submit" name="select" id="select"
                                   value="<spring:message code="formButton.select" text="formButton.select"/>"/>

                        </td>
                    </tr>
                </table>
            </div>
        </form:form></div>
</div>
<%@include file="includes/footer.jsp" %>
<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#select").focus();
    }
</script>