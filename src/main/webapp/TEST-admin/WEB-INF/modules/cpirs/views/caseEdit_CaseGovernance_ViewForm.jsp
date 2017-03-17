<%@include file="includes/header.jsp" %>

<%
    String slocale = RequestContextUtils.getLocale(request).toString();
%>
<c:set var="contextPath" value="${pageContext.request.contextPath }" />
<script type="text/javascript">

    //Setup array of select controls
    var selectControls = new Array();

    function validate() {
        return true;
    }

    function setFocus() {
        $("#firstLink").focus();
    }

    $(document).ready(function () {

        var src = "${caseGovernanceFormBean.caseId}";
        case_tombstone_static(src, "${contextPath}");

    });

	var contextPath = "${contextPath}";
</script>
<script type="text/javascript" src="${pageContext.request.contextPath}/resources/js/radar_case_tombstone.js"></script>

<div class="content">

    <div id="caseEdit_CaseGovernance_DeleteForm">

        <h1><spring:message code="caseEdit_CaseGovernance_ViewForm.title"
                            text="caseEdit_CaseGovernance_ViewForm.title"/></h1>

        <c:if test="${not empty caseGovernanceFormBean.locker}">
            <div class="deepyellowBG"><spring:message
                    code="caseViewForm.caseLockedBy"/>&nbsp;${caseGovernanceFormBean.locker}</div>
        </c:if>
        <c:if test="${isSuperUser && (not empty caseGovernanceFormBean.locker)}">
            <a href="${pageContext.request.contextPath }/app/caseedit_casegovernance.htm?caseId=${caseGovernanceFormBean.caseId }&caseNo=${caseGovernanceFormBean.caseNo }&id=${caseGovernanceFormBean.id }&position=${caseGovernanceFormBean.position }&caseGovernanceId=${caseGovernanceFormBean.caseGovernanceId }&originalId=${caseGovernanceFormBean.originalId}&action=unlockView">
                <spring:message code="caseViewForm.unlockCase"/>
            </a>
        </c:if>
            <p>
                <label for="prompt" Class="formPrompt"><strong>${caseGovernanceFormBean.prompt }</strong></label>
            </p>

            <table class="form-table">
		        <form:form action="${contextPath}/app/caseedit_casegovernance.htm"
		                   modelAttribute="caseGovernanceFormBean"
		                   name="frm"
		                   method="post"
		                   enctype="multipart/form-data"
		                   onsubmit="return validate();">
		
		            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
		            <form:input path="caseId" id="caseId" type="hidden"/>
		            <form:input path="caseNo" id="caseNo" type="hidden"/>
		            <form:input path="position" id="position" type="hidden"/>
		            <form:input path="id" id="id" type="hidden"/>
		            <form:input path="originalId" id="originalId" type="hidden"/>
		            <form:input path="caseGovernanceId" id="caseGovernanceId" type="hidden"/>
		            
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseGovernance_DeleteForm.caseNo"
                                                        text="caseEdit_CaseGovernance_DeleteForm.caseNo"/></td>
                    <td class="frm-fld">
                        <strong>${caseGovernanceFormBean.caseNo }</strong>
	 		          	<span class="button-container">
				            <input type="button" value="<spring:message code="formButton.detail" text="formButton.detail"/>"
		                           id="tombstone_btn"/>
				        </span>
                    </td>
                </tr>
                <tr>
                    <td colspan="2">
                        <div id="tombstone_data"></div>
                    </td>
                </tr>
                <tr id="orig">
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseGovernance_DeleteForm.original"
                                                        text="caseEdit_CaseGovernance_DeleteForm.original"/></td>
                    <td class="frm-fld"><category:display category="${caseGovernanceFormBean.original}"
                                                          full="true" separator=">"/></td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseGovernance_EditForm.updateDate"
                                        text="caseEdit_CaseGovernance_EditForm.updateDate"/>
                    </td>
                    <td class="frm-fld">
                            ${caseGovernanceFormBean.updateDate}
                    </td>
                </tr>
                <tr>
                	<td colspan="2">
			            <div class="button-container alignCenter">
                            <c:choose>
                                <c:when test="${empty caseGovernanceFormBean.locker && isAuthorized}">
                                    <a href="<%= request.getContextPath()%>/app/caseedit_casegovernance.htm?caseId=${caseGovernanceFormBean.caseId}&caseNo=${caseGovernanceFormBean.caseNo}&caseGovernanceId=${caseGovernanceFormBean.caseGovernanceId }&originalId=${caseGovernanceFormBean.originalId}&updateDate=${caseGovernanceFormBean.updateDate}&position=${caseGovernanceFormBean.position}&action=edit"
                                       id="firstLink">
                                        <spring:message code="formButton.edit"/></a>
                                </c:when>
                                <c:otherwise>
                                    <a style="text-decoration:none;color:#888"><spring:message code="formButton.edit"/></a>
                                </c:otherwise>
                            </c:choose>
                            <c:choose>
                                <c:when test="${empty caseGovernanceFormBean.locker && isAuthorized && empty caseGovernanceFormBean.notes}">
                                    <a href="<%= request.getContextPath()%>/app/caseedit_casegovernance.htm?caseId=${caseGovernanceFormBean.caseId}&caseNo=${caseGovernanceFormBean.caseNo}&caseGovernanceId=${caseGovernanceFormBean.caseGovernanceId }&originalId=${caseGovernanceFormBean.originalId}&updateDate=${caseGovernanceFormBean.updateDate}&position=${caseGovernanceFormBean.position}&action=delete">
                                        <spring:message code="formButton.delete" text="formButton.delete"/></a>
                                </c:when>
                                <c:otherwise>
                                    <a style="text-decoration:none;color:#888"><spring:message code="formButton.delete"/></a>
                                </c:otherwise>
                            </c:choose>
                            <input type="submit" name="cancel" id="firstLink" value='<spring:message code="formButton.back" />'/>
			            </div>
                	</td>
                </tr>
                </form:form>
                <tr>
	                <td colspan="2" class="display-table-container widthFull">
			            <h2><spring:message code="caseSearchForm.notes.title"/></h2>
			            <display:table
			                    requestURI="caseedit_casegovernance.htm"
			                    name="caseGovernanceFormBean.notes"
			                    pagesize="10000"
			                    defaultsort="1" defaultorder="ascending" partialList="false" sort="list"
			                    id="note">
			                <%@include file="includes/displayTagLanguageSelection.jsp" %>
			                <display:setProperty name="paging.banner.page.selected">&nbsp;</display:setProperty>
			
			                <display:column
			                		sortProperty="id"
			                        sortable="true"
			                        sortName="id"
			                        titleKey="caseViewForm.view.notes.id"
			                        class="column-width-id">
			                    <a href="<%= request.getContextPath()%>/app/caseedit_note.htm?caseId=${caseGovernanceFormBean.caseId}&originalId=${caseGovernanceFormBean.originalId }&noteType=${note.noteType }&noteTypeId=${caseGovernanceFormBean.caseGovernanceId }&noteId=${note.id}&action=view&from=caseGovernance">${note.id}</a>
			                </display:column>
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
			                                escapeXml="false"/>
			            </display:table>
	                </td>
                </tr>
			    <tr>
			    	<td>&nbsp;</td>
			        <td class="alignRight">
			            <div class="button-container">
			                <form action="<%= request.getContextPath()%>/app/caseedit_note.htm" method="post">
			                    <input type="hidden" name="id" id="id" value="${caseGovernanceFormBean.caseId}">
			                    <input type="hidden" name="caseId" value="${caseGovernanceFormBean.caseId}">
			                    <input type="hidden" name="caseNo" value="${caseGovernanceFormBean.caseNo}">
			                    <input type="hidden" name="noteType" value="caseGovernance">
			                    <input type="hidden" name="noteTypeId" value="${caseGovernanceFormBean.caseGovernanceId}">
			                    <input type="hidden" name="originalId" value="${caseGovernanceFormBean.originalId}">
			                    <input type="hidden" name="from" value="caseGovernance">
			                    <input type="submit" name="add" style="width: auto; overflow: visible;"
			                           value="<spring:message code="formButton.add" text="formButton.add" />" ${disabled} />
			                </form>
			            </div>
			        </td>
			    </tr>
            </table>
            <br/>

    </div>
</div>
<%@include file="includes/footer.jsp" %>
<script type="text/javascript">

    //Setup array of select controls
    var selectControls = new Array();

    function validate() {
        return true;
    }

    function setFocus() {
        $("#firstLink").focus();
    }
	case_tombstone(${caseGovernanceFormBean.caseId}, true, true);
</script>
