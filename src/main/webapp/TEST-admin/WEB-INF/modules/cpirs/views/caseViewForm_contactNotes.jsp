<%@ page import="hc.radar.domain.online.users.User" %>
<%@ page import="hc.radar.app.controller.CpirsHelper" %>
<%@ page import="hc.radar.app.service.CpirsServiceConstants" %>
<%@ page import="hc.radar.domain.online.note.Note" %>
<table class="form-table">
    <tr>
        <td class="display-table-container width100">
            <display:table
                    requestURI="caseview.htm"
                    name="caseViewFormBean.contactNotes"
                    pagesize="10000" id="note"
                    partialList="false" sort="list"
                    decorator="hc.radar.app.util.TableDecoratorContactNote">

                <%@include file="includes/displayTagLanguageSelection.jsp" %>
                <display:setProperty name="paging.banner.page.selected">&nbsp;</display:setProperty>

                <display:column 
                                sortable="true"
                                sortName="typeIdStr"
                                titleKey="caseViewForm.view.notes.contact.typeIdStr"
                                class="column-width-note-name">
                    <a href="<%= request.getContextPath()%>/app/caseedit_contactnote.htm?caseId=${caseViewFormBean.id}&noteId=${note.id}&typeId=${note.typeId}&caseNo=${caseViewFormBean.caseNo}&action=view">${note.typeIdStr}</a>
                </display:column>
                <display:column property="typeId"
                                sortable="true"
                                titleKey="caseViewForm.view.notes.contact.typeId"
                                class="column-width-id"
                        />
                <display:column sortProperty="id"
                				property="id"
                                sortable="true"
                                titleKey="caseViewForm.view.notes.id"
                                class="column-width-id"
                        />

                <display:column property="modifiedDate"
                                sortable="true"
                                titleKey="caseViewForm.view.notes.modified"
                                decorator="hc.radar.app.util.ShortDateWrapper"
                                class="column-width-note-date"
                        />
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
                        />

                <table border='1'>
                    <tr>
                        <td>
                        </td>
                    </tr>
                </table>
            </display:table>
        </td>
    </tr>
    <tr>
        <td class="alignRight">
            <div class="button-container">
                <form action="<%= request.getContextPath()%>/app/caseedit_contactnote.htm" method="post">
                    <input type="hidden" name="caseId" id="caseId" value="${caseViewFormBean.id}">
                    <input type="hidden" name="caseNo" id="caseNo" value="${caseViewFormBean.caseNo}">

                    <c:choose>
                        <c:when test="${caseViewFormBean.contactSize!=0}">
                            <input type="submit" name="addedit" style="width: auto; overflow: visible;"
                                   value="<spring:message code="formButton.add" text="formButton.add" />" ${disabled}/>
                        </c:when>
                        <c:otherwise>
                            <input type="submit" name="addedit" style="width: auto; overflow: visible;" class="active"
                                   disabled="disabled"
                                   value="<spring:message code="formButton.add" text="formButton.add" />"  ${disabled}/>
                        </c:otherwise>
                    </c:choose>
                </form>

            </div>
        </td>
    </tr>
</table>
