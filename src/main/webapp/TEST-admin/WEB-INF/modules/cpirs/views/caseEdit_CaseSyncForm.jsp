<%@include file="includes/header.jsp" %>

<%
    String slocale = RequestContextUtils.getLocale(request).toString();
%>
<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#src_tombstone_btn").focus();
    }
    $(document).ready(function () {

        var src = "${linkSyncCaseFormBean.srcCaseId}";
       	case_tombstone_toggle(src, "${contextPath}", $("#src_tombstone_data"), $("#src_tombstone_btn"));
       	
        var dst = "${linkSyncCaseFormBean.dstCaseId}";
      	case_tombstone_toggle(dst, "${contextPath}", $("#dst_tombstone_data"), $("#dst_tombstone_btn"));
      	
        var lead = "${linkSyncCaseFormBean.leader}";
        case_tombstone_toggle(lead, "${contextPath}", $("#lead_tombstone_data"), $("#lead_tombstone_btn"));

    });
</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_CaseMetaForm">

        <h1><spring:message code="caseEdit_CaseSyncForm.title" text="caseEdit_CaseSyncForm.title"/></h1>
        <form:form action="${contextPath}/app/caseedit_casesync.htm"
                   modelAttribute="linkSyncCaseFormBean"
                   name="frm"
                   method="post"
                   onsubmit="return validate();">

            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <form:input path="srcCaseId" id="srcCaseId" type="hidden"/>
            <form:input path="srcCaseNo" id="srcCaseNo" type="hidden"/>
            <form:input path="dstCaseId" id="dstCaseId" type="hidden"/>
            <form:input path="dstCaseNo" id="dstCaseNo" type="hidden"/>
            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${linkSyncCaseFormBean.prompt }</strong></form:label>
            </p>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseSyncForm.currentCaseNo"
                                                        text="caseEdit_CaseSyncForm.currentCaseNo"/></td>
                    <td class="frm-fld">
                        <strong>${linkSyncCaseFormBean.srcCaseNo}</strong>
            <span class="button-container">
            <input type="button" value="<spring:message code="formButton.detail" text="formButton.detail"/>"
                   id="src_tombstone_btn"/>
            </span>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld">
                        <div id="src_tombstone_data"></div>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld"><br/></td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseSyncForm.selectCaseNo"
                                                        text="caseEdit_CaseSyncForm.selectCaseNo"/></td>
                    <td class="frm-fld">
                        <strong>${linkSyncCaseFormBean.dstCaseNo}</strong>
            <span class="button-container">
            <input type="button" value="<spring:message code="formButton.detail" text="formButton.detail"/>"
                   id="dst_tombstone_btn"/>
            </span>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld">
                        <div id="dst_tombstone_data"></div>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld"><br/></td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseSyncForm.leadCaseNo"
                                                        text="caseEdit_CaseSyncForm.leadCaseNo"/></td>
                    <td class="frm-fld">
                        <strong>${linkSyncCaseFormBean.leaderCaseNo}</strong>
            <span class="button-container">
            <input type="button" value="<spring:message code="formButton.detail" text="formButton.detail"/>"
                   id="lead_tombstone_btn"/>
            </span>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld">
                        <div id="lead_tombstone_data"></div>
                    </td>
                </tr>
            </table>

            <br/>

            <div class="button-container alignCenter">
                <table width="100%">
                    <tr>
                        <td align="center">
                 	<span class="caseEditPrompt">
                 	<spring:message code="caseEdit_CaseSyncForm.prompt.save" text="caseEdit_CaseSyncForm.prompt.save"/>
                 	</span>
                            <br/><br/>
                        </td>
                    </tr>
                    <tr>
                        <td align="center">
                            <input type="submit" name="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="save"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>
                        </td>
                    </tr>
                </table>
            </div>
        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>