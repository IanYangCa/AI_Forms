<%@ page import="hc.radar.domain.online.users.User"%>
<%@ page import="hc.radar.app.controller.CpirsHelper"%>
<%@ page import="java.util.List"%>
<%@ page import="hc.radar.app.controller.CaseViewInternalDocument"%>

<style type="text/css">
.radardnd {
	overflow: hidden;
}

.radardnd, .radardnd *, .radardnd *:before, .radardnd *:after {
	box-sizing: border-box;
}

.radardnd-dropzone {
	border-radius: 0;
	color: #000000;
	cursor: pointer;
	font-size: 14px;
	margin: 0;
	padding: 25px;
	text-align: center;
	width: 30%;
	border: 1px solid lightgray;
	margin-top: 0 !important;
	vertical-align: top;
	background: #F0F8FF;
}

.radardnd.dndInProgress .radardnd-dropzone, .no-touch .radardnd:hover .radardnd-dropzone
	{
	background: #eeeeee;
	border-color: #999999;
	color: #333333;
}

.radardnd-input {
	position: absolute;
	left: 100%;
	opacity: 0;
}

.no-opacity .radardnd-input {
	left: -999px;
}
</style>


<table class="form-table">
	<tr>
		<td class="display-table-container width100"><display:table
				requestURI="caseview.htm" name="caseViewFormBean.externalDocuments"
				pagesize="10000" id="internalDocument" partialList="false"
				sort="list" defaultsort="1" defaultorder="descending"
				decorator="hc.radar.app.util.TableDecoratorDocsInternal">

				<%@include file="includes/displayTagLanguageSelection.jsp"%>
				<display:setProperty name="paging.banner.page.selected">&nbsp;</display:setProperty>

				<display:column property="effectiveDate" sortable="true"
					titleKey="caseViewForm.document.effective.date"
					decorator="hc.radar.app.util.ShortDateWrapper" />

				<display:column property="submissionNo" sortable="true"
					titleKey="caseViewForm.document.submissionNo" />

				<display:column property="caseDocFileType" sortable="true"
					titleKey="caseViewForm.document.type"
					decorator="hc.radar.app.util.ShortTextWrapper" />

				<display:column sortable="true" sortProperty="caseDocFileTitle"
					titleKey="caseViewForm.document.title">
					<c:choose>

						<c:when
							test="${(internalDocument.formVersion>=8) && (internalDocument.hCXSSubmission==1)}">
							<a
								href="<%= request.getContextPath()%>/HtmlFormTemplateRetrieval?uuid=${internalDocument.caseDocUuid}&filename=${internalDocument.caseDocFileName}&formId=${internalDocument.formIdentifier}&caseId=${caseViewFormBean.id}"
								onclick="window.open(this.href); return false;"
								onkeypress="window.open(this.href); return false;">${internalDocument.caseDocFileTitle}
							</a>
							<br>
						</c:when>
						<c:when test="${empty internalDocument.caseDocUuid}">
						${internalDocument.caseDocFileTitle}
					</c:when>
						<c:otherwise>
							<a
								href="<%= request.getContextPath()%>/CaseSearchDocRetrieval?uuid=${internalDocument.caseDocUuid}&filename=${internalDocument.caseDocFileName}">${internalDocument.caseDocFileTitle}</a>
						</c:otherwise>
					</c:choose>
				</display:column>
				<display:column property="caseDocAuthor" sortable="true"
					titleKey="caseViewForm.document.author"
					decorator="hc.radar.app.util.ShortTextWrapper" />

				<display:column sortable="true" titleKey="displayTable.action.title">
					<c:choose>
						<c:when test="${(empty internalDocument.caseDocUuid)}">
							<a
								href="<%= request.getContextPath()%>/app/caseedit_doc.htm?caseId=${caseViewFormBean.id}&infoResourceId=${internalDocument.id}&action=view">
								<spring:message code="formButton.view" text="formButton.view" />
							</a>
						</c:when>
						<c:otherwise>
							<a
								href="<%= request.getContextPath()%>/app/caseedit_doc.htm?caseId=${caseViewFormBean.id}&documentUuid=${internalDocument.caseDocUuid}&formIdentifier=${internalDocument.formIdentifier}&formVersion=${internalDocument.formVersion}&hCXSSubmission=${internalDocument.hCXSSubmission}&action=view&filename=${internalDocument.caseDocFileName}">
								<spring:message code="formButton.view" text="formButton.view" />
							</a>
						</c:otherwise>
					</c:choose>
				</display:column>
			</display:table></td>
	</tr>
	<tr>
		<td>
			<div class="button-container alignRight">
				<form action="<%=request.getContextPath()%>/app/caseedit_doc.htm"
					method="post">
					<input type="hidden" name="caseId" id="caseId"
						value="${caseViewFormBean.id}"> <input type="hidden"
						name="externalDocumentFlag" id="externalDocumentFlag" value="1">
					<input type="submit" name="add"
						style="width: auto; overflow: visible;"
						value="<spring:message code="formButton.add" text="formButton.add" />"
						${disabled} />
				</form>
			</div>
		</td>
	</tr>
</table>

