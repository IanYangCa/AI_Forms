<fieldset>
    <legend><spring:message code="caseTombstone.title" text="caseTombstone.title"/></legend>
    <table class="form-table">
        <tr>
            <td class="frm-lbl2"><spring:message code="caseTombstone.subjectName"
                                                 text="caseTombstone.subjectName"/></td>
            <td class="frm-fld2"><span  style="display:block;width:250px;word-wrap:break-word;" >${fn:escapeXml(caseTombstone.subjectName)}</span></td>
            <td class="frm-lbl2"><spring:message code="caseTombstone.contact" text="caseTombstone.contact"/></td>
            <td class="frm-fld2">${caseTombstone.primaryContactBusinessName}</td>
        </tr>
        <tr>
            <td class="frm-lbl2"><spring:message code="caseTombstone.subjectType"
                                                 text="caseTombstone.subjectType"/></td>
            <td class="frm-fld2">${caseTombstone.subjectType}</td>
            <td class="frm-lbl2"><spring:message code="caseTombstone.priority" text="caseTombstone.priority"/></td>
            <td class="frm-fld2">${caseTombstone.priority}</td>
        </tr>
        <tr>
            <td class="frm-lbl2"><spring:message code="caseTombstone.primaryOfficer"
                                                 text="caseTombstone.primaryOfficer"/></td>
            <td class="frm-fld2">${caseTombstone.primaryOfficer}</td>
            <td class="frm-lbl2"><spring:message code="caseTombstone.activity" text="caseTombstone.activity"/></td>
            <td class="frm-fld2">${caseTombstone.activity}</td>
        </tr>
        <tr>
            <td class="frm-lbl2"><spring:message code="caseTombstone.type" text="caseTombstone.type"/></td>
            <td class="frm-fld2">${caseTombstone.type}</td>
            <td class="frm-lbl2"><spring:message code="caseTombstone.dateReceived"
                                                 text="caseTombstone.dateReceived"/></td>
            <td class="frm-fld2">${caseTombstone.dateReceived}</td>
        </tr>
        <tr>
            <td class="frm-lbl2"><spring:message code="caseTombstone.subType" text="caseTombstone.subType"/></td>
            <td class="frm-fld2">${caseTombstone.subType}</td>
            <td class="frm-lbl2"></td>
            <td class="frm-fld2"></td>
        </tr>
    </table>
</fieldset>