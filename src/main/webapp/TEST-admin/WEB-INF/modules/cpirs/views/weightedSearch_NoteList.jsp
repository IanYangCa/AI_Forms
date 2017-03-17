<table class="form-table">
    <tr>
        <td class="display-table-container width100">
            <display:table
                    name="listOfNotes"
                    defaultsort="1" pagesize="10000" id="note">
                <%--decorator="hc.radar.apptil.NoteTableDecorator">--%>

                <%@include file="includes/displayTagLanguageSelection.jsp" %>
                <display:setProperty name="basic.msg.empty_list">
                    <div class="empty-list">
                        <spring:message code="weightedSearch.displaytag.item.empty.contact"/>
                    </div>
                </display:setProperty>
                <display:setProperty name="paging.banner.item_name">
                    <spring:message code="weightedSearch.displaytag.item.note"/>
                </display:setProperty>
                <display:setProperty name="paging.banner.items_name">
                    <spring:message code="weightedSearch.displaytag.item.notes"/>
                </display:setProperty>

                <display:column property="modifiedDate"
                                sortable="false"
                                titleKey="caseViewForm.view.notes.modified"
                                decorator="hc.radar.app.util.ShortDateWrapper"
                                class="column-width-note-date"
                        />
                <display:column property="effectiveDate"
                                sortable="false"
                                titleKey="caseViewForm.view.notes.effectiveDate"
                                decorator="hc.radar.app.util.ShortDateWrapper"
                                class="column-width-note-date"
                        />
                <display:column property="creationUser"
                                sortable="false"
                                titleKey="caseViewForm.view.notes.creationUser"
                                class="column-width-note-author"
                        />

                <display:column property="content"
                                sortable="false"
                                titleKey="caseViewForm.view.notes.content"
                        />
            </display:table>
        </td>
    </tr>
</table>
