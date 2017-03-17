<%@include file="includes/header.jsp" %>
    <c:set var="contextPath" value="${pageContext.request.contextPath }" />
<script type="text/javascript">

    //Setup array of select controls
    var selectControls = new Array();

    function setFocus() {
        $("#firstLink").focus();
    }

    $(document).ready(function () {

        var src = "${caseCategoryFormBean.caseId}";
        case_tombstone_static(src, "${contextPath}");

    });

	var contextPath = "${contextPath}";
</script>
<script type="text/javascript" src="${contextPath}/resources/js/radar_case_tombstone.js"></script>

<div class="content">


    <div id="caseEdit_CaseCategory_ViewForm">

        <h1><spring:message code="caseEdit_CaseCategory_ViewForm.title"/> </h1>
        <c:if test="${not empty caseCategoryFormBean.locker}">
            <div class="deepyellowBG"><spring:message
                    code="caseViewForm.caseLockedBy"/>&nbsp;${caseCategoryFormBean.locker}</div>
        </c:if>
        <c:if test="${isSuperUser && (not empty caseCategoryFormBean.locker)}">
            <a href="<%= request.getContextPath()%>/app/caseedit_casecategory.htm?caseId=${caseCategoryFormBean.caseId}&caseNo=${caseCategoryFormBean.caseNo}&caseCategoryId=${ caseCategoryFormBean.caseCategoryId}&originalId=${caseCategoryFormBean.originalId}&updateDate=${caseCategoryFormBean.updateDate}&position=${caseCategoryFormBean.position}&action=unlockView"
               id="firstLink">
                <spring:message code="caseViewForm.unlock"/>
            </a>
        </c:if>
            <p>
                <label for="prompt" Class="formPrompt"><strong>${caseCategoryFormBean.prompt }</strong></label>
            </p>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseCategory_DeleteForm.caseNo"/></td>
                    <td class="frm-fld">
                        <strong>${caseCategoryFormBean.caseNo }</strong>
			           	<span class="button-container">
		    		        <input type="button" value="<spring:message code="formButton.detail" />"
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
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseCategory_DeleteForm.original"/></td>
                    <td class="frm-fld"><category:display category="${caseCategoryFormBean.original}" full="true" separator=">"/></td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseCategory_EditForm.updateDate"/>
                    </td>
                    <td class="frm-fld">
                            ${caseCategoryFormBean.updateDate}
                    </td>
                </tr>
                <tr>
                <td colspan="2">
            		<div class="button-container alignCenter">
				        <form:form action="${contextPath}/app/caseedit_casecategory.htm"
				                   modelAttribute="caseCategoryFormBean"
				                   name="frm"
				                   method="post">
				
				            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
				            <form:input path="caseId" type="hidden"/>
				            <form:input path="caseNo" type="hidden"/>
				            <form:input path="position" type="hidden"/>
				            <form:input path="id" type="hidden"/>
				            <form:input path="originalId" type="hidden"/>
				            <form:input path="caseCategoryId" type="hidden"/>
                            <c:choose>
                                <c:when test="${empty caseCategoryFormBean.locker && isAuthorized}">
                                    <a href="<%= request.getContextPath()%>/app/caseedit_casecategory.htm?caseId=${caseCategoryFormBean.caseId}&caseNo=${caseCategoryFormBean.caseNo}&caseCategoryId=${ caseCategoryFormBean.caseCategoryId}&originalId=${caseCategoryFormBean.originalId}&updateDate=${caseCategoryFormBean.updateDate}&position=${caseCategoryFormBean.position}&action=edit"
                                       >
                                        <spring:message code="formButton.edit"/></a>
                                </c:when>
                                <c:otherwise>
                                    <a style="text-decoration:none;color:#888"><spring:message code="formButton.edit"/></a>
                                </c:otherwise>
                            </c:choose>
 
                           <c:choose>
                                <c:when test="${empty caseCategoryFormBean.locker && isAuthorized && empty caseCategoryFormBean.notes}">
                                    <a href="<%= request.getContextPath()%>/app/caseedit_casecategory.htm?caseId=${caseCategoryFormBean.caseId}&caseNo=${caseCategoryFormBean.caseNo}&caseCategoryId=${ caseCategoryFormBean.caseCategoryId}&originalId=${caseCategoryFormBean.originalId}&updateDate=${caseCategoryFormBean.updateDate}&position=${caseCategoryFormBean.position}&action=delete">
                                        <spring:message code="formButton.delete" text="formButton.delete"/></a>
                                </c:when>
                                <c:otherwise>
                                    <a style="text-decoration:none;color:#888"><spring:message code="formButton.delete"
                                                                                               text="formButton.delete"/></a>
                                </c:otherwise>
                            </c:choose>

                            <input type="submit" name="cancel" id="firstLink"
                                   value="<spring:message code="formButton.back" text="formButton.back"/>"/>
			        	</form:form>

            		</div>
                </td>
                </tr>
                <tr>
                <td colspan="2" class="display-table-container widthFull">
                <h2><spring:message code="caseSearchForm.notes.title"/></h2>
            <display:table
                    requestURI="caseedit_casecategory.htm"
                    name="caseCategoryFormBean.notes"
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
                    <a href="<%= request.getContextPath()%>/app/caseedit_note.htm?caseId=${caseCategoryFormBean.caseId}&caseCategoryId=${ caseCategoryFormBean.caseCategoryId}&originalId=${caseCategoryFormBean.originalId }&noteType=${note.noteType }&noteTypeId=${note.typeId }&noteId=${note.id}&action=view&from=caseCategory">${note.id}</a>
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
			                    <input type="hidden" name="id" id="id" value="${caseCategoryFormBean.caseId}">
			                    <input type="hidden" name="caseId" value="${caseCategoryFormBean.caseId}">
			                    <input type="hidden" name="caseNo" value="${caseCategoryFormBean.caseNo}">
			                    <input type="hidden" name="noteType" value="caseCategory">
			                    <input type="hidden" name="noteTypeId" value="${caseCategoryFormBean.caseCategoryId}">
			                    <input type="hidden" name="originalId" value="${caseCategoryFormBean.originalId}">
			                    <input type="hidden" name="from" value="caseCategory">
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

    function setFocus() {
        $("#firstLink").focus();
    }
	case_tombstone(${caseCategoryFormBean.caseId}, true, true);
</script>
