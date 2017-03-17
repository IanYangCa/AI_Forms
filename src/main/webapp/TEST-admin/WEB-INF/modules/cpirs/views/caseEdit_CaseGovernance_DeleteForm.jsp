<%@include file="includes/header.jsp" %>

<%
    String slocale = RequestContextUtils.getLocale(request).toString();
%>
<script type="text/javascript">

    //Setup array of select controls
    var selectControls = new Array();

    function validate() {
        return true;
    }

    function setFocus() {
        $("#cancel").focus();
    }

    $(document).ready(function () {

        var src = "${caseGovernanceFormBean.caseId}";
        case_tombstone_toggle(src, "${contextPath}");

    });

</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_CaseGovernance_DeleteForm">

        <h1><spring:message code="caseEdit_CaseGovernance_DeleteForm.title"
                            text="caseEdit_CaseGovernance_DeleteForm.title"/></h1>

        <form:form action="${contextPath}/app/caseedit_casegovernance.htm"
                   modelAttribute="caseGovernanceFormBean"
                   name="frm"
                   method="post">

            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <form:input path="caseId" id="caseId" type="hidden"/>
            <form:input path="caseNo" id="caseNo" type="hidden"/>
            <form:input path="position" id="position" type="hidden"/>
            <form:input path="id" id="id" type="hidden"/>
            <form:input path="originalId" id="originalId" type="hidden"/>
            <form:input path="caseGovernanceId" id="caseGovernanceId" type="hidden"/>

            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${caseGovernanceFormBean.prompt }</strong></form:label>
            </p>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseGovernance_DeleteForm.caseNo"
                                                        text="caseEdit_CaseGovernance_DeleteForm.caseNo"/></td>
                    <td class="frm-fld"><strong>${caseGovernanceFormBean.caseNo }</strong>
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
                <tr id="orig">
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseGovernance_DeleteForm.original"
                                                        text="caseEdit_CaseGovernance_DeleteForm.original"/></td>
                    <td class="frm-fld"><category:display category="${caseGovernanceFormBean.original}"
                                                          full="true"/></td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseGovernance_EditForm.updateDate"
                                        text="caseEdit_CaseGovernance_EditForm.updateDate"/>
                    </td>
                    <td class="frm-fld">
                            ${caseGovernanceFormBean.updateDate}
                    </td>
                </tr>
            </table>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td align="center">
                            <span class="caseEditPrompt"><spring:message code="caseEdit.form.prompt.delete.governance"
                                                                         text="caseEdit.form.prompt.delete.governance"/></span>
                            <br/><br/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <c:set var="disableBtn" value=" disabled='disabled'"/>
                            <c:if test="${isAuthorized}">
                                <c:set var="disableBtn" value=""/>
                            </c:if>
                            <input type="submit" name="cancel" id="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="confirm" id="confirm"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>"
                                   class="active" ${disableBtn }/>
                        </td>
                    </tr>
                </table>
            </div>
        </form:form>

    </div>
</div>
<%@include file="includes/footer.jsp" %>