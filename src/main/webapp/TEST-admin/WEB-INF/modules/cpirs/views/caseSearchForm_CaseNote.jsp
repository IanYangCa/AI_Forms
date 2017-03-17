<div id="div_caseNoteContent">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.caseNoteContent"
                                                text="caseSearchForm.caseNoteContent"/></td>
            <td class="frm-fld"><form:input path="caseNoteContent" size="40" tabindex="30"/></td>
        </tr>
    </table>
</div>
<div id="div_caseNoteAuthor">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.caseNoteAuthor"
                                                text="caseSearchForm.caseNoteAuthor"/></td>
            <td class="frm-fld">
                <form:select id="caseNoteAuthor" path="caseNoteAuthor" style="width: 35em;" tabindex="31">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.caseNoteAuthorMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>
<div id="div_caseNoteEffectiveDate">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.caseNoteEffectiveDate"
                                                text="caseSearchForm.caseNoteEffectiveDate"/></td>
            <td class="frm-fld">
                <spring:message code="caseSearchForm.dateFrom" text="caseSearchForm.dateFrom"/>
                <form:input path="caseNoteEffectiveDateS" tabindex="32" cssClass="datePickerPlaceholderClass"/>
                <spring:message code="caseSearchForm.dateTo" text="caseSearchForm.dateTo"/>
                <form:input path="caseNoteEffectiveDateE" tabindex="33" cssClass="datePickerPlaceholderClass"/>
            </td>
        </tr>
    </table>
</div>