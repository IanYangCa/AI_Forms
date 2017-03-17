<!-- new -->
<div id="div_substanceRegulatoryType">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.substanceRegulatoryType"
                                                text="caseSearchForm.substanceRegulatoryType"/></td>
            <td class="frm-fld">
                <form:select id="substanceRegulatoryTypeId" path="substanceRegulatoryTypeId" style="width: 35em;"
                             tabindex="113">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.substanceRegulatoryTypeMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>
<div id="div_substanceRegulatoryId">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.substanceRegulatoryId"
                                                text="caseSearchForm.substanceRegulatoryId"/></td>
            <td class="frm-fld"><form:input path="substanceRegulatoryId" size="45" maxlength="45" tabindex="114"/></td>
        </tr>
    </table>
</div>
<div id="div_substanceName">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.substanceName"
                                                text="caseSearchForm.substanceName"/></td>
            <td class="frm-fld"><form:input path="substanceName" size="40" maxlength="40" tabindex="115"/></td>
        </tr>
    </table>
</div>
<div id="div_substanceStatusType">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.substanceStatusType"
                                                text="caseSearchForm.substanceStatusType"/></td>
            <td class="frm-fld">
                <form:select id="substanceStatusTypeId" path="substanceStatusTypeId" style="width: 35em;"
                             tabindex="116">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.substanceStatusTypeMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>