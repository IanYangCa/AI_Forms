<%@ page import="hc.radar.domain.online.users.User" %>
<%@ page import="hc.radar.app.controller.CpirsHelper" %>
<%@ page import="hc.radar.app.service.CpirsServiceConstants" %>

<%@include file="includes/header.jsp" %>
<%@include file="includes/checkJavaWebStart.jsp" %>


<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#edit").focus();
    }

    function checkJavaWebStart() {
        if (!(javawsInstalled || (navigator.userAgent.indexOf("Gecko") != -1))) {
            return window.location = '<%=request.getContextPath()%>/app/caseedit_productspecification.htm?action=downloadJavaWebStart&fromPage=view';
        }
        else {
            return parent.location = '<%=request.getContextPath()%>/i5client.jnlp';
        }
    }
    $(document).ready(function () {
        var src = "${caseEdit_IngredientFormBean.caseId}";
        case_tombstone_static(src, "${contextPath}");
    });
</script>


<div class="content">

    <c:set var="contextPath    ">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_ViewIngredientForm">
        <h1><spring:message code="viewIngredientForm.formHeader" text="viewIngredientForm.formHeader"/></h1>

        <c:if test="${not empty caseEdit_IngredientFormBean.locker}">
            <div class="deepyellowBG"><spring:message
                    code="caseViewForm.caseLockedBy"/>&nbsp;${caseEdit_IngredientFormBean.locker}</div>
        </c:if>
        <c:if test="${isSuperUser && (not empty caseEdit_IngredientFormBean.locker)}">
            <a href="<%=request.getContextPath()%>/app/caseedit_productspecification.htm?action=unlockView&caseId=${caseEdit_IngredientFormBean.caseId}&incidentId=${caseEdit_IngredientFormBean.incidentId}&dateSubmitted=${caseEdit_IngredientFormBean.dateSubmitted}&validationValue=${caseEdit_IngredientFormBean.validationValue}&productIngredientId=${caseEdit_IngredientFormBean.productIngredientId}"
               id="unlockView">
                <spring:message code="caseViewForm.unlock"/>
            </a>
        </c:if>

        <form:form action="${contextPath}/app/caseedit_productspecification.htm"
                   modelAttribute="caseEdit_IngredientFormBean"
                   name="frm"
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
            <form:input path="ingredientId" id="ingredientId" type="hidden"/>
            <form:input path="ingredientName" id="ingredientName" type="hidden"/>
            <form:input path="ingredientNameTypeId" id="ingredientNameTypeId" type="hidden"/>
            <form:input path="LCL" id="LCL" type="hidden"/>
            <form:input path="NCL" id="NCL" type="hidden"/>
            <form:input path="UCL" id="UCL" type="hidden"/>
            <form:input path="validationId" id="validationId" type="hidden"/>
            <form:input path="conditionId" id="conditionId" type="hidden"/>
            <form:input path="conditionIdF" id="conditionIdF" type="hidden"/>
            <form:input path="condition" id="condition" type="hidden"/>
            <form:input path="conditionF" id="conditionF" type="hidden"/>
            <form:input path="productIngredientId" id="productIngredientId" type="hidden"/>
            <form:input path="regulatoryId" id="regulatoryId" type="hidden"/>
            <form:input path="viewOnly" id="viewOnly" type="hidden" value="${caseEdit_IngredientFormBean.viewOnly}"/>
            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
  <form:input path="formId" id="formId" type="hidden"/>
            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.caseNo" text="caseViewForm.caseNo"/></td>
                    <td class="frm-fld">
                        <strong>${caseEdit_IngredientFormBean.caseNo }</strong>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld">
                        <div id="tombstone_data"></div>
                    </td>
                </tr>
                <tr>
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
                        <form:textarea path="ingredientName" id="ingredientName" type="text" row="4" cols="60"
                                       readonly="true"/>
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
                    <td class="frm-fld">${caseEdit_IngredientFormBean.LCL}</td>
                </tr>
                <!--
        <tr>
            <td class="frm-lbl"><spring:message code="ingredientForm.NCL" text="ingredientForm.NCL"/></td>
            <td class="frm-fld">${caseEdit_IngredientFormBean.NCL}</td>
        </tr>
        -->
                <tr>
                    <td class="frm-lbl"><spring:message code="ingredientForm.UCL" text="ingredientForm.UCL"/></td>
                    <td class="frm-fld">${caseEdit_IngredientFormBean.UCL}</td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="ingredientForm.mayContain"
                                                        text="ingredientForm.mayContain"/></td>
                    <td class="frm-fld">
                        <form:checkbox path="mayContain" disabled="true"/>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="ingredientForm.validation"
                                                        text="ingredientForm.validation"/></td>
                    <td class="frm-fld">${caseEdit_IngredientFormBean.validationValue}</td>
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


                        <td>

                            <c:choose>
                                <c:when test="${ (empty caseEdit_IngredientFormBean.locker) && isAuthorized && (disabledLink != '1') }">
                                    <a href="<%=request.getContextPath()%>/app/caseedit_productspecification.htm?action=listOfIngredientsFormEdit&caseId=${caseEdit_IngredientFormBean.caseId}&incidentId=${caseEdit_IngredientFormBean.incidentId}&dateSubmitted=${caseEdit_IngredientFormBean.dateSubmitted}&validationValue=${caseEdit_IngredientFormBean.validationValue}&productIngredientId=${caseEdit_IngredientFormBean.productIngredientId}&caseId=${caseEdit_IngredientFormBean.caseId}&formId=${caseEdit_IngredientFormBean.formId}"
                                       id="edit">
                                        <spring:message code="formButton.edit" text="formButton.edit"/></a>
                                </c:when>
                                <c:otherwise>
                                    <input type="submit" name="edit" id="edit"
                                           value="<spring:message code="formButton.edit" text="formButton.edit"/>"
                                           class="active" disabled="disabled"/>
                                </c:otherwise>
                            </c:choose>
                        </td>

                        <td>
                            <c:choose>
                                <c:when test="${ (empty caseEdit_IngredientFormBean.locker) && isAuthorized && (disabledLink != '1') }">
                                    <a href="<%=request.getContextPath()%>/app/caseedit_productspecification.htm?action=listOfIngredientsFormDelete&caseId=${caseEdit_IngredientFormBean.caseId}&incidentId=${caseEdit_IngredientFormBean.incidentId}&dateSubmitted=${caseEdit_IngredientFormBean.dateSubmitted}&validationValue=${caseEdit_IngredientFormBean.validationValue}&productIngredientId=${caseEdit_IngredientFormBean.productIngredientId}&caseId=${caseEdit_IngredientFormBean.caseId}&formId=${caseEdit_IngredientFormBean.formId}"
                                       id="delete">
                                        <spring:message code="formButton.delete" text="formButton.delete"/></a>
                                </c:when>
                                <c:otherwise>
                                    <input type="submit" name="delete" id="delete"
                                           value="<spring:message code="formButton.delete" text="formButton.delete"/>"
                                           class="active" disabled="disabled"/>
                                </c:otherwise>
                            </c:choose>
                        </td>

                        <td>
                            <input type="submit" name="viewIngredientFormBack" id="viewIngredientFormBack"
                                   value="<spring:message code="formButton.cancel" text="formButton.cancel"/>"/>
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
