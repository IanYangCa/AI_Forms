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
        var src = "${caseEdit_CaseNoteFormBean.caseId}";
        case_tombstone_static(src, "${contextPath}");
    });

</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_CaseNote_ViewForm">
        <h1><spring:message code="caseEditForm.caseNotes.title.view" text="caseEditForm.caseNotes.title.view"/></h1>
        <c:if test="${not empty caseEdit_CaseNoteFormBean.locker}">
            <div class="deepyellowBG"><spring:message
                    code="caseViewForm.caseLockedBy"/>&nbsp;${caseEdit_CaseNoteFormBean.locker}</div>
        </c:if>
        <c:if test="${isSuperUser && (not empty caseEdit_CaseNoteFormBean.locker)}">
            <a href="${pageContext.request.contextPath }/app/caseedit_casenote.htm?caseId=${caseEdit_CaseNoteFormBean.caseId }&noteId=${caseEdit_CaseNoteFormBean.noteId }&action=unlockView"
               id="firstLink">
                <spring:message code="caseViewForm.unlockCase"/>
            </a>
        </c:if>
        <form:form action="${contextPath}/app/caseedit_casenote.htm"
                   modelAttribute="caseEdit_CaseNoteFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data">
            <form:input path="caseId" type="hidden"/>
            <form:input path="caseNo" type="hidden"/>
            <form:input path="noteId" type="hidden"/>
            <form:input path="noteTypeId" type="hidden"/>
            <form:input path="id" type="hidden"/>
            <form:input path="originalId" type="hidden"/>
            <form:input path="viewType" type="hidden"/>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.caseNo"
                                                        text="caseViewForm.notes.caseNo"/></td>
                    <td class="frm-fld"><strong>${caseEdit_CaseNoteFormBean.caseNo}</strong></td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld">
                        <div id="tombstone_data"></div>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.id" text="caseViewForm.notes.id"/></td>
                    <td class="frm-fld">${caseEdit_CaseNoteFormBean.noteId}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.author"
                                                        text="caseViewForm.notes.author"/></td>
                    <td class="frm-fld">${caseEdit_CaseNoteFormBean.caseNoteCreatedUser}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.modified"
                                                        text="caseViewForm.notes.modified"/></td>
                    <td class="frm-fld">${caseEdit_CaseNoteFormBean.caseNoteModified}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.effectiveDate"
                                                        text="caseViewForm.notes.effectiveDate"/></td>
                    <td class="frm-fld">${caseEdit_CaseNoteFormBean.effectiveDate}</td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="caseEditForm.caseNotes.content"
                                                        text="caseEditForm.caseNotes.content"/></td>
                    <td class="frm-fld"><c:out value="${caseEdit_CaseNoteFormBean.caseNoteContent}"/></td>
                </tr>

                <tr>
                    <input type="hidden" name="createdUserId" id="createdUserId"
                           value="${caseEdit_CaseNoteFormBean.createdUserId}">
                    <input type="hidden" name="modifiedUserId" id="modifiedUserId"
                           value="${caseEdit_CaseNoteFormBean.modifiedUserId}">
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
                                <c:when test="${(isSuperUser || isAuthorized) && empty caseEdit_CaseNoteFormBean.locker }">
                                    <a href="<%= request.getContextPath()%>/app/caseedit_casenote.htm?caseId=${caseEdit_CaseNoteFormBean.caseId}&noteId=${caseEdit_CaseNoteFormBean.noteId}&action=edit"
                                       id="firstLink">
                                        <spring:message code="formButton.edit" text="formButton.edit"/></a>
                                    <a href="<%= request.getContextPath()%>/app/caseedit_casenote.htm?caseId=${caseEdit_CaseNoteFormBean.caseId}&noteId=${caseEdit_CaseNoteFormBean.noteId}&action=delete"
                                       id="firstlink">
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
