<%@include file="includes/header.jsp" %>

<%
    String slocale = RequestContextUtils.getLocale(request).toString();
%>
<script type="text/javascript">


    function validate() {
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

    <div id="caseNumberLaunchPadForm">
        <h1><spring:message code="caseEdit_CaseNumberLaunchPadForm.title_delete"
                            text="caseEdit_CaseNumberLaunchPadForm.title_delete"/></h1>


        <form:form action="${contextPath}/app/caseedit_casenumberlaunchpad.htm"
                   modelAttribute="caseNumberLaunchPadFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">

            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${caseNumberLaunchPadFormBean.prompt }</strong></form:label>
            </p>
            </br>
            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseNumberLaunchPadForm.systemTypeID"
                                                        text="caseEdit_CaseNumberLaunchPadForm.systemTypeID"/></td>
                    <td class="frm-fld">${caseNumberLaunchPadFormBean.systemTypeIDStr }</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseNumberLaunchPadForm.urlTemplateEn"
                                                        text="caseEdit_CaseNumberLaunchPadForm.urlTemplateEn"/></td>
                    <td class="frm-fld">${caseNumberLaunchPadFormBean.urlTemplateEn }</td>

                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseNumberLaunchPadForm.urlTemplateFr"
                                                        text="caseEdit_CaseNumberLaunchPadForm.urlTemplateFr"/></td>
                    <td class="frm-fld">${caseNumberLaunchPadFormBean.urlTemplateFr }</td>

                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseNumberLaunchPadForm.programmeIDStr"
                                                        text="caseEdit_CaseNumberLaunchPadForm.programmeIDStr"/></td>
                    <td class="frm-fld">${caseNumberLaunchPadFormBean.programmeIDStr}</td>

                </tr>

            </table>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td align="center">
                            <span class="caseEditPrompt"><spring:message
                                    code="caseEdit.form.prompt.delete.caseNumberLaunchPad"
                                    text="caseEdit.form.prompt.delete.caseNumberLaunchPad"/></span>
                            <br/><br/>
                        </td>
                    </tr>

                    <td>
                        <input type="hidden" name="caseNumberLaunchPadId" id="caseNumberLaunchPadId"
                               value="${caseNumberLaunchPadFormBean.id}">
                        <input type="submit" name="cancel" id="cancel"
                               value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                        <input type="submit" name="confirm" id="confirm"
                               value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>
                    </td>
                    </tr>
                </table>
            </div>
        </form:form>

    </div>
</div>
<%@include file="includes/footer.jsp" %>