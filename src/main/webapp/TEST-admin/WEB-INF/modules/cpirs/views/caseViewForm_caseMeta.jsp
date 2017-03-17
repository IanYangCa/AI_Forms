<table class="form-table">
    <c:if test="${not empty caseViewFormBean.caseLockedBy}">
        <tr>
            <td colspan="4">
                <div class="deepyellowBG">
                    <spring:message code="caseViewForm.caseLockedBy"/> &nbsp;${caseViewFormBean.caseLockedBy}
                </div>
                <c:if test="${ isSuperUser }">
                    <a
                            href="${pageContext.request.contextPath }/app/caseview.htm?id=${caseViewFormBean.id}&action=unlock">
                        <spring:message code="caseViewForm.unlockCase"/>
                    </a>
                </c:if>
            </td>
        </tr>
    </c:if>

    <tr>

        <td class="frm-lbl2"><spring:message code="caseViewForm.caseNo"
                                             text="caseViewForm.caseNo"/></td>
        <td class="frm-fld2"><span
                <%=matchedFieldHighlight.get(CaseSearchUIConstants.CASE_NO) == null ? ""
                        : matchedFieldHighlight.get(CaseSearchUIConstants.CASE_NO).toString()%>><strong>${caseViewFormBean.caseNo}</strong></span>
        </td>
        <td class="frm-lbl2"><spring:message
                code="caseViewForm.casePriority" text="caseViewForm.casePriority"/></td>
        <td class="frm-fld2"><span
                <%=matchedFieldHighlight.get(CaseSearchUIConstants.CASE_PRIORITY_ID) == null ? ""
                        : matchedFieldHighlight.get(
                        CaseSearchUIConstants.CASE_PRIORITY_ID).toString()%>>${caseViewFormBean.casePriority}</span>
        </td>
    </tr>
    <tr>
        <td class="frm-lbl2"><spring:message
                code="caseViewForm.caseSubjectName"
                text="caseViewForm.caseSubjectName"/></td>
        <td class="frm-fld2"> <span  style="display:block;width:400px;word-wrap:break-word;" > ${fn:escapeXml(caseViewFormBean.caseSubjectName)}</span></td>
        <td class="frm-lbl2"><spring:message
                code="caseViewForm.caseActivity" text="caseViewForm.caseActivity"/></td>
        <td class="frm-fld2"><span
                <%=matchedFieldHighlight.get(CaseSearchUIConstants.CASE_ACTIVITY_ID) == null ? ""
                        : matchedFieldHighlight.get(
                        CaseSearchUIConstants.CASE_ACTIVITY_ID).toString()%>>${caseViewFormBean.caseActivity}</span></td>
    </tr>

    <tr>
        <td class="frm-lbl2"><spring:message
                code="caseViewForm.caseSubject" text="caseViewForm.caseSubject"/></td>
        <td class="frm-fld2"><span
                <%=matchedFieldHighlight.get(CaseSearchUIConstants.CASE_SUBJECT) == null ? ""
                        : matchedFieldHighlight.get(
                        CaseSearchUIConstants.CASE_SUBJECT).toString()%>>${fn:escapeXml(caseViewFormBean.subjectDefName)}</span></td>
        <td class="frm-lbl2"><spring:message
                code="caseViewForm.caseStatus" text="caseViewForm.caseStatus"/></td>
        <td class="frm-fld2"><span
                <%=matchedFieldHighlight.get(CaseSearchUIConstants.CASE_STATUS_ID) == null ? ""
                        : matchedFieldHighlight.get(
                        CaseSearchUIConstants.CASE_STATUS_ID).toString()%>>${caseViewFormBean.caseStatus}</span></td>
    </tr>

    <tr>
        <td class="frm-lbl2"><spring:message
                code="caseViewForm.casePrimary" text="caseViewForm.casePrimary"/></td>
        <td class="frm-fld2"><span
                <%=matchedFieldHighlight.get(CaseSearchUIConstants.CASE_PRIMARY_OFFICER) == null ? ""
                        : matchedFieldHighlight.get(
                        CaseSearchUIConstants.CASE_PRIMARY_OFFICER).toString()%>>${caseViewFormBean.casePrimaryOfficer}</span>
        </td>
        <td class="frm-lbl2"><spring:message
                code="caseViewForm.caseOutcome" text="caseViewForm.caseOutcome"/></td>
        <td class="frm-fld2"><span
                <%=matchedFieldHighlight.get(CaseSearchUIConstants.CASE_OUTCOME_ID) == null ? ""
                        : matchedFieldHighlight.get(
                        CaseSearchUIConstants.CASE_OUTCOME_ID).toString()%>>${caseViewFormBean.caseOutcome}</span></td>
    </tr>

    <tr>
        <td class="frm-lbl2"><spring:message code="caseViewForm.caseType"
                                             text="caseViewForm.caseType"/></td>
        <td class="frm-fld2"><span
                <%=matchedFieldHighlight.get(CaseSearchUIConstants.CASE_TYPE_ID) == null ? ""
                        : matchedFieldHighlight.get(
                        CaseSearchUIConstants.CASE_TYPE_ID).toString()%>>${caseViewFormBean.caseType}</span></td>

        <td class="frm-lbl2"><spring:message
                code="caseViewForm.dateReceived" text="caseViewForm.dateReceived"/></td>
        <td class="frm-fld2"><span
                <%=matchedFieldHighlight.get(CaseSearchUIConstants.CASE_RECEIVED_DATE) == null ? ""
                        : matchedFieldHighlight.get(
                        CaseSearchUIConstants.CASE_RECEIVED_DATE).toString()%>>${caseViewFormBean.caseDateReceived}</span>
        </td>
    </tr>

    <tr>
        <td class="frm-lbl2"><spring:message
                code="caseViewForm.caseSubType" text="caseViewForm.caseSubType"/></td>
        <td class="frm-fld2"><span
                <%=matchedFieldHighlight.get(CaseSearchUIConstants.CASE_SUBTYPE_ID) == null ? ""
                        : matchedFieldHighlight.get(
                        CaseSearchUIConstants.CASE_SUBTYPE_ID).toString()%>>${caseViewFormBean.caseSubType}</span></td>
        
        <td class="frm-lbl2"><spring:message
                code="caseViewForm.dateUpdated" text="caseViewForm.dateUpdated"/></td>
        <td class="frm-fld2"><span
                <%=matchedFieldHighlight.get(CaseSearchUIConstants.CASE_UPDATED_DATE) == null ? ""
                        : matchedFieldHighlight.get(
                        CaseSearchUIConstants.CASE_UPDATED_DATE).toString()%>>${caseViewFormBean.caseDateUpdated}</span>
        </td>
    </tr>
    <tr>
        <td class="frm-lbl2"><spring:message
                code="caseViewForm.caseProgramme" text="caseViewForm.caseProgramme"/></td>
        <td class="frm-fld2"><span
                <%=matchedFieldHighlight.get(CaseSearchUIConstants.CASE_PROGRAMME_ID) == null ? ""
                        : matchedFieldHighlight.get(
                        CaseSearchUIConstants.CASE_PROGRAMME_ID).toString()%>>${caseViewFormBean.caseProgramme}</span>
        </td>
        
        <td class="frm-lbl2"><spring:message
                code="caseViewForm.dateClosed" text="caseViewForm.dateClosed"/></td>
        <td class="frm-fld2"><span
                <%=matchedFieldHighlight.get(CaseSearchUIConstants.CASE_CLOSED_DATE) == null ? ""
                        : matchedFieldHighlight.get(
                        CaseSearchUIConstants.CASE_CLOSED_DATE).toString()%>>${caseViewFormBean.caseDateClosed}</span>
        </td>
    </tr>

    <c:if test="${empty caseViewFormBean.caseLockedBy}">

        <tr>
            <td>
                <table class="form-table">
                    <tr>
                        <td class="alignLeft">
                            <div class="button-container">
                                <form
                                        action="<%=request.getContextPath()%>/app/caseedit_casemeta.htm"
                                        method="post">
                                    <input type="hidden" name="id" id="id"
                                           value="${caseViewFormBean.id}"> <input type="hidden"
                                                                                  name="caseNo" id="caseNo"
                                                                                  value="${caseViewFormBean.caseNo}">
                                    <c:choose>
                                        <c:when
                                                test="${(((caseViewFormBean.primaryOfficer) || (superUser == '1')) && (disabled == ''))}">
                                            <input type="submit" name="edit"
                                                   style="width: auto; overflow: visible;"
                                                   value="<spring:message code='formButton.edit' text='formButton.edit' />"/>
                                        </c:when>
                                        <c:otherwise>
                                            <input type="submit" name="edit"
                                                   style="width: auto; overflow: visible;"
                                                   value="<spring:message code='formButton.edit' text='formButton.edit' />"
                                                   class="active" disabled="disabled"/>
                                        </c:otherwise>
                                    </c:choose>
                                </form>
                            </div>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </c:if>

    <c:if test="${!empty caseViewFormBean.caseLockedBy}">
        <tr>
            <td>
                <table class="form-table">
                    <tr>
                        <td class="alignLeft">
                            <div class="button-container">
                                <input type="submit" name="edit"
                                       style="width: auto; overflow: visible;"
                                       value="<spring:message code='formButton.edit' text='formButton.edit' />"
                                       class="active" disabled="disabled"/>
                            </div>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>

    </c:if>
</table>
