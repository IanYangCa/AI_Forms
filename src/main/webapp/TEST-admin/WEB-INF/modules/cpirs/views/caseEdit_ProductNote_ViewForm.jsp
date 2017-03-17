<%@ page import="hc.radar.domain.online.users.User" %>
<%@ page import="hc.radar.app.controller.CpirsHelper" %>
<%@ page import="hc.radar.app.service.CpirsServiceConstants" %>

<%@include file="includes/header.jsp" %>

<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#firstLink").focus();
    }
    $(document).ready(function () {
        $('#accordion').multiAccordion({active: [0]});
        var src = "${productNoteFormBean.caseId}";
        case_tombstone_static(src, "${contextPath}");
    });
</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_ProudctNoteViewForm">

        <form:form action="${contextPath}/app/caseedit_productnote.htm"
                   modelAttribute="productNoteFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data">


            <h1><spring:message code="caseEditForm.productNotes.viewNote"
                                text="caseEditForm.productNotes.viewNote"/></h1>
            <c:if test="${not empty productNoteFormBean.locker}">
                <div class="deepyellowBG"><spring:message
                        code="caseViewForm.caseLockedBy"/>&nbsp;${productNoteFormBean.locker}</div>
            </c:if>
            <c:if test="${isSuperUser && (not empty productNoteFormBean.locker)}">
                <a href="${pageContext.request.contextPath }/app/caseedit_productnote.htm?caseId=${productNoteFormBean.caseId }&noteId=${productNoteFormBean.noteId }&action=unlockView"
                   id="firstLink">
                    <spring:message code="caseViewForm.unlockCase"/>
                </a>
            </c:if>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseSearchForm.caseNo" text="caseSearchForm.caseNo"/></td>
                    <td class="frm-fld"><strong>${productNoteFormBean.caseNo }</strong></td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld">
                        <div id="tombstone_data"></div>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.noteId"
                                                        text="caseViewForm.notes.noteId"/></td>
                    <td class="frm-fld">${productNoteFormBean.noteId }</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.author"
                                                        text="caseViewForm.notes.author"/></td>
                    <td class="frm-fld">${productNoteFormBean.createdUser}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.modified"
                                                        text="caseViewForm.notes.modified"/></td>
                    <td class="frm-fld">${productNoteFormBean.modifiedDate}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.effectiveDate"
                                                        text="caseViewForm.notes.effectiveDate"/></td>
                    <td class="frm-fld">${productNoteFormBean.effectiveDate}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.content"
                                                        text="caseViewForm.notes.content"/></td>
                    <td class="frm-fld">${productNoteFormBean.content }</td>
                </tr>
                <tr>
                    <input type="hidden" name="createdUserId" id="createdUserId"
                           value="${productNoteFormBean.createdUserId}">
                    <input type="hidden" name="modifiedUserId" id="modifiedUserId"
                           value="${productNoteFormBean.modifiedUserId}">
                </tr>


            </table>

            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td>
                            <%
                                User currentUser = CpirsHelper.getLoggedInUser();
                                boolean isSuperUser = CpirsHelper.checkIfLoggedInUserHasRole(new String[]{CpirsServiceConstants.ROLE_ID_SU});
                            %>
                            <c:choose>
                                <c:when test="${(isSuperUser || isAuthorized) && empty productNoteFormBean.locker }">
                                    <a href="<%= request.getContextPath()%>/app/caseedit_productnote.htm?caseId=${productNoteFormBean.caseId}&noteId=${productNoteFormBean.noteId}&caseNo=${productNoteFormBean.caseNo}&action=edit"
                                       id="firstLink">
                                        <spring:message code="formButton.edit" text="formButton.edit"/></a>
                                    <a href="<%= request.getContextPath()%>/app/caseedit_productnote.htm?caseId=${productNoteFormBean.caseId}&noteId=${productNoteFormBean.noteId}&caseNo=${productNoteFormBean.caseNo}&action=delete"
                                       id="firstLink">
                                        <spring:message code="formButton.delete" text="formButton.delete"/></a>
                                </c:when>
                                <c:otherwise>
                                    <input type="submit" name="edit" id="edit"
                                           value="<spring:message code="formButton.edit" text="formButton.edit"/>"
                                           class="active" disabled="disabled"/>
                                    <input type="submit" name="delete" id="delete"
                                           value="<spring:message code="formButton.delete" text="formButton.delete"/>"
                                           class="active" disabled="disabled"/>
                                </c:otherwise>
                            </c:choose>

                        </td>
                        <td>
                            <input type="hidden" name="id" id="id" value="${productNoteFormBean.id}">
                            <input type="hidden" name="caseId" id="caseId" value="${productNoteFormBean.caseId}">
                            <input type="hidden" name="noteId" id="noteId" value="${productNoteFormBean.noteId}">
                            <input type="hidden" name="caseNo" id="caseNo" value="${productNoteFormBean.caseNo}">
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