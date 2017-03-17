<%@include file="includes/header.jsp" %>

<%
    String slocale = RequestContextUtils.getLocale(request).toString();
%>
<script type="text/javascript">


    function validate() {
        return true;
    }
    function setFocus() {
        $("#firstLink").focus();
    }

    $(document).ready(function () {
        var src = "${caseNumberCrossWalkFormBean.caseId}";
        case_tombstone_static(src, "${contextPath}");
    });

</script>
<div class="content">

    <div id="caseNumberCrossWalkForm">
        <h1><spring:message code="caseEdit_CaseNumberCrossWalkForm.title_view"
                            text="caseEdit_CaseNumberCrossWalkForm.title_view"/></h1>
        <c:if test="${not empty caseNumberCrossWalkFormBean.locker}">
            <div class="deepyellowBG"><spring:message
                    code="caseViewForm.caseLockedBy"/>&nbsp;${caseNumberCrossWalkFormBean.locker}</div>
        </c:if>
        <c:if test="${(sessionScope.isAuthorized || isSuperUser) && (not empty caseNumberCrossWalkFormBean.locker)}">
            <a href="${pageContext.request.contextPath }/app/caseedit_casenumbercrosswalk.htm?caseId=${caseNumberCrossWalkFormBean.caseId }&caseNo=${caseNumberCrossWalkFormBean.caseNo }&caseNumberCrossWalkId=${caseNumberCrossWalkFormBean.id }&action=unlockView"
               id="firstLink">
                <spring:message code="caseViewForm.unlockCase"/>
            </a>
        </c:if>
        <form:form action="${pageContext.request.contextPath}/app/caseedit_casenumbercrosswalk.htm"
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
                    <td class="frm-fld"><strong>${caseNumberCrossWalkFormBean.caseNo }</strong></td>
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
                        <td>
                            <c:choose>
                                <c:when test="${empty caseNumberCrossWalkFormBean.locker && (sessionScope.isAuthorized || isSuperUser)}">
                                    <a href="${pageContext.request.contextPath }/app/caseedit_casenumbercrosswalk.htm?caseId=${caseNumberCrossWalkFormBean.caseId}&caseNo=${caseNumberCrossWalkFormBean.caseNo}&caseNumberCrossWalkId=${caseNumberCrossWalkFormBean.id}&action=edit"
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
                                <c:when test="${empty caseNumberCrossWalkFormBean.locker && (sessionScope.isAuthorized || isSuperUser)}">
                                    <a href="${pageContext.request.contextPath }/app/caseedit_casenumbercrosswalk.htm?caseId=${caseNumberCrossWalkFormBean.caseId}&caseNo=${caseNumberCrossWalkFormBean.caseNo}&caseNumberCrossWalkId=${caseNumberCrossWalkFormBean.id}&action=delete">
                                        <spring:message code="formButton.delete" text="formButton.delete"/></a>
                                </c:when>
                                <c:otherwise>
                                    <a style="text-decoration:none;color:#888"><spring:message code="formButton.delete"
                                                                                               text="formButton.delete"/></a>
                                </c:otherwise>
                            </c:choose>
                        </td>
                        <td>
                            <input type="hidden" name="caseId" id="caseId"
                                   value="${caseNumberCrossWalkFormBean.caseId}">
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