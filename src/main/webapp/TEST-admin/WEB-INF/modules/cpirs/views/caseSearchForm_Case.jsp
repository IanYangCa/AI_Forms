<div id="divCaseHead">

</div>

<div id="div_caseNo">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.caseNo" text="caseSearchForm.caseNo"/></td>
            <td class="frm-fld"><form:input path="caseNo" size="30" tabindex="10"/></td>
        </tr>
    </table>
</div>
<div id="div_caseType">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.caseType" text="caseSearchForm.caseType"/></td>
            <td class="frm-fld">
                <form:select id="caseTypeId" path="caseTypeId" style="width: 35em;" tabindex="11">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.caseTypeMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>

<div id="div_caseSubType">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.caseSubType"
                                                text="caseSearchForm.caseSubType"/></td>
            <td class="frm-fld">
                <form:select id="caseSubTypeId" path="caseSubTypeId" style="width: 35em;" tabindex="12">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.caseSubTypeMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>

<div id="div_primaryOfficer">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.primaryOfficer"
                                                text="caseSearchForm.primaryOfficer"/></td>
            <td class="frm-fld">
                <form:select path="primaryOfficer" style="width: 20em;" tabindex="13">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.primaryOffiersMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>


<div id="div_casePriority">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.casePriority"
                                                text="caseSearchForm.casePriority"/></td>
            <td class="frm-fld">
                <form:select id="casePriorityId" path="casePriorityId" style="width: 15em;" tabindex="14">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.casePriorityMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>
<div id="div_caseActivity">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.caseActivity" text="caseSearchForm.caseActivity"/></td>
            <td class="frm-fld">
                <form:select id="caseActivityId" path="caseActivityId" style="width: 20em;" tabindex="15">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.caseActivityMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>
<div id="div_caseStatus">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.caseStatus" text="caseSearchForm.caseStatus"/></td>
            <td class="frm-fld">
                <form:select id="caseStatusId" path="caseStatusId" style="width: 15em;" tabindex="16">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.caseStatusMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>
<div id="div_caseOutcome">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.caseOutcome"
                                                text="caseSearchForm.caseOutcome"/></td>
            <td class="frm-fld">
                <form:select id="caseOutcomeId" path="caseOutcomeId" style="width: 25em;" tabindex="17">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.caseOutcomeMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>
<div id="div_caseReceivedDate">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.receivedDate"
                                                text="caseSearchForm.receivedDate"/></td>
            <td class="frm-fld">
                <spring:message code="caseSearchForm.dateFrom" text="caseSearchForm.dateFrom"/>
                <form:input path="caseReceivedDateS" tabindex="18" cssClass="datePickerPlaceholderClass"/>
                <spring:message code="caseSearchForm.dateTo" text="caseSearchForm.dateTo"/>
                <form:input path="caseReceivedDateE" tabindex="19" cssClass="datePickerPlaceholderClass"/>
            </td>
        </tr>
    </table>
</div>

<div id="div_caseClosedDate">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.closedDate" text="caseSearchForm.closedDate"/></td>
            <td class="frm-fld">
                <spring:message code="caseSearchForm.dateFrom" text="caseSearchForm.dateFrom"/>
                <form:input path="caseClosedDateS" tabindex="20" cssClass="datePickerPlaceholderClass"/>
                <spring:message code="caseSearchForm.dateTo" text="caseSearchForm.dateTo"/>
                <form:input path="caseClosedDateE" tabindex="21" cssClass="datePickerPlaceholderClass"/>
            </td>
        </tr>
    </table>


</div>
<!-- new -->