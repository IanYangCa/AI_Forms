<%@include file="includes/header.jsp" %>
<script type="text/javascript" src="<%=request.getContextPath() %>/resources/js/textAreaCheck.js"></script>

<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_CaseProductEditForm">
        <h1><spring:message code="caseEditForm.product.add.title" text="caseEditForm.product.add.title"/></h1>
        <form:form action="${contextPath}/app/caseedit_caseproduct.htm"
                   modelAttribute="caseProductFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   commandName="caseProductFormBean"
                   onsubmit="return validate();">

            <span><spring:message code="caseEdit.form.error.legend" text="caseEdit.form.error.legend"/></span>
            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${caseProductFormBean.prompt}</strong></form:label>
            </p>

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
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.brandName"
                            text="caseEditForm.product.brandName"/></td>
                    <td class="frm-fld"><form:textarea path="product.brandName" id="productbrandName" type="text"
                                                       row="1" cols="70" maxlength="2000" onkeyup="limitAreaFieldText(this,2000);"/></td>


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
                            text="caseEditForm.product.productRegulatoryId"/></td>


                    <td class="frm-fld2">

                        <c:choose>
                            <c:when test="${caseProductFormBean.regulatoryButtonEnabled}">
                                <form:input path="product.regulatoryId" type="text" size="50" maxlength="50"
                                            value="${caseProductFormBean.regulatoryCode}"/>
                            </c:when>
                            <c:otherwise>
                                <form:input path="product.regulatoryId" type="text" size="50" maxlength="50"
                                            value="${caseProductFormBean.regulatoryCode}" readonly="true"/>
                            </c:otherwise>
                        </c:choose>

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

                                            <c:choose>
                                                <c:when test="${caseProductFormBean.regulatoryButtonEnabled}">
                                                    <input type="submit" name="generateRegulatoryCodeAdd"
                                                           value="<spring:message code="caseEditForm.product.generateRegulatoryCode" text="caseEditForm.product.generateRegulatoryCode"/>"/>
                                                </c:when>
                                                <c:otherwise>
                                                    <input type="submit" name="generateRegulatoryCodeAdd"
                                                           value="<spring:message code="caseEditForm.product.generateRegulatoryCode" text="caseEditForm.product.generateRegulatoryCode"/>"
                                                           disabled='disabled' class='active'/>
                                                </c:otherwise>
                                            </c:choose>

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
                                                                      maxlength="50" size="55"/></td>

                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.originCountry"
                            text="caseEditForm.product.originCountry"/></td>
                    <td class="frm-fld2" maxlength="1000"><form:input path="product.originCountry"
                                                                      maxlength="20" size="55"/></td>

                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.product.containerSize"
                            text="caseEditForm.product.containerSize"/></td>
                    <td class="frm-fld2" maxlength="1000"><form:input path="product.containerSize"
                                                                      maxlength="100" size="55"/></td>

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
                
                              
                <%-- Start: Disable Archive Wizard in R8.0.0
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

            End: Disable Archive Wizard in R8.0.0 --%>
            </table>


            <br/>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td align="center">
                            <span class="caseEditPrompt"><spring:message code="caseEdit.form.prompt.add.product"
                                                                         text="caseEdit.form.prompt.add.product"/></span>
                            <br/><br/>
                        </td>
                    </tr>
                    <tr>

                        <td>

                            <input type="hidden" name="caseId" id="caseId" value="${caseProductFormBean.caseId}">
                            <input type="hidden" name="caseNo" id="caseNo" value="${caseProductFormBean.caseNo}">
                            <input type="hidden" name="action" id="action" value="addEdit">

                            <input type="submit" name="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="add"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>

                        </td>
                    </tr>
                </table>
            </div>
        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>


<script type="text/javascript">
    var mybranNameTemp = document.getElementById("productbrandName");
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
        $("#productbrandName").focus();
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