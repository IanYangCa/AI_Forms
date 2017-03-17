<%@include file="includes/header.jsp" %>
<%@ page import="hc.radar.domain.online.users.User" %>
<%@ page import="hc.radar.app.controller.CpirsHelper" %>
<%@ page import="hc.radar.app.service.CpirsServiceConstants" %>
<%@ page import="hc.radar.domain.online.note.Note" %>
<%@ page import="hc.radar.domain.online.lookup.Role" %>
<%@ page import="hc.radar.domain.online.task.BringForward" %>
<%@ page import="hc.radar.app.controller.CaseEdit_LinkSyncCaseFormBean" %>
<%
    String slocale = RequestContextUtils.getLocale(request).toString();
%>
<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#cancel").focus();
    }
    $(document).ready(function () {

        var src = "${linkSyncCaseFormBean.srcCaseId}";
        case_tombstone_toggle(src, "${contextPath}");

    });
</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_CaseMetaForm">

        <h1><spring:message code="caseEdit_CaseDeSyncForm.title" text="caseEdit_CaseDeSyncForm.title"/></h1>
        <form:form action="${contextPath}/app/caseedit_casedesync.htm"
                   modelAttribute="linkSyncCaseFormBean"
                   name="frm"
                   method="post"
                   onsubmit="return validate();">


            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <form:input path="srcCaseId" id="srcCaseId" type="hidden"/>
            <form:input path="srcCaseNo" id="srcCaseNo" type="hidden"/>
            <form:input path="dstCaseId" id="dstCaseId" type="hidden"/>
            <form:input path="dstCaseNo" id="dstCaseNo" type="hidden"/>
            <form:input path="cmdCode" id="cmdCode" type="hidden"/>
            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${linkSyncCaseFormBean.prompt }</strong></form:label>
            </p>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseSearchForm.caseNo" text="caseSearchForm.caseNo"/></td>
                    <td class="frm-fld">
                        <strong>${linkSyncCaseFormBean.srcCaseNo }</strong>
            	<span class="button-container">
		            <input type="button" value="<spring:message code="formButton.detail" text="formButton.detail"/>"
                           id="tombstone_btn"/>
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
                <%
                    CaseEdit_LinkSyncCaseFormBean formBean = (CaseEdit_LinkSyncCaseFormBean) request.getAttribute("linkSyncCaseFormBean");

                    if (formBean.getCmdCode() == 1) {
                %>
                 	<spring:message code="caseEdit_CaseDeSyncForm.prompt.desyncall"
                                    text="caseEdit_CaseDeSyncForm.prompt.desyncall"/>
                 	
                 <%
                 } else {
                 %>
					<spring:message code="caseEdit_CaseDeSyncForm.prompt.desync"
                                    text="caseEdit_CaseDeSyncForm.prompt.desync"/>
                 	
                 <%}%>
                 	</span>
                            <br/><br/>
                        </td>
                    </tr>
                    <tr>
                        <td align="center">
                            <input type="submit" name="cancel" id="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="save" id="save"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>
                        </td>
                    </tr>
                </table>
            </div>
        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>