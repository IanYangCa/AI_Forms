<%@ page import="hc.radar.domain.online.products.Product" %>
<%@ page import="hc.radar.app.util.CaseProductHelper" %>
<%@ page import="hc.radar.app.controller.CaseViewFormBean" %>
<%@ page import="java.util.List" %>
<%@ page import="java.util.ArrayList" %>


<table class="form-table">
    <c:if test="${empty caseViewFormBean.productId}">
        <spring:message code="displayTag.basic.msg.empty_list_row" text="displayTag.basic.msg.empty_list_row"/>
    </c:if>
    <tr>
        <td>
            <c:if test="${ ! empty caseViewFormBean.productId}">
            <c:if test="${not empty caseViewFormBean.productLockedBy}">
    <tr>
        <td colspan="4">
            <div class="deepyellowBG">
                <spring:message code="caseViewForm.caseLockedBy"/> &nbsp;${caseViewFormBean.productLockedBy}
            </div>
            <c:if test="${isSuperUser}">
                <a href="${pageContext.request.contextPath }/app/caseview.htm?id=${caseViewFormBean.id}&productId=${caseViewFormBean.productId}&action=unlockProduct">
                    <spring:message code="caseViewForm.unlockCase"/>
                </a>
            </c:if>
        </td>
    </tr>
    </c:if>


    <tr>
        <td class="frm-lbl"><spring:message
                code="caseEditForm.product.brandName"
                text="caseEditForm.product.brandName"/></td>
        <td class="frm-fld2" maxlength="255" tabindex="31">
            <span style="display:block;width:500px;word-wrap:break-word;" <%=matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_BRAND_NAME) == null ? "" : matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_BRAND_NAME).toString()%>>${fn:escapeXml(caseViewFormBean.product.brandName)}</span>
        </td>
    </tr>

    <tr>
        <td class="frm-lbl"><spring:message
                code="caseEditForm.product.notifierRef"
                text="caseEditForm.product.notifierRef"/></td>
        <td class="frm-fld2" maxlength="1000" tabindex="31">
            <span <%=matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_NOTIFIERS_REFERENCE) == null ? "" : matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_NOTIFIERS_REFERENCE).toString()%>>${fn:escapeXml(caseViewFormBean.product.notifierRef)}</span>
        </td>

    </tr>
    <tr>
        <td class="frm-lbl"><spring:message
                code="caseEditForm.product.productLicenseNumber"
                text="caseEditForm.product.productLicenseNumber"/></td>
        <td class="frm-fld2" maxlength="1000" tabindex="31">
            <span <%=matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_LICENSE_NUMBER) == null ? "" : matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_LICENSE_NUMBER).toString()%>>${fn:escapeXml(caseViewFormBean.product.productLicenseNumber)}</span>
        </td>

    </tr>
    <tr>
        <td class="frm-lbl"><spring:message
                code="caseEditForm.product.productRegulatoryIdType"
                text="caseEditForm.product.productRegulatoryIdType"/></td>
        <td class="frm-fld2" maxlength="255" tabindex="31">
            <span <%=matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_REGULATORY_TYPE_ID) == null ? "" : matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_REGULATORY_TYPE_ID).toString()%>>${fn:escapeXml(caseViewFormBean.product.regulatoryIdTypeString)}</span>
        </td>


    </tr>
    <tr>
        <td class="frm-lbl"><spring:message
                code="caseEditForm.product.productRegulatoryId"
                text="caseEditForm.product.productRegulatoryId"/></td>
        <td class="frm-fld2" maxlength="1000" tabindex="31">
            <span <%=matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_REGULATORY_ID) == null ? "" : matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_REGULATORY_ID).toString()%>>${fn:escapeXml(caseViewFormBean.product.regulatoryId)}</span>
        </td>

    </tr>
    <tr>
        <td class="frm-lbl"><spring:message
                code="caseEditForm.product.productStatusId"
                text="caseEditForm.product.productStatusId"/></td>
        <td class="frm-fld2" maxlength="255" tabindex="31">
            <span <%=matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_STATUS_TYPE_ID) == null ? "" : matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_STATUS_TYPE_ID).toString()%>>${fn:escapeXml(caseViewFormBean.product.statusIdString)}</span>
        </td>


    </tr>
    <tr>
        <td class="frm-lbl"><spring:message
                code="caseEditForm.product.modelNumber"
                text="caseEditForm.product.modelNumber"/></td>
        <td class="frm-fld2" maxlength="1000" tabindex="32">
            <span <%=matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_MODEL_NUMBER) == null ? "" : matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_MODEL_NUMBER).toString()%>>${fn:escapeXml(caseViewFormBean.product.modelNumber)}</span>
        </td>

    </tr>
    <tr>
        <td class="frm-lbl"><spring:message
                code="caseEditForm.product.serialNumber"
                text="caseEditForm.product.serialNumber"/></td>
        <td class="frm-fld2" maxlength="1000" tabindex="33">
            <span <%=matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_SERIAL_NUMBER) == null ? "" : matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_SERIAL_NUMBER).toString()%>>${fn:escapeXml(caseViewFormBean.product.serialNumber)}</span>
        </td>

    </tr>
    <tr>
        <td class="frm-lbl"><spring:message
                code="caseEditForm.product.dateCode"
                text="caseEditForm.product.dateCode"/></td>
        <td class="frm-fld2" maxlength="1000" tabindex="34">
            <span <%=matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_DATE_CODES) == null ? "" : matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_DATE_CODES).toString()%>>${fn:escapeXml(caseViewFormBean.product.dateCodes)}</span>
        </td>

    </tr>
    <tr>
        <td class="frm-lbl"><spring:message
                code="caseEditForm.product.upc" text="caseEditForm.product.upc"/></td>
        <td class="frm-fld2" maxlength="1000" tabindex="35">
            <span <%=matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_BAR_CODE) == null ? "" : matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_BAR_CODE).toString()%>>${fn:escapeXml(caseViewFormBean.product.upc)}</span>
        </td>

    </tr>
    <tr>
        <td class="frm-lbl"><spring:message
                code="caseEditForm.product.batchNumber" text="caseEditForm.product.batchNumber"/></td>
        <td class="frm-fld2" maxlength="1000" tabindex="35">
            <span <%=matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_BATCH_NUMBER) == null ? "" : matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_BATCH_NUMBER).toString()%>>${fn:escapeXml(caseViewFormBean.product.batchNumber)}</span>
        </td>

    </tr>
    <tr>
        <td class="frm-lbl"><spring:message
                code="caseEditForm.product.certification"
                text="caseEditForm.product.certification"/></td>
        <td class="frm-fld2" maxlength="1000" tabindex="36">
            <span <%=matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_CERTIFICATION) == null ? "" : matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_CERTIFICATION).toString()%>>${fn:escapeXml(caseViewFormBean.product.certificationNumber)}</span>
        </td>

    </tr>
    <tr>
        <td class="frm-lbl"><spring:message
                code="caseEditForm.product.originCountry"
                text="caseEditForm.product.originCountry"/></td>
        <td class="frm-fld2" maxlength="1000" tabindex="37">
            <span <%=matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_ORIGIN_COUNTRY) == null ? "" : matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_ORIGIN_COUNTRY).toString()%>>${fn:escapeXml(caseViewFormBean.product.originCountry)}</span>
        </td>

    </tr>
    <tr>
        <td class="frm-lbl"><spring:message
                code="caseEditForm.product.containerSize"
                text="caseEditForm.product.containerSize"/></td>
        <td class="frm-fld2" maxlength="1000" tabindex="38">
            <span <%=matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_CONTAINER_SIZE) == null ? "" : matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_CONTAINER_SIZE).toString()%>>${fn:escapeXml(caseViewFormBean.product.containerSize)}</span>
        </td>

    </tr>
    <tr>
        <td class="frm-lbl"><spring:message
                code="caseEditForm.product.description"
                text="caseEditForm.product.description"/></td>
        <td class="frm-fld2" maxlength="1000" tabindex="39">
        	<!--  
            <span <%=matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_DESCRIPTION) == null ? "" : matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_DESCRIPTION).toString()%>>${fn:escapeXml(caseViewFormBean.product.description)}</span>
            -->
            <span style="white-space:pre" <%=matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_DESCRIPTION) == null ? "" : matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_DESCRIPTION).toString()%>>${fn:escapeXml(caseViewFormBean.productDescription)}</span>
        </td>

    </tr>

    <tr>
        <td class="frm-lbl"><spring:message
                code="caseEditForm.product.reference"
                text="caseEditForm.product.reference"/></td>
                <td class="grey">
                <spring:message code="formButton.view" text="formButton.view" />
                </td>
                <%-- 

        <td>
            <c:if test="${caseViewFormBean.product.referenceLink!=null && caseViewFormBean.product.referenceLink != 0}">

                <span <%=matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_REFERENCE_ID) == null ? "" : matchedFieldHighlight.get(CaseSearchUIConstants.PRODUCT_REFERENCE_ID).toString()%>>${fn:escapeXml(caseViewFormBean.product.referenceLink)}</span>&nbsp;

                <a href="<%= request.getContextPath()%>/app/caseedit_caseproductreference.htm?caseId=${caseViewFormBean.id}&caseNo=${caseViewFormBean.caseNo}&productReferenceId=${caseViewFormBean.product.referenceLink}&productId=${caseViewFormBean.productId}&action=view&pageView=viewRefPage"><spring:message
                        code="formButton.view" text="formButton.view"/></a>
            </c:if>
            <c:if test="${caseViewFormBean.product.referenceLink==null || caseViewFormBean.product.referenceLink == 0}">
                <spring:message code="formButton.view" text="formButton.view"/></a>


            </c:if>
        </td>
--%>
    </tr>
    </c:if>
    </td>
    <td>&nbsp;</td>
    </tr>
    <tr>
        <td colspan="3">&nbsp;</td>
        <td>
            <table class="form-table">
                <tr>

                    <td class="alignRight">
                        <div class="button-container">
                            <%String actionValue = ""; %>
                            <c:choose>
                                <c:when test="${caseViewFormBean.productId==null || caseViewFormBean.productId==''}">
                                    <% actionValue = "addEdit"; %>
                                </c:when>
                                <c:otherwise>
                                    <% actionValue = "edit";%>
                                </c:otherwise>
                            </c:choose>

                            <form action="<%=request.getContextPath()%>/app/caseedit_caseproduct.htm?action=<%=actionValue%>"
                                  method="post">
                                <c:choose>
                                    <c:when test="${caseViewFormBean.productId==null || caseViewFormBean.productId==''}">
                                        <input type="submit" name="addEdit" style="width: auto; overflow: visible;"
                                               class="active"
                                               value="<spring:message code="formButton.add" text="formButton.add" />" ${disabled}/>
                                        <input type="submit" name="edit" style="width: 100px;text-align: center;" class="active"
                                               disabled="disabled"
                                               value="<spring:message code="formButton.edit" text="formButton.edit" />"  ${disabled}/>
                                        <input type="submit" name="deleteConfirmed" style="width: 100px;text-align: center;" class="active"
                                               disabled="disabled"
                                               value="<spring:message code="formButton.delete" text="formButton.delete" />"  ${disabled}/>
                                    </c:when>

                                    <c:when test="${!empty caseViewFormBean.productLockedBy}">
                                        <input type="submit" name="addEdit" style="width: auto; overflow: visible;"
                                               class="active" disabled="disabled"
                                               value="<spring:message code="formButton.add" text="formButton.add" />" ${productdisabled} />
                                        <input type="submit" name="edit" style="width: 100px;text-align: center;" class="active"
                                               disabled="disabled"
                                               value="<spring:message code="formButton.edit" text="formButton.edit" />"  ${productdisabled} />
                                        <input type="submit" name="deleteConfirmed" style="width: 100px;text-align: center;" class="active"
                                               disabled="disabled"
                                               value="<spring:message code="formButton.delete" text="formButton.delete" />"  ${productdisabled}/>
                                    </c:when>

                                    <c:when test="${caseViewFormBean.productId!=null && caseViewFormBean.productId!='' && caseViewFormBean.productNotesSize!=0}">
                                        <input type="submit" name="addEdit" style="width: auto; overflow: visible;"
                                               class="active" disabled="disabled"
                                               value="<spring:message code="formButton.add" text="formButton.add" />" ${disabled}/>
                                        <input type="submit" name="edit" style="width: 100px;text-align: center;"
                                               value="<spring:message code="formButton.edit" text="formButton.edit" />"  ${disabled}/>
                                        <input type="submit" name="deleteConfirmed" style="width: 100px;text-align: center;" class="active"
                                               disabled="disabled"
                                               value="<spring:message code="formButton.delete" text="formButton.delete" />"  ${disabled}/>
                                    </c:when>
                                    <c:when test="${caseViewFormBean.productId!=null && caseViewFormBean.productId!='' && caseViewFormBean.productCategoriesSize!=0}">
                                        <input type="submit" name="addEdit" style="width: auto; overflow: visible;"
                                               class="active" disabled="disabled"
                                               value="<spring:message code="formButton.add" text="formButton.add" />" ${disabled}/>
                                        <input type="submit" name="edit" style="width: 100px;text-align: center;"
                                               value="<spring:message code="formButton.edit" text="formButton.edit" />"  ${disabled}/>
                                        <input type="submit" name="deleteConfirmed" style="width: 100px;text-align: center;" class="active"
                                               disabled="disabled"
                                               value="<spring:message code="formButton.delete" text="formButton.delete" />"  ${disabled}/>
                                    </c:when>

                                    <c:when test="${caseViewFormBean.productId!=null && caseViewFormBean.productId!='' && caseViewFormBean.productOtherNamesSize!=0}">
                                        <input type="submit" name="addEdit" style="width: auto; overflow: visible;"
                                               class="active" disabled="disabled"
                                               value="<spring:message code="formButton.add" text="formButton.add" />" ${disabled}/>
                                        <input type="submit" name="edit" style="width: 100px;text-align: center;"
                                               value="<spring:message code="formButton.edit" text="formButton.edit" />"  ${disabled}/>
                                        <input type="submit" name="deleteConfirmed" style="width: 100px;text-align: center;" class="active"
                                               disabled="disabled"
                                               value="<spring:message code="formButton.delete" text="formButton.delete" />"  ${disabled}/>
                                    </c:when>

                                    <c:when test="${caseViewFormBean.productId!=null && caseViewFormBean.productId!='' && (caseViewFormBean.productSpecificationSize!=0 || ! empty caseViewFormBean.popListBean)}">
                                        <input type="submit" name="addEdit" style="width: auto; overflow: visible;"
                                               class="active" disabled="disabled"
                                               value="<spring:message code="formButton.add" text="formButton.add" />"/>
                                        <input type="submit" name="edit" style="width: 100px;text-align: center;"
                                               value="<spring:message code="formButton.edit" text="formButton.edit" />"  ${disabled}/>
                                        <input type="submit" name="deleteConfirmed" style="width: 100px;text-align: center;" class="active"
                                               disabled="disabled"
                                               value="<spring:message code="formButton.delete" text="formButton.delete" />"/>
                                    </c:when>

                                    <c:otherwise>
                                        <input type="submit" name="addEdit" style="width: auto; overflow: visible;"
                                               class="active" disabled="disabled"
                                               value="<spring:message code="formButton.add" text="formButton.add" />" ${disabled}/>
                                        <input type="submit" name="edit" style="width: 100px;text-align: center;" class="active"
                                               value="<spring:message code="formButton.edit" text="formButton.edit" />" ${disabled}/>
                                        <input type="submit" name="deleteConfirmed" style="width: 100px;text-align: center;" class="active"
                                               value="<spring:message code="formButton.delete" text="formButton.delete" />"  ${disabled}/>
                                    </c:otherwise>

                                </c:choose>
                                <input type="hidden" name="id" id="id" value="${caseViewFormBean.id}">
                                <input type="hidden" name="caseNo" id="caseNo" value="${caseViewFormBean.caseNo}">
                                <input type="hidden" name="productId" id="productId"
                                       value="${caseViewFormBean.productId}">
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
