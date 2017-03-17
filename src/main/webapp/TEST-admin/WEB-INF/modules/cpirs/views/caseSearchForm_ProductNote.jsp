<div id="div_productNoteContent">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.productNoteContent"
                                                text="caseSearchForm.productNoteContent"/></td>
            <td class="frm-fld"><form:input path="productNoteContent" size="40" maxlength="40" tabindex="84"/></td>
        </tr>
    </table>
</div>
<div id="div_productNoteAuthor">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.productNoteAuthor"
                                                text="caseSearchForm.productNoteAuthor"/></td>
            <td class="frm-fld">
                <form:select id="productNoteAuthor" path="productNoteAuthor" style="width: 35em;" tabindex="85">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.productNoteAuthorMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>
<div id="div_productNoteEffectiveDate">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.productNoteEffectiveDate"
                                                text="caseSearchForm.productNoteEffectiveDate"/></td>
            <td class="frm-fld">
                <spring:message code="caseSearchForm.dateFrom" text="caseSearchForm.dateFrom"/>
                <form:input path="productNoteEffectiveDateS" tabindex="86" cssClass="datePickerPlaceholderClass"/>
                <spring:message code="caseSearchForm.dateTo" text="caseSearchForm.dateTo"/>
                <form:input path="productNoteEffectiveDateE" tabindex="87" cssClass="datePickerPlaceholderClass"/>
            </td>
        </tr>
    </table>
</div>