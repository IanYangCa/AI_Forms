<%@include file="includes/header.jsp" %>
<%@include file="archiveWizard_ProductIndexDisplay.jsp" %>

<%
    String slocale = RequestContextUtils.getLocale(request).toString();
%>


<script type="text/javascript">
    var modeControls = new Array();

    function validate() {
        return true;
    }
    function setFocus() {
        modeControls.push(document.getElementById("mode1"));
        modeControls.push(document.getElementById("mode2"));
        modeControls.push(document.getElementById("mode3"));
        modeControls.push(document.getElementById("mode4"));
        modeControls.push(document.getElementById("mode5"));
        modeControls.push(document.getElementById("mode6"));
        modeControls.push(document.getElementById("mode7"));
        modeControls.push(document.getElementById("mode8"));
        modeControls.push(document.getElementById("mode9"));
        modeControls.push(document.getElementById("mode10"));
        modeControls.push(document.getElementById("mode11"));
        modeControls.push(document.getElementById("mode12"));
        modeControls.push(document.getElementById("mode13"));
        modeControls.push(document.getElementById("mode14"));
        modeControls.push(document.getElementById("mode15"));
        $("#mode1").focus();
    }

    function flipMode(dropDown) {
        var key = dropDown.options[dropDown.selectedIndex].value;
        var index = dropDown.id.substring(4);
        var tdCase = document.getElementById("fldcase" + index);
        var tdRef = document.getElementById("fldref" + index);

        switch (key) {
            case "0": //SAME
                tdCase.setAttribute("class", "frm-fld-mrg");
                tdRef.setAttribute("class", "frm-fld-mrg");
                break;
            case "1": //LEFT
                tdCase.setAttribute("class", "frm-fld-mrg-active ");
                tdRef.setAttribute("class", "frm-fld-mrg-inactive");
                break;
            case "2": //RIGHT
                tdCase.setAttribute("class", "frm-fld-mrg-inactive");
                tdRef.setAttribute("class", "frm-fld-mrg-active");
                break;
        }
    }

    function flipMaster(dropDown) {
        var key = dropDown.options[dropDown.selectedIndex].value;
        $.each(modeControls, function (index, control) {
            control.value = key;
            flipMode(control);
        });
    }

</script>


<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="mergeproductForm">

        <form:form action="${contextPath}/app/merge_product.htm"
                   modelAttribute="mergeProductFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">

            <%--
            <div class="form-required-msg"><spring:message code="label.fields.mandatory" /></div>
             --%>
            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <form:input path="caseId" id="caseId" type="hidden"/>
            <form:input path="caseNo" id="caseNo" type="hidden"/>
            <form:input path="productId" id="productId" type="hidden"/>
            <form:input path="referenceId" id="referenceId" type="hidden"/>
            <form:input path="navMode" id="navMode" type="hidden"/>

            <form:input path="productBrandName" id="productBrandName" type="hidden"/>
            <form:input path="productRegulatoryId" id="productRegulatoryId" type="hidden"/>
            <form:input path="productRegulatoryIdType" id="productRegulatoryIdType" type="hidden"/>
            <form:input path="productStatusId" id="productStatusId" type="hidden"/>
            <form:input path="productModelNumber" id="productModelNumber" type="hidden"/>
            <form:input path="productUpc" id="productUpc" type="hidden"/>
            <form:input path="productBatchNumber" id="productBatchNumber" type="hidden"/>
            <form:input path="productDateCodes" id="productDateCodes" type="hidden"/>
            <form:input path="productSerialNumber" id="productSerialNumber" type="hidden"/>
            <form:input path="productCertificationNumber" id="productCertificationNumber" type="hidden"/>
            <form:input path="productOriginCountry" id="productOriginCountry" type="hidden"/>
            <form:input path="productContainerSize" id="productContainerSize" type="hidden"/>
            <form:input path="productDescription" id="productDescription" type="hidden"/>
            <form:input path="productNotifierRef" id="productNotifierRef" type="hidden"/>
            <form:input path="productProductLicenseNumber" id="productProductLicenseNumber" type="hidden"/>
            

            <form:input path="referenceBrandName" id="referenceBrandName" type="hidden"/>
            <form:input path="referenceRegulatoryId" id="referenceRegulatoryId" type="hidden"/>
            <form:input path="referenceRegulatoryIdType" id="referenceRegulatoryIdType" type="hidden"/>
            <form:input path="referenceStatusId" id="referenceStatusId" type="hidden"/>
            <form:input path="referenceModelNumber" id="referenceModelNumber" type="hidden"/>
            <form:input path="referenceUpc" id="referenceUpc" type="hidden"/>
            <form:input path="referenceBatchNumber" id="referenceBatchNumber" type="hidden"/>
            <form:input path="referenceDateCodes" id="referenceDateCodes" type="hidden"/>
            <form:input path="referenceSerialNumber" id="referenceSerialNumber" type="hidden"/>
            <form:input path="referenceCertificationNumber" id="referenceCertificationNumber" type="hidden"/>
            <form:input path="referenceOriginCountry" id="referenceOriginCountry" type="hidden"/>
            <form:input path="referenceContainerSize" id="referenceContainerSize" type="hidden"/>
            <form:input path="referenceDescription" id="referenceDescription" type="hidden"/>
            <form:input path="referenceNotifierRef" id="referenceNotifierRef" type="hidden"/>
            <form:input path="referenceProductLicenseNumber" id="referenceProductLicenseNumber" type="hidden"/>


            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${mergeProductFormBean.prompt}</strong></form:label>
            </p>

            <%
                if ("ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
            %>
            <h1><spring:message code="mergeProductForm.archiveWizard.pageTitle"
                                text="mergeProductForm.archiveWizard.pageTitle"/></h1>
            <%
            } else {
            %>
            <h1><spring:message code="mergeProductForm.pageTitle" text="mergeProductForm.pageTitle"/></h1>
            <%
                }
            %>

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
                    <td class="frm-lbl2"><spring:message code="mergeProductForm.caseNo"
                                                         text="mergeProductForm.caseNo"/></td>
                    <td class="frm-fld-mrg">
                            ${mergeProductFormBean.caseNo}
                    </td>
                    <td class="frm-fld-mrgctl">
                    </td>
                    <td class="frm-fld-mrg">
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeProductForm.programName"/>:</td>
                    <td class="frm-fld-mrg">${mergeProductFormBean.programName}</td>

                    <td class="frm-fld-mrgctl">
                    </td>
                    <td class="frm-fld-mrg">
                    </td>

                </tr>
                <tr>
                    <td class="frm-lbl2">&nbsp;
                    </td>
                    <td class="frm-fld-mrg">
                    </td>
                    <td class="frm-fld-mrgctl">
                    </td>
                    <td class="frm-fld-mrg">
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl2"></td>
                    <td class="frm-fld-mrg">
                        <spring:message code="mergeProductForm.productColumn" text="mergeProductForm.productColumn"/>
                    </td>
                    <td class="frm-fld-mrgctl">
                    </td>
                    <td class="frm-fld-mrg">
                        <spring:message code="mergeProductForm.referenceColumn"
                                        text="mergeProductForm.referenceColumn"/>
                    </td>
                </tr>

                <tr>
                    <td colspan="4">
                        <hr/>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeProductForm.brandName"
                                                         text="mergeProductForm.brandName"/></td>
                    <td id="fldcase1" class="frm-fld-mrg">
                            ${mergeProductFormBean.productBrandName}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode1" path="modeBrandName" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeProductFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref1" class="frm-fld-mrg">
                            ${mergeProductFormBean.referenceBrandName}
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeProductForm.productLicenseNumber"
                                                         text="mergeProductForm.productLicenseNumber"/></td>
                    <td id="fldcase13" class="frm-fld-mrg">
                            ${mergeProductFormBean.productProductLicenseNumber}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode13" path="modeProductLicenseNumber" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeProductFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref13" class="frm-fld-mrg">
                            ${mergeProductFormBean.referenceProductLicenseNumber}
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeProductForm.regulatoryIdType"
                                                         text="mergeProductForm.regulatoryIdType"/></td>
                    <td id="fldcase2" class="frm-fld-mrg">
                        <category:display categoryId="${mergeProductFormBean.productRegulatoryIdType}"/>
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode2" path="modeRegulatoryIdType" style="width: 4em;"
                                     onchange="flipMode(this)">
                            <form:options items="${mergeProductFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref2" class="frm-fld-mrg">
                        <category:display categoryId="${mergeProductFormBean.referenceRegulatoryIdType}"/>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeProductForm.regulatoryId"
                                                         text="mergeProductForm.regulatoryId"/></td>
                    <td id="fldcase3" class="frm-fld-mrg">
                            ${mergeProductFormBean.productRegulatoryId}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode3" path="modeRegulatoryId" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeProductFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref3" class="frm-fld-mrg">
                            ${mergeProductFormBean.referenceRegulatoryId}
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeProductForm.statusId"
                                                         text="mergeProductForm.statusId"/></td>
                    <td id="fldcase4" class="frm-fld-mrg">
                        <category:display categoryId="${mergeProductFormBean.productStatusId}"/>
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode4" path="modeStatusId" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeProductFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref4" class="frm-fld-mrg">
                        <category:display categoryId="${mergeProductFormBean.referenceStatusId}"/>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeProductForm.modelNumber"
                                                         text="mergeProductForm.modelNumber"/></td>
                    <td id="fldcase5" class="frm-fld-mrg">
                            ${mergeProductFormBean.productModelNumber}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode5" path="modeModelNumber" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeProductFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref5" class="frm-fld-mrg">
                            ${mergeProductFormBean.referenceModelNumber}
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeProductForm.serialNumber"
                                                         text="mergeProductForm.serialNumber"/></td>
                    <td id="fldcase6" class="frm-fld-mrg">
                            ${mergeProductFormBean.productSerialNumber}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode6" path="modeSerialNumber" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeProductFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref6" class="frm-fld-mrg">
                            ${mergeProductFormBean.referenceSerialNumber}
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeProductForm.dateCodes"
                                                         text="mergeProductForm.dateCodes"/></td>
                    <td id="fldcase7" class="frm-fld-mrg">
                            ${mergeProductFormBean.productDateCodes}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode7" path="modeDateCodes" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeProductFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref7" class="frm-fld-mrg">
                            ${mergeProductFormBean.referenceDateCodes}
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeProductForm.upc" text="mergeProductForm.upc"/></td>
                    <td id="fldcase8" class="frm-fld-mrg">
                            ${mergeProductFormBean.productUpc}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode8" path="modeUpc" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeProductFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref8" class="frm-fld-mrg">
                            ${mergeProductFormBean.referenceUpc}
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeProductForm.batchNumber"
                                                         text="mergeProductForm.batchNumber"/></td>
                    <td id="fldcase9" class="frm-fld-mrg">
                            ${mergeProductFormBean.productBatchNumber}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode9" path="modeBatchNumber" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeProductFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref9" class="frm-fld-mrg">
                            ${mergeProductFormBean.referenceBatchNumber}
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeProductForm.certificationNumber"
                                                         text="mergeProductForm.certificationNumber"/></td>
                    <td id="fldcase10" class="frm-fld-mrg">
                            ${mergeProductFormBean.productCertificationNumber}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode10" path="modeCertificationNumber" style="width: 4em;"
                                     onchange="flipMode(this)">
                            <form:options items="${mergeProductFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref10" class="frm-fld-mrg">
                            ${mergeProductFormBean.referenceCertificationNumber}
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeProductForm.originCountry"
                                                         text="mergeProductForm.originCountry"/></td>
                    <td id="fldcase11" class="frm-fld-mrg">
                            ${mergeProductFormBean.productOriginCountry}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode11" path="modeOriginCountry" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeProductFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref11" class="frm-fld-mrg">
                            ${mergeProductFormBean.referenceOriginCountry}
                    </td>
                </tr>
                
                 <tr>
                    <td class="frm-lbl2"><spring:message code="mergeProductForm.containerSize"
                                                         text="mergeProductForm.containerSize"/></td>
                    <td id="fldcase15" class="frm-fld-mrg">
                            ${mergeProductFormBean.productContainerSize}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode15" path="modeContainerSize" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeProductFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref15" class="frm-fld-mrg">
                            ${mergeProductFormBean.referenceContainerSize}
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeProductForm.notifierRef"
                                                         text="mergeProductForm.notifierRef"/></td>
                    <td id="fldcase12" class="frm-fld-mrg">
                            ${mergeProductFormBean.productNotifierRef}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode12" path="modeNotifierRef" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeProductFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref12" class="frm-fld-mrg">
                            ${mergeProductFormBean.referenceNotifierRef}
                    </td>
                </tr>
                

                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeProductForm.description"
                                                         text="mergeProductForm.description"/></td>
                    <td id="fldcase14" class="frm-fld-mrg">
                            ${mergeProductFormBean.productDescription}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode14" path="modeDescription" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeProductFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref14" class="frm-fld-mrg">
                            ${mergeProductFormBean.referenceDescription}
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl2">&nbsp;</td>
                    <td id="fldcaseM" class="frm-fld-mrg">&nbsp;</td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="modeMaster" path="modeMaster" style="width: 4em;" onchange="flipMaster(this)">
                            <form:options items="${mergeProductFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldrefM" class="frm-fld-mrg">&nbsp;</td>
                </tr>

            </table>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td>
                            <%
                                if ("ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
                            %>
                            <input type="submit" name="cancel"
                                   value="<spring:message code="formButton.cancelArchival" text="formButton.cancelArchival"/>"/>
                            <input type="submit" name="next"
                                   value="<spring:message code="formButton.nextStep" text="formButton.nextStep"/>"/>
                            <%
                            } else {
                            %>
                            <input type="submit" name="cancel"
                                   value="<spring:message code="formButton.cancel" text="formButton.cancel"/>"/>
                            <input type="submit" name="save"
                                   value="<spring:message code="formButton.save" text="formButton.save"/>"/>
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

