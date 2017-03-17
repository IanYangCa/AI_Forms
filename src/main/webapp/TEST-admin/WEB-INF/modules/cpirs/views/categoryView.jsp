<%-- 
    Document   : categoryView
    Author     : C. Ly
--%>
<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c" %>
<%@ page import="hc.radar.app.controller.CpirsHelper" %>
<%@ page import="hc.radar.app.controller.CategoryFormBean" %>

<% request.setAttribute("selectedMenu", "category.htm"); %>
<%@include file="includes/header.jsp" %>
<script type="text/javascript">
    function setFocus() {
        $("#edit").focus();
    }
</script>
<% request.removeAttribute("selectedMenu"); %>

<div class="content">
    <div id="categoryForm">
        <h1><spring:message code="categoryForm.formHeader.view"/></h1>

        <table class="form-table">
            <h4 align="left">
                <font size="2"><spring:message code="categoryForm.root"/>${categoryPath}</font>
            </h4>

            <tr>
                <td class="frm-lbl"><spring:message code="categoryForm.progamView.en"/>:</td>
                <td class="frm-fld">
                    <c:forEach items="${command.programs}" var="program">
                        <c:out value="${program.name_en}"/><br>
                    </c:forEach>
                </td>
            </tr>
            <tr>
                <td class="frm-lbl"><spring:message code="categoryForm.progamView.fr"/>:</td>
                <td class="frm-fld">
                    <c:forEach items="${command.programs}" var="program">
                        <c:out value="${program.name_fr}"/><br>
                    </c:forEach>
                </td>
            </tr>

            <tr>
                <td class="frm-lbl"><spring:message code="categoryForm.nameE"/>:</td>
                <td class="frm-fld">${command.nameE}</td>
            </tr>
            <tr>
                <td class="frm-lbl"><spring:message code="categoryForm.nameF"/>:</td>
                <td class="frm-fld">${command.nameF}</td>
            </tr>
            <tr>
                <td class="frm-lbl"><spring:message code="categoryForm.expiredDate"/>:</td>
                <td class="frm-fld"><fmt:formatDate value="${command.expiredDate}"
                                                    pattern="${CpirsUIConstants.DATE_FORMAT}"/></td>
            </tr>
            <tr>
                <td class="frm-lbl"><spring:message code="categoryForm.expiredReasonE"/>:</td>
                <td class="frm-fld">${command.expiredReasonE}</td>
            </tr>
            <tr>
                <td class="frm-lbl"><spring:message code="categoryForm.expiredReasonF"/>:</td>
                <td class="frm-fld">${command.expiredReasonF}</td>
            </tr>

            <tr>
                <td><br/></td>
                <td><br/></td>
            </tr>

            <c:if test="${(command.systemFlag == 1)}">
                <tr>
                    <td class="frm-lbl"><spring:message code="categoryForm.systemFlag"/>:</td>
                    <td class="frm-fld"><spring:message code="categoryForm.systemFlagYes"/><span/></td>
                </tr>
            </c:if>
            <c:if test="${(command.systemFlag != 1)}">
                <tr>
                    <td class="frm-lbl"><spring:message code="categoryForm.systemFlag"/>:</td>
                    <td class="frm-fld"><spring:message code="categoryForm.systemFlagNo"/><span/></td>
                </tr>
            </c:if>
            <tr>
                <td class="frm-lbl"><spring:message code="categoryForm.systemCommentE"/>:</td>
                <td class="frm-fld">${command.systemCommentE}</td>
            </tr>
            <tr>
                <td class="frm-lbl"><spring:message code="categoryForm.systemCommentF"/>:</td>
                <td class="frm-fld">${command.systemCommentF}</td>
            </tr>

            <tr>
                <td><br/></td>
                <td><br/></td>
            </tr>

            <tr>
                <td class="frm-lbl"><spring:message code="categoryForm.createdDate"/>:</td>
                <td class="frm-fld"><fmt:formatDate value="${command.createdDate}"
                                                    pattern="${CpirsUIConstants.DATE_FORMAT}"/></td>
            </tr>
            <tr>
                <td class="frm-lbl"><spring:message code="categoryForm.createdAccount"/>:</td>
                <td class="frm-fld">${command.createdAccount}</td>
            </tr>
            <tr>
                <td class="frm-lbl"><spring:message code="categoryForm.modifiedDate"/>:</td>
                <td class="frm-fld"><fmt:formatDate value="${command.modifiedDate}"
                                                    pattern="${CpirsUIConstants.DATE_FORMAT}"/></td>
            </tr>
            <tr>
                <td class="frm-lbl"><spring:message code="categoryForm.modifiedAccount"/>:</td>
                <td class="frm-fld">${command.modifiedAccount}</td>
            </tr>
            <tr>
                <td class="frm-lbl"><spring:message code="categoryForm.id"/>:</td>
                <td class="frm-fld">${command.id}</td>
            </tr>

            <tr>
                <td colspan="2">
                    <div class="button-container">

                        <table>
                            <tr>
                                <td>
                                    <div>
                                        <a href="<%= request.getContextPath() %>/${CpirsUIConstants.URL_CATEGORY_EDIT}&amp;${CpirsUIConstants.ID}=${command.id}${editURLParam}"
                                           id="edit" title="<spring:message code="formButton.edit"/>"><spring:message
                                                code="formButton.edit"/></a>
                                    </div>
                                </td>
                                <td>
                                    <div>
                                        <a href="category.htm?${CpirsUIConstants.ID}=${command.parentId}&${CpirsUIConstants.ACTION}=${CpirsUIConstants.LIST}"
                                           id="cancel"
                                           title="<spring:message code="formButton.cancel"/>"><spring:message
                                                code="formButton.cancel"/></a>
                                    </div>
                                </td>
                            </tr>
                        </table>

                    </div>
                </td>
            </tr>

        </table>
    </div>
</div>

<%@include file="includes/footer.jsp" %>
