<%@ page import="java.util.HashMap" %>
<%@ page import="hc.radar.app.controller.CaseArchiveWizardFormBean" %>

<%@include file="includes/header.jsp" %>

<% String mergeMode;
    String contactIndex = "";
    String contactListSize = "";

    mergeMode = (String) request.getAttribute("mode");
    if (mergeMode == null) {
        mergeMode = "";
    }

    if (mergeMode == "ARCHIVE_WIZARD") {
        contactIndex = ((Integer) request.getAttribute("contactIndex")).toString();
        if (contactIndex == null) {
            contactIndex = "";
        }

        contactListSize = ((Integer) request.getAttribute("contactListSize")).toString();
        if (contactListSize == null) {
            contactListSize = "";
        }
    }
%>

<script type="text/javascript">
    function pleaseWait() {
        // Display wait message to user.

        $("#waitMessage").show();

        return true;
    }
    function setFocus() {
        $("#cancel").focus();
    }
</script>

<div class="content">

    <c:set var="contextPath">
            <%= request.getContextPath()%>
    </c:set>


    <div id="caseArchiveWizardFormBean">

        <h1><spring:message code="archiveWizard_ConfirmationForm.title"
                            text="archiveWizard_ConfirmationForm.title"/></h1>
        <span class="error" id="waitMessage" style="display: none;"><spring:message
                code="caseSummaryReport.waitMessage"/></span>

        <% CaseArchiveWizardFormBean caseArchiveWizardFormBean = (CaseArchiveWizardFormBean) request.getSession().getAttribute("caseArchiveWizardFormBean");
        %>

        <div class="button-container alignCenter">
            <table width="100%">
                <tr>
                    <td align="center">
                        <spring:message code="caseSearchForm.caseNo" text="caseSearchForm.caseNo"/>
                        ${caseArchiveWizardFormBean.caseNo }
                        <br>
                        <spring:message code="caseEdit_CaseProductForm.programName"/>:
                        ${caseArchiveWizardFormBean.programName}
                        <br> <br>

                            <% if ((caseArchiveWizardFormBean.getArchiveType()).compareTo(1L)== 0)
	         { 
	         %>
                        <strong><spring:message code="caseEdit.form.prompt.archiveWizardComplete1_product"
                                                text="caseEdit.form.prompt.archiveWizardComplete1_product"/></strong>
                            <%
	         }
     		 else
     		 {
	         %>
                        <strong><spring:message code="caseEdit.form.prompt.archiveWizardComplete1_substance"
                                                text="caseEdit.form.prompt.archiveWizardComplete1_substance"/></strong>
                            <%
	         }
     		 %>

                            <% if ((caseArchiveWizardFormBean.getSubjectId()).compareTo(1L)== 0)
	         {
	         %>
                        <table align="left">
                            <tr>
                                <td colspan=3>
                                    <strong><spring:message code="archiveWizardComplete.SubjectProduct.archived.label"
                                                            text="archiveWizardComplete.SubjectProduct.archived.label"/></strong>
                                </td>
                            </tr>

                            <tr>
                                <td width=15px></td>
                                <td>
                                    <spring:message code="archiveWizardComplete.product.archived.label"
                                                    text="archiveWizardComplete.product.archived.label"/>
                                </td>
                            </tr>

                            <tr>
                                <td width=15px></td>
                                <td width=15px></td>
                                <td>
                                    <spring:message code="archiveWizardComplete.numProduct.archived.label"
                                                    text="archiveWizardComplete.numProduct.archived.label"/>
                                </td>
                                <td>
                                    ${caseArchiveWizardFormBean.productsArchivedSize} </br>
                                </td>
                            </tr>

                            <tr>
                                <td width=15px></td>
                                <td width=15px></td>
                                <td>
                                    <spring:message code="archiveWizardComplete.numProduct.skipped.label"
                                                    text="archiveWizardComplete.numProduct.skipped.label"/>
                                </td>
                                <td>
                                    ${(caseArchiveWizardFormBean.productListSize)-(caseArchiveWizardFormBean.productsArchivedSize)}</br>
                                </td>
                            </tr>

                            <tr>
                                <td width=15px></td>
                                <td width=15px></td>
                                <td>
                                    <spring:message code="archiveWizardComplete.numProductSpecification.archived.label"
                                                    text="archiveWizardComplete.numProductSpecification.archived.label"/>
                                </td>
                                <td>
                                    ${caseArchiveWizardFormBean.productSpecificationsArchivedSize}</br>
                                </td>
                            </tr>

                            <tr>
                                <td width=15px></td>
                                <td width=15px></td>
                                <td>
                                    <spring:message code="archiveWizardComplete.numProductNotes.archived.label"
                                                    text="archiveWizardComplete.numProductNotes.archived.label"/>
                                </td>
                                <td>
                                    ${caseArchiveWizardFormBean.productNotesArchivedSize}</br>
                                </td>
                            </tr>

                            <tr>
                                <td width=15px></td>
                                <td width=15px></td>
                                <td>
                                    <spring:message code="archiveWizardComplete.numProductCategories.archived.label"
                                                    text="archiveWizardComplete.numProductCategories.archived.label"/>
                                </td>
                                <td>
                                    ${caseArchiveWizardFormBean.productCategoriesArchivedSize}</br>
                                </td>
                            </tr>

                            <tr>
                                <td width=15px></td>
                                <td width=15px></td>
                                <td>
                                    <spring:message code="archiveWizardComplete.numProductOtherName.archived.label"
                                                    text="archiveWizardComplete.numProductOtherName.archived.label"/>
                                </td>
                                <td>
                                    ${caseArchiveWizardFormBean.productOtherNamesArchivedSize}</br>
                                </td>
                            </tr>
                           

                            <% if ((caseArchiveWizardFormBean.getProductsArchivedSize()) != 0) {
                            %>
                            <tr>
                                <td width=15px></td>
                                <td width=15px></td>
                                <td>
                                    <spring:message code="archiveWizardComplete.numProductOtherName.skipped.label"
                                                    text="archiveWizardComplete.numProductOtherName.skipped.label"/>
                                </td>
                                <td>
                                        <%= caseArchiveWizardFormBean.getProductOthernameListSize()-caseArchiveWizardFormBean.getProductOtherNamesArchivedSize() %></br>
                                </td>
                            </tr>
                             <%
                                }
                            %>
                            <tr>
                                <td width=15px></td>
                                <td width=15px></td>
                                <td>
                                    <spring:message code="archiveWizardComplete.numProductPeriodPermission.archived.label"
                                                    text="archiveWizardComplete.numProductPeriodPermission.archived.label"/>
                                </td>
                                <td>
                                    ${caseArchiveWizardFormBean.productPeriodPermissionArchivedSize}</br>
                                </td>
                            </tr>
                            <% 
                             if ((caseArchiveWizardFormBean.getProductsArchivedSize()) != 0) {
                            %>
                            <tr>
                                <td width=15px></td>
                                <td width=15px></td>
                                <td>
                                    <spring:message code="archiveWizardComplete.numProductPeriodPermission.skipped.label"
                                                    text="archiveWizardComplete.numProductPeriodPermission.skipped.label"/>
                                </td>
                                <td>
                                        <%= caseArchiveWizardFormBean.getProductPeriodPermissionListSize()-caseArchiveWizardFormBean.getProductPeriodPermissionArchivedSize() %></br>
                                </td>
                            </tr>
                            <%
                                }
                            } else if ((caseArchiveWizardFormBean.getSubjectId()).compareTo(2L) == 0) {
                            %>
                            <table align="left">
                                <tr>
                                    <td colspan=3>
                                        <strong><spring:message
                                                code="archiveWizardComplete.SubjectSubstance.archived.label"
                                                text="archiveWizardComplete.SubjectSubstance.archived.label"/></strong>
                                    </td>
                                </tr>

                                <tr>
                                    <td width=15px></td>
                                    <td>
                                        <spring:message code="archiveWizardComplete.substance.archived.label"
                                                        text="archiveWizardComplete.substance.archived.label"/>
                                    </td>
                                </tr>

                                <tr>
                                    <td width=15px></td>
                                    <td width=15px></td>
                                    <td>
                                        <spring:message code="archiveWizardComplete.numSubstance.archived.label"
                                                        text="archiveWizardComplete.numSubstance.archived.label"/>
                                    </td>
                                    <td>
                                        ${caseArchiveWizardFormBean.substanceArchivedSize} </br>
                                    </td>
                                </tr>
                                <!--
	     	 <tr>
	         <td width=15px> </td>
	         <td width=15px> </td>
	         <td>
	         <spring:message code="archiveWizardComplete.numSubstance.copied.label" text="archiveWizardComplete.numSubstance.copied.label"/>
	         </td>
	         <td>
	         ${caseArchiveWizardFormBean.substanceCopiedSize} </br>
	         </td>
	         </tr>
	-->
                                <tr>
                                    <td width=15px></td>
                                    <td width=15px></td>
                                    <td>
                                        <spring:message code="archiveWizardComplete.numSubstance.skipped.label"
                                                        text="archiveWizardComplete.numSubstance.skipped.label"/>
                                    </td>
                                    <td>
                                        ${(caseArchiveWizardFormBean.substanceListSize)-(caseArchiveWizardFormBean.substanceArchivedSize)}</br>
                                    </td>
                                </tr>

                                <% } %>
                                 <% if ((caseArchiveWizardFormBean.getSubstanceArchivedSize()) != 0) {
                            %>
                           
                            <tr>
                                <td width=15px></td>
                                <td width=15px></td>
                                <td>
                                    <spring:message code="archiveWizardComplete.numSubstanceCategories.archived.label"
                                                    text="archiveWizardComplete.numSubstanceCategories.archived.label"/>
                                </td>
                                <td>
                                    ${caseArchiveWizardFormBean.substanceCategoriesArchivedSize}</br>
                                </td>
                            </tr>
                            
                            <tr>
                                <td width=15px></td>
                                <td width=15px></td>
                                <td>
                                    <spring:message code="archiveWizardComplete.numSubstancePeriodPermission.archived.label"
                                                    text="archiveWizardComplete.numSubstancePeriodPermission.archived.label"/>
                                </td>
                                <td>
                                    ${caseArchiveWizardFormBean.substancePeriodPermissionArchivedSize}</br>
                                </td>
                            </tr>
                            <tr>
                                <td width=15px></td>
                                <td width=15px></td>
                                <td>
                                    <spring:message code="archiveWizardComplete.numSubstancePeriodPermission.skipped.label"
                                                    text="archiveWizardComplete.numSubstancePeriodPermission.skipped.label"/>
                                </td>
                                <td>
                                        <%= caseArchiveWizardFormBean.getSubstancePeriodPermissionListSize()-caseArchiveWizardFormBean.getSubstancePeriodPermissionArchivedSize() %></br>
                                </td>
                            </tr>
                            <%
                                }
                            %>
                                <tr>
                                    <td width=15px></td>
                                    <td>
                                        <spring:message code="archiveWizardComplete.contact.archived.label"
                                                        text="archiveWizardComplete.contact.archived.label"/>
                                    </td>
                                </tr>

                                <tr>
                                    <td width=15px></td>
                                    <td width=15px></td>
                                    <td>
                                        <spring:message code="archiveWizardComplete.numContact.archived.label"
                                                        text="archiveWizardComplete.numContact.archived.label"/>
                                    </td>
                                    <td>
                                        ${caseArchiveWizardFormBean.contactsArchivedSize}</br>
                                    </td>
                                </tr>
                                <tr>
                                    <td width=15px></td>
                                    <td width=15px></td>
                                    <td>
                                            <%
		     Map<Long, Map<String, Integer>> contactNotes = caseArchiveWizardFormBean.getContactNotesMap();
		     
		     if (contactNotes.size() > 0){
		     %>
                                        <table width="100%" border="1">
                                            <tr>
                                                <th><spring:message
                                                        code="archiveWizardComplete.ContactName.archived.label"
                                                        text="archiveWizardComplete.ContactName.archived.label"/></th>
                                                <th><spring:message code="archiveWizardComplete.RefContactId"
                                                                    text="archiveWizardComplete.RefContactId"/></th>
                                                <th><spring:message
                                                        code="archiveWizardComplete.numNotesForContact.archived.label"
                                                        text="archiveWizardComplete.numNotesForContact.archived.label"/></th>
                                            </tr>
                                            <%
                                                }
                                                for (Map.Entry<Long, Map<String, Integer>> outerMap : contactNotes.entrySet()) {
                                                    String contactName = "";
                                                    int numContactNotes = 0;
                                                    Long contactId = outerMap.getKey();
                                                    Map<String, Integer> contactNoteInfo = outerMap.getValue();
                                                    for (Map.Entry<String, Integer> innerMap : contactNoteInfo.entrySet()) {
                                                        contactName = innerMap.getKey();
                                                        numContactNotes = innerMap.getValue();
                                                    }

                                            %>
                                            <tr>
                                                <td><%= contactName %>
                                                </td>
                                                <td><%= contactId %>
                                                </td>
                                                <td align="left"><%= numContactNotes %>
                                                </td>
                                            </tr>

                                            <%
                                                }

                                                if (contactNotes.size() > 0) {
                                            %>

                                            </td>
                                        </table>

                                <tr>
                                    <td></td>
                                    <td></td>
                                </tr>
                                </td>
                                <%} %>
                                </tr>
                               
                                <tr>
                                    <td width=15px></td>
                                    <td width=15px></td>
                                    <td>
                                        <spring:message code="archiveWizardComplete.numContact.skipped.label"
                                                        text="archiveWizardComplete.numContact.skipped.label"/>
                                    </td>
                                    <td>
                                        ${(caseArchiveWizardFormBean.contactListSize)-(caseArchiveWizardFormBean.contactsArchivedSize)}</br>
                                    </td>
                                </tr>

                            </table>


                            </br></br>
                            </td>
                            </tr>
                            </br></br></br><br><br>
                            <tr>
                                <td align="center">
                                    <strong><spring:message code="caseEdit.form.prompt.archiveWizardComplete2"
                                                            text="caseEdit.form.prompt.archiveWizardComplete2"/></strong>
                                    <strong><spring:message code="caseEdit.form.prompt.archiveWizardComplete3"
                                                            text="caseEdit.form.prompt.archiveWizardComplete3"/></strong>
                                    <strong><spring:message code="caseEdit.form.prompt.archiveWizardComplete4"
                                                            text="caseEdit.form.prompt.archiveWizardComplete4"/></strong>
                                </td>
                            </tr>

                        </table>
                        <div class="button-container alignRight"><span class="caseEditPrompt"><spring:message
                                code="caseEdit.form.prompt.archiveComplete"
                                text="caseEdit.form.prompt.archiveComplete"> </spring:message></span></div>
        </div>

        <div class="button-container alignLeft">

		  	<br/><br/>
			<form:form id="archiveWizard" action="${contextPath}/app/caseArchiveWizard.htm" modelAttribute="caseArchiveWizardFormBean" method="post">
				<input type="hidden" name="id" id="id" value="${caseArchiveWizardFormBean.caseId}">
		  	   <table style="width: 159px; ">
		             <tr>
		                 <td>
							<input type="submit" name="archiveCancel" id="archiveCancel" value='<spring:message code="formButton.no"/>'>
		               </td><td>
							<input type="submit" name="confirmArchivalYes" id="confirmArchivalYes" value='<spring:message code="formButton.yes"/>'  onclick="pleaseWait();">
		       	       </td>
		           </tr>
		       </table>
			</form:form>

        </div>

    </div>
<%@include file="includes/footer.jsp" %>