<%@include file="includes/header.jsp" %>
<%@include file="includes/checkJavaWebStart.jsp" %>
<%@page import="org.apache.commons.lang.StringUtils" %>
<script type="text/javascript" src="<%=request.getContextPath() %>/resources/js/textAreaCheck.js"></script>

<script type="text/javascript">


    function validate() {
        return true;
    }
    function setFocus() {
        $("#ingredientName").focus();
    }

    function checkJavaWebStart() {
        if (!(javawsInstalled || (navigator.userAgent.indexOf("Gecko") != -1))) {
            return window.location = '<%=request.getContextPath()%>/app/caseedit_productspecification.htm?action=downloadJavaWebStart&fromPage=edit';
        }
        else {
            return parent.location = '<%=request.getContextPath()%>/i5client.jnlp';
        }
    }

    function getElementInsideContainer(containerID, childID) {
        var elm;
        var elms = document.getElementById(containerID).getElementsByTagName("*");
        for (var i = 0; i < elms.length; i++) {
            if (elms[i].id === childID) {
                elm = elms[i];
                break;
            }
        }
        return elm;
    }

</script>

<script type="text/javascript">
    $(document).ready(function () {
        $("#editIngredientFormEditYesDisabled1").hide();

        $("#ingredientName").keypress(function () {
            $("#editIngredientFormEditYesDisabled1").show();
            $("#editIngredientFormEditYesDisabled2").hide();
            $("#editIngredientFormEditYesEnabled").hide();
            document.getElementById('validationId').selectedIndex = 5;
        });

        var src = "${caseEdit_IngredientFormBean.caseId}";
        case_tombstone_toggle(src, "${contextPath}");
    });
</script>

<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_EditIngredientForm">
        <h1><spring:message code="editIngredientForm.formHeader" text="editIngredientForm.formHeader"/></h1>
        <form:form action="${contextPath}/app/caseedit_productspecification.htm"
                   modelAttribute="caseEdit_IngredientFormBean"
                   name="frm"
                   id="ingredientFormId"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">

            <!-- Carry forward values -->
            <form:input path="caseId" id="caseId" type="hidden"/>
            <form:input path="caseNo" id="caseNo" type="hidden"/>
            <form:input path="incidentId" id="incidentId" type="hidden"/>
            <form:input path="dateSubmitted" id="dateSubmitted" type="hidden"/>
            <form:input path="productId" id="productId" type="hidden"/>
            <form:input path="productName" id="productName" type="hidden"/>
            <form:input path="packageName" id="packageName" type="hidden"/>
            <form:input path="ingredientId" id="ingredientId" type="hidden"/>
            <form:input path="ingredientNameTypeId" id="ingredientNameTypeId" type="hidden"/>
            <form:input path="productIngredientId" id="productIngredientId" type="hidden"/>
            <form:input path="conditionId" id="conditionId" type="hidden"/>
            <form:input path="conditionIdF" id="conditionIdF" type="hidden"/>
            <form:input path="condition" id="condition" type="hidden"/>
            <form:input path="conditionF" id="conditionF" type="hidden"/>
            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <input type="hidden" name="invalid" id="invalid" value="false">
  <form:input path="formId" id="formId" type="hidden"/>
            <form:input path="validationId" id="validationId" type="hidden"/>

            <c:choose>
                <c:when test="${caseEdit_IngredientFormBean.duplicate}">
                    <spring:message code="productSpecification.error.moreThanOneIngredientNamesFound"
                                    text="productSpecification.error.moreThanOneIngredientNamesFound"/>
                </c:when>
                <c:when test="${caseEdit_IngredientFormBean.substanceValidated}">
                    <spring:message code="productSpecification.info.substanceValidated"
                                    text="productSpecification.info.substanceValidated"/>
                </c:when>
            </c:choose>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.caseNo" text="caseViewForm.caseNo"/></td>
                    <td class="frm-fld">
                        <strong>${caseEdit_IngredientFormBean.caseNo }</strong>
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
                    <td class="frm-lbl"><spring:message code="ingredientForm.productName"
                                                        text="ingredientForm.productName"/></td>
                    <td class="frm-fld">${caseEdit_IngredientFormBean.productName}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="ingredientForm.receivedDate"
                                                        text="ingredientForm.receivedDate"/></td>
                    <td class="frm-fld">${caseEdit_IngredientFormBean.dateSubmitted}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="ingredientForm.productSubmission"
                                                        text="ingredientForm.productSubmission"/></td>

                    <c:choose>
                    	
                        <c:when test="${caseEdit_IngredientFormBean.addNewSpecification || (caseEdit_IngredientFormBean.packageUUID == '0')}">
                            <td class="frm-fld">${caseEdit_IngredientFormBean.packageName}</td>
                        </c:when>
                        <c:otherwise>
                            <td class="frm-fld"><a
                                    href="<%=request.getContextPath()%>/HtmlFormTemplateRetrieval?uuid=${caseEdit_IngredientFormBean.packageUUID}&filename=${caseEdit_IngredientFormBean.packageName}&caseId=${caseEdit_IngredientFormBean.caseId}&formId=${caseEdit_IngredientFormBean.formId}" onclick="window.open(this.href); return false;">
                                ${caseEdit_IngredientFormBean.fileNameHtmlExtension}</a></td>
                        </c:otherwise>
                    </c:choose>

                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="ingredientForm.ingredientName"
                                                        text="ingredientForm.ingredientName"/></td>
                    <td class="frm-fld">
						<form:textarea path="ingredientName" id="ingredientName" rows="20" cols="60" type="text"
                                    onkeyup="limitAreaFieldText(this,2000);"/>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld"></td>
                </tr>

                <tr>
                    <td class="frm-lbl"></td>
                    <td>
                        <div class="button-container">
                            <input type="submit" name="editIngredientFormValidate"
                                   value="<spring:message code="ingredientForm.validate" text="ingredientForm.validate"/>"/>
                        </div>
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

                <!--
        <tr>
            <td class="frm-lbl"><spring:message code="ingredientForm.ingredientNameType" text="ingredientForm.ingredientNameType"/></td>
            <td class="frm-fld">${caseEdit_IngredientFormBean.ingredientNameTypeValue}</td>
        </tr>
        -->

                <tr>
                    <td class="frm-lbl"><spring:message code="ingredientForm.LCL" text="ingredientForm.LCL"/></td>
                    <td class="frm-fld"><form:input path="LCL" type="text" size="10"/></td>
                </tr>
                <!--
        <tr>
            <td class="frm-lbl"><spring:message code="ingredientForm.NCL" text="ingredientForm.NCL"/></td>
            <td class="frm-fld"><form:input path="NCL" type="text" size="10"/></td>
        </tr>
        -->
                <tr>
                    <td class="frm-lbl"><spring:message code="ingredientForm.UCL" text="ingredientForm.UCL"/></td>
                    <td class="frm-fld"><form:input path="UCL" type="text" size="10"/></td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="ingredientForm.mayContain"
                                                        text="ingredientForm.mayContain"/></td>
                    <td class="frm-fld">
                        <form:checkbox path="mayContain"/>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="ingredientForm.validation"
                                                        text="ingredientForm.validation"/></td>
                    <td class="frm-fld">${caseEdit_IngredientFormBean.validationValue}</td>
                    <!--
            <td class="frm-fld">
				<form:select path="validationId" id="validationId">
					<form:options items="${caseEdit_IngredientFormBean.validationMap}"/>
				</form:select>
            </td>
            -->
                </tr>


                <tr>
                    <td class="frm-lbl"><spring:message code="ingredientForm.condition"
                                                        text="ingredientForm.condition"/></td>
                    <td class="frm-fld">
                        <!--
            	<form:textarea path="conditionD" type="text" row="4" cols="60" readonly="true"/>
            	-->
                        <textarea type="text" row="4" cols="60"
                                  readonly="true">${caseEdit_IngredientFormBean.conditionD}</textarea>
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

            </table>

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
                            <input type="submit" name="editIngredientFormEditNo" id="editIngredientFormEditNo"
                                   value="<spring:message code="editIngredientForm.editNo" text="editIngredientForm.editNo"/>"/>
                            <input type="submit" name="editIngredientFormEditYes"
                                   id="editIngredientFormEditYesDisabled1"
                                   value="<spring:message code="editIngredientForm.editYes" text="editIngredientForm.editYes"/>"
                                   disabled='disabled' class='active'/>

                            <c:choose>
                                <c:when test="${isAuthorized && caseEdit_IngredientFormBean.validx}">
                                    <input type="submit" name="editIngredientFormEditYes"
                                           id="editIngredientFormEditYesEnabled"
                                           value="<spring:message code="editIngredientForm.editYes" text="editIngredientForm.editYes"/>"/>
                                </c:when>
                                <c:otherwise>
                                    <input type="submit" name="editIngredientFormEditYes"
                                           id="editIngredientFormEditYesDisabled2"
                                           value="<spring:message code="editIngredientForm.editYes" text="editIngredientForm.editYes"/>"
                                           disabled='disabled' class='active'/>
                                </c:otherwise>
                            </c:choose>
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
                <td class="frm-fld">${caseEdit_IngredientFormBean.ingredientId}</td>
            </tr>
            <tr>
                <td class="frm-lbl">
                    <spring:message code="subject.substance.form.conditionId"
                                    text="subject.substance.form.conditionId"/>
                </td>
                <td class="frm-fld">${caseEdit_IngredientFormBean.conditionIdD}</td>
            </tr>
        </table>

    </div>
</div>


<%@include file="includes/footer.jsp" %>
