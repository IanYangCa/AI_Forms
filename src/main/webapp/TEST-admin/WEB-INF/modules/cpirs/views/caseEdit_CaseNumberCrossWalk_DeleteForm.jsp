<%@include file="includes/header.jsp" %>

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

        var src = "${caseNumberCrossWalkFormBean.caseId}";
        case_tombstone_toggle(src, "${contextPath}");

    });

</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseNumberCrossWalkForm">
        <h1><spring:message code="caseEdit_CaseNumberCrossWalkForm.title_delete"
                            text="caseEdit_CaseNumberCrossWalkForm.title_delete"/></h1>
        <c:if test="${not empty caseNumberCrossWalkFormBean.locker}">
            <div class="deepyellowBG"><spring:message
                    code="caseViewForm.caseLockedBy"/>&nbsp;${caseNumberCrossWalkFormBean.locker}</div>
        </c:if>
        <c:if test="${(sessionScope.isAuthorized || isSuperUser) && (not empty caseNumberCrossWalkFormBean.locker)}">
            <a href="${pageContext.request.contextPath }/app/caseedit_casenumbercrosswalk.htm?caseId=${caseNumberCrossWalkFormBean.caseId }&caseNo=${caseNumberCrossWalkFormBean.caseNo }&caseNumberCrossWalkId=${caseNumberCrossWalkFormBean.id }&action=unlockDelete">
                <spring:message code="caseViewForm.unlockCase"/>
            </a>
        </c:if>
        <form:form action="${contextPath}/app/caseedit_casenumbercrosswalk.htm"
                   modelAttribute="caseNumberCrossWalkFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">

            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${caseNumberCrossWalkFormBean.prompt }</strong></form:label>
            </p>
            </br>
            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseNumberCrossWalkForm.caseNo"
                                                        text="caseEdit_CaseNumberCrossWalkForm.caseNo"/></td>
                    <td class="frm-fld">
                        <strong>${caseNumberCrossWalkFormBean.caseNo }</strong>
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
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseNumberCrossWalkForm.systemTypeID"
                                                        text="caseEdit_CaseNumberCrossWalkForm.systemTypeID"/></td>
                    <td class="frm-fld">${caseNumberCrossWalkFormBean.systemTypeIDStr }</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseNumberCrossWalkForm.systemID"
                                                        text="caseEdit_CaseNumberCrossWalkForm.systemID"/></td>
                    <td class="frm-fld">${caseNumberCrossWalkFormBean.systemID }</td>

                </tr>

            </table>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td align="center">
                            <span class="caseEditPrompt"><spring:message
                                    code="caseEdit.form.prompt.delete.caseNumberCrossWalk"
                                    text="caseEdit.form.prompt.delete.caseNumberCrossWalk"/></span>
                            <br/><br/>
                        </td>
                    </tr>

                    <td>
                        <input type="hidden" name="caseNumberCrossWalkId" id="caseNumberCrossWalkId"
                               value="${caseNumberCrossWalkFormBean.id}">
                        <input type="hidden" name="caseId" id="caseId" value="${caseNumberCrossWalkFormBean.caseId}">
                        <c:set var="disableBtn" value=" class='active' disabled='disabled'"/>
                        <c:if test="${empty caseNumberCrossWalkFormBean.locker && (sessionScope.isAuthorized || isSuperUser)}">
                            <c:set var="disableBtn" value=""/>
                        </c:if>
                        <input type="submit" name="cancel" id="cancel"
                               value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                        <input type="submit" name="confirm" id="confirm"
                               value="<spring:message code="formButton.yes" text="formButton.yes"/>" ${disableBtn }/>
                    </td>
                    </tr>
                </table>
            </div>
        </form:form>

    </div>
</div>
<%@include file="includes/footer.jsp" %>