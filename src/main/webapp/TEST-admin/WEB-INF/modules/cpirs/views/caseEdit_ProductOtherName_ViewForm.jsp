<%@include file="includes/header.jsp" %>

<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#firstLink").focus();
    }
    $(document).ready(function () {

        var src = "${caseEdit_ProductOtherNameFormBean.caseId}";
        case_tombstone_static(src, "${contextPath}");

    });
</script>

<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_ProductOtherNameForm">
        <form:form action="${contextPath}/app/caseedit_productothername.htm"
                   modelAttribute="caseEdit_ProductOtherNameFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data">
            <h1><spring:message code="caseEdit_ProductOtherNameForm.view.title"
                                text="caseEdit_ProductOtherNameForm.view.title"/></h1>
            <c:if test="${not empty caseEdit_ProductOtherNameFormBean.locker}">
                <div class="deepyellowBG"><spring:message
                        code="caseViewForm.caseLockedBy"/>&nbsp;${caseEdit_ProductOtherNameFormBean.locker}</div>
            </c:if>
            <c:if test="${(isSuperUser && not empty caseEdit_ProductOtherNameFormBean.locker)}">
                <a href="<%= request.getContextPath()%>/app/caseedit_productothername.htm?productId=${caseEdit_ProductOtherNameFormBean.productId}&caseId=${caseEdit_ProductOtherNameFormBean.caseId}&id=${caseEdit_ProductOtherNameFormBean.id}&action=unlockView">
                    <spring:message code="caseViewForm.unlockCase"/>
                </a>
            </c:if>
            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_ProductOtherNameForm.caseNo"
                                                        text="caseEdit_ProductOtherNameForm.caseNo"/></td>
                    <td class="frm-fld">
                        <strong>${caseEdit_ProductOtherNameFormBean.caseNo}</strong>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld">
                        <div id="tombstone_data"></div>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_ProductOtherNameForm.otherName"
                                                        text="caseEdit_ProductOtherNameForm.otherName"/></td>
                    <td class="frm-fld">${caseEdit_ProductOtherNameFormBean.otherName }</td>
                </tr>
            </table>
            <br/>

            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td>
                            <c:choose>
                                <c:when test="${empty caseEdit_ProductOtherNameFormBean.locker && isAuthorized}">
                                    <a href="<%= request.getContextPath()%>/app/caseedit_productothername.htm?productId=${caseEdit_ProductOtherNameFormBean.productId}&caseId=${caseEdit_ProductOtherNameFormBean.caseId}&id=${caseEdit_ProductOtherNameFormBean.id}&action=edit"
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
                                <c:when test="${empty caseEdit_ProductOtherNameFormBean.locker && isAuthorized}">
                                    <a href="<%= request.getContextPath()%>/app/caseedit_productothername.htm?productId=${caseEdit_ProductOtherNameFormBean.productId}&caseId=${caseEdit_ProductOtherNameFormBean.caseId}&id=${caseEdit_ProductOtherNameFormBean.id}&action=delete">
                                        <spring:message code="formButton.delete" text="formButton.delete"/></a>
                                </c:when>
                                <c:otherwise>
                                    <a style="text-decoration:none;color:#888"><spring:message code="formButton.delete"
                                                                                               text="formButton.delete"/></a>
                                </c:otherwise>
                            </c:choose>
                        </td>
                        <td>
                            <input type="hidden" name="id" id="id" value="${caseEdit_ProductOtherNameFormBean.id}"/>
                            <input type="hidden" name="caseId" id="caseId"
                                   value="${caseEdit_ProductOtherNameFormBean.caseId}"/>
                            <input type="hidden" name="caseNo" id="caseNo"
                                   value="${caseEdit_ProductOtherNameFormBean.caseNo}"/>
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
