<%@include file="includes/header.jsp" %>


<script type="text/javascript">
    function setFocus() {
        $("#firstLink").focus();
    }
    function validate() {
        return true;
    }
    $(document).ready(function () {

        var src = "${formBean.caseId}";
        case_tombstone_static(src, "${contextPath}");
    });


</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseSubjectView_category">

        <h1>
            <spring:message code="caseForm.view" text="caseForm.view"/>&nbsp;
            ${formBean.subjectDefName }&nbsp;
            <spring:message code="subject.title.category" text="subject.title.category"/>
        </h1>
        <c:if test="${not empty formBean.locker}">
            <div class="deepyellowBG"><spring:message code="caseViewForm.caseLockedBy"/>&nbsp;${formBean.locker}</div>
        </c:if>
        <c:if test="${isSuperUser && (not empty formBean.locker)}">
            <a href="<%= request.getContextPath()%>/app/caseSubjectCategory.htm?caseId=${formBean.caseId }&originalId=${formBean.originalId}&position=${formBean.position }&action=unlockView">
                <spring:message code="caseViewForm.unlockCase"/>
            </a>
        </c:if>
        <form:form action="${contextPath}/app/caseSubjectCategory.htm"
                   modelAttribute="formBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">


            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <form:input path="caseId" id="caseId" type="hidden"/>
            <form:input path="position" id="position" type="hidden"/>
            <form:input path="id" id="id" type="hidden"/>


            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${formBean.prompt }</strong></form:label>
            </p>
            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.caseNo" text="caseViewForm.caseNo"/></td>
                    <td class="frm-fld">
                        <strong>${formBean.caseNo }</strong>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld">
                        <div id="tombstone_data"></div>
                    </td>
                </tr>

                <tr id="orig">
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseCategory_DeleteForm.original"
                                                        text="caseEdit_CaseCategory_DeleteForm.original"/></td>
                    <td class="frm-fld"><category:display category="${formBean.original}" full="true"/></td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseCategory_EditForm.updateDate"
                                        text="caseEdit_CaseCategory_EditForm.updateDate"/>
                    </td>
                    <td class="frm-fld">
                            ${formBean.updateDate}
                    </td>
                </tr>
            </table>
            <br/>

            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td>
                            <c:choose>
                                <c:when test="${empty formBean.locker && isAuthorized}">
                                    <a href="<%= request.getContextPath()%>/app/caseSubjectCategory.htm?caseId=${formBean.caseId}&originalId=${formBean.originalId}&updateDate=${formBean.updateDate}&position=${formBean.position}&action=edit"
                                       id="firstLink">
                                        <spring:message code="formButton.edit" text="formButton.edit"/></a>
                                </c:when>
                                <c:otherwise>
                                    <a style="text-decoration:none;color:#888"><spring:message code="formButton.edit"
                                                                                               text="formButton.edit"/></a>
                                </c:otherwise>
                            </c:choose>
                        </td>
                        <td>
                            <c:choose>
                                <c:when test="${empty formBean.locker && isAuthorized}">
                                    <a href="<%= request.getContextPath()%>/app/caseSubjectCategory.htm?caseId=${formBean.caseId}&originalId=${formBean.originalId}&updateDate=${formBean.updateDate}&position=${formBean.position}&action=delete">
                                        <spring:message code="formButton.delete" text="formButton.delete"/></a>
                                </c:when>
                                <c:otherwise>
                                    <a style="text-decoration:none;color:#888"><spring:message code="formButton.delete"
                                                                                               text="formButton.delete"/></a>
                                </c:otherwise>
                            </c:choose>
                        </td>
                        <td>
                            <input type="hidden" name="caseId" id="caseId" value="${formBean.caseId}">
                            <input type="submit" name="cancel" id="firstLink"
                                   value="<spring:message code="formButton.back" text="formButton.back"/>"/>
                        </td>

                    </tr>
                </table>
            </div>
        </form:form>

    </div>
</div>
<%@include file="includes/footer.jsp" %>