<%@include file="includes/header.jsp"%>
<%@ page import="hc.radar.app.controller.templatemanager.TemplateListBeanInt"%>


<script type="text/javascript">
	function setFocus() {
		var firstLink = $("#templateRecordRow").find("input:checkbox:first");
		if (firstLink.length > 0) {
			firstLink.focus();
		} else {
			$("#cancel").focus();
		}
	}
</script>

<script type="text/javascript">
	function validate() {
		return true;
	}

	$(document).ready(function() {
		var src = "${templateListBeanInt.caseId}";
		case_tombstone_static(src, "${contextPath}", $("#src_tombstone_data"));

		$("#tombstone_btn").click(function() {
			case_tombstone_dynamic($("#dstCaseNo").val(), "${contextPath}")
		});
	});
</script>

<c:set var="locale" value="${pageContext.response.locale}" />
<div class="content">

	<c:set var="contextPath">
		<%=request.getContextPath()%>
	</c:set>

	<div id="caseTemplateList">
		<h1>#1
			<spring:message code="templateManager.caseTemplateList.title"
				text="templateManager.caseTemplateList.title" />
		</h1>
		<form:form action="${contextPath}/app/caseedit_doc.htm"
			modelAttribute="templateListBeanInt" name="frm" id="frm"
			method="post" enctype="multipart/form-data"
			onsubmit="return validate();">
			<form:errors path="*" cssClass="formError" htmlEscape="false" />
			<p>
				<form:label for="errorMessage" path="errorMessage"
					cssClass="formPrompt">${templateListBeanInt.errorMessage}</form:label>
			</p>

			<br />
			<br />
			<table class="form-table">
				<tr>
					<td align="left" class="frm-lbl"><spring:message
							code="caseSearchForm.caseNo" text="caseSearchForm.caseNo" /></td>
					<td align="left" class="frm-fld"><strong>${templateListBeanInt.caseNo}</strong></td>
				</tr>
				<tr>
					<td class="frm-lbl"></td>
					<td class="frm-fld"><div id="src_tombstone_data"></div></td>
				</tr>
			</table>

			<div class="display-table-container">
				<display:table requestURI="caseedit_doc.htm"
					excludedParams="addTemplates"
					name="templateListBeanInt.templateList" defaultsort="1"
					defaultorder="ascending" pagesize="0" id="templateRecordRow"
					partialList="false">
					<%@include file="includes/displayTagLanguageSelection.jsp"%>

					<display:setProperty name="basic.msg.empty_list">
						<div class="empty-list">No template record found.</div>
					</display:setProperty>

					<c:choose>
						<c:when test="${templateRecordRow.autoFill && !templateRecordRow.productSpecificationForm}">
							<display:column sortable="false" titleKey="">
								<input type="checkbox" name="selectedItems" id="selectedItems"
									value="${templateRecordRow.formIdentifier}" />
							</display:column>
							<display:column property="description" sortable="true"
								titleKey="templateManager.list.description" />
							<display:column property="formTypeName" sortable="true"
								titleKey="templateManager.list.formTypeName" />
							<display:column property="languageName" sortable="true"
								titleKey="templateManager.list.languageName" />

							<display:column sortable="false"
								titleKey="templateManager.list.blankTemplate">
								<a
									href="<%=request.getContextPath()%>/CaseSearchDocRetrieval?uuid=${templateRecordRow.templateFile.fileUUID}">${templateListBeanInt.launchPrompt}</a>
							</display:column>
							<display:column sortable="false"
								titleKey="templateManager.list.populatedTemplate">
								<a
									href="<%=request.getContextPath()%>/app/caseedit_doc.htm?action=showFilledTemplate&formIdentifier=${templateRecordRow.formIdentifier}&caseId=${templateListBeanInt.caseId}">${templateListBeanInt.launchPrompt}</a>
							</display:column>

							<display:column property="programName" sortable="true"
								titleKey="templateManager.list.programName" />
							<display:column property="formIdentifier" sortable="true"
								titleKey="templateManager.list.formIdentifier" />
							<display:column property="annotationTypeName" sortable="true"
								titleKey="templateManager.list.annotationTypeName" />
						</c:when>
						<c:when test="${templateRecordRow.productSpecificationForm}">
							<display:column sortable="false" titleKey="">
							</display:column>

							<display:column property="description" sortable="true"
								titleKey="templateManager.list.description" />
							<display:column property="formTypeName" sortable="true"
								titleKey="templateManager.list.formTypeName" />
							<display:column property="languageName" sortable="true"
								titleKey="templateManager.list.languageName" />

							<display:column sortable="false"
								titleKey="templateManager.list.blankTemplate">
								<a href="<%=request.getContextPath()%>/HtmlFormTemplateRetrieval?formId=${templateRecordRow.formIdentifier}&lang=${templateRecordRow.languageName}" onclick="window.open(this.href); return false;" onkeypress="window.open(this.href); return false;">${templateListBeanInt.launchPrompt}</a>
							</display:column>
							<display:column sortable="false"
								titleKey="templateManager.list.populatedTemplate">
								<a href="<%=request.getContextPath()%>/HtmlFormTemplateRetrieval?caseNo=${templateListBeanInt.caseNo}&formId=${templateRecordRow.formIdentifier}&lang=${templateRecordRow.languageName}&caseId=${templateListBeanInt.caseId}" onclick="window.open(this.href); return false;" onkeypress="window.open(this.href); return false;">${templateListBeanInt.launchPrompt}</a>
							</display:column>

							<display:column property="programName" sortable="true"
								titleKey="templateManager.list.programName" />
							<display:column property="formIdentifier" sortable="true"
								titleKey="templateManager.list.formIdentifier" />
							<display:column property="annotationTypeName" sortable="true"
								titleKey="templateManager.list.annotationTypeName" />
						</c:when>
						<c:otherwise>
							<display:column sortable="false" titleKey="">
							</display:column>

							<display:column property="description" sortable="true"
								titleKey="templateManager.list.description" />
							<display:column property="formTypeName" sortable="true"
								titleKey="templateManager.list.formTypeName" />
							<display:column property="languageName" sortable="true"
								titleKey="templateManager.list.languageName" />

							<display:column sortable="false"
								titleKey="templateManager.list.blankTemplate">
								<a
									href="<%=request.getContextPath()%>/CaseSearchDocRetrieval?uuid=${templateRecordRow.templateFile.fileUUID}">${templateListBeanInt.launchPrompt}</a>
							</display:column>
							<display:column sortable="false"
								titleKey="templateManager.list.populatedTemplate">
							</display:column>

							<display:column property="programName" sortable="true"
								titleKey="templateManager.list.programName" />
							<display:column property="formIdentifier" sortable="true"
								titleKey="templateManager.list.formIdentifier" />
							<display:column property="annotationTypeName" sortable="true"
								titleKey="templateManager.list.annotationTypeName" />
						</c:otherwise>
					</c:choose>

				</display:table>

			</div>

			<br />
			<br />
			<div class="button-container alignCenter">
				<table>
					<tr>
						<td align="center"><span class="caseEditPrompt"><spring:message
									code="templateManager.form.prompt.addTemplates"
									text="templateManager.form.prompt.addTemplates" /></span> <br />
						<br /></td>
					</tr>
					<tr>
						<td><input type="hidden" name="caseId" id="caseId"
							value="${templateListBeanInt.caseId}"> <input
							type="submit" name="cancelAddTemplates" id="cancel"
							value="<spring:message code="formButton.no" text="formButton.no"/>" />
							<input type="submit" name="saveAddTemplates"
							value="<spring:message code="formButton.yes" text="formButton.yes"/>" />
						</td>
					</tr>
				</table>
			</div>


		</form:form>

	</div>
</div>



<%@include file="includes/footer.jsp"%>
