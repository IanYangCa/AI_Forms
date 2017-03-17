<%@include file="includes/header.jsp" %>

<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {

    }
</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_ExternalDocMoveForm">
        <h1><spring:message code="caseExternalDocMove.formHeader.move" text="caseExternalDocMove.formHeader.move"/></h1>
        <form:form action="${contextPath}/app/caseedit_externaldoc.htm"
                   modelAttribute="caseEdit_ExternalDocDeleteMoveFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">

            <form:input path="caseId" id="caseId" type="hidden"/>
            <form:input path="caseNo" id="caseNo" type="hidden"/>
            <form:input path="incidentId" id="incidentId" type="hidden"/>
            <form:input path="dateSubmitted" id="dateSubmitted" type="hidden"/>
            <form:input path="title" id="title" type="hidden"/>
            <form:errors path="*" cssClass="formError" htmlEscape="false"/>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseSearchForm.caseNo" text="caseSearchForm.caseNo"/></td>
                    <td class="frm-fld"><strong>${caseEdit_ExternalDocDeleteMoveFormBean.caseNo }</strong></td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseExternalDocMove.form.dateSubmitted"
                                                        text="caseExternalDocMove.form.dateSubmitted"/></td>
                    <td class="frm-fld">${caseEdit_ExternalDocDeleteMoveFormBean.dateSubmitted }</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseExternalDocMove.form.title"
                                                        text="caseExternalDocMove.form.title"/></td>
                    <td class="frm-fld">${caseEdit_ExternalDocDeleteMoveFormBean.title }</td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="caseExternalDocMove.form.filenames"
                                                        text="caseExternalDocMove.form.filenames"/></td>
                    <td class="frm-fld">
                        <form:textarea path="files" id="files" type="text" row="4" cols="60" readonly="true"
                                       style="color:#888;"/>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld"></td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld"></td>
                </tr>


                <tr>
                    <td class="frm-lbl"><spring:message code="caseExternalDocMove.form.moveOption"
                                                        text="caseExternalDocMove.form.moveOption"/></td>
                    <td class="frm-fld">
                        <input type="radio" name="moveSubmission" value="0" checked/> <spring:message
                            code="caseExternalDocMove.form.moveOption0" text="caseExternalDocMove.form.moveOption0"/>
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                        <form:input path="toCaseNumber" id="toCaseNumber" type="text" size="20"/>
                        <br/>
                        <input type="radio" name="moveSubmission" value="1"/> <spring:message
                            code="caseExternalDocMove.form.moveOption1" text="caseExternalDocMove.form.moveOption1"/>
                    </td>
                </tr>

            </table>

            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td align="center">
                            <span class="caseEditPrompt"><spring:message code="caseExternalDocMove.form.prompt.move"
                                                                         text="caseExternalDocMove.form.prompt.move"/></span>
                            <br/><br/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type="submit" name="moveNo"
                                   value="<spring:message code="caseExternalDocMove.form.no" text="caseExternalDocMove.form.no"/>"/>
                            <input type="submit" name="moveYes"
                                   value="<spring:message code="caseExternalDocMove.form.yes" text="caseExternalDocMove.form.yes"/>"/>
                        </td>
                    </tr>
                </table>
            </div>
        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>
