<script type="text/javascript">
    function setFocus() {
        document.getElementById("enName").focus();
    }
</script>
<%@include file="includes/header.jsp" %>


<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="subjectDefinitionForm">
        <h1><spring:message code="subject.definition.form.add.title" text="subject.definition.form.add.title"/></h1>
        <form:form action="${contextPath}/app/subjectdefinition.htm"
                   modelAttribute="formBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">

            <span><spring:message code="general.form.mandatory.field" text="general.form.mandatory.field"/></span>
            </br>
            <span><spring:message code="general.form.date.format" text="general.form.date.format"/></span>
            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${formBean.prompt}</strong></form:label>
            </p>

            <table class="form-table">

                <tr>
                    <td class="frm-lbl">
                        <span class="required"> </span>
                        <spring:message code="subject.definition.form.enName" text="subject.definition.form.enName"/>
                    </td>
                    <td class="frm-fld"><form:input path="subjectDefinition.enName" id="enName" tabindex="2"/></td>
                </tr>

                <tr>
                    <td class="frm-lbl">
                        <span class="required"> </span>
                        <spring:message code="subject.definition.form.frName" text="subject.definition.form.frName"/>
                    </td>
                    <td class="frm-fld"><form:input path="subjectDefinition.frName" tabindex="3"/></td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="subject.definition.form.category"
                                                        text="subject.definition.form.category"/></td>
                    <td class="frm-fld">
                        <form:select path="subjectDefinition.categoryDefRef" tabindex="4">
                            <form:option value="-100" label="-- no selection --"/>
                            <form:options items="${formBean.regulatoryTypeMap}"/>
                        </form:select>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="subject.definition.form.regulatoryType"
                                                        text="subject.definition.form.regulatoryType"/></td>
                    <td class="frm-fld">
                        <form:select path="subjectDefinition.regulatoryTypeDefRef" tabindex="5">
                            <form:option value="-100" label="-- no selection --"/>
                            <form:options items="${formBean.regulatoryTypeMap}"/>
                        </form:select>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="subject.definition.form.status"
                                                        text="subject.definition.form.status"/></td>
                    <td class="frm-fld">
                        <form:select path="subjectDefinition.statusDefRef" tabindex="6">
                            <form:option value="-100" label="-- no selection --"/>
                            <form:options items="${formBean.regulatoryTypeMap}"/>
                        </form:select>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="subject.definition.form.effectiveDate"
                                                        text="subject.definition.form.effectiveDate"/></td>
                    <td class="frm-fld"><form:input id="effectiveDate" path="effectiveDateStr" tabindex="7" cssClass="datePickerPlaceholderClass"/></td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="subject.definition.form.expiryDate"
                                                        text="subject.definition.form.expiryDate"/></td>
                    <td class="frm-fld"><form:input id="expiredDate" path="expiryDateStr" tabindex="8" cssClass="datePickerPlaceholderClass"/></td>
                </tr>

            </table>


            <br/>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td align="center">
                 	<span class="caseEditPrompt"><spring:message code="subject.definition.form.prompt.add"
                                                                 text="subject.definition.form.prompt.add"/></span>
                            <br/><br/>
                        </td>
                    </tr>
                    <tr>

                        <td>
                            <input type="submit" name="cancel" tabindex="9"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="add" tabindex="10"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>
                        </td>
                    </tr>
                </table>
            </div>
        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>
