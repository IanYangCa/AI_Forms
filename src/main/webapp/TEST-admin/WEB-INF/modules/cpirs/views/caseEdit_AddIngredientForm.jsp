<%@include file="includes/header.jsp"%>
<%@include file="includes/checkJavaWebStart.jsp"%>
<%@ page import="hc.radar.app.controller.CaseEdit_IngredientFormBean"%>
<script type="text/javascript" src="<%=request.getContextPath() %>/resources/js/textAreaCheck.js"></script>

<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $('#ingredientName').focus();
    }

    function checkJavaWebStart() {
        if (!(javawsInstalled || (navigator.userAgent.indexOf("Gecko") != -1))) {
            return window.location = '<%=request.getContextPath()%>/app/caseedit_productspecification.htm?action=downloadJavaWebStart&fromPage=add';
        }
        else {
            return parent.location = '<%=request.getContextPath()%>
	/i5client.jnlp';
		}
	}
</script>

<script type="text/javascript">
	$(document).ready(function() {
		$("#addIngredientFormAddYesDisabled1").hide();

		$("#ingredientName").keypress(function() {
			$("#addIngredientFormAddYesDisabled1").show();
			$("#addIngredientFormAddYesDisabled2").hide();
			$("#addIngredientFormAddYesEnabled").hide();
			document.getElementById('validationId').selectedIndex = 5;
		});
	});
</script>

<div class="content">

	<c:set var="contextPath">
		<%=request.getContextPath()%>
	</c:set>

	<div id="caseEdit_AddIngredientForm">
		<h1>
			<spring:message code="addIngredientForm.formHeader"
				text="addIngredientForm.formHeader" />
		</h1>

		<c:if test="${not empty caseEdit_IngredientFormBean.locker}">
			<div class="deepyellowBG">
				<spring:message code="caseViewForm.caseLockedBy" />
				&nbsp;${caseEdit_IngredientFormBean.locker}
			</div>
		</c:if>
		<c:if
			test="${isSuperUser && (not empty caseEdit_IngredientFormBean.locker)}">
			<a
				href="<%=request.getContextPath()%>/app/caseedit_productspecification.htm?action=unlockView3&caseId=${caseEdit_IngredientFormBean.caseId}&incidentId=${caseEdit_IngredientFormBean.incidentId}"
				id="unlockView3"> <spring:message code="caseViewForm.unlock" />
			</a>
		</c:if>

		<form:form
			action="${contextPath}/app/caseedit_productspecification.htm"
			modelAttribute="caseEdit_IngredientFormBean" name="frm" method="post"
			enctype="multipart/form-data" onsubmit="return validate();">

			<!-- Carry forward values -->
			<form:input path="caseId" id="caseId" type="hidden" />
			<form:input path="caseNo" id="caseNo" type="hidden" />
			<form:input path="incidentId" id="incidentId" type="hidden" />
			<form:input path="dateSubmitted" id="dateSubmitted" type="hidden" />
			<form:input path="productId" id="productId" type="hidden" />
			<form:input path="productName" id="productName" type="hidden" />
			<form:input path="ingredientId" id="ingredientId" type="hidden" />
			<form:input path="ingredientNameTypeId" id="ingredientNameTypeId"
				type="hidden" />
			<form:input path="productIngredientId" id="productIngredientId"
				type="hidden" />
			<form:input path="regulatoryId" id="regulatoryId" type="hidden" />
			<form:input path="addNewSpecification" id="addNewSpecification"
				type="hidden" />
			<form:input path="packageName" id="packageName" type="hidden" />
			<form:input path="packageUUID" id="packageUUID" type="hidden" />
			<form:input path="conditionId" id="conditionId" type="hidden" />
			<form:input path="conditionIdF" id="conditionIdF" type="hidden" />
			<form:input path="condition" id="condition" type="hidden" />
			<form:input path="conditionF" id="conditionF" type="hidden" />
			<form:errors path="*" cssClass="formError" htmlEscape="false" />
  			<form:input path="formId" id="formId" type="hidden"/>
			<form:input path="validationId" id="validationId" type="hidden" />

			<c:choose>
				<c:when test="${caseEdit_IngredientFormBean.duplicate}">
					<spring:message
						code="productSpecification.error.moreThanOneIngredientNamesFound"
						text="productSpecification.error.moreThanOneIngredientNamesFound" />
				</c:when>
				<c:when test="${caseEdit_IngredientFormBean.substanceValidated}">
					<spring:message code="productSpecification.info.substanceValidated"
						text="productSpecification.info.substanceValidated" />
				</c:when>
			</c:choose>

			<table class="form-table">
				<tr>
					<td class="frm-lbl"><spring:message
							code="ingredientForm.productName"
							text="ingredientForm.productName" /></td>
					<td class="frm-fld">${caseEdit_IngredientFormBean.productName}</td>
				</tr>
				<tr>
					<td class="frm-lbl"><spring:message
							code="ingredientForm.receivedDate"
							text="ingredientForm.receivedDate" /></td>
					<td class="frm-fld">${caseEdit_IngredientFormBean.dateSubmitted}</td>
				</tr>
				<tr>
					<td class="frm-lbl"><spring:message
							code="ingredientForm.productSubmission"
							text="ingredientForm.productSubmission" /></td>
					<c:choose>
						
						<c:when test="${caseEdit_IngredientFormBean.addNewSpecification || caseEdit_IngredientFormBean.packageUUID == '0'}">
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
					<td class="frm-lbl"><spring:message
							code="ingredientForm.ingredientName"
							text="ingredientForm.ingredientName" /></td>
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

							<c:choose>
								<c:when test="${ (empty caseEdit_IngredientFormBean.locker) }">
									<input type="submit" name="addIngredientFormValidate"
										value="<spring:message code="ingredientForm.validate" text="ingredientForm.validate"/>" />
								</c:when>
								<c:otherwise>
									<input type="submit" name="addIngredientFormValidate"
										value="<spring:message code="ingredientForm.validate" text="ingredientForm.validate"/>"
										class="active" disabled="disabled" />
								</c:otherwise>
							</c:choose>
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
					<td class="frm-lbl"><spring:message code="ingredientForm.LCL"
							text="ingredientForm.LCL" /></td>
					<td class="frm-fld"><form:input path="LCL" type="text"
							size="10" /></td>
				</tr>
				<!--
        <tr>
            <td class="frm-lbl"><spring:message code="ingredientForm.NCL" text="ingredientForm.NCL"/></td>
            <td class="frm-fld"><form:input path="NCL" type="text" size="10"/></td>
        </tr>
        -->
				<tr>
					<td class="frm-lbl"><spring:message code="ingredientForm.UCL"
							text="ingredientForm.UCL" /></td>
					<td class="frm-fld"><form:input path="UCL" type="text"
							size="10" /></td>
				</tr>

				<tr>
					<td class="frm-lbl"><spring:message
							code="ingredientForm.mayContain" text="ingredientForm.mayContain" /></td>
					<td class="frm-fld"><form:checkbox path="mayContain" /></td>
				</tr>

				<tr>
					<td class="frm-lbl"><spring:message
							code="ingredientForm.validation" text="ingredientForm.validation" /></td>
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
					<td class="frm-lbl"><spring:message
							code="ingredientForm.condition" text="ingredientForm.condition" /></td>
					<td class="frm-fld">
						<!--
            	<form:textarea path="conditionD" type="text" row="4" cols="60" readonly="true"/>
            	--> <textarea type="text" row="4" cols="60" readonly="true">${caseEdit_IngredientFormBean.conditionD}</textarea>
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

			<br />

			<div class="button-container alignCenter">
				<table>
					<tr>
						<td align="center"><span class="caseEditPrompt"><spring:message
									code="addIngredientForm.prompt.add"
									text="addIngredientForm.prompt.add" /></span> <br /> <br /></td>
					</tr>
					<tr>
						<td><input type="submit" name="addIngredientFormAddNo"
							value="<spring:message code="addIngredientForm.addNo" text="addIngredientForm.addNo"/>" />
							<input type="submit" name="addIngredientFormAddYes"
							id="addIngredientFormAddYesDisabled1"
							value="<spring:message code="addIngredientForm.addYes" text="addIngredientForm.addYes"/>"
							disabled='disabled' class='active' /> <c:choose>
								<c:when
									test="${ isAuthorized && caseEdit_IngredientFormBean.validx}">
									<input type="submit" name="addIngredientFormAddYes"
										id="addIngredientFormAddYesEnabled"
										value="<spring:message code="addIngredientForm.addYes" text="addIngredientForm.addYes"/>" />
								</c:when>
								<c:otherwise>
									<input type="submit" name="addIngredientFormAddYes"
										id="addIngredientFormAddYesDisabled2"
										value="<spring:message code="addIngredientForm.addYes" text="addIngredientForm.addYes"/>"
										disabled='disabled' class='active' />
								</c:otherwise>
							</c:choose></td>
					</tr>
				</table>
			</div>

		</form:form>

		<br />
		<table class="form-table">
			<tr>
				<td class="frm-lbl"><strong> <spring:message
							code="subject.substance.form.registration.info"
							text="subject.substance.form.registration.info" />
				</strong></td>
				<td class="frm-fld"></td>
			</tr>
			<tr>
				<td class="frm-lbl"><spring:message
						code="subject.substance.form.iuclidId"
						text="subject.substance.form.iuclidId" /></td>
				<td class="frm-fld">${caseEdit_IngredientFormBean.ingredientId}</td>
			</tr>
			<tr>
				<td class="frm-lbl"><spring:message
						code="subject.substance.form.conditionId"
						text="subject.substance.form.conditionId" /></td>
				<td class="frm-fld">${caseEdit_IngredientFormBean.conditionIdD}</td>
			</tr>
		</table>

	</div>
</div>
<%@include file="includes/footer.jsp"%>
