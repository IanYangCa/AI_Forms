<div id="divDocumentHead">

</div>
<div id="div_documentTitle">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.docTitle"
                                                text="caseSearchForm.docTitle"/></td>
            <td class="frm-fld"><form:input path="docTitle" size="65" maxlength="256" tabindex="202"/></td>
        </tr>
    </table>
</div>
<div id="div_documentType">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.docType"
                                                text="caseSearchForm.docType"/></td>
            <td class="frm-fld">
                <form:select id="" path="docType" style="width: 30em;"
                             tabindex="203">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.docTypeMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>
<div id="div_documentAuthority">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.docAuthority"
                                                text="caseSearchForm.docAuthority"/></td>
            <td class="frm-fld"><form:input path="docAuthority" size="65" maxlength="128" tabindex="204"/></td>
        </tr>
    </table>
</div>
<div id="div_documentEffectiveDate">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.docEffectiveDate.from"
                                                text="caseSearchForm.docEffectiveDate.from"/></td>
            <td class="frm-fld"><form:input path="docEffectiveDateS"  type="text" cssClass="datePickerPlaceholderClass" size="20" tabindex="205"/>
            <spring:message code="caseSearchForm.docEffectiveDate.to"
                                                text="caseSearchForm.docEffectiveDate.to"/><form:input path="docEffectiveDateE"  type="text" cssClass="datePickerPlaceholderClass" size="20" tabindex="206"/></td>

        </tr>
    </table>
</div>
<div id="div_documentMedium">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.docMedium"
                                                text="caseSearchForm.docMedium"/></td>
            <td class="frm-fld">
                <form:select id="" path="docMedium" style="width: 30em;"
                             tabindex="207">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.docMediumMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>
<div id="div_documentLocation">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.docLocation"
                                                text="caseSearchForm.docLocation"/></td>
            <td class="frm-fld"><form:input path="docLocation" size="65" maxlength="750" tabindex="208"/></td>
        </tr>
    </table>
</div>
<div id="div_documentFileName">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.documentFileName"
                                                text="caseSearchForm.documentFileName"/></td>
            <td class="frm-fld"><form:input path="documentFileName" size="65" maxlength="128" tabindex="209"/></td>
        </tr>
    </table>
</div>
<div id="div_documentFileExtensionType">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.documentFileExtensionType"
                                                text="caseSearchForm.documentFileExtensionType"/></td>
            <td class="frm-fld">
                <form:select id="documentFileExtensionTypeId" path="documentFileExtensionTypeId" style="width: 30em;"
                             tabindex="210">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.documentFileExtensionTypeMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>
<div id="div_documentContent">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.documentContent"
                                                text="caseSearchForm.documentContent"/></td>
            <td class="frm-fld"><form:input path="documentContent" size="65" tabindex="211"/></td>
        </tr>
    </table>
</div>
<div id="div_documentModifiedBy">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.docModifiedBy"
                                                text="caseSearchForm.docModifiedBy"/></td>
            <td class="frm-fld">
                <form:select id="" path="docModifiedBy" style="width: 30em;"
                             tabindex="212">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.docModifiedByMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>

<div id="div_documentModifiedDate">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.docModifiedDate.from"
                                                text="caseSearchForm.docModifiedDate.from"/></td>
            <td class="frm-fld"><form:input path="docModifiedDateS"  type="text" cssClass="datePickerPlaceholderClass" size="20" tabindex="213"/>
            <spring:message code="caseSearchForm.docModifiedDate.to"
                                                text="caseSearchForm.docModifiedDate.to"/><form:input path="docModifiedDateE"  type="text" cssClass="datePickerPlaceholderClass" size="20" tabindex="214"/></td>
        </tr>
    </table>
</div>
