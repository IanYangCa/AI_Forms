<%@include file="includes/header.jsp" %>
<%@include file="archiveWizard_ProductIndexDisplay.jsp" %>

<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="weightedSearch_ProductForm.jsp">

        <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
        %>
        <h1><spring:message code="weightedSearch_ProductForm_archiveMode.header"
                            text="weightedSearch_ProductForm_archiveMode.header"/></h1>
        <%
        } else {
        %>
        <h1><spring:message code="weightedSearch_ProductForm.header" text="weightedSearch_ProductForm.header"/></h1>
        <%
            }
        %>


        <form:form action="${contextPath}/app/weightedsearch_product.htm"
                   modelAttribute="weightedSearch_ProductFormBean"
                   name="frm"
                   method="post"
                   onsubmit="return validate();">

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

            <form:hidden path="referenceLink"/>
            <table class="form-table">
                <tr>
                    <td class="frm-lbl">&nbsp;</td>
                    <td width="40%">&nbsp;</td>
                    <td width="40%">
                        <spring:message code="weightedSearch_ProductForm.subtitle.weight"
                                        text="weightedSearch_ProductForm.subtitle.weight"/>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="weightedSearch_ProductForm.programName"/>:</td>
                    <td class="frm-fld">${weightedSearch_ProductFormBean.programName}</td>
                </tr>

                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.brandName"
                                        text="weightedSearch_ProductForm.brandName"/>
                    </td>
                    <td class="frm-fld3">
                        <form:input path="brandName" id="brandName" maxlength="60" style="width: 30em;"/>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="brandNameWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ProductFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>

				<tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.productLicenseNumber"
                                        text="weightedSearch_ProductForm.productLicenseNumber"/>
                    </td>
                    <td class="frm-fld3">
                        <form:input path="productLicenseNumber" maxlength="20" style="width: 25em;"/>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="productLicenseNumberWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ProductFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.regulatoryIdType"
                                        text="weightedSearch_ProductForm.regulatoryIdType"/>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="regulatoryIdType" style="width: 30em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ProductFormBean.regulatoryIdTypesMap}"/>
                        </form:select>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="regulatoryIdTypeWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ProductFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.regulatoryId"
                                        text="weightedSearch_ProductForm.regulatoryId"/>
                    </td>
                    <td class="frm-fld3">
                        <form:input path="regulatoryId" maxlength="50" style="width: 25em;"/>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="regulatoryIdWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ProductFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.statusId"
                                        text="weightedSearch_ProductForm.statusId"/>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="statusId" style="width: 30em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ProductFormBean.statusesMap}"/>
                        </form:select>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="statusIdWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ProductFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.modelNumber"
                                        text="weightedSearch_ProductForm.modelNumber"/>
                    </td>
                    <td class="frm-fld3">
                        <form:input path="modelNumber" maxlength="50" style="width: 25em;"/>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="modelNumberWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ProductFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.serialNumber"
                                        text="weightedSearch_ProductForm.serialNumber"/>
                    </td>
                    <td class="frm-fld3">
                        <form:input path="serialNumber" maxlength="100" style="width: 30em;"/>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="serialNumberWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ProductFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.dateCodes"
                                        text="weightedSearch_ProductForm.dateCodes"/>
                    </td>
                    <td class="frm-fld3">
                        <form:input path="dateCodes" maxlength="50" style="width: 25em;"/>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="dateCodesWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ProductFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.upc" text="weightedSearch_ProductForm.upc"/>
                    </td>
                    <td class="frm-fld3">
                        <form:input path="upc" maxlength="50" style="width: 25em;"/>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="upcWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ProductFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.batchNumber"
                                        text="weightedSearch_ProductForm.batchNumber"/>
                    </td>
                    <td class="frm-fld3">
                        <form:input path="batchNumber" maxlength="10" style="width: 10em;"/>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="batchNumberWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ProductFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.certificationNumber"
                                        text="weightedSearch_ProductForm.certificationNumber"/>
                    </td>
                    <td class="frm-fld3">
                        <form:input path="certificationNumber" maxlength="10" style="width: 10em;"/>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="certificationNumberWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ProductFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.originCountry"
                                        text="weightedSearch_ProductForm.originCountry"/>
                    </td>
                    <td class="frm-fld3">
                        <form:input path="originCountry" maxlength="20" style="width: 15em;"/>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="originCountryWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ProductFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.containerSize"
                                        text="weightedSearch_ProductForm.containerSize"/>
                    </td>
                    <td class="frm-fld3">
                        <form:input path="containerSize" maxlength="100" style="width: 15em;"/>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="containerSizeWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ProductFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_ProductForm.description"
                                        text="weightedSearch_ProductForm.description"/>
                    </td>
                    <td class="frm-fld3">
                        <form:input path="description" maxlength="100" style="width: 30em;"/>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="descriptionWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_ProductFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>

                    <%--
                            <%
                                   if ("ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) ) {
                           %>
                                    <tr colspan="2">
                                           <td class="frm-lbl" ><spring:message
                                               code="caseEditForm.product.reference.table.product"
                                               text="caseEditForm.product.reference.table.product" />
                                           </td>


                                       </tr>
                                       <tr>
                                               <td class="frm-lbl">
                                                   <spring:message code="caseEditForm.product.referenceLink" text="caseEditForm.product.referenceLink" /></td>
                                               <td class="frm-lbl3">


                                               <c:if test="${weightedSearch_ProductFormBean.product.referenceLink!=null && weightedSearch_ProductFormBean.product.referenceLink != 0}">
                                               ${weightedSearch_ProductFormBean.product.referenceLink}&nbsp;
                                                <a href="<%= request.getContextPath()%>/app/caseedit_caseproductreference.htm?caseId=${weightedSearch_ProductFormBean.caseId}&caseNo=${weightedSearch_ProductFormBean.caseId}&productReferenceId=${weightedSearch_ProductFormBean.product.referenceLink}&productId=${weightedSearch_ProductFormBean.product.id}&mode=LINK_ARCHIVE_WIZARD&action=view"><spring:message code="formButton.view" text="formButton.view" /></a>
                                               |	<a href="<%= request.getContextPath()%>/app/merge_product.htm?caseId=${weightedSearch_ProductFormBean.caseId}&caseNo=${weightedSearch_ProductFormBean.caseId}&referenceId=${weightedSearch_ProductFormBean.product.referenceLink}&productId=${weightedSearch_ProductFormBean.product.id}&mode=LINK_ARCHIVE_WIZARD&action=link"><spring:message code="formButton.select" text="formButton.select" /></a>
                                               </c:if>
                                               <c:if test="${weightedSearch_ProductFormBean.product.referenceLink==null || weightedSearch_ProductFormBean.product.referenceLink == 0}">
                                                   <spring:message code="formButton.view" text="formButton.view" />
                                                   | <spring:message code="formButton.select" text="formButton.select" />
                                               </c:if>

                                               </td>
                                       </tr>
                                <%
                               } else {
                               %>
                                       <tr>
                                               <td class="frm-lbl"><spring:message
                                                   code="caseEditForm.product.reference.table.product"
                                                   text="caseEditForm.product.reference.table.product" />
                                               </td>
                                                <td>
                                                    <input class="searchButton" type="submit" name="search" value="<spring:message code="formButton.search" text="formButton.search"/>">
                                                </td>

                                           </tr>
                                               <tr>
                                                   <td class="frm-lbl">
                                                       <spring:message code="caseEditForm.product.referenceLink" text="caseEditForm.product.referenceLink" />								</td>
                                                   <td class="frm-lbl3">


                                                   <c:if test="${weightedSearch_ProductFormBean.product.referenceLink!=null && weightedSearch_ProductFormBean.product.referenceLink != 0}">
                                                   ${weightedSearch_ProductFormBean.product.referenceLink}&nbsp;

                                                       <a href="<%= request.getContextPath()%>/app/caseedit_caseproductreference.htm?caseId=${weightedSearch_ProductFormBean.caseId}&caseNo=${weightedSearch_ProductFormBean.caseId}&productReferenceId=${weightedSearch_ProductFormBean.product.referenceLink}&productId=${weightedSearch_ProductFormBean.product.id}&mode=EDIT_LINK&action=view"><spring:message code="formButton.view" text="formButton.view" /></a>
                                                       | <a href="<%= request.getContextPath()%>/app/merge_product.htm?caseId=${weightedSearch_ProductFormBean.caseId}&caseNo=${weightedSearch_ProductFormBean.caseId}&referenceId=${weightedSearch_ProductFormBean.product.referenceLink}&productId=${weightedSearch_ProductFormBean.product.id}&mode=EDIT_LINK&action=link"><spring:message code="formButton.select" text="formButton.select" /></a>
                                                       | <a href="<%= request.getContextPath()%>/app/caseedit_caseproductreference.htm?caseId=${weightedSearch_ProductFormBean.caseId}&caseNo=${weightedSearch_ProductFormBean.caseId}&productReferenceId=${weightedSearch_ProductFormBean.product.referenceLink}&productId=${weightedSearch_ProductFormBean.product.id}&action=remove"><spring:message code="formButton.remove" text="formButton.remove" /></a>
                                                   </c:if>
                                                   <c:if test="${weightedSearch_ProductFormBean.product.referenceLink==null || weightedSearch_ProductFormBean.product.referenceLink == 0}">
                                                        <spring:message code="formButton.view" text="formButton.view" />
                                                       | <spring:message code="formButton.select" text="formButton.select" />
                                                       | <spring:message code="formButton.remove" text="formButton.remove" />

                                                   </c:if>

                                                   </td>
                                           </tr>
                                           <%
                               }
                               %>
                               --%>
            </table>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td>
                            <input type="hidden" name="caseId" id="caseId"
                                   value="${weightedSearch_ProductFormBean.caseId}">
                            <input type="hidden" name="productId" id="productId"
                                   value="${weightedSearch_ProductFormBean.productId}">

                            <%
                                if ("ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
                            %>
                            <input type="submit" name="cancelArchive"
                                   value="<spring:message code="formButton.cancelArchival" text="formButton.cancelArchival"/>"/>
                            <%
                            } else {
                            %>
                            <input type="submit" name="back"
                                   value="<spring:message code="formButton.back" text="formButton.back"/>"/>
                            <%
                                }
                            %>
                            <input type="submit" name="search"
                                   value="<spring:message code="formButton.nextStep" text="formButton.nextStep"/>"/>
                            <input type="submit" name="clear"
                                   value="<spring:message code="formButton.clearPage" text="formButton.clearPage"/>"/>


                        </td>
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
        $("#brandName").focus();
    }
</script>