<table class="form-table">
    <c:if test="${caseViewFormBean.substanceSubject==null }">
        <spring:message code="displayTag.basic.msg.empty_list_row" text="displayTag.basic.msg.empty_list_row"/>
    </c:if>
    <tr>
        <td>

            <c:if test="${caseViewFormBean.substanceSubject!=null}">
            <c:if test="${not empty caseViewFormBean.substanceLockedBy}">
            <div class="deepyellowBG"><spring:message
                    code="caseViewForm.caseLockedBy"/>&nbsp;${caseViewFormBean.substanceLockedBy}</div>
            <c:if test="${isSuperUser}">
            <a href="<%= request.getContextPath()%>/app/caseview.htm?id=${caseViewFormBean.id}&substanceId=${caseViewFormBean.substanceId}&action=unlockSubject">
                <spring:message code="caseViewForm.unlock"/>
            </a>
            </c:if>
            </c:if>
    <tr>
        <td class="frm-lbl"><spring:message code="subject.form.regulatoryType" text="subject.form.regulatoryType"/></td>
        <td class="frm-fld">
            <span <%=matchedFieldHighlight.get(CaseSearchUIConstants.SUBSTANCE_REGULATORY_TYPE_ID) == null ? "" : matchedFieldHighlight.get(CaseSearchUIConstants.SUBSTANCE_REGULATORY_TYPE_ID).toString()%>>${fn:escapeXml(caseViewFormBean.substanceSubject.regulatoryTypeStr)}</span>
        </td>
    </tr>
    <tr>
        <td class="frm-lbl"><spring:message code="subject.form.regulatoryId" text="subject.form.regulatoryId"/></td>
        <td class="frm-fld">
            <span <%=matchedFieldHighlight.get(CaseSearchUIConstants.SUBSTANCE_REGULATORY_ID) == null ? "" : matchedFieldHighlight.get(CaseSearchUIConstants.SUBSTANCE_REGULATORY_ID).toString()%>>${fn:escapeXml(caseViewFormBean.substanceSubject.regulatoryId)}</span>
        </td>
    </tr>
    <tr>
        <td class="frm-lbl"><spring:message code="subject.form.status" text="subject.form.status"/></td>
        <td class="frm-fld">
            <span <%=matchedFieldHighlight.get(CaseSearchUIConstants.SUBSTANCE_STATUS_TYPE_ID) == null ? "" : matchedFieldHighlight.get(CaseSearchUIConstants.SUBSTANCE_STATUS_TYPE_ID).toString()%>>${fn:escapeXml(caseViewFormBean.substanceSubject.statusStr)}</span>
        </td>
    </tr>
    <tr></tr>
    <tr>
        <td class="frm-lbl">
            <spring:message code="subject.subjectx.form.name" text="subject.subjectx.form.name"/>
        </td>
        <td class="frm-fld2">
            <span <%=matchedFieldHighlight.get(CaseSearchUIConstants.SUBSTANCE_NAME) == null ? "" : matchedFieldHighlight.get(CaseSearchUIConstants.SUBSTANCE_NAME).toString()%>><span <%=matchedFieldHighlight.get(CaseSearchUIConstants.USER_DEFINED_NAME) == null ? "" : matchedFieldHighlight.get(CaseSearchUIConstants.USER_DEFINED_NAME).toString()%>>${fn:escapeXml(caseViewFormBean.substanceSubject.name)}</span></span>
        </td>
    </tr>
    <tr></tr>

    <tr>
        <td class="frm-lbl"><spring:message code="subject.form.search.status" text="subject.form.search.status"/></td>
        <td class="frm-fld">${caseViewFormBean.substanceSubject.searchStatusStr}</td>
    </tr>

    <tr>
        <td class="frm-lbl">
            <spring:message code="subject.substance.form.conditions" text="subject.substance.form.conditions"/>
        </td>
        <td class="frm-fld2">
            <span <%=matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_NOTIFIERS_REFERENCE) == null ? "" : matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_NOTIFIERS_REFERENCE).toString()%>>${fn:escapeXml(caseViewFormBean.substanceSubject.conditionsStr)}</span>
        </td>
    </tr>


    </c:if>
    </td>
    <td> &nbsp; </td>
    </tr>
    <tr>
        <td>&nbsp;</td>
        <td>
            <table class="form-table">
                <tr>

                    <td class="alignRight">
                        <div class="button-container">
                            <%String actionValue = ""; %>
                            <c:choose>
                                <c:when test="${caseViewFormBean.substanceSubject==null }">
                                    <% actionValue = "add"; %>
                                </c:when>
                                <c:otherwise>
                                    <% actionValue = "edit";%>
                                </c:otherwise>
                            </c:choose>

                            <form action="<%=request.getContextPath()%>/app/caseSubjectSubstance.htm?action=<%=actionValue%>"
                                  method="post">
                                <c:set var="substanceDisabled" value="${disabled }"/>
                                <c:if test="${empty disabled }">
                                    <c:if test="${! empty caseViewFormBean.subjectCategories || ! empty caseViewFormBean.popListBean }">
                                        <c:set var="substanceDisabled" value="disabled='disabled' class='active'"/>
                                    </c:if>

                                </c:if>

                                <c:choose>
                                    <c:when test="${caseViewFormBean.substanceSubject==null}">
							<span>					
								<input type="submit" name="add" style="width: auto; overflow: visible;" class="active"
                                       value="<spring:message code="formButton.add" text="formButton.add" />"/>
								<input type="submit" name="edit" style="width: 100px;text-align: center;" class="active" disabled="disabled"
                                       value="<spring:message code="formButton.edit" text="formButton.edit" />"/>
								<input type="submit" name="delete" style="width: 100px;text-align: center;" class="active"
                                       disabled="disabled"
                                       value="<spring:message code="formButton.delete" text="formButton.delete" />"/>
							</span>
                                    </c:when>
                                    <c:otherwise>
							<span>		
								<input type="submit" name="add" style="width: auto; overflow: visible;" class="active"
                                       disabled="disabled"
                                       value="<spring:message code="formButton.add" text="formButton.add" />" ${disabled}/>
								<c:choose>
                                    <c:when test="${empty caseViewFormBean.substanceLockedBy}">
                                        <input type="submit" name="edit" style="width: 100px;text-align: center;"
                                               value="<spring:message code="formButton.edit" text="formButton.edit" />"  ${disabled}/>
                                        <input type="submit" name="delete" style="width: 100px;text-align: center;" class="active"
                                               value="<spring:message code="formButton.delete" text="formButton.delete" />"  ${substanceDisabled}/>
                                    </c:when>
                                    <c:otherwise>
                                        <input type="submit" name="edit" style="width: 100px;text-align: center;" disabled="disabled"
                                        		class="active"
                                               value="<spring:message code="formButton.edit" text="formButton.edit" />"/>
                                        <input type="submit" name="delete" style="width: 100px;text-align: center;" disabled="disabled"
                                               class="active"
                                               value="<spring:message code="formButton.delete" text="formButton.delete" />"/>
                                    </c:otherwise>
                                </c:choose>
								<input type="hidden" name="id" id="id" value="${caseViewFormBean.substanceSubject.id}">							
							</span>
                                    </c:otherwise>
                                </c:choose>
                                <input type="hidden" name="caseId" id="caseId" value="${caseViewFormBean.id}">
                            </form>
                        </div>
                        </form>
                        </div>
                    </td>

                </tr>

            </table>
        </td>
    </tr>
</table>

