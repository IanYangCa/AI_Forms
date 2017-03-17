<script type="text/javascript" src="<%=request.getContextPath() %>/resources/js/textAreaCheck.js"></script>

<%@include file="includes/header.jsp" %>

<script type="text/javascript">
    $(document).ready(function () {

        var src = "${formBean.caseId}";
        case_tombstone_toggle(src, "${contextPath}");

    });
</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="subjectSubjectXForm">
        <h1><spring:message code="caseForm.edit" text="caseForm.edit"/>&nbsp;${formBean.subjectDefName}</h1>
        <form:form action="${contextPath}/app/caseSubjectSubjectX.htm"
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

            <form:hidden path="subjectX.id"/>
            <form:hidden path="subjectX.caseId"/>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.caseNo" text="caseViewForm.caseNo"/></td>
                    <td class="frm-fld">
                        <strong>${formBean.caseNo }</strong>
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
                    <td class="frm-lbl"><spring:message code="subject.form.regulatoryType"
                                                        text="subject.form.regulatoryType"/></td>
                    <td class="frm-fld">
                        <form:select path="subjectX.regulatoryType" id="regulatoryType">
                            <form:options items="${formBean.regulatoryTypeMap}"/>
                        </form:select>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl">
                        <spring:message code="subject.form.regulatoryId" text="subject.form.regulatoryId"/>
                    </td>
                    <td class="frm-fld"><form:input path="subjectX.regulatoryId" size="45" maxlength="45" /></td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="subject.form.status" text="subject.form.status"/></td>
                    <td class="frm-fld">
                        <form:select path="subjectX.status">
                            <form:options items="${formBean.statusMap}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <span class="required"> </span>
                        <spring:message code="subject.subjectx.form.name" text="subject.subjectx.form.name"/>
                    </td>
                    <td class="frm-fld"><form:textarea path="subjectX.name" type="text" row="1" cols="70"
                                                       onkeyup="limitAreaFieldText(this,100);"/></td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="subject.subjectx.form.description"
                                        text="subject.subjectx.form.description"/>
                    </td>
                    <td class="frm-fld"><form:textarea path="subjectX.description" type="text" row="1" cols="70"
                                                       onkeyup="limitAreaFieldText(this,1500);"/></td>
                </tr>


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
                        <td>
                            <input type="submit" name="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="saveEdit"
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
    function setFocus() {
        $("#regulatoryType").focus();
    }
</script>
