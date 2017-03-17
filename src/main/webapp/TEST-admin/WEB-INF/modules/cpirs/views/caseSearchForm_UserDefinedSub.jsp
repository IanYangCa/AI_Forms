<div id="div_caseUserDefinedSubjectType">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.caseUserDefinedSubjectType"
                                                text="caseSearchForm.caseUserDefinedSubjectType"/></td>
            <td class="frm-fld">
                <form:select id="caseUserDefinedSubjectType" path="caseUserDefinedSubjectType" style="width: 35em;"
                             tabindex="133">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.caseUserDefinedSubjectTypeMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>

<div id="div_caseUserDefinedRegulatoryType">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.caseUserDefinedRegulatoryType"
                                                text="caseSearchForm.caseUserDefinedRegulatoryType"/></td>
            <td class="frm-fld">
                <form:select id="caseUserDefinedRegulatoryTypeId" path="caseUserDefinedRegulatoryTypeId"
                             style="width: 35em;" tabindex="134">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.caseUserDefinedRegulatoryTypeMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>
<div id="div_caseUserDefinedRegulatoryId">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.caseUserDefinedRegulatoryId"
                                                text="caseSearchForm.caseUserDefinedRegulatoryId"/></td>
            <td class="frm-fld"><form:input path="caseUserDefinedRegulatoryId" size="45" maxlength="45"
                                            tabindex="135"/></td>
        </tr>
    </table>
</div>
<div id="div_caseUserDefinedName">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.caseUserDefinedName"
                                                text="caseSearchForm.caseUserDefinedName"/></td>
            <td class="frm-fld"><form:input path="caseUserDefinedName" size="40" maxlength="40" tabindex="136"/></td>
        </tr>
    </table>
</div>
<div id="div_caseUserDefinedStatusType">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.caseUserDefinedStatusType"
                                                text="caseSearchForm.caseUserDefinedStatusType"/></td>
            <td class="frm-fld">
                <form:select id="caseUserDefinedStatusTypeId" path="caseUserDefinedStatusTypeId" style="width: 35em;"
                             tabindex="137">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.caseUserDefinedStatusTypeMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>