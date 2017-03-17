<div id="divProductHead">

</div>
<div id="div_productBrandName">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.productBrandName"
                                                text="caseSearchForm.productBrandName"/></td>
            <td class="frm-fld"><form:input path="productBrandName" size="40" maxlength="40" tabindex="63"/></td>
        </tr>
    </table>
</div>

<div id="div_productNotifiersReference">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.productNotifiersReference"
                                                text="caseSearchForm.productNotifiersReference"/></td>
            <td class="frm-fld"><form:input path="productNotifiersReference" size="40" maxlength="40"
                                            tabindex="64"/></td>
        </tr>
    </table>
</div>
<div id="div_productLicenseNumber">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.productLicenseNumber"
                                                text="caseSearchForm.productLicenseNumber"/></td>
            <td class="frm-fld"><form:input path="productLicenseNumber" size="20" maxlength="20" tabindex="65"/></td>
        </tr>
    </table>
</div>
<div id="div_productRegulatoryType">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.productRegulatoryType"
                                                text="caseSearchForm.productRegulatoryType"/></td>
            <td class="frm-fld">
                <form:select id="productRegulatoryTypeId" path="productRegulatoryTypeId" style="width: 35em;"
                             tabindex="66">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.productRegulatoryTypeMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>
<div id="div_productRegulatoryId">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.productRegulatoryId"
                                                text="caseSearchForm.productRegulatoryId"/></td>
            <td class="frm-fld"><form:input path="productRegulatoryId" size="50" maxlength="50" tabindex="67"/></td>
        </tr>
    </table>
</div>

<div id="div_productStatusType">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.productStatusType"
                                                text="caseSearchForm.productStatusType"/></td>
            <td class="frm-fld">
                <form:select id="productStatusTypeId" path="productStatusTypeId" style="width: 35em;" tabindex="68">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.productStatusTypeMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>
<div id="div_productModelNumber">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.productModelNumber"
                                                text="caseSearchForm.productModelNumber"/></td>
            <td class="frm-fld"><form:input path="productModelNumber" size="40" maxlength="40" tabindex="69"/></td>
        </tr>
    </table>
</div>


<div id="div_productSerialNumber">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.productSerialNumber"
                                                text="caseSearchForm.productSerialNumber"/></td>
            <td class="frm-fld"><form:input path="productSerialNumber" size="40" maxlength="40" tabindex="69"/></td>
        </tr>
    </table>
</div>
<div id="div_productDateCodes">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.productDateCodes"
                                                text="caseSearchForm.productDateCodes"/></td>
            <td class="frm-fld"><form:input path="productDateCodes" size="40" maxlength="40" tabindex="70"/></td>
        </tr>
    </table>
</div>
<div id="div_productBarCode">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.productUPC" text="caseSearchForm.productUPC"/></td>
            <td class="frm-fld"><form:input path="productBarCode" size="60" maxlength="60" tabindex="71"/></td>
        </tr>
    </table>
</div>
<div id="div_productBatchNumber">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.productBatchNumber"
                                                text="caseSearchForm.productBatchNumber"/></td>
            <td class="frm-fld"><form:input path="productBatchNumber" size="40" maxlength="40" tabindex="72"/></td>
        </tr>
    </table>
</div>

<div id="div_productCertification">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.productCertification"
                                                text="caseSearchForm.productCertification"/></td>
            <td class="frm-fld"><form:input path="productCertification" size="40" maxlength="40" tabindex="73"/></td>
        </tr>
    </table>
</div>
<div id="div_productOriginCountry">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.productOriginCountry"
                                                text="caseSearchForm.productoriginCountry"/></td>
            <td class="frm-fld"><form:input path="productOriginCountry" size="40" maxlength="40" tabindex="74"/></td>
        </tr>
    </table>
</div>
<div id="div_productContainerSize">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.productContainerSize"
                                                text="caseSearchForm.productContainerSize"/></td>
            <td class="frm-fld"><form:input path="productContainerSize" size="40" maxlength="40" tabindex="74"/></td>
        </tr>
    </table>
</div>
<div id="div_productDescription">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.productDescription"
                                                text="caseSearchForm.productDescription"/></td>
            <td class="frm-fld"><form:input path="productDescription" size="40" maxlength="40" tabindex="75"/></td>
        </tr>
    </table>
</div>
<div id="div_productReferenceId">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.productReferenceId"
                                                text="caseSearchForm.productReferenceId"/></td>
            <td class="frm-fld"><form:input path="productReferenceId" size="40" maxlength="40" tabindex="76"/></td>
        </tr>
    </table>
</div>