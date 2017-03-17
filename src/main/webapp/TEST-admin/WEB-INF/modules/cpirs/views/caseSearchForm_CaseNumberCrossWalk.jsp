<div id="div_caseNumberCrossWalk">

</div>
<div id="div_caseNumberSystemIDType">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.caseNumberSystemTypeID"
                                                text="caseSearchForm.caseNumberSystemTypeID"/></td>
            <td class="frm-fld">
                <form:select id="caseNumberSystemIDType" path="caseNumberSystemIDType" style="width: 10em;"
                             tabindex="25">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.caseNumberSystemIDTypeMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>


<div id="div_caseNumberSystemID">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.caseNumberSystemID"
                                                text="caseSearchForm.caseNumberSystemID"/></td>
            <td class="frm-fld"><form:input path="caseNumberSystemID" size="40" maxlength="40" tabindex="26"/></td>
        </tr>
    </table>
</div>


  