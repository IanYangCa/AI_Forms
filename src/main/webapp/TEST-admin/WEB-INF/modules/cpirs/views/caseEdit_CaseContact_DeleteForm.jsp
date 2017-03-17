<%@include file="includes/header.jsp" %>

<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#cancel").focus();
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

    <div id="caseEdit_CaseContact_DeleteForm">

        <h1><spring:message code="caseEdit_CaseContactForm.delete.title"
                            text="caseEdit_CaseContactForm.delete.title"/></h1>
        <c:if test="${not empty caseEdit_CaseContactFormBean.locker}">
            <div class="deepyellowBG"><spring:message
                    code="caseViewForm.caseLockedBy"/>&nbsp;${caseEdit_CaseContactFormBean.locker}</div>
        </c:if>
        <c:if test="${(sessionScope.isAuthorized || isSuperUser) && (not empty caseEdit_CaseContactFormBean.locker)}">
            <a href="<%= request.getContextPath()%>/app/caseedit_casecontact.htm?caseId=${caseEdit_CaseContactFormBean.caseId }&contactId=${caseEdit_CaseContactFormBean.contactId}&action=unlockDelete">
                <spring:message code="caseViewForm.unlockCase"/>
            </a>
        </c:if>
        <form:form action="${contextPath}/app/caseedit_casecontact.htm"
                   modelAttribute="caseEdit_CaseContactFormBean"
                   method="post"
                   onsubmit="return validate();">
            <p>
                <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            </p>

            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${caseEdit_CaseContactFormBean.prompt }</strong></form:label>
            </p>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseSearchForm.caseNo" text="caseSearchForm.caseNo"/></td>
                    <td class="frm-fld">
                        <strong>${caseEdit_CaseContactFormBean.caseNo }</strong>
            <span class="button-container">
	            <input type="button" value="<spring:message code="formButton.detail" text="formButton.detail"/>"
                       id="tombstone_btn"/>
	        </span>
                    </td>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld">
                        <div id="tombstone_data"></div>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.contactId"
                                                        text="caseEdit_CaseContactForm.contactId"/></td>
                    <td class="frm-fld">${caseEdit_CaseContactFormBean.contactId}</td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.primaryContact"
                                                        text="caseEdit_CaseContactForm.primaryContact"/></td>
                    <td class="frm-fld">${caseEdit_CaseContactFormBean.primaryContact}</td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.contactContext"
                                                        text="caseEdit_CaseContactForm.contactContext"/></td>
                    <td class="frm-fld">${caseEdit_CaseContactFormBean.contactContext}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.businessName"
                                                        text="caseEdit_CaseContactForm.businessName"/></td>
                    <td class="frm-fld">${caseEdit_CaseContactFormBean.businessName}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.alternateBusinessName"
                                                        text="caseEdit_CaseContactForm.alternateBusinessName"/></td>
                    <td class="frm-fld">${caseEdit_CaseContactFormBean.alternateBusinessName}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.organizationIdentifier"
                                                        text="caseEdit_CaseContactForm.organizationIdentifier"/></td>
                    <td class="frm-fld">${caseEdit_CaseContactFormBean.organizationIdentifier}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.name"
                                                        text="caseEdit_CaseContactForm.name"/></td>
                    <td class="frm-fld">${caseEdit_CaseContactFormBean.name}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.contactTitle"
                                                        text="caseEdit_CaseContactForm.contactTitle"/></td>
                    <td class="frm-fld">${caseEdit_CaseContactFormBean.title}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.address"
                                                        text="caseEdit_CaseContactForm.address"/></td>
                    <td class="frm-fld">${caseEdit_CaseContactFormBean.address}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.city"
                                                        text="caseEdit_CaseContactForm.city"/></td>
                    <td class="frm-fld">${caseEdit_CaseContactFormBean.city}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.region"
                                                        text="caseEdit_CaseContactForm.region"/></td>
                    <td class="frm-fld">${caseEdit_CaseContactFormBean.provinceRegion}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.postal"
                                                        text="caseEdit_CaseContactForm.postal"/></td>
                    <td class="frm-fld">${caseEdit_CaseContactFormBean.postalCode}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.country"
                                                        text="caseEdit_CaseContactForm.country"/></td>
                    <td class="frm-fld">${caseEdit_CaseContactFormBean.country}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.language"
                                                        text="caseEdit_CaseContactForm.language"/></td>
                    <td class="frm-fld">${caseEdit_CaseContactFormBean.language}</td>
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
                                <td class="frm-fld2">${caseEdit_CaseContactFormBean.contactInfoType1}</td>
                                <td class="frm-lbl4"><spring:message code="caseEdit_CaseContactForm.contactInfo1"
                                                                     text="caseEdit_CaseContactForm.contactInfo1"/></td>
                                <td class="frm-fld4">${caseEdit_CaseContactFormBean.contactInfo1}</td>
                            </tr>

                            <tr>
                                <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.contactInfoType2"
                                                                    text="caseEdit_CaseContactForm.contactInfoType2"/></td>
                                <td class="frm-fld2">${caseEdit_CaseContactFormBean.contactInfoType2}</td>
                                <td class="frm-lbl4"><spring:message code="caseEdit_CaseContactForm.contactInfo2"
                                                                     text="caseEdit_CaseContactForm.contactInfo2"/></td>
                                <td class="frm-fld4">${caseEdit_CaseContactFormBean.contactInfo2}</td>
                            </tr>

                            <tr>
                                <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.contactInfoType3"
                                                                    text="caseEdit_CaseContactForm.contactInfoType3"/></td>
                                <td class="frm-fld2">${caseEdit_CaseContactFormBean.contactInfoType3}</td>
                                <td class="frm-lbl4"><spring:message code="caseEdit_CaseContactForm.contactInfo3"
                                                                     text="caseEdit_CaseContactForm.contactInfo3"/></td>
                                <td class="frm-fld4">${caseEdit_CaseContactFormBean.contactInfo3}</td>
                            </tr>

                            <tr>
                                <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.contactInfoType4"
                                                                    text="caseEdit_CaseContactForm.contactInfoType4"/></td>
                                <td class="frm-fld2">${caseEdit_CaseContactFormBean.contactInfoType4}</td>
                                <td class="frm-lbl4"><spring:message code="caseEdit_CaseContactForm.contactInfo4"
                                                                     text="caseEdit_CaseContactForm.contactInfo4"/></td>
                                <td class="frm-fld4">${caseEdit_CaseContactFormBean.contactInfo4}</td>
                            </tr>

                            <tr>
                                <td class="frm-lbl"><spring:message code="caseEdit_CaseContactForm.contactInfoType5"
                                                                    text="caseEdit_CaseContactForm.contactInfoType5"/></td>
                                <td class="frm-fld2">${caseEdit_CaseContactFormBean.contactInfoType5}</td>
                                <td class="frm-lbl4"><spring:message code="caseEdit_CaseContactForm.contactInfo5"
                                                                     text="caseEdit_CaseContactForm.contactInfo5"/></td>
                                <td class="frm-fld4">${caseEdit_CaseContactFormBean.contactInfo5}</td>
                            </tr>
                        </table>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="caseEditForm.contact.referenceLink"
                                                        text="caseEditForm.contact.referenceLink"/></td>
                    <c:if test="${caseEdit_CaseContactFormBean.referenceLink!=null && caseEdit_CaseContactFormBean.referenceLink != 0}">
                        <td class="frm-fld">${caseEdit_CaseContactFormBean.referenceLink}</td>
                    </c:if>
                </tr>
            </table>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td align="center">
                            <span class="caseEditPrompt"><spring:message code="caseEdit.form.prompt.delete.contact"
                                                                         text="caseEdit.form.prompt.delete.contact"/></span>
                            <br/><br/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type="hidden" name="caseId" id="caseId"
                                   value="${caseEdit_CaseContactFormBean.caseId}">
                            <input type="hidden" name="contactId" id="contactId"
                                   value="${caseEdit_CaseContactFormBean.contactId}">
                            <c:set var="disableBtn"
                                   value=" class='active' style='width: auto; overflow: visible;' disabled='disabled'"/>
                            <c:if test="${(sessionScope.isAuthorized || isSuperUser) && empty caseEdit_CaseContactFormBean.locker
									&& empty requestScope['org.springframework.validation.BindingResult.caseEdit_CaseContactFormBean'].allErrors}">
                                <c:set var="disableBtn" value=""/>
                            </c:if>
                            <input type="submit" name="cancel" id="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="delete" id="delete"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>" ${disableBtn }/>
                        </td>
                    </tr>
                </table>
            </div>
        </form:form>

    </div>
</div>
<%@include file="includes/footer.jsp" %>