<%@ page import="hc.radar.domain.online.users.User" %>
<%@ page import="hc.radar.app.controller.CpirsHelper" %>
<%@ page import="hc.radar.app.service.CpirsServiceConstants" %>
<%@ page import="hc.radar.domain.online.note.Note" %>
<table class="form-table">
    <tr>
        <td class="display-table-container width100">
            <display:table
                    requestURI="caseview.htm"
                    name="caseViewFormBean.productNotes"
                    pagesize="10000" id="note"
                    partialList="false" 
                    decorator="hc.radar.app.util.TableDecoratorProductNote">
                <%@include file="includes/displayTagLanguageSelection.jsp" %>
                <display:setProperty name="paging.banner.page.selected">&nbsp;</display:setProperty>

                <display:column sortProperty="id"
                        sortable="true"
                        sortName="id"
                        titleKey="caseViewForm.view.notes.id"
                        class="column-width-id">
                    <a href="<%= request.getContextPath()%>/app/caseedit_note.htm?caseId=${caseViewFormBean.id}&noteType=${note.noteType }&noteId=${note.id}&caseNo=${caseViewFormBean.caseNo}&action=view">${note.id}</a>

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
                        />
                <display:column sortable="true" titleKey="caseViewForm.note.title">
                	<c:choose>
                	<c:when test="${ note.noteType == 'productCategory'}">
	                	<a href="${contextPath}/app/caseedit_productcategory.htm?caseId=${caseViewFormBean.id}&caseNo=${caseViewFormBean.caseNo}&productId=${ caseViewFormBean.productId}&originalId=&noteType=${note.noteType }&prdctCategoryId=${note.typeId }&action=view" >
	                		<spring:message code="caseSearchForm.header.productCategory"/>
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
                <form action="<%= request.getContextPath()%>/app/caseedit_productnote.htm" method="post">
                    <input type="hidden" name="caseId" id="caseId" value="${caseViewFormBean.id}">
                    <input type="hidden" name="caseNo" id="caseNo" value="${caseViewFormBean.caseNo}">
                    <c:choose>
                        <c:when test="${caseViewFormBean.productSize!=0 && caseViewFormBean.productSize!=0}">
                            <input type="submit" name="addEdit" style="width: auto; overflow: visible;"
                                   value="<spring:message code="formButton.add" text="formButton.add" />" ${disabled} />
                        </c:when>
                        <c:otherwise>
                            <input type="submit" name="addEdit" style="width: auto; overflow: visible;" class="active"
                                   disabled="disabled"
                                   value="<spring:message code="formButton.add" text="formButton.add" />" ${disabled} />
                        </c:otherwise>
                    </c:choose>
                </form>
            </div>
        </td>
    </tr>
</table>
