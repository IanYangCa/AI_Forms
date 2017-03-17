<div id="div_productSpecification">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.productSpecification"
                                                text="caseSearchForm.productSpecification"/></td>
            <td class="frm-fld"><form:input path="productSpecification" size="40" maxlength="256" tabindex="91"/></td>
        </tr>
    </table>
</div>
<div id="div_productSpecificationLowerlevel">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.productSpecificationLowerlevel"
                                                text="caseSearchForm.productSpecificationLowerlevel"/></td>
            <td class="frm-fld"><form:input path="productSpecificationLowerlevel" size="40" maxlength="256"
                                            tabindex="92"/></td>
        </tr>
    </table>
</div>
<div id="div_productSpecificationNominalLevel">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.productSpecificationNominalLevel"
                                                text="caseSearchForm.productSpecificationNominalLevel"/></td>
            <td class="frm-fld"><form:input path="productSpecificationNominalLevel" size="40" maxlength="256"
                                            tabindex="93"/></td>
        </tr>
    </table>
</div>
<div id="div_productSpecificationUpperLevel">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.productSpecificationUpperLevel"
                                                text="caseSearchForm.productSpecificationUpperLevel"/></td>
            <td class="frm-fld"><form:input path="productSpecificationUpperLevel" size="40" maxlength="256"
                                            tabindex="94"/></td>
        </tr>
    </table>
</div>
<div id="div_productSpecificationMayContainType">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.productSpecificationMayContainType"
                                                text="caseSearchForm.productSpecificationMayContainType"/></td>
            <td class="frm-fld">
                <form:checkbox path="productSpecificationMayContainTypeId" tabindex="95"/>

            </td>

        </tr>
    </table>
</div>
<div id="div_productSpecificationValidationType">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.productSpecificationValidationType"
                                                text="caseSearchForm.productSpecificationValidationType"/></td>
            <td class="frm-fld">
                <form:select id="productSpecificationValidationTypeId" path="productSpecificationValidationTypeId"
                             style="width: 35em;" tabindex="96">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.productSpecificationValidationTypeMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>