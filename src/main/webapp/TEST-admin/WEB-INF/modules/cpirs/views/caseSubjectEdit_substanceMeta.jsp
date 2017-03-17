<%@include file="archiveWizard_SubstanceIndexDisplay.jsp" %>


<%@include file="includes/header.jsp" %>

<script type="text/javascript">
    function setFocus() {

    }
    $(document).ready(function () {

        var src = "${formBean.caseId}";
        case_tombstone_toggle(src, "${contextPath}");

    });
</script>

<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>
    <div id="subjectSubstanceForm">

        <form:form action="${contextPath}/app/caseSubjectSubstance.htm"
                   modelAttribute="formBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">

            <%
                if (!"ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
            %>
            <span><spring:message code="caseEdit.form.error.legend" text="caseEdit.form.error.legend"/></span>
            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${formBean.prompt}</strong></form:label>
            </p>
            <%}%>

            <form:hidden path="substance.id"/>
            <form:hidden path="substance.caseId"/>
            <form:hidden path="substance.iuclidRefId"/>
            <form:hidden path="substance.iuclidId"/>
            <form:hidden path="substance.conditionIdEn"/>
            <form:hidden path="substance.conditionIdFr"/>
            <form:hidden path="substance.conditionsEn"/>
            <form:hidden path="substance.conditionsFr"/>
            <form:hidden path="referenceLink"/>
            <form:hidden path="programName"/>

            <%
                if ("ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
            %>
            <h1><spring:message code="caseEditForm.substance.edit.archiveWizard.title"
                                text="caseEditForm.substance.edit.archiveWizard.title"/></h1>
            <%
            } else {
            %>
            <h1><spring:message code="subject.substance.form.title.edit" text="subject.substance.form.title.edit"/></h1>

            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${caseProductFormBean.prompt}</strong></form:label>
            </p>
            <%
                }
            %>

            <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
            %>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseSubstanceForm.prompt.archivingText"
                                                         text="archiveWizard_CaseSubstanceForm.prompt.archivingText"/></span>
            <span class="caseEditPrompt"><%=substanceIndex%> </span>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseSubstanceForm.prompt.of"
                                                         text="archiveWizard_CaseSubstanceForm.prompt.of"/></span>
            <span class="caseEditPrompt"><%=substanceListSize%> </span>
            <%} %>

            <table class="form-table">

                <tr>
                    <td class="frm-lbl"><spring:message code="subject.form.caseNo" text="subject.form.caseNo"/></td>
                    <td class="frm-fld">
                        <strong>${formBean.caseNo}</strong>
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
                    <td class="frm-lbl"><spring:message code="subject.form.programName"
                                                        text="subject.form.programName"/></td>
                    <td class="frm-fld">${formBean.programName} </td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="subject.form.regulatoryType"
                                                        text="subject.form.regulatoryType"/></td>
                    <td class="frm-fld">
                        <form:select path="substance.regulatoryType" id="regulatoryType">
                            <form:options items="${formBean.regulatoryTypeMap}"/>
                        </form:select>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl">
                        <spring:message code="subject.form.regulatoryId" text="subject.form.regulatoryId"/>
                    </td>
                    <td class="frm-fld"><form:input path="substance.regulatoryId"/></td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="subject.form.status" text="subject.form.status"/></td>
                    <td class="frm-fld">
                        <form:select path="substance.status">
                            <form:options items="${formBean.statusMap}"/>
                        </form:select>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl">
                        <%
                            // When in Archive Mode, do not show asterisk indicating mandatory field
                            if (!"ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
                        %>
                        <span class="required"> </span>
                        <%}%>
                        <spring:message code="subject.subjectx.form.name" text="subject.subjectx.form.name"/>
                    </td>
                    <td class="frm-fld"><form:textarea path="substance.name" type="text" row="1" cols="70"
                                                       onkeyup="limitAreaFieldText(this,100);"/></td>
                </tr>

                <tr>
                    <td><br/></td>
                </tr>
                <%
                    // When in Archive Mode, do not show the fields: Conditions, Substance ID and Condition ID
                    if (!"ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
                %>
                <tr>
                    <td class="frm-lbl">
                    </td>

                    <td class="frm-fld">
                        <div class="button-container alignLeft">
                            <input type="submit" name="searchEdit"
                                   value="<spring:message code="subject.substance.form.button.search" text="subject.substance.form.button.search"/>"/>
                        </div>
                    </td>
                </tr>
                <% } %>
                <tr>
                    <td><br/></td>
                </tr>

                <%
                    // When in Archive Mode, do not show the fields: Conditions, Substance ID and Condition ID
                    if ("ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
                %>
                <!--              	<tr>
		            <td class="frm-lbl">
		               <spring:message code="subject.form.search.status" text="subject.form.search.status"/>
		            </td>
	           		<td class="frm-fld"><form:input path="substance.searchStatusStr" /></td>
        	   </tr> 
 -->
                <%} else { %>
                <tr>
                    <td class="frm-lbl"><spring:message code="subject.form.search.status"
                                                        text="subject.form.search.status"/>
                    </td>
                    <td class="frm-fld">${formBean.searchStatusStr }</td>
                </tr>
                <%} %>

                <%
                    // When in Archive Mode, do not show the fields: Conditions, Substance ID and Condition ID
                    if (!"ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
                %>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="subject.substance.form.conditions"
                                        text="subject.substance.form.conditions"/>
                    </td>
                    <td class="frm-fld"><form:textarea path="conditionsStr" type="text" row="1" cols="70"
                                                       onkeyup="limitAreaFieldText(this,100);" disabled="true"/></td>
                </tr>
                <%} %>
            </table>

            </br> </br>
            <%
                // When in Archive Mode, do not show the fields: Substance ID and Condition ID
                if (!"ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
            %>
            <table class="form-table">
                <tr>
                    <td class="frm-lbl">
                        <strong> <spring:message code="subject.substance.form.registration.info"
                                                 text="subject.substance.form.registration.info"/> </strong>
                    </td>
                    <td class="frm-fld"></td>
                </tr>

                <tr>
                    <td class="frm-lbl">
                        <spring:message code="subject.substance.form.iuclidId" text="subject.substance.form.iuclidId"/>
                    </td>
                    <td class="frm-fld">${formBean.substance.iuclidId }</td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="subject.substance.form.conditionId"
                                        text="subject.substance.form.conditionId"/>
                    </td>
                    <td class="frm-fld">${formBean.conditionIdStr }</td>
                </tr>
                
                <%--Begin: For display in R8.0.0  --%>
              <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseEditForm.substance.reference.table.substance"
                            text="caseEditForm.substance.reference.table.substance"/>
                    </td>
                    <td>
                        <input class="active" disabled="disabled" class="searchButton" type="submit" name="search"
                               value="<spring:message code="formButton.search" text="formButton.search"/>">
                    </td>

               </tr>
            <%--End: For display in R8.0.0  --%>
            </table>
            <% } %>

            <%-- Begin: Disable Archive wizard in R8.0.0
            <%
                if ("ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
            %>
            <table class="form-table">
                <tr colspan="2">
                    <td class="frm-lbl">
                        <spring:message code="caseEditForm.substance.reference.table.substance"
                                        text="caseEditForm.substance.reference.table.substance"/>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEditForm.substance.referenceLink"
                                        text="caseEditForm.substance.referenceLink"/></td>
                    <td class="frm-lbl3">

                        <c:if test="${formBean.referenceLink!=null && formBean.referenceLink != 0}">
                            ${formBean.referenceLink}&nbsp;
                            <a href="<%= request.getContextPath()%>/app/caseSubjectSubstanceReference.htm?caseId=${formBean.caseId}&programId=${formBean.programId}&caseNo=${formBean.caseNo}&subjectReferenceId=${formBean.referenceLink}&subjectId=${formBean.substance.id}&mode=${formBean.mergeMode}&programId=${formBean.programId}&programName=${formBean.programName}&action=view"><spring:message
                                    code="formButton.view" text="formButton.view"/></a>
                            | <a
                                href="<%= request.getContextPath()%>/app/merge_substance.htm?caseId=${formBean.caseId}&caseNo=${formBean.caseNo}&referenceId=${formBean.referenceLink}&subjectId=${formBean.substance.id}&mode=${formBean.mergeMode}&programId=${formBean.programId}&programName=${formBean.programName}&action=link"><spring:message
                                code="formButton.select" text="formButton.select"/></a>
                        </c:if>
                        <c:if test="${formBean.referenceLink==null || formBean.referenceLink == 0}">
                            <spring:message code="formButton.view" text="formButton.view"/>
                            | <spring:message code="formButton.select" text="formButton.select"/>
                        </c:if>

                    </td>
                </tr>
            </table>
            <%
            } else {
            %>
            <table class="form-table">
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEditForm.substance.reference.table.substance"
                                        text="caseEditForm.substance.reference.table.substance"/>
                    </td>
                    <td>
                        <input class="searchButton" type="submit" name="search"
                               value="<spring:message code="formButton.search" text="formButton.search"/>">
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEditForm.substance.referenceLink"
                                        text="caseEditForm.substance.referenceLink"/></td>
                    <td class="frm-lbl3">

                        <c:if test="${formBean.referenceLink!=null && formBean.referenceLink != 0}">
                            ${formBean.referenceLink}&nbsp;

                            <a href="<%= request.getContextPath()%>/app/caseSubjectSubstanceReference.htm?caseId=${formBean.caseId}&caseNo=${formBean.caseNo}&subjectReferenceId=${formBean.referenceLink}&subjectId=${formBean.substance.id}&mode=${formBean.mergeMode}&action=view"><spring:message
                                    code="formButton.view" text="formButton.view"/></a>
                            | <a
                                href="<%= request.getContextPath()%>/app/merge_substance.htm?caseId=${formBean.caseId}&caseNo=${formBean.caseNo}&referenceId=${formBean.referenceLink}&subjectId=${formBean.substance.id}&mode=${formBean.mergeMode}&action=link"><spring:message
                                code="formButton.select" text="formButton.select"/></a>
                            | <a
                                href="<%= request.getContextPath()%>/app/caseSubjectSubstanceReference.htm?caseId=${formBean.caseId}&caseNo=${formBean.caseNo}&subjectReferenceId=${formBean.referenceLink}&subjectId=${formBean.substance.id}&action=remove"><spring:message
                                code="formButton.remove" text="formButton.remove"/></a>
                        </c:if>
                        <c:if test="${formBean.referenceLink==null || formBeanreferenceLink == 0}">
                            <spring:message code="formButton.view" text="formButton.view"/>
                            | <spring:message code="formButton.select" text="formButton.select"/>
                            | <spring:message code="formButton.remove" text="formButton.remove"/>

                        </c:if>

                    </td>
                </tr>
            </table>
            <%
                }
            %>

            <br/>
            <br/>
            End: Disable Archive wizard in R8.0.0 --%> 
            
            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <%
                            if (!"ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
                        %>
                        <td align="center">
                            <span class="caseEditPrompt"><spring:message code="caseEdit.form.prompt.edit"
                                                                         text="caseEdit.form.prompt.edit"/></span>
                            <br/><br/>
                        </td>
                        <% } %>
                    </tr>

                    <tr>
                        <input type="hidden" name="action" value="edit">
                        <input type="hidden" name="caseId" id="caseId" value="${formBean.substance.caseId}">
                        <input type="hidden" name="subjectId" id="subjectId" value="${formBean.substance.id}">
                        <input type="hidden" name="referenceId" id="referenceId" value="${formBean.referenceLink}">
                        <input type="hidden" name="caseNo" id="caseNo" value="${formBean.caseNo}">
                        <input type="hidden" name="mode" id="mode" value="${formBean.mergeMode}">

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
                          
                        <td>
                            <input type="submit" name="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="saveEdit"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>
                        </td>
                       <% } %> 
                    </tr>
                  
                </table>
            </div>
            <br/>
        </form:form>

    </div>
</div>
<%@include file="includes/footer.jsp" %>
<script type="text/javascript">
    function setFocus() {
        $("#regulatoryType").focus();
    }
</script>
