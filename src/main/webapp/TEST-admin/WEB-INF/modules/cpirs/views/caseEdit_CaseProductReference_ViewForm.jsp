<%@include file="includes/header.jsp" %>
<%@include file="archiveWizard_ProductIndexDisplay.jsp" %>
<%@page import="hc.radar.app.controller.CpirsUIConstants" %>

<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_CaseProductReferenceViewForm">
        <form:form action="${contextPath}/app/caseedit_caseproductreference.htm"
                   modelAttribute="caseProductReferenceFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">

            <%
                if ("ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
            %>
            <h1><spring:message code="caseEditForm.product.edit.archiveWizard.productReference.title"
                                text="caseEditForm.product.edit.archiveWizard.productReference.title"/></h1>
            <%
            } else {
            %>
            <h1><spring:message code="caseEditForm.productReference.view.title"
                                text="caseEditForm.productReference.view.title"/></h1>
            <%
                }
            %>
            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${caseProductReferenceFormBean.prompt}</strong></form:label>
            </p>


            <form:errors path="*" cssClass="formError" htmlEscape="false"/>


            <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
            %>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseProductForm.prompt.archivingText"
                                                         text="archiveWizard_CaseProductForm.prompt.archivingText"/></span>
            <span class="caseEditPrompt"><%=productIndex%> </span>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseProductForm.prompt.of"
                                                         text="archiveWizard_CaseProductForm.prompt.of"/></span>
            <span class="caseEditPrompt"><%=productListSize%> </span>
            <%} %>

            <table class="form-table">

                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseProductForm.programName"/>:</td>
                    <td class="frm-fld">${caseProductReferenceFormBean.programName}</td>
                </tr>


                <tr>
                    <td class="frm-lbl"><spring:message code="caseSearchForm.caseNo" text="caseSearchForm.caseNo"/></td>
                    <td class="frm-fld"><strong>${caseProductReferenceFormBean.caseNo }</strong></td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEdit_CaseProductForm.product.productReferenceId"
                            text="caseEdit_CaseProductForm.product.productReferenceId"/></td>
                    <td class="frm-fld">${caseProductReferenceFormBean.productReference.id}</td>


                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.brandName"
                            text="caseEditForm.product.brandName"/></td>
                    <td class="frm-fld">${caseProductReferenceFormBean.productReference.brandName}</td>


                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.productLicenseNumber"
                            text="caseEditForm.product.productLicenseNumber"/></td>
                    <td class="frm-fld">${caseProductReferenceFormBean.productReference.productLicenseNumber}</td>


                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.productRegulatoryIdType"
                            text="caseEditForm.product.productRegulatoryIdType"/></td>
                    <td class="frm-fld">${caseProductReferenceFormBean.productReference.regulatoryIdTypeString}</td>


                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.productRegulatoryId"
                            text="caseEditForm.product.productRegulatoryId"/></td>

                    <td class="frm-fld">${caseProductReferenceFormBean.productReference.regulatoryId}</td>


                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.productStatusId"
                            text="caseEditForm.product.productStatusId"/></td>
                    <td class="frm-fld">${caseProductReferenceFormBean.productReference.statusIdString}</td>


                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.modelNumber"
                            text="caseEditForm.product.modelNumber"/></td>
                    <td class="frm-fld">${caseProductReferenceFormBean.productReference.modelNumber}</td>


                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.serialNumber"
                            text="caseEditForm.product.serialNumber"/></td>
                    <td class="frm-fld">${caseProductReferenceFormBean.productReference.serialNumber}</td>


                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.dateCode"
                            text="caseEditForm.product.dateCode"/></td>
                    <td class="frm-fld">${caseProductReferenceFormBean.productReference.dateCodes}</td>


                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.upc" text="caseEditForm.product.upc"/></td>
                    <td class="frm-fld">${caseProductReferenceFormBean.productReference.upc}</td>


                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.batchNumber" text="caseEditForm.product.batchNumber"/></td>
                    <td class="frm-fld">${caseProductReferenceFormBean.productReference.batchNumber}</td>


                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.certification"
                            text="caseEditForm.product.certification"/></td>
                    <td class="frm-fld">${caseProductReferenceFormBean.productReference.certificationNumber}</td>


                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.originCountry"
                            text="caseEditForm.product.originCountry"/></td>
                    <td class="frm-fld">${caseProductReferenceFormBean.productReference.originCountry}</td>
                </tr>
                 <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.containerSize"
                            text="caseEditForm.product.containerSize"/></td>
                    <td class="frm-fld">${caseProductReferenceFormBean.productReference.containerSize}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.description"
                            text="caseEditForm.product.description"/></td>
                    <td class="frm-fld">${caseProductReferenceFormBean.productReference.description}</td>
                </tr>
                <tr>
                    <td>
                        <b><spring:message code="caseViewForm.productReferenceNotes.title"
                                           text="caseViewForm.productReferenceNotes.title"/></b>
                    </td>
                    <td>
                        &nbsp;
                    </td>
                </tr>

                <td class="display-table-container width100" colspan="2">
                    <display:table
                            requestURI="caseview.htm"
                            name="caseProductReferenceFormBean.notes"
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


                <tr>

                    <input type="hidden" name="productId" id="productId"
                           value="${caseProductReferenceFormBean.productId}">
                </tr>
            </table>
            <br/>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <c:if test="${caseProductReferenceFormBean.pageView != CpirsUIConstants.PAGE_VIEW}">
                            <td>
                                <input type="hidden" name="id" id="id" value="${caseProductReferenceFormBean.id}">
                                <input type="hidden" name="productReferenceId" id="productReferenceId"
                                       value="${caseProductReferenceFormBean.productReference.id}">
                                <input type="hidden" name="productId" id="productId"
                                       value="${caseProductReferenceFormBean.productId}">
                                <input type="hidden" name="caseId" id="caseId"
                                       value="${caseProductReferenceFormBean.caseId}">
                                <input type="hidden" name="caseNo" id="caseNo"
                                       value="${caseProductReferenceFormBean.caseNo}">
                                <input type="hidden" name="mode" id="mode" value="${caseProductReferenceFormBean.mode}">
                                <input type="hidden" name="action" id="action" value="edit">
                                <input type="submit" name="canceltoProductEdit"
                                       value="<spring:message code="formButton.back" text="formButton.back"/>"/>
                                <input type="submit" name="select" id="firstLink"
                                       value="<spring:message code="formButton.select" text="formButton.select"/>"/>

                            </td>
                        </c:if>

                        <c:if test="${caseProductReferenceFormBean.pageView == CpirsUIConstants.PAGE_VIEW}">
                            <td>
                                <input type="hidden" name="id" id="id" value="${caseProductReferenceFormBean.id}">
                                <input type="hidden" name="productReferenceId" id="productReferenceId"
                                       value="${caseProductReferenceFormBean.productReference.id}">
                                <input type="hidden" name="productId" id="productId"
                                       value="${caseProductReferenceFormBean.productId}">
                                <input type="hidden" name="caseId" id="caseId"
                                       value="${caseProductReferenceFormBean.caseId}">
                                <input type="hidden" name="caseNo" id="caseNo"
                                       value="${caseProductReferenceFormBean.caseNo}">
                                <input type="hidden" name="mode" id="mode" value="${caseProductReferenceFormBean.mode}">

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
