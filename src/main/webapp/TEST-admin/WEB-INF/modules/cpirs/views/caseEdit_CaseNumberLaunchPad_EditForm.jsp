<%@include file="includes/header.jsp" %>

<%
    String slocale = RequestContextUtils.getLocale(request).toString();
%>
<script type="text/javascript">

    function validate() {
        return true;
    }

    function limitAreaFieldText(targetField, maxSize) {
        if (targetField.value.length > maxSize) {
            targetField.value = targetField.value.substring(0, maxSize);
        }
    }
</script>
<script type="text/javascript">
    $(document).ready(function () {

        var categoryList = "CategoryList";
        var categoryId = $('#systemTypeID').val();
        callAjax(categoryId);
        $('#systemTypeID').focus(function () {
        }).change(function () {
            categoryId = $(this).val();
            callAjax(categoryId);

        });

        function callAjax(categoryId) {
            var servletUrl = '<%= request.getContextPath()%>/ProgrammeCategoryValue?language=<%= slocale%>&id=' + categoryId;

            $.ajax({
                url: servletUrl,
                async: true,
                dataType: 'json',
                success: function (options) {

                    $('#systemTypeIDProgramme').text(options);
                }
            });
        }
    });
</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>
    <c:set var="editAction">
        <%= CpirsUIConstants.EDIT%>
    </c:set>

    <div id="caseNumberLaunchPadForm">

        <c:choose>
            <c:when test="${caseNumberLaunchPadFormBean.action==editAction}">
                <h1><spring:message code="caseEdit_CaseNumberLaunchPadForm.title_edit"
                                    text="caseEdit_CaseNumberLaunchPadForm.title_edit"/></h1>
            </c:when>
            <c:otherwise>
                <h1><spring:message code="caseEdit_CaseNumberLaunchPadForm.title_add"
                                    text="caseEdit_CaseNumberLaunchPadForm.title_add"/></h1>
            </c:otherwise>
        </c:choose>

        <form:form action="${contextPath}/app/caseedit_casenumberlaunchpad.htm"
                   modelAttribute="caseNumberLaunchPadFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">
            <input type="hidden" name="id" id="id" value="${caseNumberLaunchPadFormBean.id}">
            <input type="hidden" name="programmeIDStr" id="programmeIDStr"
                   value="${caseNumberLaunchPadFormBean.programmeIDStr}">
            <input type="hidden" name="systemTypeID" id="systemTypeID"
                   value="${caseNumberLaunchPadFormBean.systemTypeID}">

            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${caseNumberLaunchPadFormBean.prompt }</strong></form:label>
            </p>
            <!-- <span><spring:message code="general.form.mandatory.field" text="general.form.mandatory.field"/></span>
            </br>
            <div>
            <div class="launchPadTipsText">
            <span class="caseSearchTypePrompt"><spring:message code="caseEdit.CaseNumberLaunchPad.promptTips"
                                                               text="caseEdit.CaseNumberLaunchPad.promptTips"/></span>

            </div>
            </div>-->
            <table class="form-table">
                <!--    <c:choose>
		<c:when test="${caseNumberLaunchPadFormBean.action==editAction}">
    		 <tr> 
           	<td class="frm-lbl"><spring:message code="caseEdit.CaseNumberLaunchPad.original.value" text="caseEdit.CaseNumberLaunchPad.original.value"/></td>
			<td class="frm-fld">${caseNumberLaunchPadFormBean.programmeIDStr}</td>           					
       	</tr>
       		 <tr> 
           	<td class="frm-lbl"><spring:message code="caseEdit.CaseNumberLaunchPad.original.SystemType.value" text="caseEdit.CaseNumberLaunchPad.original.SystemType.value"/></td>
			<td class="frm-fld">${caseNumberLaunchPadFormBean.systemTypeIDStr}</td>           					
       	</tr>
        </c:when>
		<c:otherwise>
    	
        </c:otherwise>
    </c:choose>-->
                <tr>
                    <td class="frm-lbl">
                        <div class="divRelative"><spring:message code="caseEdit_CaseNumberLaunchPadForm.programmeIDStr"
                                                                 text="caseEdit_CaseNumberLaunchPadForm.programmeIDStr"/></div>
                    </td>
                    <td class="frm-fld">
                            ${caseNumberLaunchPadFormBean.programmeIDStr}
                        <!--  <div class="quickSearchProgrammeMsg right-div" id="systemTypeIDProgramme"></div>-->
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"><!--<span class="formError">*</span>--><spring:message
                            code="caseEdit_CaseNumberLaunchPadForm.systemTypeID"
                            text="caseEdit_CaseNumberLaunchPadForm.systemTypeID"/></td>
                    <td class="frm-fld">
                        <!--    <form:select id="systemTypeID" path="systemTypeID" style="width: 30em; ">
							<form:options items="${caseNumberLaunchPadFormBean.systemTypeIDMap}"/>
				</form:select>-->
                            ${caseNumberLaunchPadFormBean.systemTypeIDStr}
                    </td>

                </tr>
                <tr>

                    <td class="frm-lbl"><spring:message code="caseEdit_CaseNumberLaunchPadForm.urlTemplateEn"
                                                        text="caseEdit_CaseNumberLaunchPadForm.urlTemplateEn"/></td>
                    <td><form:textarea rows="1" cols="50" path="urlTemplateEn" id="TemplateEn" type="text"
                                       onkeyup="limitAreaFieldText(this,100);"/></td>

                </tr>
                <tr>

                    <td class="frm-lbl"><spring:message code="caseEdit_CaseNumberLaunchPadForm.urlTemplateFr"
                                                        text="caseEdit_CaseNumberLaunchPadForm.urlTemplateFr"/></td>
                    <td><form:textarea rows="1" cols="50" path="urlTemplateFr" type="text"
                                       onkeyup="limitAreaFieldText(this,100);"/></td>

                </tr>

            </table>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <c:choose>
                        <c:when test="${caseNumberLaunchPadFormBean.action==editAction}">
                            <tr>
                                <td align="center">
                                    <span class="caseEditPrompt"><spring:message code="caseEdit.form.prompt.edit"
                                                                                 text="caseEdit.form.prompt.edit"/></span>
                                    <br/><br/>
                                </td>
                            </tr>
                        </c:when>
                        <c:otherwise>
                            <tr>
                                <td align="center">
                                    <span class="caseEditPrompt"><spring:message
                                            code="caseEdit.form.prompt.add.caseNumberLaunchPad"
                                            text="caseEdit.form.prompt.add.caseNumberLaunchPad"/></span>
                                    <br/><br/>
                                </td>
                            </tr>
                        </c:otherwise>
                    </c:choose>
                    <tr>
                        <td>
                            <input type="submit" name="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <c:choose>
                                <c:when test="${caseNumberLaunchPadFormBean.action==editAction}">
                                    <input type="submit" name="saveEdit"
                                           value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>
                                </c:when>
                                <c:otherwise>
                                    <input type="submit" name="saveAdd"
                                           value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>
                                </c:otherwise>
                            </c:choose>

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
        $("#TemplateEn").focus();
    }
</script>