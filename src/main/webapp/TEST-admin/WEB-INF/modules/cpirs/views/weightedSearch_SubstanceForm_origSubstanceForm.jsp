<%@include file="archiveWizard_SubstanceIndexDisplay.jsp" %>

<script type="text/javascript">
    function setFocus() {
        $("#regulatoryType").focus();
    }
</script>
<%@include file="includes/header.jsp" %>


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

            <span><spring:message code="caseEdit.form.error.legend" text="caseEdit.form.error.legend"/></span>
            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${formBean.prompt}</strong></form:label>
            </p>

            <input type="hidden" name="caseId" value="${formBean.substance.caseId}">
            <input type="hidden" name="action" value="edit">
            <input type="hidden" name="mode" id="mode" value="${formBean.mergeMode}">

            <form:hidden path="substance.id"/>
            <form:hidden path="substance.caseId"/>
            <form:hidden path="substance.iuclidRefId"/>
            <form:hidden path="substance.iuclidId"/>
            <form:hidden path="substance.conditionIdEn"/>
            <form:hidden path="substance.conditionIdFr"/>
            <form:hidden path="substance.conditionsEn"/>
            <form:hidden path="substance.conditionsFr"/>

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
                    <td class="frm-lbl"><spring:message code="subject.form.regulatoryType"
                                                        text="subject.form.regulatoryType"/></td>
                    <td class="frm-fld">
                        <form:select path="substance.regulatoryType" id="regulatoryType" tabindex="1">
                            <form:options items="${formBean.regulatoryTypeMap}"/>
                        </form:select>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl">
                        <spring:message code="subject.form.regulatoryId" text="subject.form.regulatoryId"/>
                    </td>
                    <td class="frm-fld"><form:input path="substance.regulatoryId" tabindex="2"/></td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="subject.form.status" text="subject.form.status"/></td>
                    <td class="frm-fld">
                        <form:select path="substance.status" tabindex="3">
                            <form:options items="${formBean.statusMap}"/>
                        </form:select>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl">
                        <span class="required"> </span>
                        <spring:message code="subject.subjectx.form.name" text="subject.subjectx.form.name"/>
                    </td>
                    <td class="frm-fld"><form:textarea path="substance.name" tabindex="4" type="text" row="1" cols="70"
                                                       onkeyup="limitAreaFieldText(this,100);"/></td>
                </tr>

                <tr>
                    <td><br/></td>
                    <td/>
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
                            <input type="submit" name="searchEdit" tabindex="5"
                                   value="<spring:message code="subject.substance.form.button.search" text="subject.substance.form.button.search"/>"/>
                        </div>
                    </td>
                </tr>
                <% } %>
                <tr>
                    <td><br/></td>
                    <td/>

                <tr>
                    <td class="frm-lbl">
                        <spring:message code="subject.form.search.status" text="subject.form.search.status"/>
                    </td>
                    <td class="frm-fld">${formBean.searchStatusStr }</td>
                </tr>
                <%
                    // When in Archive Mode, do not show the fields: Conditions, Substance ID and Condition ID
                    if (!"ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
                %>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="subject.substance.form.conditions"
                                        text="subject.substance.form.conditions"/>
                    </td>
                    <td class="frm-fld"><form:textarea path="conditionsStr" tabindex="9" type="text" row="1" cols="70"
                                                       onkeyup="limitAreaFieldText(this,100);" disabled="true"/></td>
                </tr>
                <%} %>
            </table>

            <br/>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td align="center">
                            <span class="caseEditPrompt"><spring:message code="caseEdit.form.prompt.edit"
                                                                         text="caseEdit.form.prompt.edit"/></span>
                            <br/><br/>
                        </td>
                    </tr>
                    <tr>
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
                            <input type="submit" name="cancel" tabindex="11"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="saveEdit" tabindex="10"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>
                        </td>
                        <% } %>
                    </tr>
                </table>
            </div>

        </form:form>
        <%
            // When in Archive Mode, do not show the fields: Conditions, Substance ID and Condition ID
            if (!"ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
        %>
        <br/>
        <table class="form-table">
            <tr>
                <td class="frm-lbl">
                    <strong>
                        <spring:message code="subject.substance.form.registration.info"
                                        text="subject.substance.form.registration.info"/>
                    </strong>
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
        </table>
        <%
            }
        %>

    </div>
</div>
<%@include file="includes/footer.jsp" %>
