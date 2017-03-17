<table class="form-table">
    <c:if test="${caseViewFormBean.contactSubject==null }">
        <spring:message code="displayTag.basic.msg.empty_list_row" text="displayTag.basic.msg.empty_list_row"/>
    </c:if>

    <c:if test="${caseViewFormBean.contactSubject!=null}">
        <c:if test="${not empty caseViewFormBean.contactLockedBy}">
            <div class="deepyellowBG"><spring:message
                    code="caseViewForm.caseLockedBy"/>&nbsp;${caseViewFormBean.contactLockedBy}</div>
            <c:if test="${isSuperUser}">
                <a href="<%= request.getContextPath()%>/app/caseview.htm?id=${caseViewFormBean.id}&contactId=${caseViewFormBean.subjectContactId}&action=unlockSubject">
                    <spring:message code="caseViewForm.unlock"/>
                </a>
            </c:if>
        </c:if>
        <tr>
            <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.contactId"
                                                text="caseEdit_CaseContactForm.contactId"/></td>
            <td class="frm-fld2">${fn:escapeXml(caseViewFormBean.contactSubject.id)}</td>
        </tr>
        <tr>
            <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.primaryContact"
                                                text="caseEdit_CaseContactForm.primaryContact"/></td>
            <td class="frm-fld">${fn:escapeXml(caseViewFormBean.contactSubject.primaryContactStr)}</td>
        </tr>
        <tr>
            <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.contactContext"
                                                text="caseEdit_CaseContactForm.contactContext"/></td>
            <td class="frm-fld">${fn:escapeXml(caseViewFormBean.contactSubject.contactContextStr)}</td>
        </tr>
        <tr>
            <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.businessName"
                                                text="caseEdit_CaseContactForm.businessName"/></td>
            <td class="frm-fld">${fn:escapeXml(caseViewFormBean.contactSubject.businessName)}</td>
        </tr>
        <tr>
            <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.alternateBusinessName"
                                                text="caseEdit_CaseContactForm.alternateBusinessName"/></td>
            <td class="frm-fld">${fn:escapeXml(caseViewFormBean.contactSubject.alternateBusinessName)}</td>
        </tr>
        <tr>
            <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.name"
                                                text="caseEdit_CaseContactForm.name"/></td>
            <td class="frm-fld">${fn:escapeXml(caseViewFormBean.contactSubject.name)}</td>
        </tr>
        <tr>
            <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.contactTitle"
                                                text="caseEdit_CaseContactForm.contactTitle"/></td>
            <td class="frm-fld">${fn:escapeXml(caseViewFormBean.contactSubject.title)}</td>
        </tr>
        <tr>
            <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.address"
                                                text="caseEdit_CaseContactForm.address"/></td>
            <td class="frm-fld">${fn:escapeXml(caseViewFormBean.contactSubject.address)}</td>
        </tr>
        <tr>
            <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.city"
                                                text="caseEdit_CaseContactForm.city"/></td>
            <td class="frm-fld">${fn:escapeXml(caseViewFormBean.contactSubject.city)}</td>
        </tr>
        <tr>
            <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.region"
                                                text="caseEdit_CaseContactForm.region"/></td>
            <td class="frm-fld">${fn:escapeXml(caseViewFormBean.contactSubject.provinceRegion)}</td>
        </tr>
        <tr>
            <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.postal"
                                                text="caseEdit_CaseContactForm.postal"/></td>
            <td class="frm-fld">${fn:escapeXml(caseViewFormBean.contactSubject.postalCode)}</td>
        </tr>
        <tr>
            <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.organizationIdentifier"
                                                text="caseEdit_CaseContactForm.organizationIdentifier"/></td>
            <td class="frm-fld">${fn:escapeXml(caseViewFormBean.contactSubject.organizationIdentifier)}</td>
        </tr>
        <tr>
            <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.country"
                                                text="caseEdit_CaseContactForm.country"/></td>
            <td class="frm-fld">${fn:escapeXml(caseViewFormBean.contactSubject.country)}</td>
        </tr>
        <tr>
            <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.language"
                                                text="caseEdit_CaseContactForm.language"/></td>
            <td class="frm-fld">${fn:escapeXml(caseViewFormBean.contactSubject.languageStr)}</td>
        </tr>

    </c:if>
    <tr>
        <td>&nbsp;</td>
        <td>
            <table class="form-table">
                <tr>

                    <td class="alignRight">
                        <div class="button-container">

                            <form action="<%=request.getContextPath()%>/app/caseedit_casecontact.htm" method="post">
                                <c:choose>
                                    <c:when test="${caseViewFormBean.contactSubject==null}">
                                        <input type="submit" name="edit" style="width: 75px" class="active"
                                               disabled="disabled"
                                               value="<spring:message code="formButton.edit" text="formButton.edit" />"  ${disabled}/>
                                    </c:when>
                                    <c:otherwise>
                                        <c:choose>
                                            <c:when test="${empty caseViewFormBean.contactLockedBy && isAuthorized}">
                                                <input type="submit" name="edit" style="width: 75px" class="active"
                                                       value="<spring:message code="formButton.edit" text="formButton.edit" />"  ${disabled}/>
                                            </c:when>
                                            <c:otherwise>
                                                <input type="submit" name="edit" style="width: 75px" class="active"
                                                       disabled="disabled"
                                                       value="<spring:message code="formButton.edit" text="formButton.edit" />"/>
                                            </c:otherwise>
                                        </c:choose>
                                    </c:otherwise>
                                </c:choose>
                                <input type="hidden" name="caseId" id="caseId" value="${caseViewFormBean.id}">
                                <input type="hidden" name="id" id="id" value="${caseViewFormBean.subjectX.id}">
                                <input type="hidden" name="contactId" id="contactId"
                                       value="${caseViewFormBean.contactSubject.id}">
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

