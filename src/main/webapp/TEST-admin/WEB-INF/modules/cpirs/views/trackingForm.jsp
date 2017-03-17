<%--
    Document   : trackingForm
    Author     : C. Ly
--%>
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
<%@include file="includes/header.jsp" %>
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
            <spring:message code="trackingForm.formHeader.edit"/>
        </h1>

        <form:form title="Tracking Form" action="tracking.htm" modelAttribute="trackingFormBean">
        	<form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <div><form:hidden path="id"/></div>
            <table border="0" cellpadding="0" cellspacing="0" class="form-table">
            
            	
                <tr>
                	<td class="frm-lbl"><spring:message code="trackingForm.formIdentifier"/></td>
                	<td class="frm-fld">${trackingFormBean.formIdentifier}</td>
            	</tr>
            
                <tr>
                    <td class="frm-lbl"><spring:message code="trackingForm.submissionCode"/><span/>:</td>
                    <td class="frm-fld">${trackingFormBean.submissionCode}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="trackingForm.trackingCode"/><span/>:</td>
                    <td class="frm-fld">${trackingFormBean.trackingCode}</td>
                </tr>

                <tr>
                    <td><br/></td>
                    <td><br/></td>
                </tr>
                <tr>
                    </td>
                    <td class="frm-lbl">${trackingFormBean.nodeName01}-<spring:message code="trackingForm.nodeTimestamp"/><span/>:
                    </td>
                    <td class="frm-fld"><fmt:formatDate value="${trackingFormBean.nodeTimestamp01}"
                                                        pattern="${CpirsUIConstants.DATE_TZ_FORMAT}"/></td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="trackingForm.filename"/><span/>:</td>
                    <td class="frm-fld">${trackingFormBean.filename01}</td>
                    </td>
                </tr>

                <c:if test="${not empty trackingFormBean.nodeName02}">
                    <tr>
                        <td><br/></td>
                        <td><br/></td>
                    </tr>
                    <tr>
                        </td>
                        <td class="frm-lbl">${trackingFormBean.nodeName02}-<spring:message
                                code="trackingForm.nodeTimestamp"/><span/>:
                        </td>
                        <td class="frm-fld"><fmt:formatDate value="${trackingFormBean.nodeTimestamp02}"
                                                            pattern="${CpirsUIConstants.DATE_TZ_FORMAT}"/></td>
                    </tr>
                    <tr>
                        <td class="frm-lbl"><spring:message code="trackingForm.filename"/><span/>:</td>
                        <td class="frm-fld">${trackingFormBean.filename02}</td>
                        </td>
                    </tr>
                </c:if>

                <c:if test="${not empty trackingFormBean.nodeName03}">
                    <tr>
                        <td><br/></td>
                        <td><br/></td>
                    </tr>
                    <tr>
                        </td>
                        <td class="frm-lbl">${trackingFormBean.nodeName03}-<spring:message
                                code="trackingForm.nodeTimestamp"/><span/>:
                        </td>
                        <td class="frm-fld"><fmt:formatDate value="${trackingFormBean.nodeTimestamp03}"
                                                            pattern="${CpirsUIConstants.DATE_TZ_FORMAT}"/></td>
                    </tr>
                    <tr>
                        <td class="frm-lbl"><spring:message code="trackingForm.filename"/><span/>:</td>
                        <td class="frm-fld">${trackingFormBean.filename03}</td>
                        </td>
                    </tr>
                </c:if>

                <tr>
                    <td><br/></td>
                    <td><br/></td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="trackingForm.statusName"/><span/>:</td>
                    <td class="frm-fld">${trackingFormBean.statusName}</td>
                </tr>

                <c:if test="${(trackingFormBean.statusCode != CpirsUIConstants.TRACKING_STATUS_IN_PROCESS) && (trackingFormBean.statusCode != CpirsUIConstants.TRACKING_STATUS_FAILED)}">
                    <tr>
                        <td class="frm-lbl"><spring:message code="trackingForm.note"/>:</td>
                        <td class="frm-fld">${trackingFormBean.note}</td>
                    </tr>
                </c:if>

                <c:if test="${(trackingFormBean.statusCode == CpirsUIConstants.TRACKING_STATUS_IN_PROCESS) || (trackingFormBean.statusCode == CpirsUIConstants.TRACKING_STATUS_FAILED)}">
                    <tr>
                        <td class="frm-lbl"><spring:message code="trackingForm.statusFlag"/><span/>:</td>
                        <td class="frm-fld">
                            <input class="checkbox" type="checkbox" name="statusFlag" id="statusFlag" tabindex="1"
                                    <%=request.getParameter("statusFlag") != null ? "checked" : ""%> />
                        </td>
                    </tr>
                    <tr>
                        <td></td>
                        <td>
                            <div class="error"><form:errors path="statusFlag"/></div>
                        </td>
                    </tr>

                    <tr>
                        <td class="frm-lbl"><spring:message code="trackingForm.note"/><span/>:</td>
                        <td class="frm-fld"><form:textarea path="note" tabindex="2" cols="80" rows="3"
                                                           onkeyup="limitAreaFieldText(this,200);"/></td>
                    </tr>
                    <tr>
                        <td></td>
                        <td>
                            <div class="error"><form:errors path="note"/></div>
                        </td>
                    </tr>
                </c:if>

				<tr>
                	<td class="frm-lbl"><spring:message code="trackingForm.caseNumbers"/></td>
                	<td class="frm-fld">
           				<table class="form-table" style="width:400px;" border="0">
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
										</c:choose>
									</td>
								</tr>
							</c:forEach>
						</table>
                	</td>
            	</tr>

            </table>


            <div class="button-container alignCenter">
                <input type="hidden" name="${CpirsUIConstants.ACTION}" value="${action}">

                <table>
                    <tr>
                            <spring:message code="caseEdit.form.prompt.edit" text="caseEdit.form.prompt.edit"/></span>
                        <br/><br/>
                    </tr>
                    <tr>
                        <td>
                            <a href="tracking.htm?${CpirsUIConstants.ID}=${trackingFormBean.id}&${CpirsUIConstants.ACTION}=${CpirsUIConstants.VIEW}&${CpirsUIConstants.SEARCH_KEY}=${searchKey}"
                               tabindex="3" title="<spring:message code="formButton.no"/>"><spring:message
                                    code="formButton.no"/></a>
                        </td>
                        <td>
                            <c:if test="${(trackingFormBean.statusCode == CpirsUIConstants.TRACKING_STATUS_IN_PROCESS) || (trackingFormBean.statusCode == CpirsUIConstants.TRACKING_STATUS_FAILED)}">
                                <input type="submit" name="save"
                                       style="width: auto; overflow: visible; border-width: medium;"
                                       tabindex="4" value="<spring:message code="formButton.yes"/>"
                                       title="<spring:message code="formButton.yes"/>"/>

                                <input type="hidden" name="${CpirsUIConstants.SEARCH_KEY}" value="${searchKey}">


                            </c:if>
                            <c:if test="${(trackingFormBean.statusCode != CpirsUIConstants.TRACKING_STATUS_IN_PROCESS) && (trackingFormBean.statusCode != CpirsUIConstants.TRACKING_STATUS_FAILED)}">
                                <input type="submit" name="save"
                                       style="width: auto; overflow: visible; border-width: medium;"
                                       value="<spring:message code='formButton.yes' text='formButton.yes' />"
                                       class="active" disabled="disabled"/>
                            </c:if>
                        </td>
                        <td>
                            <c:if test="${(trackingFormBean.statusCode == CpirsUIConstants.TRACKING_STATUS_IN_PROCESS) || (trackingFormBean.statusCode == CpirsUIConstants.TRACKING_STATUS_FAILED)}">
                                <a href="<%= request.getContextPath() %>/${CpirsUIConstants.URL_TRACKING_EDIT}&amp;${CpirsUIConstants.ID}=${trackingFormBean.id}${editURLParam}&${CpirsUIConstants.SEARCH_KEY}=${searchKey}"
                                   tabindex="5" style="width: auto; overflow: visible;"
                                   title="<spring:message code="formButton.clear"/>">
                                    <spring:message code="formButton.clear"/></a>
                            </c:if>
                            <c:if test="${(trackingFormBean.statusCode != CpirsUIConstants.TRACKING_STATUS_IN_PROCESS) && (trackingFormBean.statusCode != CpirsUIConstants.TRACKING_STATUS_FAILED)}">
                                <input type="button" name="clear"
                                       style="width: auto; overflow: visible; border-width: medium;"
                                       value="<spring:message code='formButton.clear' text='formButton.clear' />"
                                       class="active" disabled="disabled"/>
                            </c:if>
                        </td>
                    </tr>
                </table>

            </div>

        </form:form></div>
</div>
<%@include file="includes/footer.jsp" %>
