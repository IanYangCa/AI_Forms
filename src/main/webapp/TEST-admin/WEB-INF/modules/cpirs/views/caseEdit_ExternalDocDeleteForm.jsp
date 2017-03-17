<%@include file="includes/header.jsp" %>

<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#deleteNo").focus();
    }
</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_ExternalDocDeleteForm">
        <h1><spring:message code="caseExternalDocDelete.formHeader.delete"
                            text="caseExternalDocDelete.formHeader.delete"/></h1>
        <c:if test="${not empty caseEdit_ExternalDocDeleteMoveFormBean.locker}">
            <div class="deepyellowBG"><spring:message
                    code="caseViewForm.caseLockedBy"/>&nbsp;${caseEdit_ExternalDocDeleteMoveFormBean.locker}</div>
        </c:if>
        <c:if test="${(sessionScope.isAuthorized || isSuperUser) && (not empty caseEdit_ExternalDocDeleteMoveFormBean.locker)}">
        <c:when test="${caseEdit_ExternalDocDeleteMoveFormBean.formVersion>=8 && caseEdit_ExternalDocDeleteMoveFormBean.hcxss==1}">
        	<a href="<%= request.getContextPath()%>/HtmlFormTemplateRetrieval?uuid=${caseEdit_ExternalDocDeleteMoveFormBean.uuid}&filename=${caseEdit_ExternalDocDeleteMoveFormBean.title}&formId=${caseEdit_ExternalDocDeleteMoveFormBean.formIdentifer}&lang=en&caseId=${caseEdit_ExternalDocDeleteMoveFormBean.caseId }" onclick="window.open(this.href); return false;" onkeypress="window.open(this.href); return false;">${caseEdit_InternalDocFormBean.title} </a><br>
			<a href="<%= request.getContextPath()%>/JsonObjectDocRetrieval1?uuid=${caseEdit_ExternalDocDeleteMoveFormBean.uuid}&filename=${caseEdit_ExternalDocDeleteMoveFormBean.title}&formId=${caseEdit_ExternalDocDeleteMoveFormBean.formIdentifer}&lang=en&caseId=${caseEdit_ExternalDocDeleteMoveFormBean.caseId }" onclick="window.open(this.href); return false;" onkeypress="window.open(this.href); return false;">${caseEdit_InternalDocFormBean.title} </a>
			
		</c:when
		<otherwise>
            <a href="<%= request.getContextPath()%>/app/caseedit_externaldoc.htm?caseId=${caseEdit_ExternalDocDeleteMoveFormBean.caseId }&incidentId=${caseEdit_ExternalDocDeleteMoveFormBean.incidentId}&caseNo=${caseEdit_ExternalDocDeleteMoveFormBean.caseNo }&dateSubmitted=${caseEdit_ExternalDocDeleteMoveFormBean.dateSubmitted}&action=unlockDelete">
                <spring:message code="caseViewForm.unlockCase"/>
            </a>
        </otherwise>
        </c:if>
        <form:form action="${contextPath}/app/caseedit_externaldoc.htm"
                   modelAttribute="caseEdit_ExternalDocDeleteMoveFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">

            <form:input path="caseId" id="caseId" type="hidden"/>
            <form:input path="caseNo" id="caseNo" type="hidden"/>
            <form:input path="incidentId" id="incidentId" type="hidden"/>
            <form:input path="dateSubmitted" id="dateSubmitted" type="hidden"/>
            <form:input path="title" id="title" type="hidden"/>
            <form:errors path="*" cssClass="formError" htmlEscape="false"/>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseSearchForm.caseNo" text="caseSearchForm.caseNo"/></td>
                    <td class="frm-fld"><strong>${caseEdit_ExternalDocDeleteMoveFormBean.caseNo }</strong></td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseExternalDocDelete.form.dateSubmitted"
                                                        text="caseExternalDocDelete.form.dateSubmitted"/></td>
                    <td class="frm-fld">${caseEdit_ExternalDocDeleteMoveFormBean.dateSubmitted }</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseExternalDocDelete.form.title"
                                                        text="caseExternalDocDelete.form.title"/></td>
                    <td class="frm-fld">${caseEdit_ExternalDocDeleteMoveFormBean.title }</td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="caseExternalDocDelete.form.filenames"
                                                        text="caseExternalDocDelete.form.filenames"/></td>
                    <td class="frm-fld">
                        <form:textarea path="files" id="files" type="text" row="4" cols="60" readonly="true"
                                       style="color:#888;"/>
                    </td>
                </tr>

            </table>

            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td align="center">
                            <span class="caseEditPrompt"><spring:message code="caseExternalDocDelete.form.prompt.delete"
                                                                         text="caseExternalDocDelete.form.prompt.delete"/></span>
                            <br/><br/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <c:set var="disableBtn" value="class='active' disabled='disabled'"/>
                            <c:if test="${(sessionScope.isAuthorized || isSuperUser) && empty caseEdit_ExternalDocDeleteMoveFormBean.locker }">
                                <c:set var="disableBtn" value=""/>
                            </c:if>
                            <input type="submit" name="deleteNo" id="deleteNo"
                                   value="<spring:message code="caseExternalDocDelete.form.no" text="caseExternalDocDelete.form.no"/>"/>
                            <input type="submit" name="deleteYes" id="deleteYes"
                                   value="<spring:message code="caseExternalDocDelete.form.yes" text="caseExternalDocDelete.form.yes"/>" ${disableBtn }/>
                        </td>
                    </tr>
                </table>
            </div>
        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>
