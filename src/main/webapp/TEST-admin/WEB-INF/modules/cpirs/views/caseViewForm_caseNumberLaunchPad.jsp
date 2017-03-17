<%@page import="hc.radar.app.controller.CaseNumberLaunchPadFormBean" %>
<%@include file="includes/header.jsp" %>
<link type="text/css" href="<%=request.getContextPath() %>/resources/radar/css/cpirs.css" rel="stylesheet"/>
<script type="text/javascript">
    function setFocus() {
        var firstLink = $("#caseNumberLaunchPad").find("td:first a");
        if (firstLink.length > 0) {
            firstLink.focus();
        }
        else {
            $("#close").focus();
        }
    }
</script>
<h1><spring:message code="caseEdit_CaseNumberLaunchPadForm.title_view"
                    text="caseEdit_CaseNumberLaunchPadForm.title_view"/></h1>
<span class="error">${caseNumberLaunchPadFormBean.prompt}</span>
<table class="form-table">
    <tr>
        <td class="display-table-container width100">
            <display:table
                    requestURI="caseedit_casenumberlaunchpad.htm"
                    name="caseNumberLaunchPadFormBean.caseNumberLaunchPad"
                    pagesize="10000" id="caseNumberLaunchPad">
                <%@include file="includes/displayTagLanguageSelection.jsp" %>
                <display:setProperty name="paging.banner.page.selected">&nbsp;</display:setProperty>

                <display:column sortProperty="systemTypeIDStr"
                                sortable="true"
                                sortName="systemTypeIDStr"
                                titleKey="caseViewForm.caseNumberLaunchPad.systemTypeID"
                                class="column-width-note-name">

                    <a href="<%= request.getContextPath()%>/app/caseedit_casenumberlaunchpad.htm?caseNumberLaunchPadId=${caseNumberLaunchPad.id}&action=view">${caseNumberLaunchPad.systemTypeIDStr}
                    </a>
                </display:column>
                <display:column property="urlTemplateEn"
                                sortable="true"
                                titleKey="caseViewForm.caseNumberLaunchPad.urlTemplateEn"
                                class="column-width-note-name"
                        />
                <display:column property="urlTemplateFr"
                                sortable="true"
                                titleKey="caseViewForm.caseNumberLaunchPad.urlTemplateFr"
                                class="column-width-note-name"
                        />
                <display:column property="programmeIDStr"
                                sortable="true"
                                titleKey="caseViewForm.caseNumberLaunchPad.programmeID"
                                class="column-width-note-name"
                        />


            </display:table>
        </td>
    </tr>
    <tr>
        <td class="alignCenter">
            <div class="button-container">
                <form action="<%= request.getContextPath()%>/app/caseedit_casenumberlaunchpad.htm" method="post">
                    <input type="hidden" name="caseId" id="caseId" value="${caseNumberLaunchPadFormBean.caseId}">
                    <input type="hidden" name="caseNo" id="caseNo" value="${caseNumberLaunchPadFormBean.caseNo}">
                    <input type="hidden" name="action" id="action" value="add">
                    <a href="<%= request.getContextPath() %>/"
                       title="<spring:message code="formButton.close"/>"><spring:message code="formButton.close"/></a>
                </form>

            </div>
        </td>
    </tr>
</table>
<jsp:include page="includes/footer.jsp"/>
