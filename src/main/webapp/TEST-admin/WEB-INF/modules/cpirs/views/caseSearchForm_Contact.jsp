<div id="divContactHead">

</div>

<div id="div_primaryContact">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.primaryContact"
                                                text="caseSearchForm.primaryContact"/></td>
            <td class="frm-fld">
                <form:select id="primaryContactId" path="primaryContactId" style="width: 30em;" tabindex="171">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.primaryContactMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>
<div id="div_contactContext">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.primaryContactContext"
                                                text="caseSearchForm.primaryContactContext"/></td>
            <td class="frm-fld">
                <form:select id="contactContext" path="contactContext" style="width: 30em;" tabindex="172">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.contactContextMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>
<div id="div_contactBusinessName">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.contactBusinessName"
                                                text="caseSearchForm.contactBusinessName"/></td>
            <td class="frm-fld"><form:input path="contactBusinessName" size="40" maxlength="40" tabindex="173"/></td>
        </tr>
    </table>
</div>

<div id="div_contactAlternateBusinessName">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.alternateBusinessName"
                                                text="caseSearchForm.alternateBusinessName"/></td>
            <td class="frm-fld"><form:input path="contactAlternateBusinessName" size="40" maxlength="40"
                                            tabindex="174"/></td>
        </tr>
    </table>
</div>

<div id="div_contactOrganizationIdentifier">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.contactOrganizationIdentifier"
                                                text="caseSearchForm.contactOrganizationIdentifier"/></td>
            <td class="frm-fld"><form:input path="contactOrganizationIdentifier" size="10" maxlength="10" tabindex="175"/></td>
        </tr>
    </table>
</div>
<div id="div_contactName">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.primaryContactLegalName"
                                                text="caseSearchForm.primaryContactLegalName"/></td>
            <td class="frm-fld"><form:input path="contactName" size="40" maxlength="40" tabindex="176"/></td>
        </tr>
    </table>
</div>
<div id="div_contactTitle">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.contactTitle"
                                                text="caseSearchForm.contactTitle"/></td>
            <td class="frm-fld"><form:input path="contactTitle" size="40" maxlength="40" tabindex="177"/></td>
        </tr>
    </table>
</div>

<div id="div_contactAddress">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.contactAddress"
                                                text="caseSearchForm.contactAddress"/></td>
            <td class="frm-fld"><form:input path="contactAddress" size="40" maxlength="40" tabindex="178"/></td>
        </tr>
    </table>
</div>
<div id="div_contactCity">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.contactCity"
                                                text="caseSearchForm.contactCity"/></td>
            <td class="frm-fld"><form:input path="contactCity" size="40" maxlength="40" tabindex="179"/></td>
        </tr>
    </table>
</div>

<div id="div_contactRegion">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.primaryContactRegion"
                                                text="caseSearchForm.primaryContactRegion"/></td>
            <td class="frm-fld"><form:input path="contactRegion" size="40" maxlength="40" tabindex="180"/></td>
        </tr>
    </table>
</div>
<div id="div_contactPostalCode">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.contactPostalCode"
                                                text="caseSearchForm.contactPostalCode"/></td>
            <td class="frm-fld"><form:input path="contactPostalCode" size="40" maxlength="40" tabindex="181"/></td>
        </tr>
    </table>
</div>
<div id="div_contactCountry">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.contactCountry"
                                                text="caseSearchForm.contactCountry"/></td>
            <td class="frm-fld"><form:input path="contactCountry" size="40" maxlength="40" tabindex="182"/></td>
        </tr>
    </table>
</div>
<div id="div_contactInfo">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.contactInfo"
                                                text="caseSearchForm.contactInfo"/></td>
            <td class="frm-fld"><form:input path="contactInfo" size="40" maxlength="40" tabindex="183"/></td>
        </tr>
    </table>
</div>
<div id="div_contactInfoType">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.contactInfoType"
                                                text="caseSearchForm.contactInfoType"/></td>
            <td class="frm-fld">
                <form:select id="contactInfoTypeId" path="contactInfoTypeId" style="width: 30em;" tabindex="184">
                    <option value=""></option>
                    <form:options items="${caseSearchFormBeanAdvanced.contactInfoTypeMap}"/>
                </form:select>
            </td>
        </tr>
    </table>
</div>
<div id="div_contactReferenceId">
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.contactReferenceId"
                                                text="caseSearchForm.contactReferenceId"/></td>
            <td class="frm-fld"><form:input path="contactReferenceId" size="40" maxlength="40" tabindex="185"/></td>
        </tr>
    </table>
</div>