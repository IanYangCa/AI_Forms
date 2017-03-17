<%@include file="includes/header.jsp" %>
<%@include file="archiveWizard_ProductIndexDisplay.jsp" %>
<script type="text/javascript" src="<%=request.getContextPath() %>/resources/js/textAreaCheck.js"></script>


<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_CaseProductEditForm">

        <form:form action="${contextPath}/app/caseedit_caseproduct.htm"
                   modelAttribute="caseProductFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">
            <form:input path="programName" id="programName" type="hidden" value="${caseProductFormBean.programName}"/>
            <form:hidden path="product.referenceLink"/>
            <%
                if ("ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
            %>
            <h1><spring:message code="caseEditForm.product.edit.archiveWizard.title"
                                text="caseEditForm.product.edit.archiveWizard.title"/></h1>
            <%
            } else {
            %>
            <h1><spring:message code="caseEditForm.product.edit.title" text="caseEditForm.product.edit.title"/></h1>
            <span><spring:message code="caseEdit.form.error.legend" text="caseEdit.form.error.legend"/></span>

            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${caseProductFormBean.prompt}</strong></form:label>
            </p>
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
                    <td class="frm-lbl"><spring:message code="caseSearchForm.caseNo" text="caseSearchForm.caseNo"/></td>
                    <td class="frm-fld">
                        <strong>${caseProductFormBean.caseNo }</strong>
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
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseProductForm.programName"/>:</td>
                    <td class="frm-fld">${caseProductFormBean.programName}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEditForm.product.productId"
                                                        text="caseEditForm.product.productId"/></td>
                    <td class="frm-fld">${caseProductFormBean.productId}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.brandName"
                            text="caseEditForm.product.brandName"/></td>
                    <td class="frm-fld"><form:textarea path="product.brandName" id="mybrandName" type="text" row="1"
                                                       cols="70" maxlength="2000" onkeyup="limitAreaFieldText(this,2000);"/></td>


                </tr>
				<tr>
	                <td class="frm-lbl"><spring:message
	                        code="caseEditForm.product.notifierRef"
	                        text="caseEditForm.product.notifierRef"/></td>
	                <td class="frm-fld2" maxlength="1000"><form:input path="product.notifierRef"
	                                                                 maxlength="100" size="55"/></td>
	            </tr>
	            <tr>
					<td class="frm-lbl"><spring:message
	                        code="caseEditForm.product.productLicenseNumber"
	                        text="caseEditForm.product.productLicenseNumber"/></td>
	                <td class="frm-fld2" maxlength="1000"><form:input path="product.productLicenseNumber"
	                                                                  maxlength="20" size="20"/></td>
		
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.productRegulatoryIdType"
                            text="caseEditForm.product.productRegulatoryIdType"/></td>
                    <td class="frm-fld"><form:select
                            path="product.regulatoryIdType" style="width: 30em;" id="product_regulatoryIdType"
                            onchange="showOtherDetails(this);">
                        <option value=""></option>
                        <form:options items="${caseProductFormBean.productRegulatoryIdTypeMap}"/>
                    </form:select></td>

                </tr>


                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.productRegulatoryId"
                            text="caseEditForm.product.productRegulatoryId"/>
                    </td>


                    <td class="frm-fld2">
                        <%
                            // When in Archive Mode, the RegulatoryId button should be hidden and the RegulatoryId field should not be editable
                            if ("ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
                        %>
                        <form:input path="product.regulatoryId" type="text" size="50" maxlength="50"
                                    value="${caseProductFormBean.regulatoryCode}" readonly="true"/>
                        <%
                        } else {
                        %>

                        <c:choose>
                            <c:when test="${caseProductFormBean.regulatoryButtonEnabled}">
                                <form:input path="product.regulatoryId" id="product.regulatoryId" type="text" size="50"
                                            maxlength="50" value="${caseProductFormBean.regulatoryCode}"/>
                            </c:when>
                            <c:otherwise>
                                <form:input path="product.regulatoryId" type="text" size="50" maxlength="50"
                                            value="${caseProductFormBean.regulatoryCode}" readonly="true"/>
                            </c:otherwise>
                        </c:choose>
                        <% } %>

                    </td>

                </tr>


                <tr>
                    <td colspan="2" class="frm-lbl">
                        <div id="otherCoalitions1">
                            <table class="form-table">


                                <tr>
                                    <td class="frm-lbl"></td>
                                    <td class="alignLeft">
                                        <div class="button-container">
                                            <%
                                                // When in Archive Mode, the RegulatoryId button should be hidden and the RegulatoryId field should not be editable
                                                if (!"ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
                                            %>
                                            <c:choose>
                                                <c:when test="${caseProductFormBean.regulatoryButtonEnabled}">
                                                    <input type="submit" name="generateRegulatoryCodeEdit"
                                                           value="<spring:message code="caseEditForm.product.generateRegulatoryCode" text="caseEditForm.product.generateRegulatoryCode"/>"/>
                                                </c:when>
                                                <c:otherwise>
                                                    <input type="submit" name="generateRegulatoryCodeEdit"
                                                           value="<spring:message code="caseEditForm.product.generateRegulatoryCode" text="caseEditForm.product.generateRegulatoryCode"/>"
                                                           disabled='disabled' class='active'/>
                                                </c:otherwise>
                                            </c:choose>
                                            <%
                                                }
                                            %>
                                        </div>
                                    </td>
                                </tr>


                            </table>
                        </div>
                    </td>
                </tr>


                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.productStatusId"
                            text="caseEditForm.product.productStatusId"/></td>
                    <td class="frm-fld"><form:select path="product.statusId"
                            >
                        <option value=""></option>
                        <form:options items="${caseProductFormBean.productStatusIdMap}"/>
                    </form:select></td>

                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.modelNumber"
                            text="caseEditForm.product.modelNumber"/></td>
                    <td class="frm-fld2" maxlength="1000"><form:input path="product.modelNumber"
                                                                      maxlength="50" size="55"/></td>

                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.serialNumber"
                            text="caseEditForm.product.serialNumber"/></td>
                    <td class="frm-fld2" maxlength="1000"><form:input path="product.serialNumber"
                                                                      maxlength="45" size="55"/></td>

                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.dateCode"
                            text="caseEditForm.product.dateCode"/></td>
                    <td class="frm-fld2" maxlength="1000"><form:input path="product.dateCodes"
                                                                      maxlength="50" size="55"/></td>

                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.upc" text="caseEditForm.product.upc"/></td>
                    <td class="frm-fld2" maxlength="1000"><form:input path="product.upc"
                                                                      maxlength="60" size="60"/></td>

                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.batchNumber" text="caseEditForm.product.batchNumber"/></td>
                    <td class="frm-fld2" maxlength="1000"><form:input path="product.batchNumber"
                                                                      maxlength="45" size="55"/></td>

                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.certification"
                            text="caseEditForm.product.certification"/></td>
                    <td class="frm-fld2" maxlength="1000"><form:input path="product.certificationNumber"
                                                                      maxlength="50" size="60"/></td>

                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.originCountry"
                            text="caseEditForm.product.originCountry"/></td>
                    <td class="frm-fld2" maxlength="1000"><form:input path="product.originCountry"
                                                                      maxlength="20" size="60"/></td>

                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.containerSize"
                            text="caseEditForm.product.containerSize"/></td>
                    <td class="frm-fld2" maxlength="1000"><form:input path="product.containerSize"
                                                                      maxlength="100" size="60"/></td>

                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.description"
                            text="caseEditForm.product.description"/></td>

                    <td><form:textarea rows="20" cols="70" path="product.description" type="text"
                                       onkeyup="limitAreaFieldText(this,1500);"/></td>

                </tr>

               <%--Begin: For display in R8.0.0  --%>
              <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.reference.table.product"
                            text="caseEditForm.product.reference.table.product"/>
                    </td>
                    <td>
                        <input class="active" disabled="disabled" class="searchButton" type="submit" name="search"
                               value="<spring:message code="formButton.search" text="formButton.search"/>">
                    </td>

               </tr>
              <%--End: For display in R8.0.0  --%>

              <%-- Begin: Disable Archive wizard in R8.0.0
                <%
                    if ("ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
                %>
                <tr colspan="2">
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.reference.table.product"
                            text="caseEditForm.product.reference.table.product"/>
                    </td>


                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEditForm.product.referenceLink"
                                        text="caseEditForm.product.referenceLink"/></td>
                    <td class="frm-lbl3">


                        <c:if test="${caseProductFormBean.product.referenceLink!=null && caseProductFormBean.product.referenceLink != 0}">
                            ${caseProductFormBean.product.referenceLink}&nbsp;
                            <a href="<%= request.getContextPath()%>/app/caseedit_caseproductreference.htm?caseId=${caseProductFormBean.id}&programId=${caseProductFormBean.programId}&caseNo=${caseProductFormBean.caseNo}&productReferenceId=${caseProductFormBean.product.referenceLink}&productId=${caseProductFormBean.productId}&mode=${caseProductFormBean.mergeMode}&programId=${caseProductFormBean.programId}&programName=${caseProductFormBean.programName}&action=view"><spring:message
                                    code="formButton.view" text="formButton.view"/></a>
                            | <a
                                href="<%= request.getContextPath()%>/app/merge_product.htm?caseId=${caseProductFormBean.id}&caseNo=${caseProductFormBean.caseNo}&referenceId=${caseProductFormBean.product.referenceLink}&productId=${caseProductFormBean.productId}&mode=${caseProductFormBean.mergeMode}&programId=${caseProductFormBean.programId}&programName=${caseProductFormBean.programName}&action=link"><spring:message
                                code="formButton.select" text="formButton.select"/></a>
                        </c:if>
                        <c:if test="${caseProductFormBean.product.referenceLink==null || caseProductFormBean.product.referenceLink == 0}">
                            <spring:message code="formButton.view" text="formButton.view"/>
                            | <spring:message code="formButton.select" text="formButton.select"/>
                        </c:if>

                    </td>
                </tr>
                <%
                } else {
                %>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.reference.table.product"
                            text="caseEditForm.product.reference.table.product"/>
                    </td>
                    <td>
                        <input class="searchButton" type="submit" name="search"
                               value="<spring:message code="formButton.search" text="formButton.search"/>">
                    </td>

                </tr>

                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEditForm.product.referenceLink"
                                        text="caseEditForm.product.referenceLink"/></td>
                    <td class="frm-lbl3">


                        <c:if test="${caseProductFormBean.product.referenceLink!=null && caseProductFormBean.product.referenceLink != 0}">
                            ${caseProductFormBean.product.referenceLink}&nbsp;

                            <a href="<%= request.getContextPath()%>/app/caseedit_caseproductreference.htm?caseId=${caseProductFormBean.id}&caseNo=${caseProductFormBean.caseNo}&productReferenceId=${caseProductFormBean.product.referenceLink}&productId=${caseProductFormBean.productId}&mode=${caseProductFormBean.mergeMode}&action=view"><spring:message
                                    code="formButton.view" text="formButton.view"/></a>
                            | <a
                                href="<%= request.getContextPath()%>/app/merge_product.htm?caseId=${caseProductFormBean.id}&caseNo=${caseProductFormBean.caseNo}&referenceId=${caseProductFormBean.product.referenceLink}&productId=${caseProductFormBean.productId}&mode=${caseProductFormBean.mergeMode}&action=link"><spring:message
                                code="formButton.select" text="formButton.select"/></a>
                            | <a
                                href="<%= request.getContextPath()%>/app/caseedit_caseproductreference.htm?caseId=${caseProductFormBean.id}&caseNo=${caseProductFormBean.caseNo}&productReferenceId=${caseProductFormBean.product.referenceLink}&productId=${caseProductFormBean.productId}&action=remove"><spring:message
                                code="formButton.remove" text="formButton.remove"/></a>
                        </c:if>
                        <c:if test="${caseProductFormBean.product.referenceLink==null || caseProductFormBean.product.referenceLink == 0}">
                            <spring:message code="formButton.view" text="formButton.view"/>
                            | <spring:message code="formButton.select" text="formButton.select"/>
                            | <spring:message code="formButton.remove" text="formButton.remove"/>

                        </c:if>

                    </td>
                </tr>
                <%
                    }
                %>
  --%>          
            </table>

            <br/>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>

                    </tr>
                    <tr>

                        <td>

                            <input type="hidden" name="id" id="id" value="${caseProductFormBean.id}">
                            <input type="hidden" name="caseId" id="caseId" value="${caseProductFormBean.caseId}">
                            <input type="hidden" name="productId" id="productId"
                                   value="${caseProductFormBean.productId}">
                            <input type="hidden" name="caseNo" id="caseNo" value="${caseProductFormBean.caseNo}">
                            <input type="hidden" name="mode" id="mode" value="${caseProductFormBean.mergeMode}">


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
                            <input type="submit" name="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="save"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>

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
<script type="text/javascript">
    var mybranNameTemp = document.getElementById("mybrandName");
    // for IE
    mybranNameTemp.onpaste = function(e){
	  event.returnValue=false;
	  if((mybranNameTemp.value.length + window.clipboardData.getData("Text").length) > 2000) {
		  mybranNameTemp.value = mybranNameTemp.value + window.clipboardData.getData("Text").substring(0, 2000 - mybranNameTemp.value.length);
	        return false;
	  }
	    event.returnValue=true;
      
    }
    // for Chrome
    document.addEventListener('paste', function (evt) {
	if((mybranNameTemp.value.length + evt.clipboardData.getData("Text").length) > 2000) {
		mybranNameTemp.value = mybranNameTemp.value + evt.clipboardData.getData("Text").substring(0, 2000 - mybranNameTemp.value.length);
    }
	else{
		mybranNameTemp.value = mybranNameTemp.value + evt.clipboardData.getData("Text");
	}
	});
	
    function validate() {
        return true;
    }
    function setFocus() {
        $("#mybrandName").focus();
    }


    function showOtherDetails(element) {

        if (element.value == 52287) {
            if (document.getElementById) {
                document.getElementById('otherCoalitions1').style.display = 'block';

            }
        } else {
            if (document.getElementById) {
                document.getElementById('otherCoalitions1').style.display = 'none';

            }

        }
    }
    
    showOtherDetails(document.getElementById("product_regulatoryIdType"));
    $(document).ready(function () {

    var src = "${caseProductFormBean.caseId}";
    case_tombstone_toggle(src, "${contextPath}");

    });

</script>
