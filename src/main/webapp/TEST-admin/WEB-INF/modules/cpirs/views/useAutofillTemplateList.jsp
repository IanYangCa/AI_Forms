<%@include file="includes/header.jsp"%>
<%@ page import="hc.radar.app.controller.templatemanager.TemplateListBeanInt"%>

<%-- <link rel="stylesheet" href="${contextPath}/resources/boot/jquery-ui.css"> --%>
<%-- <link rel="stylesheet" type="text/css" href="${contextPath}/resources/boot/bootstrap.css"/> --%>
<%-- <script type="text/javascript" src="${contextPath}/resources/boot/jquery-2.0.3.js"></script> --%>


<script type="text/javascript"
	src="${contextPath}/resources/boot/bootstrap.js"></script>
<link rel="stylesheet" type="text/css"
	href="${contextPath}/resources/boot/bootstrap-theme.css" />

<style>
.modal .modal-header.bootstrap-dialog-draggable {
	overflow: hidden;
	cursor: move;
}

.submitLink {
	background-color: transparent;
	text-decoration: underline;
	border: none;
	color: #488AC7;
	cursor: pointer;
}

submitLink:focus {
	outline: none;
}
</style>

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

		var templateId = "";

		$('#myModal').on('show.bs.modal', function(event) {
			var element = $(event.relatedTarget)
			var id = element.data('id')
			var description = element.data('description')
			var submissionTypeId = element.data('submissiontypeid')
			var submissionType = element.data('submissiontype')
			var language = element.data('language')
			//alert(submissionTypeId);
			var modal = $(this)
			modal.find('.modal-template-id').text(id)
			modal.find('.modal-template-description').text(description)
			modal.find('.modal-template-submissiontype').text(submissionType)
			modal.find('.modal-template-language').text(language)
			modal.find('.templateIdInputSingle input').val(id)
			modal.find('.templateIdInputMulti input').val(id)

			//$("#submissionTypeIndustry").show();
			//$("#submissionTypeTransport").hide();

			// 			if ( submissionTypeId == '1531')
			// 			{
			// 				$("#submissionTypeIndustry").show();
			//         		$("#submissionTypeTransport").hide();
			// 			}
			// 			else ( submissionTypeId == '1534')
			//         	{
			//         		$("#submissionTypeIndustry").hide();
			//         		$("#submissionTypeTransport").show();
			//         	}

		});

		$("#myModal").draggable({
			handle : ".modal-header"
		});

	});
</script>

<c:set var="locale" value="${pageContext.response.locale}" />

<c:set var="submissionTypeIdToFilterX" scope="session"
	value="${submissionTypeId}" />

<div class="content">

	<c:set var="contextPath">
		<%=request.getContextPath()%>
	</c:set>

	<div id="caseTemplateList">
		<h1>
			<spring:message code="templateManager.submissionTemplateList.title"
				text="templateManager.submissionTemplateList.title" />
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
					excludedParams="useAutofillTemplate"
					name="templateListBeanInt.templateList" defaultsort="1"
					defaultorder="ascending" pagesize="0" id="templateRecordRow"
					partialList="false">
					<%@include file="includes/displayTagLanguageSelection.jsp"%>

					<display:setProperty name="basic.msg.empty_list">
						<div class="empty-list">No template record found.</div>
					</display:setProperty>

					<c:choose>
						<c:when test="${templateRecordRow.annotationTypeId == 1}">

							<c:choose>
								<c:when
									test="${templateRecordRow.autoFill && !templateRecordRow.productSpecificationForm}">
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
										<a
											href="<%=request.getContextPath()%>/HtmlFormTemplateRetrieval?formId=${templateRecordRow.formIdentifier}&lang=${templateRecordRow.languageName}"
											onclick="window.open(this.href); return false;"
											onkeypress="window.open(this.href); return false;">${templateListBeanInt.launchPrompt}</a>
									</display:column>
									<display:column sortable="false"
										titleKey="templateManager.list.populatedTemplate">
										<a
											href="<%=request.getContextPath()%>/HtmlFormTemplateRetrieval?caseNo=${templateListBeanInt.caseNo}&formId=${templateRecordRow.formIdentifier}&lang=${templateRecordRow.languageName}&caseId=${templateListBeanInt.caseId}"
											onclick="window.open(this.href); return false;"
											onkeypress="window.open(this.href); return false;">${templateListBeanInt.launchPrompt}</a>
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

						</c:when>

						<c:otherwise>

							<c:choose>
								<c:when test="${templateRecordRow.autoFill}">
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
										titleKey="templateManager.list.showSubmissionsForTemplate">
										<a href="#" data-toggle="modal" data-target="#myModal"
											data-id="${templateRecordRow.formIdentifier}"
											data-description="${templateRecordRow.description}"
											data-submissiontypeid="${templateRecordRow.submissionTypeId}"
											data-submissiontype="${templateRecordRow.submissionTypeName}"
											data-language="${templateRecordRow.languageName}">${templateListBeanInt.launchPrompt2}
										</a>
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
										<a
											href="<%=request.getContextPath()%>/CaseSearchDocRetrieval?uuid=${templateRecordRow.templateFile.fileUUID}">${templateListBeanInt.launchPrompt}</a>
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
										titleKey="templateManager.list.showSubmissionsForTemplate">
									</display:column>

									<display:column property="programName" sortable="true"
										titleKey="templateManager.list.programName" />
									<display:column property="formIdentifier" sortable="true"
										titleKey="templateManager.list.formIdentifier" />
									<display:column property="annotationTypeName" sortable="true"
										titleKey="templateManager.list.annotationTypeName" />

								</c:otherwise>
							</c:choose>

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
									text="templateManager.form.prompt.addTemplates" /></span> <br /> <br /></td>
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

<!-- Modal HTML -->
<div id="myModal" class="modal fade">
	<div class="modal-dialog">
		<div class="modal-content">
			<form name="modalForm" action="${contextPath}/app/caseedit_doc.htm"
				method="POST">
				<div class="modal-header">
					<button type="button" class="close" data-dismiss="modal"
						aria-hidden="true">&times;</button>
					<h4 class="modal-title">Select a submission</h4>
				</div>

				<div class="modal-body">
					Template ID: <label class="modal-template-id"
						id="modal-template-id">Template ID here</label> <br>
					Description: <label class="modal-template-description"
						id="modal-template-description">Description here</label> <br>
					Language: <label class="modal-template-language"
						id="modal-template-language">Language here</label> <br>
					Submission Type: <label class="modal-template-submissiontype"
						id="modal-template-submissiontype">Submission Type here</label> <br>
				</div>

				<div class="display-table-container">

					<display:table requestURI="caseedit_doc.htm"
						excludedParams="addSubmissionTemplates"
						name="templateListBeanInt.submissionsForTemplateList"
						defaultsort="1" defaultorder="ascending" pagesize="0"
						id="submissionsForTemplate" partialList="false">
						<%@include file="includes/displayTagLanguageSelection.jsp"%>

						<display:setProperty name="basic.msg.empty_list">
							<div class="empty-list">No template record found.</div>
						</display:setProperty>

						<display:column sortable="false" titleKey="">
							<input type="checkbox" name="selectedItems" id="selectedItems"
								value="${submissionsForTemplate.id}" />
						</display:column>

						<display:column property="submissionNumber" sortable="true"
							titleKey="templateManager.list.submissionNumber" />

						<display:column value="${submissionsForTemplate.submissionType}"
							sortable="true" titleKey="templateManager.list.submissionType" />

						<display:column sortable="false"
							titleKey="templateManager.list.populatedTemplate">
							<form action="${contextPath}/app/caseedit_doc.htm" method="POST">
								<input value="${templateListBeanInt.caseId}" name="caseId"
									id="caseId" type="hidden" /> <input
									value="${submissionsForTemplate.formIdentifier}"
									name="formIdentifier" id="formIdentifier" type="hidden" /> <input
									value="${submissionsForTemplate.id}" name="submissionId"
									id="submissionId" type="hidden" />
								<div class="templateIdInputSingle">
									<input value="" name="templateId" id="templateId" type="hidden" />
								</div>
								<input type="submit" name="showPopulatedSubmission"
									class="submitLink" value="Show submission">
							</form>
						</display:column>

					</display:table>

				</div>

				<div class="modal-footer">
					<span class="caseEditPrompt">Are you sure you want to add
						the selected Submission Templates(s) to this Case? </span> <br /> <br />
					<!-- 				<button type="button" class="btn btn-default" data-dismiss="modal">No</button> -->
					<!-- 				<button type="button" class="btn btn-primary">Yes</button> -->

					<input type="hidden" name="caseId" id="caseId"
						value="${templateListBeanInt.caseId}">
					<div class="templateIdInputMulti">
						<input value="" name="templateId" id="templateId" type="hidden" />
					</div>
					<input type="submit" name="cancelAddSubmissionTemplates"
						id="cancel"
						value="<spring:message code="formButton.no" text="formButton.no"/>" />
					<input type="submit" name="saveAddSubmissionTemplates"
						value="<spring:message code="formButton.yes" text="formButton.yes"/>" />
				</div>
			</form>
		</div>
	</div>
</div>

<%@include file="includes/footer.jsp"%>
