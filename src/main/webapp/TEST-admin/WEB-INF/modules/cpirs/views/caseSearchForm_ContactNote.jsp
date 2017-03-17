<div id="div_contactNoteContent">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.contactNoteContent"
                                                text="caseSearchForm.contactNoteContent"/></td>
            <td class="frm-fld"><form:input path="contactNoteContent" size="40" maxlength="40" tabindex="188"/></td>
        </tr>
    </table>
</div>
<div id="div_contactNoteAuthor">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.contactNoteAuthor"
                                                text="caseSearchForm.contactNoteAuthor"/></td>
            <td class="frm-fld">
                <form:select id="contactNoteAuthor" path="contactNoteAuthor" style="width: 35em;" tabindex="189">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.contactNoteAuthorMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>
<div id="div_contactNoteEffectiveDate">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.contactNoteEffectiveDate"
                                                text="caseSearchForm.contactNoteEffectiveDate"/></td>
            <td class="frm-fld">
                <spring:message code="caseSearchForm.dateFrom" text="caseSearchForm.dateFrom"/>
                <form:input path="contactNoteEffectiveDateS" tabindex="190" cssClass="datePickerPlaceholderClass"/>
                <spring:message code="caseSearchForm.dateTo" text="caseSearchForm.dateTo"/>
                <form:input path="contactNoteEffectiveDateE" tabindex="191" cssClass="datePickerPlaceholderClass"/>
            </td>
        </tr>
    </table>
</div>