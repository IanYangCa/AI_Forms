
<%
    String searchKeyStr = request.getParameter(CpirsUIConstants.SEARCH_KEY);
    searchKeyStr = searchKeyStr.replace("{", "&");
    searchKeyStr = searchKeyStr.replace("}", "");
    searchKeyStr = searchKeyStr.replaceAll(" ", "");
    searchKeyStr = searchKeyStr.replace(",", "&");
%>
<%
    String slocale = RequestContextUtils.getLocale(request).toString();
    request.setAttribute("selectedMenu", "tracking.htm?action=edit");
%>
<%@include file="includes/header.jsp"%>
<script type="text/javascript">
	function setFocus() {
		document.getElementById("statusFlag").focus();
	}
	function limitAreaFieldText(targetField, maxSize) {
		if (targetField.value.length > maxSize) {
			targetField.value = targetField.value.substring(0, maxSize);
		}
	}
</script>

<%
    request.removeAttribute("selectedMenu");
%>
<c:set var="search"><%=request.getParameter("search")%>
</c:set>
<c:set var="languageSuffixPropertyName">${((isLocaleFrench)?'Fr':'En')}</c:set>

<div class="content">
	<div id="trackingForm">
		<h1>
			<spring:message code="trackingForm.formHeader.delete" />
		</h1>

		<form:form title="Tracking Form" action="tracking.htm"
			modelAttribute="trackingFormBean">
			<form:errors path="*" cssClass="formError" htmlEscape="false" />
			<div>
				<form:hidden path="id" />
			</div>

			<table class="form-table">

				<tr>
					<td class="frm-lbl"><spring:message
							code="trackingForm.programName" />:</td>
					<td class="frm-fld">${trackingFormBean.programName}</td>
				</tr>

				<tr>
					<td class="frm-lbl"><spring:message
							code="trackingForm.submissionCode" />:</td>
					<td class="frm-fld">${trackingFormBean.submissionCode}</td>
				</tr>

				<tr>
					<td class="frm-lbl"><spring:message
							code="trackingForm.caseNumbers" /></td>
					<td class="frm-fld">
						<table class="form-table" style="width: 400px;" border="0">
							<c:forEach var="i" items="${trackingFormBean.caseNoList}">
								<tr>
									<td><c:choose>
											<c:when test="${ (i.key == '0') }">
												<a style="text-decoration: none; color: #888">${i.value}</a>
											</c:when>
											<c:otherwise>
												<a target="_blank"
													href="<%= request.getContextPath()%>/app/caseview.htm?id=${i.key}">${i.value}</a>
											</c:otherwise>
										</c:choose></td>
								</tr>
							</c:forEach>
						</table>
					</td>
				</tr>

				<tr>
					<td class="frm-lbl"><spring:message
							code="trackingForm.trackingCode" />:</td>
					<td class="frm-fld">${trackingFormBean.trackingCode}</td>
				</tr>

				<tr>
					<td class="frm-lbl"><spring:message
							code="trackingForm.filename" />:</td>
							<td class="frm-fld">
							<c:choose>
						<c:when test="${trackingFormBean.rejected}">
					
							<c:choose>
								<c:when test="${trackingFormBean.formVersion>=8}">
								<c:choose>
											<c:when test="${trackingFormBean.outcomeExplanation!=CpirsUIConstants.PT_OUTCOME_EXPLANATION_CORRUPTED_SUBMISSION && trackingFormBean.statusNameId!=CpirsUIConstants.PT_STATUS_SUCCESS}">
												<a href="<%= request.getContextPath()%>/HtmlFormTemplateRetrieval?uuid=${trackingFormBean.templateUUID}&lang=en&filename=${trackingFormBean.htmlFileName}&formId=${trackingFormBean.formIdentifierHtml}&trackId=${trackingFormBean.id}"
												onclick="window.open(this.href); return false;"
												onkeypress="window.open(this.href); return false;">${trackingFormBean.hcxsFileNameLabel}</a>
											</br>		
												<a
												href="<%=request.getContextPath()%>/JsonObjectDocRetrieval1?uuid=${trackingFormBean.templateUUID}&lang=en&filename=${trackingFormBean.htmlFileName}&formId=${trackingFormBean.formIdentifierHtml}&trackId=${trackingFormBean.id}"
												onkeypress="window.open(this.href); return false;">${trackingFormBean.htmlFileName}</a>								
										</c:when>
										<c:otherwise>										
												<a
												href="<%=request.getContextPath()%>/CaseSearchDocRetrieval?uuid=${trackingFormBean.templateUUID}&lang=en&filename=${trackingFormBean.htmlFileName}&formId=${trackingFormBean.formIdentifierHtml}&trackId=${trackingFormBean.id}"
														onkeypress="window.open(this.href); return false;">${trackingFormBean.htmlFileName}</a>
									 	</c:otherwise>
									</c:choose>
								</c:when>
								<c:otherwise>
								</c:otherwise>
							</c:choose>
						</c:when>
						<c:otherwise>
										<c:choose>
												<c:when test="${trackingFormBean.formVersion>=8 && trackingFormBean.statusNameId!=CpirsUIConstants.PT_STATUS_IN_PROGRESS && trackingFormBean.statusNameId!=CpirsUIConstants.PT_STATUS_SUCCESS && trackingFormBean.outcomeExplanation==CpirsUIConstants.REJECTED_CASE_NOT_CREATED}">
													<c:if test="${trackingFormBean.outcomeExplanation==CpirsUIConstants.MISSING_ATTACHMENT || trackingFormBean.outcomeExplanation==CpirsUIConstants.REJECTED_CASE_NOT_CREATED}">
														<a href="<%= request.getContextPath()%>/HtmlFormTemplateRetrieval?uuid=${trackingFormBean.templateUUID}&lang=en&filename=${trackingFormBean.htmlFileName}&formId=${trackingFormBean.formIdentifierHtml}&trackId=${trackingFormBean.id}"
														onclick="window.open(this.href); return false;"
														onkeypress="window.open(this.href); return false;">${trackingFormBean.hcxsFileNameLabel}</a>
													</br>
													<a
														href="<%=request.getContextPath()%>/JsonObjectDocRetrieval1?uuid=${trackingFormBean.templateUUID}&lang=en&filename=${trackingFormBean.htmlFileName}&formId=${trackingFormBean.formIdentifierHtml}&trackId=${trackingFormBean.id}"
														onkeypress="window.open(this.href); return false;">${trackingFormBean.htmlFileName}</a>
														</c:if>
												</c:when>
												<c:otherwise>										
														${trackingFormBean.filename01}											 	
												</c:otherwise>
											</c:choose>
						</c:otherwise>
					</c:choose></td>
				</tr>
				<tr>
					<td class="frm-lbl"><spring:message
						code="trackingForm.attachments" />:</td>
				<td class="frm-fld">
									<c:choose>
								<c:when test="${trackingFormBean.formVersion>=8}">
								${trackingFormBean.documentHrefLst}	
								</c:when>
								<c:otherwise>
								</c:otherwise>
							</c:choose>
				</td>
				</tr>
				<tr>
					<td><br /></td>
					<td><br /></td>
				</tr>
				
				<tr>
					
					<td class="frm-lbl"><spring:message	code="trackingForm.nodeName01" />-<spring:message
						code="trackingForm.nodeTimestamp" />:
					</td>
					<td class="frm-fld">${trackingFormBean.nodeTimestamp01S}<span
						style="font-size: small; color: #32CD32;">&#x2714;</span></td>
				</tr>

				<c:choose>
				<c:when test="${not empty trackingFormBean.nodeTimestamp02S}">
					<tr>
						<td class="frm-lbl"><spring:message	code="trackingForm.nodeName02" />-<spring:message
								code="trackingForm.nodeTimestamp" />:
						</td>
						<td class="frm-fld">${trackingFormBean.nodeTimestamp02S}<span
							style="font-size: small; color: #32CD32;">&#x2714;</span></td>
					</tr>
				</c:when>
				<c:otherwise>
					<tr>
						<td class="frm-lbl"><spring:message	code="trackingForm.nodeName02" />-<spring:message
								code="trackingForm.nodeTimestamp" />:
						</td>
						<td class="frm-fld">${trackingFormBean.statusName}<c:if
								test="${trackingFormBean.rejected}">
								<span style="font-size: small; color: #DC143C;">&#x2718;</span>
							</c:if>
						</td>
					</tr>
				</c:otherwise>
			</c:choose>

			<c:choose>
				<c:when test="${not empty trackingFormBean.nodeTimestamp03S}">
					<tr>
						<td class="frm-lbl"><spring:message	code="trackingForm.nodeName03" />:</td>
						<td class="frm-fld">${trackingFormBean.nodeTimestamp03S}<span
							style="font-size: small; color: #32CD32;">&#x2714;</span></td>
					</tr>
				</c:when>
				<c:otherwise>
					<tr>
						<td class="frm-lbl"><spring:message	code="trackingForm.nodeName03" />:</td>
						
						<c:choose>
							<c:when test="${not empty trackingFormBean.nodeTimestamp02S}">
								<td class="frm-fld">${trackingFormBean.statusName}<c:if
										test="${trackingFormBean.rejected}">
										<span style="font-size: small; color: #DC143C;">&#x2718;</span>
									</c:if>
								</td>
							</c:when>
							<c:otherwise>
								<td class="frm-fld"></td>
							</c:otherwise>
						</c:choose>
						
					</tr>
				</c:otherwise>
			</c:choose>

			<c:choose>
				<c:when test="${not empty trackingFormBean.nodeTimestamp04S}">
					<tr>
						<td class="frm-lbl"><spring:message	code="trackingForm.nodeName04" />:</td>
						<td class="frm-fld">${trackingFormBean.nodeTimestamp04S}<span
							style="font-size: small; color: #32CD32;">&#x2714;</span></td>
					</tr>
				</c:when>
				<c:otherwise>
					<tr>
						<td class="frm-lbl"><spring:message	code="trackingForm.nodeName04" />:</td>
						
						<c:choose>
							<c:when test="${not empty trackingFormBean.nodeTimestamp03S}">
								<td class="frm-fld">${trackingFormBean.statusName}<c:if
										test="${trackingFormBean.rejected}">
										<span style="font-size: small; color: #DC143C;">&#x2718;</span>
									</c:if>
								</td>
							</c:when>
							<c:otherwise>
								<td class="frm-fld"></td>
							</c:otherwise>
						</c:choose>
						
					</tr>
				</c:otherwise>
			</c:choose>



				<tr>
					<td><br /></td>
					<td><br /></td>
				</tr>
				<tr>
					<td class="frm-lbl"><spring:message
							code="trackingForm.statusName" />:</td>
					<td class="frm-fld">${trackingFormBean.outcome}</td>
				</tr>
				<c:if test="${(trackingFormBean.emailFlag == 1)}">
					<tr>
						<td class="frm-lbl"></td>
						<td class="frm-fld"><spring:message
								code="trackingForm.emailFlag" /><span /></td>
					</tr>
				</c:if>

				<tr>
					<td class="frm-lbl"><spring:message code="trackingForm.note" />:</td>
					<td class="frm-fld">${trackingFormBean.outcomeExplanationText}</td>
				</tr>

				<tr>
					<td><br /></td>
					<td><br /></td>
				</tr>

			</table>

			<div class="button-container alignCenter">
				<input type="hidden" name="${CpirsUIConstants.ACTION}"
					value="${action}">

				<table>
					<tr>
						<spring:message code="trackingForm.form.prompt.delete"
							text="trackingForm.form.prompt.delete" />
						<span></span>
						<br />
						<br />
					</tr>
					<tr>
						<td><a
							href="tracking.htm?${CpirsUIConstants.ID}=${trackingFormBean.id}&amp;${CpirsUIConstants.ACTION}=${CpirsUIConstants.VIEW}&amp;${CpirsUIConstants.SEARCH_KEY}=${searchKey}"
							tabindex="3" title='<spring:message code="formButton.no"/>'><spring:message
									code="formButton.no" /> </a></td>

						<td><input type="submit" name="deleteYes"
							style="width: auto; overflow: visible; border-width: medium;"
							tabindex="4" value='<spring:message code="formButton.yes"/>'
							title='<spring:message code="formButton.yes"/>' /> <input
							type="hidden" name="${CpirsUIConstants.SEARCH_KEY}"
							value="${searchKey}"></td>

					</tr>
				</table>

			</div>

		</form:form>
	</div>
</div>
<%@include file="includes/footer.jsp"%>
