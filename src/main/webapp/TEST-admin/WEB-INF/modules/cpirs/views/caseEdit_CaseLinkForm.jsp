<%@include file="includes/header.jsp" %>
<%@ page import="hc.radar.app.controller.CaseEdit_LinkSyncCaseFormBean" %>

<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        document.getElementById("dstCaseNo").focus();
    }

    $(document).ready(function () {
        var src = "${linkSyncCaseFormBean.srcCaseId}";
        case_tombstone_static(src, "${contextPath}", $("#src_tombstone_data"));
        $("#tombstone_btn").click(function() {case_tombstone_dynamic($("#dstCaseNo").val(), "${contextPath}")});
    });
</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_CaseMetaForm">

        <h1><spring:message code="caseEdit_CaseLinkForm.title" text="caseEdit_CaseLinkForm.title"/></h1>
        <form:form action="${contextPath}/app/caseedit_caselink.htm"
                   modelAttribute="linkSyncCaseFormBean"
                   name="frm"
                   method="post"
                   onsubmit="return validate();">

            <span><spring:message code="caseEdit.form.error.legend" text="caseEdit.form.error.legend"/></span>
            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <form:input path="srcCaseId" id="srcCaseId" type="hidden"/>
            <form:input path="srcCaseNo" id="srcCaseNo" type="hidden"/>
            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${linkSyncCaseFormBean.prompt }</strong></form:label>
            </p>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseLinkForm.sourceCaseNo"
                                                        text="caseEdit_CaseLinkForm.sourceCaseNo"/></td>
                    <td class="frm-fld"><strong>${linkSyncCaseFormBean.srcCaseNo}</strong></td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld">
                        <div id="src_tombstone_data"></div>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld"><br/><br/></td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <span class="required"> </span>
                        <spring:message code="caseEdit_CaseLinkForm.linkToCaseNo"
                                        text="caseEdit_CaseLinkForm.linkToCaseNo"/>
                    </td>
                    <td class="frm-fld">
                        <form:input path="dstCaseNo" id="dstCaseNo" tabindex="1" maxlength="11" size="11"/>
            <span class="button-container">
            <input type="button" tabindex="2"
                   value="<spring:message code="formButton.detail" text="formButton.detail"/>" id="tombstone_btn"/>
            </span>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld">
                        <div id="tombstone_data"></div>
                    </td>
                </tr>
            </table>

            <br/>

            <div class="button-container alignCenter">
                <table width="100%">
                    <tr>
                        <td align="center">
                 	<span class="caseEditPrompt">
                 	<spring:message code="caseEdit_CaseLinkForm.prompt.save" text="caseEdit_CaseLinkForm.prompt.save"/>
                 	</span>
                            <br/><br/>
                        </td>
                    </tr>
                    <tr>
                        <td align="center">
                            <input type="submit" name="cancel" tabindex="3"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="save" tabindex="4"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>
                        </td>
                    </tr>
                </table>
            </div>
        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>