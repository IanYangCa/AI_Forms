<%@include file="includes/header.jsp" %>
<%@include file="archiveWizard_SubstanceIndexDisplay.jsp" %>


<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="weightedSearch_SubstanceForm.jsp">

        <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
        %>
        <h1><spring:message code="weightedSearch_SubstanceForm_archiveMode.header"
                            text="weightedSearch_SubstanceForm_archiveMode.header"/></h1>
        <%
        } else {
        %>
        <h1><spring:message code="weightedSearch_SubstanceForm.header" text="weightedSearch_SubstanceForm.header"/></h1>
        <%
            }
        %>


        <form:form action="${contextPath}/app/weightedsearch_substance.htm"
                   modelAttribute="weightedSearch_SubstanceFormBean"
                   name="frm"
                   method="post"
                   onsubmit="return validate();">

            <form:errors path="*" cssClass="formError" htmlEscape="false"/>

            <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
            %>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseSubstanceForm.prompt.archivingText"
                                                         text="archiveWizard_CaseSubstanceForm.prompt.archivingText"/></span>
            <span class="caseEditPrompt"><%=substanceIndex%> </span>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseSubstanceForm.prompt.of"
                                                         text="archiveWizard_CaseSubstanceForm.prompt.of"/></span>
            <span class="caseEditPrompt"><%=substanceListSize%> </span>
            <%} %>

            <form:hidden path="referenceLink"/>
            <table class="form-table">
                <tr>
                    <td class="frm-lbl">&nbsp;</td>
                    <td width="40%">&nbsp;</td>
                    <td width="40%">
                        <spring:message code="weightedSearch_SubstanceForm.subtitle.weight"
                                        text="weightedSearch_SubstanceForm.subtitle.weight"/>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="weightedSearch_SubstanceForm.programName"/>:</td>
                    <td class="frm-fld">${weightedSearch_SubstanceFormBean.programName}</td>
                </tr>


                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_SubstanceForm.regulatoryType"
                                        text="weightedSearch_SubstanceForm.regulatoryType"/>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="regulatoryType" id="regulatoryType" maxlength="60" style="width: 30em;">
                            <form:options items="${weightedSearch_SubstanceFormBean.regulatoryTypeMap}"/>
                        </form:select>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="regulatoryTypeWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_SubstanceFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_SubstanceForm.regulatoryId"
                                        text="weightedSearch_SubstanceForm.regulatoryId"/>
                    </td>
                    <td class="frm-fld3"><form:input path="regulatoryId"/></td>
                    <td class="frm-fld3">
                        <form:select path="regulatoryIdWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_SubstanceFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_SubstanceForm.regulatoryStatus"
                                        text="weightedSearch_SubstanceForm.regulatoryStatus"/>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="status" tabindex="5" maxlength="60" style="width: 30em;">
                            <form:options items="${weightedSearch_SubstanceFormBean.statusMap}"/>
                        </form:select>
                    </td>
                    <td class="frm-fld3">
                        <form:select path="statusWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_SubstanceFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl">
                        <spring:message code="weightedSearch_SubstanceForm.substanceName"
                                        text="weightedSearch_SubstanceForm.substanceName"/>
                    </td>
                    <td class="frm-fld">
                        <form:textarea path="name" type="text" row="1" cols="70"
                                       onkeyup="limitAreaFieldText(this,100);"/></td>
                    <td class="frm-fld3">
                        <form:select path="nameWeight" style="width: 5em;">
                            <option value=""></option>
                            <form:options items="${weightedSearch_SubstanceFormBean.weightFactors}"/>
                        </form:select>
                    </td>
                </tr>
                    <%--
                              <tr>
                           <td class="frm-lbl">
                           <spring:message code="weightedSearch_SubstanceForm.statusEn" text="weightedSearch_SubstanceForm.statusEn"/>
                           </td>
                           <td class="frm-fld3"><form:input path="substance.searchStatusEn" /></td>
                           <td class="frm-fld3">
                               <form:select path="searchStatusEnWeight" style="width: 5em;">
                                   <option value=""></option>
                                   <form:options items="${weightedSearch_SubstanceFormBean.weightFactors}"/>
                               </form:select>
                           </td>
                           </tr>

                 -->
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
                                   value="${weightedSearch_SubstanceFormBean.caseId}">
                            <input type="hidden" name="subjectId" id="subjectId"
                                   value="${weightedSearch_SubstanceFormBean.getSubstance().getId()}">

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
        $("#regulatoryType").focus();
    }
</script>