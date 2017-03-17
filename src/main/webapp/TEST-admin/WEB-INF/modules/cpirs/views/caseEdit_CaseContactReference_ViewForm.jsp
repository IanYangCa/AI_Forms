<%@include file="includes/header.jsp" %>
<%@include file="archiveWizard_ContactIndexDisplay.jsp" %>

<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_CaseContact_ViewForm">


        <form:form action="${contextPath}/app/caseedit_casecontactreference.htm"
                   modelAttribute="caseContactReferenceFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">
            <%
                if ("ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
            %>
            <h1><spring:message code="caseEditForm.contact.edit.archiveWizard.contactReference.title"
                                text="caseEditForm.contact.edit.archiveWizard.contactReference.title"/></h1>
            <%
            } else {
            %>
            <h1><spring:message code="caseEdit_CaseContactReferenceForm.title"
                                text="caseEdit_CaseContactReferenceForm.title"/></h1>
            <%
                }
            %>
            <form:errors path="*" cssClass="formError" htmlEscape="false"/>

            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${caseContactReferenceFormBean.prompt }</strong></form:label>
            </p>
            <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
            %>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseContactForm.prompt.archivingText"
                                                         text="archiveWizard_CaseContactForm.prompt.archivingText"/></span>
            <span class="caseEditPrompt"><%=contactIndex%></span>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseContactForm.prompt.of"
                                                         text="archiveWizard_CaseContactForm.prompt.of"/></span>
            <span class="caseEditPrompt"><%=contactListSize%> </span>
            <%} %>
            <table class="form-table">

                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.programName"/>:</td>
                    <td class="frm-fld">${caseContactReferenceFormBean.programName}</td>
                </tr>


                <form:input type="hidden" path="programName"/>

                <form:input type="hidden" path="programId"/>


                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEdit_CaseContactForm.contact.contactReferenceId"
                            text="caseEdit_CaseContactForm.contact.contactReferenceId"/></td>
                    <td class="frm-fld">${caseContactReferenceFormBean.contactReference.id}</td>


                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.contactContext"
                                                        text="caseEdit_CaseContactForm.contactContext"/></td>
                    <td class="frm-fld">${caseContactReferenceFormBean.contactReference.contactContextStr}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.businessName"
                                                        text="caseEdit_CaseContactForm.businessName"/></td>
                    <td class="frm-fld">${caseContactReferenceFormBean.contactReference.businessName}</td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.alternateBusinessName"
                                                        text="caseEdit_CaseContactForm.alternateBusinessName"/></td>
                    <td class="frm-fld">${caseContactReferenceFormBean.contactReference.alternateBusinessName}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.organizationIdentifier"
                                                        text="caseEdit_CaseContactForm.organizationIdentifier"/></td>
                    <td class="frm-fld">${caseContactReferenceFormBean.contactReference.organizationIdentifier}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.name"
                                                        text="caseEdit_CaseContactForm.name"/></td>
                    <td class="frm-fld">${caseContactReferenceFormBean.contactReference.name}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.contactTitle"
                                                        text="caseEdit_CaseContactForm.contactTitle"/></td>
                    <td class="frm-fld">${caseContactReferenceFormBean.contactReference.title}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.address"
                                                        text="caseEdit_CaseContactForm.address"/></td>
                    <td class="frm-fld">${caseContactReferenceFormBean.contactReference.address}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.city"
                                                        text="caseEdit_CaseContactForm.city"/></td>
                    <td class="frm-fld">${caseContactReferenceFormBean.contactReference.city}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.postal"
                                                        text="caseEdit_CaseContactForm.postal"/></td>
                    <td class="frm-fld">${caseContactReferenceFormBean.contactReference.postalCode}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.region"
                                                        text="caseEdit_CaseContactForm.region"/></td>
                    <td class="frm-fld">${caseContactReferenceFormBean.contactReference.provinceRegion}</td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.country"
                                                        text="caseEdit_CaseContactForm.country"/></td>
                    <td class="frm-fld">${caseContactReferenceFormBean.contactReference.country}</td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.language"
                                                        text="caseEdit_CaseContactForm.language"/></td>
                    <td class="frm-fld">${caseContactReferenceFormBean.contactReference.languageStr}</td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.contactInfoMethod"
                                                        text="caseEdit_CaseContactForm.contactInfoMethod"/></td>
                </tr>


                <tr>
                    <td colspan=2>
                        <table class="form-table">
                            <tr>
                                <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.contactInfoType1"
                                                                    text="caseEdit_CaseContactForm.contactInfoType1"/></td>
                                <td class="frm-fld2">${caseContactReferenceFormBean.contactReference.contactInfoTypeString1}</td>
                                <td class="frm-lbl4"><spring:message code="caseEdit_CaseContactForm.contactInfo1"
                                                                     text="caseEdit_CaseContactForm.contactInfo1"/></td>
                                <td class="frm-fld4">${caseContactReferenceFormBean.contactReference.contactInfo1}</td>
                            </tr>

                            <tr>
                                <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.contactInfoType2"
                                                                    text="caseEdit_CaseContactForm.contactInfoType2"/></td>
                                <td class="frm-fld2">${caseContactReferenceFormBean.contactReference.contactInfoTypeString2}</td>
                                <td class="frm-lbl4"><spring:message code="caseEdit_CaseContactForm.contactInfo2"
                                                                     text="caseEdit_CaseContactForm.contactInfo2"/></td>
                                <td class="frm-fld4">${caseContactReferenceFormBean.contactReference.contactInfo2}</td>
                            </tr>

                            <tr>
                                <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.contactInfoType3"
                                                                    text="caseEdit_CaseContactForm.contactInfoType3"/></td>
                                <td class="frm-fld2">${caseContactReferenceFormBean.contactReference.contactInfoTypeString3}</td>
                                <td class="frm-lbl4"><spring:message code="caseEdit_CaseContactForm.contactInfo3"
                                                                     text="caseEdit_CaseContactForm.contactInfo3"/></td>
                                <td class="frm-fld4">${caseContactReferenceFormBean.contactReference.contactInfo3}</td>
                            </tr>

                            <tr>
                                <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.contactInfoType4"
                                                                    text="caseEdit_CaseContactForm.contactInfoType4"/></td>
                                <td class="frm-fld2">${caseContactReferenceFormBean.contactReference.contactInfoTypeString4}</td>
                                <td class="frm-lbl4"><spring:message code="caseEdit_CaseContactForm.contactInfo4"
                                                                     text="caseEdit_CaseContactForm.contactInfo4"/></td>
                                <td class="frm-fld4">${caseContactReferenceFormBean.contactReference.contactInfo4}</td>
                            </tr>

                            <tr>
                                <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.contactInfoType5"
                                                                    text="caseEdit_CaseContactForm.contactInfoType5"/></td>
                                <td class="frm-fld2">${caseContactReferenceFormBean.contactReference.contactInfoTypeString5}</td>
                                <td class="frm-lbl4"><spring:message code="caseEdit_CaseContactForm.contactInfo5"
                                                                     text="caseEdit_CaseContactForm.contactInfo5"/></td>
                                <td class="frm-fld4">${caseContactReferenceFormBean.contactReference.contactInfo5}</td>
                            </tr>
                        </table>
                    </td>
                </tr>


                <tr>
                    <td>
                        <b><spring:message code="caseViewForm.contactReferenceNotes.title"
                                           text="caseViewForm.contactReferenceNotes.title"/></b>
                    </td>
                    <td>
                        &nbsp;
                    </td>
                </tr>

                <td class="display-table-container width100" colspan="2">
                    <display:table
                            requestURI="caseview.htm"
                            name="caseContactReferenceFormBean.notes"
                            pagesize="10000" id="note"
                            partialList="false" sort="list" defaultsort="1" defaultorder="ascending">
                        <%@include file="includes/displayTagLanguageSelection.jsp" %>

                        <display:column property="id"
                                        sortable="true"
                                        titleKey="caseViewForm.view.notes.id"
                                        class="column-width-id"

                                />
                        <display:column property="modifiedDateStr"
                                        sortable="true"
                                        titleKey="caseViewForm.view.notes.modified"
                                        class="column-width-note-date"

                                />
                        <display:column property="effectiveDateStr"
                                        sortable="true"
                                        titleKey="caseViewForm.view.notes.effectiveDate"
                                        class="column-width-note-date"
                                />
                        <display:column property="modifiedUser"
                                        sortable="true"
                                        titleKey="caseViewForm.view.notes.creationUser"
                                        class="column-width-note-author"
                                />

                        <display:column property="content"
                                        sortable="false"
                                        titleKey="caseViewForm.view.notes.content"

                                />

                    </display:table>
                </td>
            </table>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>

                        <c:if test="${caseContactReferenceFormBean.pageView != CpirsUIConstants.PAGE_VIEW}">
                            <td>

                                <input type="hidden" name="caseId" id="caseId"
                                       value="${caseContactReferenceFormBean.caseId}">

                                <input type="hidden" name="contactId" id="contactId"
                                       value="${caseContactReferenceFormBean.contactId}">
                                <input type="hidden" name="contactReferenceId" id="contactReferenceId"
                                       value="${caseContactReferenceFormBean.referenceLink}">
                                <input type="hidden" name="mode" id="mode" value="${caseContactReferenceFormBean.mode}">
                                <input type="hidden" name="action" id="action" value="edit">
                                <input type="submit" name="canceltoContactEdit"
                                       value="<spring:message code="formButton.back" text="formButton.back"/>"/>
                                <input type="submit" name="select" id="firstLink"
                                       value="<spring:message code="formButton.select" text="formButton.select"/>"/>

                            </td>
                        </c:if>

                        <c:if test="${caseContactReferenceFormBean.pageView == CpirsUIConstants.PAGE_VIEW}">
                            <td>

                                <input type="hidden" name="caseId" id="caseId"
                                       value="${caseContactReferenceFormBean.caseId}">

                                <input type="hidden" name="contactId" id="contactId"
                                       value="${caseContactReferenceFormBean.contactId}">
                                <input type="hidden" name="contactReferenceId" id="contactReferenceId"
                                       value="${caseContactReferenceFormBean.referenceLink}">
                                <input type="hidden" name="mode" id="mode" value="${caseContactReferenceFormBean.mode}">
                                <input type="submit" name="cancel" id="firstLink"
                                       value="<spring:message code="formButton.back" text="formButton.back"/>"/>
                            </td>

                        </c:if>

                    </tr>
                </table>
            </div>
        </form:form>

    </div>
</div>
<%@include file="includes/footer.jsp" %>
<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#firstLink").focus();
    }
</script>