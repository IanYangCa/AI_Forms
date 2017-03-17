<%@ page import="hc.radar.domain.online.users.User" %>
<%@ page import="hc.radar.app.controller.CpirsHelper" %>
<%@ page import="hc.radar.app.service.CpirsServiceConstants" %>
<%@ page import="hc.radar.domain.online.note.Note" %>
<%@ page import="hc.radar.domain.online.lookup.Role" %>
<%@ page import="hc.radar.domain.online.task.BringForward" %>

<table class="form-table">
    <tr>
        <td class="display-table-container width100">
            <display:table
                    requestURI="caseview.htm"
                    name="caseViewFormBean.caseNotes"
                    pagesize="10000"
                    partialList="false" sort="list"
                    decorator="hc.radar.app.util.TableDecoratorCaseNote"
                    id="note">
                <%@include file="includes/displayTagLanguageSelection.jsp" %>
                <display:setProperty name="paging.banner.page.selected">&nbsp;</display:setProperty>

                <display:column sortProperty="id"
                        sortable="true"
                        sortName="id"
                        titleKey="caseViewForm.view.notes.id"
                        class="column-width-id">
	                    <a href="<%= request.getContextPath()%>/app/caseedit_note.htm?caseId=${caseViewFormBean.id}&noteId=${note.id}&noteType=${note.noteType }&noteTypeId=${note.typeId }&action=view">${note.id}</a>
                </display:column>
                <%--
                <display:column property="modifiedDate"
                                sortable="true"
                                titleKey="caseViewForm.view.notes.modified"
                                decorator="hc.radar.app.util.ShortDateWrapper"
                                class="column-width-note-date"
                        />
                 --%>
                <display:column property="effectiveDate"
                                sortable="true"
                                titleKey="caseViewForm.view.notes.effectiveDate"
                                decorator="hc.radar.app.util.ShortDateWrapper"
                                class="column-width-note-date"
                        />
                <display:column property="creationUser"
                                sortable="true"
                                titleKey="caseViewForm.view.notes.creationUser"
                                class="column-width-note-author"
                        />
                <display:column property="content"
                                sortable="false"
                                titleKey="caseViewForm.view.notes.content"
                                decorator="hc.radar.app.util.ShortTextWrapper"
                                escapeXml="false"/>
                <display:column sortable="true" titleKey="caseViewForm.note.title">
                	<c:choose>
                	<c:when test="${ note.noteType == 'caseCategory'}">
	                	<a href="${contextPath}/app/caseedit_casecategory.htm?caseId=${caseViewFormBean.id}&caseNo=${caseViewFormBean.caseNo}&originalId=&caseCategoryId=${note.typeId }&action=view" >
	                		<spring:message code="caseSearchForm.header.caseCategory"/>
						</a>
                	</c:when>
                	<c:when test="${ note.noteType == 'caseGovernance'}">
	                	<a href="${contextPath}/app/caseedit_casegovernance.htm?caseId=${caseViewFormBean.id}&caseNo=${caseViewFormBean.caseNo}&originalId=&caseGovernanceId=${note.typeId }&action=view" >
	                		<spring:message code="caseEdit_CaseCloneForm.caseGovernance"/>
						</a>
                	</c:when>
                	</c:choose>
                </display:column>
            </display:table>
        </td>
    </tr>
    <tr>
        <td class="alignRight">
            <div class="button-container">
                <form action="<%= request.getContextPath()%>/app/caseedit_casenote.htm" method="post">
                    <input type="hidden" name="id" id="id" value="${caseViewFormBean.id}">
                    <input type="hidden" name="caseId" value="${caseViewFormBean.id}">
                    <input type="hidden" name="caseNo" value="${caseViewFormBean.caseNo}">
                    <input type="hidden" name="noteType" value="case">
                    <input type="hidden" name="noteTypeId" value="${caseViewFormBean.id}">
                    <input type="submit" name="add" style="width: auto; overflow: visible;"
                           value="<spring:message code="formButton.add" text="formButton.add" />" ${disabled} />
                </form>
            </div>
        </td>
    </tr>

</table>