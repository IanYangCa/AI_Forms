<%@include file="includes/header.jsp" %>
<%@include file="archiveWizard_ContactIndexDisplay.jsp" %>

<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#primaryContact").focus();
    }
    $(document).ready(function () {

        var src = "${caseEdit_CaseContactFormBean.caseId}";
        case_tombstone_toggle(src, "${contextPath}");

    });
</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_CaseContact_EditForm">


        <form:form action="${contextPath}/app/caseedit_casecontact.htm"
                   modelAttribute="caseEdit_CaseContactFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">

            <form:hidden path="referenceLink"/>
            <%
                if ("ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
            %>
            <h1><spring:message code="caseEdit_CaseContactForm_archiveWizard.title"
                                text="caseEdit_CaseContactForm_archiveWizard.title"/></h1>
            <%
            } else {
            %>
            <h1><spring:message code="caseEdit_CaseContactForm.edit.title"
                                text="caseEdit_CaseContactForm.edit.title"/></h1>
            <c:if test="${not empty caseEdit_CaseContactFormBean.locker}">
                <div class="deepyellowBG"><spring:message
                        code="caseViewForm.caseLockedBy"/>&nbsp;${caseEdit_CaseContactFormBean.locker}</div>
            </c:if>
            <c:if test="${(sessionScope.isAuthorized || isSuperUser) && (not empty caseEdit_CaseContactFormBean.locker)}">
                <a href="<%= request.getContextPath()%>/app/caseedit_casecontact.htm?caseId=${caseEdit_CaseContactFormBean.caseId }&contactId=${caseEdit_CaseContactFormBean.contactId}&action=unlockView">
                    <spring:message code="caseViewForm.unlockCase"/>
                </a>
            </c:if>
            <span><spring:message code="caseEdit.form.error.legend" text="caseEdit.form.error.legend"/></span>

            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${caseEdit_CaseContactFormBean.prompt}</strong></form:label>
            </p>

            <%
                }
            %>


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
                    <td class="frm-lbl"><spring:message code="caseSearchForm.caseNo" text="caseSearchForm.caseNo"/></td>
                    <td class="frm-fld"><strong>${caseEdit_CaseContactFormBean.caseNo }</strong>
            <span class="button-container">
	            <input type="button" value="<spring:message code="formButton.detail" text="formButton.detail"/>"
                       id="tombstone_btn"/>
	        </span>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld">
                        <div id="tombstone_data"></div>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.programName"/>:</td>
                    <td class="frm-fld">${caseEdit_CaseContactFormBean.programName}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.contactId"
                                                        text="caseEdit_CaseContactForm.contactId"/></td>
                    <td class="frm-fld">${caseEdit_CaseContactFormBean.contactId}</td>
                </tr>

                <%
                    if (!"ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
                %>

                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.primaryContact"
                                                        text="caseEdit_CaseContactForm.primaryContact"/></td>
                    <td class="frm-fld">
                        <form:select path="primaryContact" id="primaryContact" style="width: 5em; ">
                            <form:options items="${caseEdit_CaseContactFormBean.primary_contactMap}"/>
                        </form:select>
                    </td>
                </tr>
                <%
                    }
                %>

                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.contactContext"
                                                        text="caseEdit_CaseContactForm.contactContext"/></td>
                    <td class="frm-fld">
                        <form:select path="contactContext" style="width: 30em;">
                            <option value=""></option>
                            <form:options items="${caseEdit_CaseContactFormBean.contact_contextMap}"/>
                        </form:select>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseContactForm.businessName"
                                        text="caseEdit_CaseContactForm.businessName"/></td>
                    <td class="frm-fld"><form:input path="businessName" maxlength="60" size="68"/></td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.alternateBusinessName"
                                                        text="caseEdit_CaseContactForm.alternateBusinessName"/></td>
                    <td class="frm-fld"><form:input path="alternateBusinessName" maxlength="60" size="68"/></td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.organizationIdentifier"
                                                        text="caseEdit_CaseContactForm.organizationIdentifier"/></td>
                    <td class="frm-fld"><form:input path="organizationIdentifier" maxlength="10" size="10"/></td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.name"
                                                        text="caseEdit_CaseContactForm.name"/></td>
                    <td class="frm-fld"><form:input path="name" maxlength="50" size="57"/></td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.contactTitle"
                                                        text="caseEdit_CaseContactForm.contactTitle"/></td>
                    <td class="frm-fld"><form:input path="title" maxlength="50" size="57"/></td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.address"
                                                        text="caseEdit_CaseContactForm.address"/></td>
                    <td class="frm-fld"><form:input path="address" maxlength="60" size="60"/></td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.city"
                                                        text="caseEdit_CaseContactForm.city"/></td>
                    <td class="frm-fld"><form:input path="city" maxlength="50" size="57"/></td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.region"
                                                        text="caseEdit_CaseContactForm.region"/></td>
                    <td class="frm-fld"><form:input path="provinceRegion" maxlength="50" size="57"/></td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.postal"
                                                        text="caseEdit_CaseContactForm.postal"/></td>
                    <td class="frm-fld"><form:input path="postalCode" maxlength="10" size="10"/></td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.country"
                                                        text="caseEdit_CaseContactForm.country"/></td>
                    <td class="frm-fld"><form:input path="country" maxlength="50" size="57"/></td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.language"
                                                        text="caseEdit_CaseContactForm.language"/></td>
                    <td class="frm-fld">
                        <form:select path="language" style="width: 10em;">
                            <option value=""></option>
                            <form:options items="${caseEdit_CaseContactFormBean.languageMap}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.contactInfoMethod"
                                                        text="caseEdit_CaseContactForm.contactInfoMethod"/></td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.contactInfoType1"
                                                        text="caseEdit_CaseContactForm.contactInfoType1"/></td>
                    <td class="frm-fld">
                        <nobr>
                            <form:select path="contactInfoType1" style="width: 15em;">
                                <option value=""></option>
                                <form:options items="${caseEdit_CaseContactFormBean.contactInfoTypeMap}"/>
                            </form:select> <spring:message code="caseEdit_CaseContactForm.contactInfo1"
                                                           text="caseEdit_CaseContactForm.contactInfo1"/> <form:input
                                path="contactInfo1" maxlength="50" size="57"/>
                        </nobr>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.contactInfoType2"
                                                        text="caseEdit_CaseContactForm.contactInfoType2"/></td>
                    <td class="frm-fld">
                        <nobr>
                            <form:select path="contactInfoType2" style="width: 15em;">
                                <option value=""></option>
                                <form:options items="${caseEdit_CaseContactFormBean.contactInfoTypeMap}"/>
                            </form:select> <spring:message code="caseEdit_CaseContactForm.contactInfo2"
                                                           text="caseEdit_CaseContactForm.contactInfo2"/> <form:input
                                path="contactInfo2" maxlength="50" size="57"/>
                        </nobr>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.contactInfoType3"
                                                        text="caseEdit_CaseContactForm.contactInfoType3"/></td>
                    <td class="frm-fld">
                        <nobr>
                            <form:select path="contactInfoType3" style="width: 15em;">
                                <option value=""></option>
                                <form:options items="${caseEdit_CaseContactFormBean.contactInfoTypeMap}"/>
                            </form:select> <spring:message code="caseEdit_CaseContactForm.contactInfo3"
                                                           text="caseEdit_CaseContactForm.contactInfo3"/> <form:input
                                path="contactInfo3" maxlength="50" size="57"/>
                        </nobr>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.contactInfoType4"
                                                        text="caseEdit_CaseContactForm.contactInfoType4"/></td>
                    <td class="frm-fld">
                        <nobr>
                            <form:select path="contactInfoType4" style="width: 15em;">
                                <option value=""></option>
                                <form:options items="${caseEdit_CaseContactFormBean.contactInfoTypeMap}"/>
                            </form:select> <spring:message code="caseEdit_CaseContactForm.contactInfo4"
                                                           text="caseEdit_CaseContactForm.contactInfo4"/> <form:input
                                path="contactInfo4" maxlength="50" size="57"/>
                        </nobr>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.contactInfoType5"
                                                        text="caseEdit_CaseContactForm.contactInfoType5"/></td>
                    <td class="frm-fld">
                        <nobr>
                            <form:select path="contactInfoType5" style="width: 15em;">
                                <option value=""></option>
                                <form:options items="${caseEdit_CaseContactFormBean.contactInfoTypeMap}"/>
                            </form:select> <spring:message code="caseEdit_CaseContactForm.contactInfo5"
                                                           text="caseEdit_CaseContactForm.contactInfo5"/> <form:input
                                path="contactInfo5" maxlength="50" size="57"/>
                        </nobr>
                    </td>
                </tr>

              <%--Begin: For display in R8.0.0  --%>
              <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.contact.reference.table.contact"
                            text="caseEditForm.contact.reference.table.contact"/>
                    </td>
                    <td>
                        <input class="active" disabled="disabled" class="searchButton" type="submit" name="search"
                               value="<spring:message code="formButton.search" text="formButton.search"/>">
                    </td>

               </tr>
              <%--End: For display in R8.0.0  --%>

              <%-- Begin: Disable Archive wizard in R8.0.0
              
                <% if ("ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
                %>
                <tr colspan="2">
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.contact.reference.table.contact"
                            text="caseEditForm.contact.reference.table.contact"/>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEditForm.contact.referenceLink"
                                                        text="caseEditForm.contact.referenceLink"/></td>
                    <td class="frm-fld">${caseEdit_CaseContactFormBean.referenceLinkString}
                        <c:if test="${caseEdit_CaseContactFormBean.referenceLink!=null && caseEdit_CaseContactFormBean.referenceLink != 0}">
                            ${caseEdit_CaseContactFormBean.referenceLink}&nbsp;
                            <a href="<%= request.getContextPath()%>/app/caseedit_casecontactreference.htm?caseId=${caseEdit_CaseContactFormBean.caseId}&contactReferenceId=${caseEdit_CaseContactFormBean.referenceLink}&contactId=${caseEdit_CaseContactFormBean.contactId}&mode=${caseEdit_CaseContactFormBean.mergeMode}&programId=${caseEdit_CaseContactFormBean.programId}&programName=${caseEdit_CaseContactFormBean.programName}&action=view"><spring:message
                                    code="formButton.view" text="formButton.view"/></a>
                            | <a
                                href="<%= request.getContextPath()%>/app/merge_contact.htm?caseId=${caseEdit_CaseContactFormBean.caseId}&referenceId=${caseEdit_CaseContactFormBean.referenceLink}&contactId=${caseEdit_CaseContactFormBean.contactId}&mode=${caseEdit_CaseContactFormBean.mergeMode}&programId=${caseEdit_CaseContactFormBean.programId}&programName=${caseEdit_CaseContactFormBean.programName}&action=link"><spring:message
                                code="formButton.select" text="formButton.select"/></a>
                        </c:if>
                        <c:if test="${caseEdit_CaseContactFormBean.referenceLink==null || caseEdit_CaseContactFormBean.referenceLink == 0}">
                            <spring:message code="formButton.view" text="formButton.view"/>
                            | <spring:message code="formButton.select" text="formButton.select"/>
                        </c:if>
                    </td>
                </tr>
                <% } else {
                %>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.contact.reference.table.contact"
                            text="caseEditForm.contact.reference.table.contact"/>
                    </td>
                    <td>
                        <input class="searchButton" type="submit" name="search"
                               value="<spring:message code="formButton.search" text="formButton.search"/>">
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEditForm.contact.referenceLink"
                                                        text="caseEditForm.contact.referenceLink"/></td>
                    <td class="frm-fld">${caseEdit_CaseContactFormBean.referenceLinkString}
                        <c:if test="${caseEdit_CaseContactFormBean.referenceLink!=null && caseEdit_CaseContactFormBean.referenceLink != 0}">

                            ${caseEdit_CaseContactFormBean.referenceLink}&nbsp;
                            <a href="<%= request.getContextPath()%>/app/caseedit_casecontactreference.htm?caseId=${caseEdit_CaseContactFormBean.caseId}&contactReferenceId=${caseEdit_CaseContactFormBean.referenceLink}&contactId=${caseEdit_CaseContactFormBean.contactId}&mode=${caseEdit_CaseContactFormBean.mergeMode}&action=view"><spring:message
                                    code="formButton.view" text="formButton.view"/></a>
                            | <a
                                href="<%= request.getContextPath()%>/app/merge_contact.htm?caseId=${caseEdit_CaseContactFormBean.caseId}&referenceId=${caseEdit_CaseContactFormBean.referenceLink}&contactId=${caseEdit_CaseContactFormBean.contactId}&mode=${caseEdit_CaseContactFormBean.mergeMode}&action=link"><spring:message
                                code="formButton.select" text="formButton.select"/></a>
                            | <a
                                href="<%= request.getContextPath()%>/app/caseedit_casecontactreference.htm?caseId=${caseEdit_CaseContactFormBean.caseId}&contactReferenceId=${caseEdit_CaseContactFormBean.referenceLink}&contactId=${caseEdit_CaseContactFormBean.contactId}&action=remove"><spring:message
                                code="formButton.remove" text="formButton.remove"/></a>
                        </c:if>
                        <c:if test="${caseEdit_CaseContactFormBean.referenceLink==null || caseEdit_CaseContactFormBean.referenceLink == 0}">
                            <spring:message code="formButton.view" text="formButton.view"/>
                            | <spring:message code="formButton.select" text="formButton.select"/>
                            | <spring:message code="formButton.remove" text="formButton.remove"/>

                        </c:if>
                    </td>
                </tr>
                <%
                    }
                %>
                
            <%--End: For display in R8.0.0  --%> 
            </table>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td>
                            <input type="hidden" name="caseId" id="caseId"
                                   value="${caseEdit_CaseContactFormBean.caseId}">
                            <input type="hidden" name="caseNo" id="caseNo"
                                   value="${caseEdit_CaseContactFormBean.caseNo}">
                            <input type="hidden" name="contactId" id="contactId"
                                   value="${caseEdit_CaseContactFormBean.contactId}">
                            <input type="hidden" name="MERGE_MODE" id="MERGE_MODE" value="ARCHIVE_WIZARD">
                            <input type="hidden" name="mode" id="mode"
                                   value="${caseEdit_CaseContactFormBean.mergeMode}">
                            <input type="hidden" name="pageTitle" id="pageTitle" value="edit">
                            <%
                                if ("ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
                            %>
                            <input type="submit" name="cancelArchive"
                                   value="<spring:message code="formButton.cancelArchival" text="formButton.cancelArchival"/>"/>
                            <input type="submit" name="search"
                                   value="<spring:message code="formButton.nextStep" text="formButton.nextStep"/>"/>
                            <%
                            } else {
                            %>
                            <span class="caseEditPrompt"><spring:message code="caseEdit.form.prompt.edit"
                                                                         text="caseEdit.form.prompt.edit"/></span>
                            <br/><br/>
                            <c:set var="disableBtn" value=" class='active' disabled='disabled'"/>
                            <c:if test="${(sessionScope.isAuthorized || isSuperUser) &&  empty caseEdit_CaseContactFormBean.locker }">
                                <c:set var="disableBtn" value=""/>
                            </c:if>
                            <input type="submit" name="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="save"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>" ${disableBtn }/>

                            <%
                                }
                            %>
                        </td>
                    </tr>
                </table>
            </div>
        </form:form>

    </div>
</div>
<%@include file="includes/footer.jsp" %>