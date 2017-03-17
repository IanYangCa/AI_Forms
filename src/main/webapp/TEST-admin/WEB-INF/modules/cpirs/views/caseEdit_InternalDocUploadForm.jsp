<%@include file="includes/header.jsp" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>

<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#effectiveDate").focus();
    }

    $(document).ready(function () {

        var src = "${caseEdit_InternalDocUploadFormBean.caseId}";
        case_tombstone_toggle(src, "${contextPath}");

    });
</script>

<div class="content">

    <c:set var="contextPath">
        <%=request.getContextPath()%>
    </c:set>

    <div id="caseEdit_InternalDocUploadForm">
        <h1>
            <spring:message code="caseDocUpload.formHeader.upload"
                            text="caseDocUpload.formHeader.upload"/>
        </h1>
        <form:form action="${contextPath}/app/caseedit_doc.htm"
                   modelAttribute="caseEdit_InternalDocUploadFormBean" name="frm"
                   method="post" enctype="multipart/form-data"
                   onsubmit="return validate();">

			<span><spring:message code="general.form.mandatory.field"
                                  text="general.form.mandatory.field"/></span>
            </br>
			<span><spring:message code="general.form.date.format"
                                  text="general.form.date.format"/></span>
            </br>
			<span><spring:message
                    code="caseDocUpload.form.upload.maxFileSize"
                    text="caseDocUpload.form.upload.maxFileSize"/></span>
            </br>

            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <form:input path="caseId" id="caseId" type="hidden"/>
            <form:input path="caseNo" id="caseNo" type="hidden"/>
            <p>
                <form:label for="prompt" path="prompt" cssClass="formPrompt">
                    <strong>${caseEdit_InternalDocUploadFormBean.prompt}</strong>
                </form:label>
            </p>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseSearchForm.caseNo" text="caseSearchForm.caseNo"/></td>
                    <td class="frm-fld">
                        <strong>${caseEdit_InternalDocUploadFormBean.caseNo }</strong>
						<span class="button-container">
				            <input type="button"
                                   value="<spring:message code="formButton.detail" text="formButton.detail"/>"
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
                    <td class="frm-lbl"><span class="required"><spring:message
                            code="caseDocUpload.form.effectiveDate"
                            text="caseDocUpload.form.effectiveDate"/></span></td>
                    <td class="frm-fld"><form:input type="text" id="effectiveDate" path="effectiveDate" cssClass="datePickerPlaceholderClass"/></td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message
                            code="caseDocUpload.form.authority"
                            text="caseDocUpload.form.authority"/></td>
                    <td class="frm-fld"><form:input path="author" id="author"
                                                    type="text" size="45"/></td>
                </tr>
                <tr>
                    <td class="frm-lbl"><span class="required"></span> <spring:message
                            code="caseDocUpload.form.title" text="caseDocUpload.form.title"/></td>
                    <td class="frm-fld"><form:input path="title" type="text"
                                                    size="45" maxlength="255"/></td>
                </tr>
                <tr>
                    <td class="frm-lbl"><span class="required"></span> <spring:message
                            code="caseDocUpload.form.type" text="caseDocUpload.form.type"/></td>
                    <td class="frm-fld"><form:select path="type"
                                                     style="width: 30em;">
                        <option value=""></option>
                        <form:options items="${caseDocType}"/>
                    </form:select></td>
                </tr>
                <tr>
                    <td class="frm-lbl"><span class="required"> </span> <spring:message
                            code="caseDocUpload.form.selectFile"
                            text="caseDocUpload.form.selectFile"/></td>
                    <td class="frm-fld"><form:input path="fileData" id="fileData"
                                                    type="file" size="60"/></td>
                </tr>
            </table>
            <br/>

            <div class="button-container alignRight">
                <table>
                    <tr>
                        <td align="center"><span class="caseEditPrompt"><spring:message
                                code="caseInternalDocUpload.form.prompt.upload"
                                text="caseInternalDocUpload.form.prompt.upload"/></span> <br/> <br/></td>
                    </tr>
                    <tr>
                        <td><input type="submit" name="cancel"
                                   value="<spring:message code="caseDocUpload.form.cancel" text="caseDocUpload.form.cancel"/>"/>
                            <input type="submit" name="upload"
                                   value="<spring:message code="caseDocUpload.form.upload" text="caseDocUpload.form.upload"/>"/>

                        </td>
                    </tr>
                </table>
            </div>
        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>