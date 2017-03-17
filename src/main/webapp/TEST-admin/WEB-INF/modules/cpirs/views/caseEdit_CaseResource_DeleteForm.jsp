<%@include file="includes/header.jsp" %>

<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#cancel").focus();
    }
    $(document).ready(function () {

        var src = "${caseResourceFormBean.caseId}";
        case_tombstone_toggle(src, "${contextPath}");

    });

</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_CaseResourceForm">

        <h1><spring:message code="caseEditForm.resources.delete.selected"
                            text="caseEditForm.resources.delete.selected"/></h1>
        <c:if test="${not empty caseResourceFormBean.locker}">
            <div class="deepyellowBG"><spring:message
                    code="caseViewForm.caseLockedBy"/>&nbsp;${caseResourceFormBean.locker}</div>
        </c:if>
        <c:if test="${(sessionScope.isAuthorized || isSuperUser) && (not empty caseResourceFormBean.locker)}">
            <a href="<%= request.getContextPath()%>/app/caseedit_caseresource.htm?caseId=${caseResourceFormBean.caseId }&resourceId=${caseResourceFormBean.resourceId}&action=unlockView">
                <spring:message code="caseViewForm.unlockCase"/>
            </a>
        </c:if>
        <form:form action="${contextPath}/app/caseedit_caseresource.htm"
                   modelAttribute="caseResourceFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data">

            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <form:input path="caseId" id="caseId" type="hidden"/>
            <form:input path="caseNo" id="caseNo" type="hidden"/>
            <form:input path="resourceId" id="resourceId" type="hidden"/>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseMetaForm.caseNo"
                                                        text="caseEdit_CaseMetaForm.caseNo"/></td>
                    <td class="frm-fld">
                        <strong>${caseResourceFormBean.caseNo}</strong>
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
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEditForm.resources.name" text="caseEditForm.resources.name"/>
                    </td>
                    <td class="frm-fld">${caseResourceFormBean.resourceName}</td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEditForm.resources.function" text="caseEditForm.resources.function"/>
                    </td>
                    <td class="frm-fld">${caseResourceFormBean.functionName}</td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEditForm.resources.activity" text="caseEditForm.resources.activity"/>
                    </td>
                    <td class="frm-fld">${caseResourceFormBean.activityName}</td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEditForm.resources.status" text="caseEditForm.resources.status"/>
                    </td>
                    <td class="frm-fld">${caseResourceFormBean.statusName}</td>
                </tr>
            </table>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td align="center">
                            <span class="caseEditPrompt"><spring:message code="caseEdit.form.prompt.delete.resource"
                                                                         text="caseEdit.form.prompt.delete.resource"/></span>
                            <br/><br/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <c:set var="disableBtn" value=" disabled='disabled'"/>
                            <c:if test="${empty caseResourceFormBean.locker && (sessionScope.isAuthorized || isSuperUser) }">
                                <c:set var="disableBtn" value=""/>
                            </c:if>
                            <input type="submit" name="cancel" id="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="delete" id="delete"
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