<%@include file="includes/header.jsp" %>
<script type="text/javascript" src="<%=request.getContextPath() %>/resources/js/textAreaCheck.js"></script>
<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#otherName").focus();
    }
    $(document).ready(function () {

        var src = "${caseEdit_ProductOtherNameFormBean.caseId}";
        case_tombstone_toggle(src, "${contextPath}");

    });
</script>

<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_ProductOtherNameForm">

        <c:if test="${caseEdit_ProductOtherNameFormBean.id == null}">
            <h1><spring:message code="caseEdit_ProductOtherNameForm.add.title"
                                text="caseEdit_ProductOtherNameForm.add.title"/></h1>
        </c:if>
        <c:if test="${caseEdit_ProductOtherNameFormBean.id != null}">
            <h1><spring:message code="caseEdit_ProductOtherNameForm.edit.title"
                                text="caseEdit_ProductOtherNameForm.edit.title"/></h1>
        </c:if>

        <form:form action="${contextPath}/app/caseedit_productothername.htm"
                   modelAttribute="caseEdit_ProductOtherNameFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data">

            <span><spring:message code="caseEdit.form.error.legend" text="caseEdit.form.error.legend"/></span>

            <form:input path="id" id="id" type="hidden"/>
            <form:input path="productId" id="productId" type="hidden"/>

            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${caseEdit_ProductOtherNameFormBean.prompt }</strong></form:label>
            </p>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_ProductOtherNameForm.caseNo"
                                                        text="caseEdit_ProductOtherNameForm.caseNo"/></td>
                    <td class="frm-fld">
                        <strong>${caseEdit_ProductOtherNameFormBean.caseNo}</strong>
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
                    <td class="frm-lbl"><span class="required"> </span><spring:message
                            code="caseEdit_ProductOtherNameForm.otherName"
                            text="caseEdit_ProductOtherNameForm.otherName"/></td>
                    <td class="frm-fld" tabindex="1"><form:textarea path="otherName" id="otherName" type="text" row="1"
                                                                    cols="70"
                                                                    onkeyup="limitAreaFieldText(this,100);"/></td>
                </tr>
            </table>

            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td align="center">
                            <c:if test="${caseEdit_ProductOtherNameFormBean.id == null}">
                                <span class="caseEditPrompt"><spring:message
                                        code="caseEdit.form.prompt.add.productOtherName"
                                        text="caseEdit.form.prompt.add.productOtherName"/></span>
                                <br/><br/>
                            </c:if>
                            <c:if test="${caseEdit_ProductOtherNameFormBean.id != null}">
                                <span class="caseEditPrompt"><spring:message code="caseEdit.form.prompt.edit"
                                                                             text="caseEdit.form.prompt.edit"/></span>
                                <br/><br/>
                            </c:if>

                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type="hidden" name="caseId" id="caseId"
                                   value="${caseEdit_ProductOtherNameFormBean.caseId}"/>
                            <input type="hidden" name="caseNo" id="caseNo"
                                   value="${caseEdit_ProductOtherNameFormBean.caseNo}"/>

                            <input type="submit" name="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="save"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>

                        </td>
                    </tr>
                </table>
            </div>
        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>
