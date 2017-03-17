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
        var src = "${contactNoteFormBean.caseId}";
        case_tombstone_static(src, "${contextPath}");
    });
</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_ContactNoteViewForm">

        <form:form action="${contextPath}/app/caseedit_contactnote.htm"
                   modelAttribute="contactNoteFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data">


            <h1><spring:message code="caseEditForm.contactNotes.viewNote"
                                text="caseEditForm.contactNotes.viewNote"/></h1>
            <c:if test="${not empty contactNoteFormBean.locker}">
                <div class="deepyellowBG"><spring:message
                        code="caseViewForm.caseLockedBy"/>&nbsp;${contactNoteFormBean.locker}</div>
            </c:if>
            <c:if test="${isSuperUser && (not empty contactNoteFormBean.locker)}">
                <a href="<%= request.getContextPath()%>/app/caseedit_contactnote.htm?noteId=${contactNoteFormBean.noteId}&caseId=${contactNoteFormBean.caseId}&caseNo=${contactNoteFormBean.caseNo }&typeId=${contactNoteFormBean.contactId }&action=unlockView"
                   id="firstLink">
                    <spring:message code="caseViewForm.unlockCase"/>
                </a>
            </c:if>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseSearchForm.caseNo" text="caseSearchForm.caseNo"/></td>
                    <td class="frm-fld"><strong>${contactNoteFormBean.caseNo }</strong></td>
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
                    <td class="frm-fld">${contactNoteFormBean.noteId }</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.author"
                                                        text="caseViewForm.notes.author"/></td>
                    <td class="frm-fld">${contactNoteFormBean.createdUser}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.modified"
                                                        text="caseViewForm.notes.modified"/></td>
                    <td class="frm-fld">${contactNoteFormBean.modifiedDate}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.effectiveDate"
                                                        text="caseViewForm.notes.effectiveDate"/></td>
                    <td class="frm-fld">${contactNoteFormBean.effectiveDate}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseViewForm.notes.contact.typeId"
                            text="caseViewForm.notes.contact.typeId"/></td>
                    <td class="frm-fld">${contactNoteFormBean.contactId}</td>

                </tr>


                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.notes.content"
                                                        text="caseViewForm.notes.content"/></td>
                    <td class="frm-fld"><span style="white-space:pre">${contactNoteFormBean.content }</span></td>
                </tr>
                <tr>
                    <input type="hidden" name="createdUserId" id="createdUserId"
                           value="${contactNoteFormBean.createdUserId}">
                    <input type="hidden" name="modifiedUserId" id="modifiedUserId"
                           value="${contactNoteFormBean.modifiedUserId}">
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
                                <c:when test="${(isSuperUser || isAuthorized)&& empty contactNoteFormBean.locker}">
                                    <a href="<%= request.getContextPath()%>/app/caseedit_contactnote.htm?caseId=${contactNoteFormBean.caseId}&noteId=${contactNoteFormBean.noteId}&typeId=${contactNoteFormBean.contactId}&caseNo=${contactNoteFormBean.caseNo}&action=edit"
                                       id="firstLink">
                                        <spring:message code="formButton.edit" text="formButton.edit"/></a>
                                    <a href="<%= request.getContextPath()%>/app/caseedit_contactnote.htm?caseId=${contactNoteFormBean.caseId}&noteId=${contactNoteFormBean.noteId}&typeId=${contactNoteFormBean.contactId}&caseNo=${contactNoteFormBean.caseNo}&action=delete"
                                       id="firstlink">
                                        <spring:message code="formButton.delete" text="formButton.delete"/></a>
                                </c:when>
                                <c:otherwise>
                                    <input type="submit" name="edit"
                                           value="<spring:message code="formButton.edit" text="formButton.edit"/>"
                                           class="active" disabled="disabled"/>
                                    <input type="submit" name="delete"
                                           value="<spring:message code="formButton.back" text="formButton.back"/>"
                                           class="active" disabled="disabled"/>
                                </c:otherwise>
                            </c:choose>
                        </td>
                        <td>
                            <input type="hidden" name="id" id="id" value="${contactNoteFormBean.id}">
                            <input type="hidden" name="caseId" id="caseId" value="${contactNoteFormBean.caseId}">
                            <input type="hidden" name="caseNo" id="caseNo" value="${contactNoteFormBean.caseNo}">
                            <input type="hidden" name="noteId" id="noteId" value="${contactNoteFormBean.noteId}">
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