<%@include file="includes/header.jsp" %>
<script type="text/javascript">
    function setFocus() {
        document.getElementById("def_id").focus();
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
        <h1><spring:message code="subject.substance.form.title.add" text="subject.substance.form.title.add"/></h1>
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
            <input type="hidden" name="action" value="add">

            <form:hidden path="substance.id"/>
            <form:hidden path="substance.caseId"/>
            <form:hidden path="substance.iuclidRefId"/>
            <form:hidden path="substance.iuclidId"/>
            <form:hidden path="substance.conditionIdEn"/>
            <form:hidden path="substance.conditionIdFr"/>
            <form:hidden path="substance.conditionsEn"/>
            <form:hidden path="substance.conditionsFr"/>
            <form:hidden path="substance.searchStatusEn"/>
            <form:hidden path="substance.searchStatusFr"/>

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
                        <span class="required"> </span>
                        <spring:message code="subject.subjectx.form.name" text="subject.subjectx.form.name"/>
                    </td>
                    <td class="frm-fld"><form:textarea path="substance.name" type="text" row="1" cols="70"
                                                       onkeyup="limitAreaFieldText(this,100);"/></td>
                </tr>

                <tr>
                    <td><br/></td>
                    <td/>
                </tr>
                <tr>
                    <td class="frm-lbl">
                    </td>
                    <td class="frm-fld">
                        <div class="button-container alignLeft">
                            <input type="submit" name="searchAdd"
                                   value="<spring:message code="subject.substance.form.button.search" text="subject.substance.form.button.search"/>"/>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td><br/></td>
                    <td/>
                </tr>

                <tr>
                    <td class="frm-lbl">
                        <spring:message code="subject.form.search.status" text="subject.form.search.status"/>
                    </td>
                    <td class="frm-fld">${formBean.searchStatusStr }</td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="subject.substance.form.conditions"
                                        text="subject.substance.form.conditions"/>
                    </td>
                    <td class="frm-fld"><form:textarea path="conditionsStr" type="text" row="1" cols="70"
                                                       onkeyup="limitAreaFieldText(this,100);" disabled="true"/></td>
                </tr>

            </table>

            <br/>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td align="center">
                            <span class="caseEditPrompt"><spring:message code="subject.substance.form.prompt.add"
                                                                         text="subject.substance.form.prompt.add"/></span>
                            <br/><br/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type="submit" name="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="saveAdd"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>
                        </td>
                    </tr>
                </table>
            </div>
        </form:form>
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
    </div>
</div>
<%@include file="includes/footer.jsp" %>
<script type="text/javascript">
    function setFocus() {
        $("#regulatoryType").focus();
    }
</script>
