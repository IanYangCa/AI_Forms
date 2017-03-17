<div id="div_resource">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.resourceId" text="caseSearchForm.resourceId"/></td>
            <td class="frm-fld">
                <form:select id="resourceId" path="resourceId" style="width: 25em;" tabindex="195">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.resourceMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>
<div id="div_resourceFunctionType">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.resourceFunctionType"
                                                text="caseSearchForm.resourceFunctionType"/></td>
            <td class="frm-fld">
                <form:select id="resourceFunctionTypeId" path="resourceFunctionTypeId" style="width: 35em;"
                             tabindex="196">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.resourceFunctionTypeMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>
<div id="div_resourceActivityType">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.resourceActivityType"
                                                text="caseSearchForm.resourceActivityType"/></td>
            <td class="frm-fld">
                <form:select id="resourceActivityTypeId" path="resourceActivityTypeId" style="width: 35em;"
                             tabindex="197">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.resourceActivityTypeMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>
<div id="div_resourceStatusType">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.resourceStatusType"
                                                text="caseSearchForm.resourceStatusType"/></td>
            <td class="frm-fld">
                <form:select id="resourceStatusTypeId" path="resourceStatusTypeId" style="width: 35em;" tabindex="198">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.resourceStatusTypeMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>