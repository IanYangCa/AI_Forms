<%-- 
    Document   : trackingView
    Author     : C. Ly
--%>
<%@ page import="hc.radar.app.controller.CpirsHelper"%>
<%@ page import="hc.radar.app.controller.TrackingFormBean"%>

<%
    String searchKeyStr = request
					.getParameter(CpirsUIConstants.SEARCH_KEY);
			searchKeyStr = searchKeyStr.replace("{", "&");
			searchKeyStr = searchKeyStr.replace("}", "");
			searchKeyStr = searchKeyStr.replaceAll(" ", "");
			searchKeyStr = searchKeyStr.replace(",", "&");
%>
<%
    String slocale = RequestContextUtils.getLocale(request).toString();
			request.setAttribute("selectedMenu", "tracking.htm");
%>

<%@include file="includes/header.jsp"%>
<script type="text/javascript">
	function setFocus() {
		$("#firstLink").focus();
	}
</script>
<%
    request.removeAttribute("selectedMenu");
%>
<c:set var="search"><%=request.getParameter("search")%>
</c:set>

<div class="content">
	<util:message />
	<div id="trackingForm">
		<h1>
			<spring:message code="trackingForm.formHeader.view" />
		</h1>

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
				<td class="frm-fld"><c:choose>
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
												${trackingFormBean.hcxsFileNameLabel}</br>
												${trackingFormBean.htmlFileName}</br>	 	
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
				<td class="frm-fld">${trackingFormBean.nodeTimestamp01S}
					<span style="font-size: small; color: #32CD32;">&#x2714;</span>
				</td>
			</tr>

			<c:choose>
				<c:when test="${not empty trackingFormBean.nodeTimestamp02S}">
					<tr>
						<td class="frm-lbl"><spring:message	code="trackingForm.nodeName02" />-<spring:message
								code="trackingForm.nodeTimestamp" />:
						</td>
						<td class="frm-fld">${trackingFormBean.nodeTimestamp02S} <span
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
						<td class="frm-fld">${trackingFormBean.nodeTimestamp03S} <span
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
						<td class="frm-fld">${trackingFormBean.nodeTimestamp04S} <span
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

			<tr>
				<td colspan="2">
					<div class="button-container">
						<div class="alignCenter">
							<table>
								<tr>
									<td>
										<div>

											<c:choose>
												<c:when test="${trackingFormBean.rejected && isSuperUser}">
													<a
														href="<%= request.getContextPath() %>/${CpirsUIConstants.URL_TRACKING_DELETE}&amp;${CpirsUIConstants.ID}=${trackingFormBean.id}${editURLParam}&${CpirsUIConstants.SEARCH_KEY}=${searchKey}"
														id="firstLink"
														title="<spring:message code="formButton.delete"/>"> <spring:message
															code="formButton.delete" /></a>
												</c:when>
												<c:otherwise>
													<input type="submit" name="delete"
														style="width: auto; overflow: visible; border-width: medium;"
														value="<spring:message code='formButton.delete' text='formButton.delete' />"
														class="active" disabled="disabled" />
												</c:otherwise>
											</c:choose>

										</div>
									</td>
									<td>
										<div>
											<input type="hidden" name="searchKey" id="searchKey"
												value="${searchKey}"> <input type="hidden"
												name="${CpirsUIConstants.ACTION}"
												value="${CpirsUIConstants.SEARCH_RESULT}" />
											<c:set var="closeURLParam">
												<c:choose>
													<c:when test="${not empty searchKey}">
                                                        ${contextPath}${CpirsUIConstants.URL_TRACKING_SEARCH}?${CpirsUIConstants.ACTION}=${search}&amp;${CpirsUIConstants.SEARCH_KEY}=${searchKey}
                                                    </c:when>
													<c:otherwise>
                                                        ${contextPath}/
                                                    </c:otherwise>
												</c:choose>
											</c:set>
											<a
												href="<%=request.getContextPath() + "/"
                    + CpirsUIConstants.URL_TRACKING_SEARCH_RESULT
                    + searchKeyStr%>"
												id="firstLink"
												title="<spring:message code="formButton.cancel"/>"><spring:message
													code="formButton.cancel" /></a>
										</div>
									</td>
								</tr>
							</table>
						</div>
					</div>
				</td>
			</tr>

		</table>



	</div>
</div>
<%@include file="includes/footer.jsp"%>
