<%@include file="includes/header.jsp" %>

<%
    String slocale = RequestContextUtils.getLocale(request).toString();
%>
<script type="text/javascript">


    function validate() {
        return true;
    }
    function setFocus() {
        $("#systemTypeID").focus();
    }
    function limitAreaFieldText(targetField, maxSize) {
        if (targetField.value.length > maxSize) {
            targetField.value = targetField.value.substring(0, maxSize);
        }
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
    <c:set var="editAction">
        <%= CpirsUIConstants.EDIT%>
    </c:set>

    <div id="caseNumberCrossWalkForm">

        <c:choose>
            <c:when test="${caseNumberCrossWalkFormBean.action==editAction}">
                <h1><spring:message code="caseEdit_CaseNumberCrossWalkForm.title_edit"
                                    text="caseEdit_CaseNumberCrossWalkForm.title_edit"/></h1>
                <c:if test="${not empty caseNumberCrossWalkFormBean.locker}">
                    <div class="deepyellowBG"><spring:message
                            code="caseViewForm.caseLockedBy"/>&nbsp;${caseNumberCrossWalkFormBean.locker}</div>
                </c:if>
                <c:if test="${(sessionScope.isAuthorized || isSuperUser) && (not empty caseNumberCrossWalkFormBean.locker)}">
                    <a href="${pageContext.request.contextPath }/app/caseedit_casenumbercrosswalk.htm?caseId=${caseNumberCrossWalkFormBean.caseId }&caseNo=${caseNumberCrossWalkFormBean.caseNo }&caseNumberCrossWalkId=${caseNumberCrossWalkFormBean.id }&action=unlockView">
                        <spring:message code="caseViewForm.unlockCase"/>
                    </a>
                </c:if>
            </c:when>
            <c:otherwise>
                <h1><spring:message code="caseEdit_CaseNumberCrossWalkForm.title_add"
                                    text="caseEdit_CaseNumberCrossWalkForm.title_add"/></h1>
            </c:otherwise>
        </c:choose>

        <form:form action="${contextPath}/app/caseedit_casenumbercrosswalk.htm"
                   modelAttribute="caseNumberCrossWalkFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">
            <form:input path="caseId" id="caseId" type="hidden"/>
            <form:input path="caseNo" id="caseNo" type="hidden"/>
            <form:input path="id" id="id" type="hidden"/>
            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${caseNumberCrossWalkFormBean.prompt }</strong></form:label>
            </p>
            <span><spring:message code="general.form.mandatory.field" text="general.form.mandatory.field"/></span>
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
                    <td class="frm-lbl"><span class="formError">*</span><spring:message
                            code="caseEdit_CaseNumberCrossWalkForm.systemTypeID"
                            text="caseEdit_CaseNumberCrossWalkForm.systemTypeID"/></td>
                    <td class="frm-fld">
                        <form:select path="systemTypeID" id="systemTypeID" style="width: 30em; ">
                            <form:options items="${caseNumberCrossWalkFormBean.systemTypeIDMap}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>

                    <td class="frm-lbl"><span class="formError">*</span><spring:message
                            code="caseEdit_CaseNumberCrossWalkForm.systemID"
                            text="caseEdit_CaseNumberCrossWalkForm.systemID"/></td>
                    <td><form:textarea rows="1" cols="60" path="systemID" id="systemID" type="text"
                                       onkeyup="limitAreaFieldText(this,60);"/></td>

                </tr>

            </table>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <c:choose>
                        <c:when test="${caseNumberCrossWalkFormBean.action==editAction}">
                            <tr>
                                <td align="center">
                                    <span class="caseEditPrompt"><spring:message code="caseEdit.form.prompt.edit"
                                                                                 text="caseEdit.form.prompt.edit"/></span>
                                    <br/><br/>
                                </td>
                            </tr>
                        </c:when>
                        <c:otherwise>
                            <tr>
                                <td align="center">
                                    <span class="caseEditPrompt"><spring:message
                                            code="caseEdit.form.prompt.add.caseNumberCrossWalk"
                                            text="caseEdit.form.prompt.add.caseNumberCrossWalk"/></span>
                                    <br/><br/>
                                </td>
                            </tr>
                        </c:otherwise>
                    </c:choose>
                    <tr>
                        <td>

                            <input type="submit" name="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <c:choose>
                                <c:when test="${caseNumberCrossWalkFormBean.action==editAction}">
                                    <c:set var="disableBtn" value="class='active' disabled='disabled'"/>
                                    <c:if test="${(sessionScope.isAuthorized || isSuperUser) && empty caseNumberCrossWalkFormBean.locker }">
                                        <c:set var="disableBtn" value=""/>
                                    </c:if>
                                    <input type="submit" name="saveEdit"
                                           value="<spring:message code="formButton.yes" text="formButton.yes"/>" ${disableBtn }/>
                                </c:when>
                                <c:otherwise>
                                    <input type="submit" name="saveAdd"
                                           value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>
                                </c:otherwise>
                            </c:choose>

                        </td>
                    </tr>
                </table>
            </div>
        </form:form>

    </div>
</div>
<%@include file="includes/footer.jsp" %>