<%@include file="includes/header.jsp" %>

<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#groupId").focus();
    }
    function resetStatus() {
        //if Resource State is changed set the Status back to In Queue.
        var objStatus = document.getElementById('statusId');
        objStatus.value = "51";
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
        <c:choose>
            <c:when test="${caseResourceFormBean.resourceId == ''}">
                <h1><spring:message code="caseEditForm.resources.create.new"
                                    text="caseEditForm.resources.create.new"/></h1>
            </c:when>
            <c:otherwise>
                <h1><spring:message code="caseEditForm.resources.edit.selected"
                                    text="caseEditForm.resources.edit.selected"/></h1>
                <c:if test="${not empty caseResourceFormBean.locker}">
                    <div class="deepyellowBG"><spring:message
                            code="caseViewForm.caseLockedBy"/>&nbsp;${caseResourceFormBean.locker}</div>
                </c:if>
                <c:if test="${(sessionScope.isAuthorized || isSuperUser) && (not empty caseResourceFormBean.locker)}">
                    <a href="<%= request.getContextPath()%>/app/caseedit_caseresource.htm?caseId=${caseResourceFormBean.caseId }&resourceId=${caseResourceFormBean.resourceId}&action=unlockView">
                        <spring:message code="caseViewForm.unlockCase"/>
                    </a>
                </c:if>
            </c:otherwise>
        </c:choose>
        <form:form action="${contextPath}/app/caseedit_caseresource.htm"
                   modelAttribute="caseResourceFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">

            <span><spring:message code="caseEdit.form.error.legend" text="caseEdit.form.error.legend"/></span>
            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${caseResourceFormBean.prompt }</strong></form:label>
            </p>
            <form:input path="caseId" id="caseId" type="hidden"/>
            <form:input path="caseNo" id="caseNo" type="hidden"/>
            <form:input path="caseProgramId" id="caseProgramId" type="hidden"/>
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
                        <span class="required"/><spring:message code="caseEditForm.resources.group"
                                                                text="caseEditForm.resources.group"/>
                    </td>
                    <td class="frm-fld">
                        <form:select path="groupId" id="groupId" style="width: 25em;">
                            <option value=""></option>
                            <form:options items="${caseResourceFormBean.groupMap}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <strong><spring:message code="caseEditForm.assign.or" text="caseEditForm.assign.or"/></strong>&nbsp;<spring:message
                            code="caseEditForm.resources.user" text="caseEditForm.resources.user"/>
                    </td>
                    <td class="frm-fld">
                        <form:select path="userId" style="width: 25em;">
                            <option value=""></option>
                            <form:options items="${caseResourceFormBean.resourceMap}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <span class="required"/><spring:message code="caseEditForm.resources.function"
                                                                text="caseEditForm.resources.function"/>
                    </td>
                    <td class="frm-fld">
                        <form:select path="functionId" style="width: 25em;">
                            <option value=""></option>
                            <form:options items="${caseResourceFormBean.functionMap}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEditForm.resources.activity" text="caseEditForm.resources.activity"/>
                    </td>
                    <td class="frm-fld">
                        <form:select path="activityId" style="width: 25em;" onchange="javascript:resetStatus()">
                            <option value=""></option>
                            <form:options items="${caseResourceFormBean.activityMap}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEditForm.resources.status" text="caseEditForm.resources.status"/>
                    </td>
                    <td class="frm-fld">
                        <form:select path="statusId" style="width: 25em;">
                            <form:options items="${caseResourceFormBean.statusMap}"/>
                        </form:select>
                    </td>
                </tr>
            </table>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td align="center" colspan="2">
                            <c:choose>
                                <c:when test="${empty caseResourceFormBean.resourceId }">
                                    <span class="caseEditPrompt"><spring:message
                                            code="caseEdit.form.prompt.add.resource"
                                            text="caseEdit.form.prompt.add.resource"/></span>
                                </c:when>
                                <c:otherwise>
                                    <span class="caseEditPrompt"><spring:message code="caseEdit.form.prompt.edit"
                                                                                 text="caseEdit.form.prompt.edit"/></span>
                                </c:otherwise>
                            </c:choose>
                            <br/><br/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <c:set var="disableBtn" value=" disabled='disabled'"/>
                            <c:if test="${empty caseResourceFormBean.locker && (sessionScope.isAuthorized || isSuperUser) }">
                                <c:set var="disableBtn" value=""/>
                            </c:if>
                            <input type="submit" name="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="save"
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