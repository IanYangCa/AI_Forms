<%@ page import="hc.radar.domain.online.users.User" %>
<%@ page import="hc.radar.app.controller.CpirsHelper" %>
<%@ page import="hc.radar.app.service.CpirsServiceConstants" %>


<%@include file="includes/header.jsp" %>

<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#firstLink").focus();
    }
    $(document).ready(function () {
        var src = "${caseEdit_CaseContactFormBean.caseId}";
        case_tombstone_static(src, "${contextPath}");
    });
</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_CaseContact_ViewForm">

        <h1><spring:message code="caseEdit_CaseContactForm.view.title"
                            text="cascaseEdit_CaseContactForm.view.title"/></h1>
        <c:if test="${not empty caseEdit_CaseContactFormBean.locker}">
            <div class="deepyellowBG"><spring:message
                    code="caseViewForm.caseLockedBy"/>&nbsp;${caseEdit_CaseContactFormBean.locker}</div>
        </c:if>
        <c:if test="${(sessionScope.isAuthorized || isSuperUser) && (not empty caseEdit_CaseContactFormBean.locker)}">
            <a href="<%= request.getContextPath()%>/app/caseedit_casecontact.htm?caseId=${caseEdit_CaseContactFormBean.caseId }&contactId=${caseEdit_CaseContactFormBean.contactId}&action=unlockView"
               id="firstLink">
                <spring:message code="caseViewForm.unlockCase"/>
            </a>
        </c:if>
        <form:form action="${contextPath}/app/caseedit_casecontact.htm"
                   modelAttribute="caseEdit_CaseContactFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">

            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${caseEdit_CaseContactFormBean.prompt }</strong></form:label>
            </p>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseSearchForm.caseNo" text="caseSearchForm.caseNo"/></td>
                    <td class="frm-fld"><strong>${caseEdit_CaseContactFormBean.caseNo }</strong></td>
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
                    <td class="frm-lbl"><spring:message code="caseEditForm.contact.reference"
                                                        text="caseEditForm.contact.reference"/></td>
                    <td  class="grey" maxlength="1000" tabindex="36">
                        <c:if test="${caseEdit_CaseContactFormBean.referenceLink!=null && caseEdit_CaseContactFormBean.referenceLink != 0}">

                            ${caseEdit_CaseContactFormBean.referenceLink}&nbsp;
                            <a href="<%= request.getContextPath()%>/app/caseedit_casecontactreference.htm?caseId=${caseEdit_CaseContactFormBean.caseId}&contactReferenceId=${caseEdit_CaseContactFormBean.referenceLink}&contactId=${caseEdit_CaseContactFormBean.contactId}&action=view&pageView=viewRefPage"><spring:message
                                    code="formButton.view" text="formButton.view"/></a>
                        </c:if>
                        <c:if test="${caseEdit_CaseContactFormBean.referenceLink==null || caseEdit_CaseContactFormBean.referenceLink == 0}">
                            <spring:message code="formButton.view" text="formButton.view"/>


                        </c:if>


                    </td>
                </tr>
            </table>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td>
                                <%--
                                      User currentUser = CpirsHelper.getLoggedInUser();
                                    boolean isSuperUser = CpirsHelper.checkIfLoggedInUserHasRole(new String[]{CpirsServiceConstants.ROLE_ID_SU});
                                    boolean isAuthorized = (Boolean)request.getSession().getAttribute("isAuthorized");
                                --%>
                            <c:choose>
                                <c:when test="${(sessionScope.isAuthorized || isSuperUser) && (empty caseEdit_CaseContactFormBean.locker)}">
                                    <a href="<%= request.getContextPath()%>/app/caseedit_casecontact.htm?caseId=${caseEdit_CaseContactFormBean.caseId}&contactId=${caseEdit_CaseContactFormBean.contactId}&action=edit"
                                       id="firstLink">
                                        <spring:message code="formButton.edit" text="formButton.edit"/></a>
                                </c:when>
                                <c:otherwise>
                                    <a style="text-decoration:none;color:#888"><spring:message code="formButton.edit"
                                                                                               text="formButton.edit"/></a>
                                </c:otherwise>
                            </c:choose>
                        </td>
                        <td>
                            <c:choose>
                                <c:when test="${(sessionScope.isAuthorized || isSuperUser) && (empty caseEdit_CaseContactFormBean.locker)}">
                                    <a href="<%= request.getContextPath()%>/app/caseedit_casecontact.htm?caseId=${caseEdit_CaseContactFormBean.caseId}&contactId=${caseEdit_CaseContactFormBean.contactId}&action=deleteView">
                                        <spring:message code="formButton.delete" text="formButton.delete"/></a>
                                </c:when>
                                <c:otherwise>
                                    <a style="text-decoration:none;color:#888"><spring:message code="formButton.delete"
                                                                                               text="formButton.delete"/></a>
                                </c:otherwise>
                            </c:choose>
                        </td>
                        <td>
                            <input type="hidden" name="caseId" id="caseId"
                                   value="${caseEdit_CaseContactFormBean.caseId}">
                            <input type="hidden" name="caseNo" id="caseNo"
                                   value="${caseEdit_CaseContactFormBean.caseNo}">
                            <input type="hidden" name="contactId" id="contactId"
                                   value="${caseEdit_CaseContactFormBean.contactId}">
                            <input type="submit" name="cancel" id="firstLink"
                                   value="<spring:message code="formButton.cancel" text="formButton.cancel"/>"/>
                        </td>

                    </tr>
                </table>
            </div>
        </form:form>

    </div>
</div>
<%@include file="includes/footer.jsp" %>