<%@include file="includes/header.jsp"%>

<script type="text/javascript">
	function validate() {
		return true;
	}
	function setFocus() {
		//$("#deleteNo").focus();
	}
	$(document).ready(function() {

		var src = "${caseEdit_InternalDocFormBean.caseId}";
		case_tombstone_toggle(src, "${contextPath}");

	});
</script>
<div class="content">

	<c:set var="contextPath">
		<%=request.getContextPath()%>
	</c:set>
	<div id="caseEdit_InternalDocForm">
		<h1>
			<c:choose>
				<c:when test="${caseEdit_InternalDocFormBean.externalDocumentFlag eq 0}">		
					<spring:message code="caseInternalDocView.formHeader.view"
						text="caseInternalDocView.formHeader.view" />
				</c:when>
				<c:otherwise>
					<spring:message code="caseExternalDocView.formHeader.view"
						text="caseExternalDocView.formHeader.view" />
				</c:otherwise>					
			</c:choose>											
		</h1>
		<c:if test="${not empty caseEdit_InternalDocFormBean.locker}">
			<div class="deepyellowBG">
				<spring:message code="caseViewForm.caseLockedBy" />
				&nbsp;${caseEdit_InternalDocFormBean.locker}
			</div>
		</c:if>

		<form:form action="${contextPath}/app/caseedit_doc.htm"
			modelAttribute="caseEdit_InternalDocFormBean" name="frm"
			method="post" enctype="multipart/form-data"
			onsubmit="return validate();">

			<form:input path="caseId" id="caseId" type="hidden" />
			<form:input path="caseNo" id="caseNo" type="hidden" />
			<form:input path="title" id="title" type="hidden" />
			<form:input path="type" id="type" type="hidden" />
			<form:input path="filename" id="filename" type="hidden" />
			<form:input path="lastUpdatedDateStr" id="lastUpdatedDateStr"
				type="hidden" />
			<form:input path="lastUpdateAccount" id="lastUpdateAccount"
				type="hidden" />
			<form:errors path="*" cssClass="formError" htmlEscape="false" />

			<table class="form-table">
				<tr>
					<td class="frm-lbl"><spring:message
							code="caseSearchForm.caseNo" text="caseSearchForm.caseNo" /></td>
					<td class="frm-fld"><strong>${caseEdit_InternalDocFormBean.caseNo }</strong>
						<span class="button-container"> <input type="button"
							value='<spring:message code="formButton.detail" text="formButton.detail"/>'
							id="tombstone_btn" />
					</span></td>
				</tr>
				<tr>
					<td class="frm-lbl"></td>
					<td class="frm-fld"><div id="tombstone_data"></div></td>
				</tr>
				<tr>
					<td class="frm-lbl"><spring:message
							code="caseInternalDoc.form.title"
							text="caseInternalDoc.form.title" /></td>
					<td class="frm-fld">${caseEdit_InternalDocFormBean.title }</td>
				</tr>
				<tr>
					<td class="frm-lbl"><spring:message
							code="caseInternalDoc.form.type" text="caseInternalDoc.form.type" /></td>
					<td class="frm-fld">${caseEdit_InternalDocFormBean.type }</td>
				</tr>
				<tr>
					<td class="frm-lbl"><spring:message
							code="caseInternalDoc.form.authority"
							text="caseInternalDoc.form.authority" /></td>
					<td class="frm-fld"><strong>${caseEdit_InternalDocFormBean.author }</strong></td>
				</tr>
				<tr>
					<td class="frm-lbl"><spring:message
							code="caseInternalDoc.form.effectiveDate"
							text="caseInternalDoc.form.effectiveDate" /></td>
					<td class="frm-fld">${caseEdit_InternalDocFormBean.effectiveDate}</td>
				</tr>
				<tr>
					<td class="frm-lbl"><spring:message
							code="caseInternalDoc.form.medium"
							text="caseInternalDoc.form.medium" /></td>
					<td class="frm-fld">${caseEdit_InternalDocFormBean.mediumStr}</td>
				</tr>	
				<tr>
					<td class="frm-lbl"><spring:message
							code="caseInternalDoc.form.location"
							text="caseInternalDoc.form.location" /></td>
					<td class="frm-fld">${caseEdit_InternalDocFormBean.location}</td>
				</tr>																
				<tr>
					<td class="frm-lbl"><spring:message
							code="caseInternalDoc.form.filename"
							text="caseInternalDoc.form.filename" /></td>
					<td class="frm-fld">
					<c:choose>
				
					<c:when test="${caseEdit_InternalDocFormBean.formVersion>=8 && caseEdit_InternalDocFormBean.hCXSSubmission==1}">
						<a href="<%= request.getContextPath()%>/HtmlFormTemplateRetrieval?uuid=${caseEdit_InternalDocFormBean.internalDocumentUuid}&formId=${caseEdit_InternalDocFormBean.formIdentifier}&lang=en&caseId=${caseEdit_InternalDocFormBean.caseId}&filename=${caseEdit_InternalDocFormBean.filename}" onclick="window.open(this.href); return false;" onkeypress="window.open(this.href); return false;">${caseEdit_InternalDocFormBean.filenameHtml} </a><br>
							<a href="<%= request.getContextPath()%>/JsonObjectDocRetrieval1?uuid=${caseEdit_InternalDocFormBean.internalDocumentUuid}&formId=${caseEdit_InternalDocFormBean.formIdentifier}&lang=en&caseId=${caseEdit_InternalDocFormBean.caseId}&filename=${caseEdit_InternalDocFormBean.filename}" onclick="window.open(this.href); return false;" onkeypress="window.open(this.href); return false;">${caseEdit_InternalDocFormBean.filename} </a>
							</a>
					</c:when>
					<c:otherwise>
							<a href="<%= request.getContextPath()%>/CaseSearchDocRetrieval?uuid=${caseEdit_InternalDocFormBean.internalDocumentUuid}&filename=${caseEdit_InternalDocFormBean.filename}">
							${caseEdit_InternalDocFormBean.filename }	
							</a>
					</c:otherwise>
				</c:choose>										
						
					</td>
				</tr>
				<tr>
				<c:choose>
				<c:when test="${caseEdit_InternalDocFormBean.formVersion<8 && caseEdit_InternalDocFormBean.hCXSSubmission!=1}">				
				
					<td class="frm-lbl"><spring:message
						code="caseInternalDoc.form.fileType"
						text="caseInternalDoc.form.fileType" /></td>
					<td class="frm-fld">${caseEdit_InternalDocFormBean.fileType }</td>
				</c:when>
				<c:otherwise>	
				<td></td>				
				</c:otherwise>
				</c:choose>
				</tr>	
				<tr>
					<td><br /></td>
					<td><br /></td>
				</tr>
				<tr class="fontSize80">
					<td class="frm-lbl"><spring:message
							code="caseInternalDoc.form.updatedDate"
							text="caseInternalDoc.form.updatedDate" /></td>
					<td class="frm-fld">${caseEdit_InternalDocFormBean.lastUpdatedDateStr}</td>
				</tr>
				<tr class="fontSize80">
					<td class="frm-lbl"><spring:message
							code="caseInternalDoc.form.updatedUser"
							text="caseInternalDoc.form.updatedUser" /></td>
					<td class="frm-fld">${caseEdit_InternalDocFormBean.lastUpdateAccount}</td>
				</tr>
			</table>
			<br />

			<div class="button-container alignCenter">
				<table>
					<tr>
						<input type="hidden" name="internalDocumentUuid"
							id="internalDocumentUuid"
							value="${caseEdit_InternalDocFormBean.internalDocumentUuid}">
							<input type="hidden" name="caseId" id="caseId"
							value="${caseEdit_InternalDocFormBean.caseId}"> 
							<c:set var="disableBtn" value=" disabled='disabled'" />
							
                            <c:choose>
                                <c:when test="${(isSuperUser || caseEdit_InternalDocFormBean.isCreatedBy) && (not empty caseEdit_InternalDocFormBean.internalDocumentUuid) && empty caseEdit_CaseNoteFormBean.locker }">
                                <c:set var="disableBtn" value="" />
								<td><a class="active" ${disableBtn}
										href="<%= request.getContextPath()%>/app/caseedit_doc.htm?caseId=${caseEdit_InternalDocFormBean.caseId}&documentUuid=${caseEdit_InternalDocFormBean.internalDocumentUuid}&formVersion=${caseEdit_InternalDocFormBean.formVersion}&hCXSSubmission=${caseEdit_InternalDocFormBean.hCXSSubmission}&formId=${caseEdit_InternalDocFormBean.formIdentifier}&action=edit&filename=${caseEdit_InternalDocFormBean.filename}"><spring:message
										code="formButton.edit" text="formButton.edit" /></a>
								</td>
								<td><a class="active" ${disableBtn }
								href="<%= request.getContextPath()%>/app/caseedit_doc.htm?caseId=${caseEdit_InternalDocFormBean.caseId}&documentUuid=${caseEdit_InternalDocFormBean.internalDocumentUuid}&formVersion=${caseEdit_InternalDocFormBean.formVersion}&hCXSSubmission=${caseEdit_InternalDocFormBean.hCXSSubmission}&formId=${caseEdit_InternalDocFormBean.formIdentifier}&action=delete&filename=${caseEdit_InternalDocFormBean.filename}"><spring:message
									code="formButton.delete" text="formButton.delete" /></a>
								</td>										
							    </c:when>	
                               
                                <c:when test="${(isSuperUser || caseEdit_InternalDocFormBean.isCreatedBy) && (empty caseEdit_InternalDocFormBean.internalDocumentUuid) && empty caseEdit_CaseNoteFormBean.locker }">
                                <c:set var="disableBtn" value="" />
								<td><a class="active" ${disableBtn}
										href="<%= request.getContextPath()%>/app/caseedit_doc.htm?caseId=${caseEdit_InternalDocFormBean.caseId}&infoResourceId=${caseEdit_InternalDocFormBean.infoResourceId}&formVersion=${caseEdit_InternalDocFormBean.formVersion}&hCXSSubmission=${caseEdit_InternalDocFormBean.hCXSSubmission}&formId=${caseEdit_InternalDocFormBean.formIdentifier}&action=edit&filename=${caseEdit_InternalDocFormBean.filename}"><spring:message
										code="formButton.edit" text="formButton.edit" /></a>
								</td>
								<td><a class="active" ${disableBtn }
								href="<%= request.getContextPath()%>/app/caseedit_doc.htm?caseId=${caseEdit_InternalDocFormBean.caseId}&infoResourceId=${caseEdit_InternalDocFormBean.infoResourceId}&formVersion=${caseEdit_InternalDocFormBean.formVersion}&hCXSSubmission=${caseEdit_InternalDocFormBean.hCXSSubmission}&formId=${caseEdit_InternalDocFormBean.formIdentifier}&action=delete&filename=${caseEdit_InternalDocFormBean.filename}"><spring:message
									code="formButton.delete" text="formButton.delete" /></a>
								</td>										
							    </c:when>							    						    
                                <c:otherwise>			
						                                
                                    <td><input type="submit" name="edit" id="edit"
                                           value="<spring:message code="formButton.edit" text="formButton.edit"/>"
                                           class="active" disabled="disabled"/></td>
                                    <td><input type="submit" name="delete" id="delete"
                                           value="<spring:message code="formButton.delete" text="formButton.delete"/>"
                                           class="active" disabled="disabled"/></td>
                                </c:otherwise>
                                </c:choose>
						<td><input type="submit" name="cancel"
							value='<spring:message code="formButton.cancel" text="formButton.cancel"/>' />
						</td>
					</tr>
				</table>
			</div>

		</form:form>
	</div>
</div>
<%@include file="includes/footer.jsp"%>