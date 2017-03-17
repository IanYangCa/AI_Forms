<%@include file="includes/header.jsp" %>
<%@ page import="hc.radar.domain.online.users.User" %>
<%@ page import="hc.radar.app.controller.CpirsHelper" %>
<%@ page import="hc.radar.app.controller.ListOfIngredientsRow" %>
<%@ page import="hc.radar.app.controller.CaseEdit_ListOfIngredientsFormBean" %>

<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#packageName").focus();

    }

    $(document).ready(function () {
        var src = "${caseEdit_ListOfIngredientsFormBean.caseId}";
        case_tombstone_static(src, "${contextPath}", $("#src_tombstone_data"));
        $("#tombstone_btn").click(function() {case_tombstone_dynamic($("#dstCaseNo").val(), "${contextPath}")});
    });

    function setAction(v) {
        document.getElementById('action').value = 'listOfIngredientsFormAdd';
    }

</script>

<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_ListOfIngredientsAddForm">
        <h1><spring:message code="listOfIngredientsForm.formHeader.add"
                            text="listOfIngredientsForm.formHeader.add"/></h1>
        <form:form action="${contextPath}/app/caseedit_productspecification.htm"
                   modelAttribute="caseEdit_ListOfIngredientsFormBean"
                   id="formBean"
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
            <form:input path="regulatoryId" id="regulatoryId" type="hidden"/>
            <form:input path="addNewSpecification" id="addNewSpecification" type="hidden"/>
            <form:input path="disabled" id="disabled" type="hidden"/>
              <form:input path="formId" id="formId" type="hidden"/>
            <span><spring:message code="caseEdit.form.error.legend" text="caseEdit.form.error.legend"/></span><br/><br/>
            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <table class="form-table">
                <tr>
                    <td class="frm-lbl2"><spring:message code="listOfIngredientsForm.caseNumber"
                                                         text="listOfIngredientsForm.caseNumber"/></td>
                    <td class="frm-fld2"><strong>${caseEdit_ListOfIngredientsFormBean.caseNo}</strong></td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld">
                        <div id="src_tombstone_data"></div>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld"></td>

                </tr>
                <tr>
                    <td class="frm-lbl"><span class="required"> </span><spring:message
                            code="listOfIngredientsForm.productSubmissionMandatory"
                            text="listOfIngredientsForm.productSubmissionMandatory"/></td>

                    <c:if test="${caseEdit_ListOfIngredientsFormBean.packageName != ''}">
                        <td class="frm-fld">${caseEdit_ListOfIngredientsFormBean.packageName}</td>
                    </c:if>
                    <c:if test="${caseEdit_ListOfIngredientsFormBean.packageName == ''}">
                        <td class="frm-fld"><form:input path="packageName" id="packageName" type="text"
                                                        value="${caseEdit_ListOfIngredientsFormBean.packageName}"
                                                        size="100" maxlength="100"/></td>
                    </c:if>

                    <td class="frm-lbl2"><spring:message code="listOfIngredientsForm.accepted"
                                               text="listOfIngredientsForm.accepted"/></td>
                    <td class="frm-fld2"><span style='background-color: yellow;'>
                            ${caseEdit_ListOfIngredientsFormBean.acceptedString}
                            </span></td>
                    <!-- wma radar859 TODO  "<span style='background-color: yellow;'>"
                            + ${caseEdit_ListOfIngredientsFormBean.acceptedString}
                            + "</span>"
                            <td class="frm-fld2">${caseEdit_ListOfIngredientsFormBean.acceptedString}</td>
                     -->
                     
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="listOfIngredientsForm.receivedDate"
                                                        text="listOfIngredientsForm.receivedDate"/></td>
                    <td class="frm-fld">${caseEdit_ListOfIngredientsFormBean.dateSubmitted}</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="listOfIngredientsForm.regulatoryId"
                                                        text="listOfIngredientsForm.regulatoryId"/></td>
                    <td class="frm-fld"><strong>${caseEdit_ListOfIngredientsFormBean.regulatoryId}</strong></td>

                    <td class="frm-fld">
                        <div class="button-container alignLeft">

                            <c:choose>
                                <c:when test="${ !(isAuthorized && (disabledLink != '1')) || (caseEdit_ListOfIngredientsFormBean.disabled) }">
                                    <input type="submit" name="listOfIngredientsFormAccept"
                                           value="<spring:message code="listOfIngredientsForm.accept" text="listOfIngredientsForm.accept"/>"
                                           disabled='disabled' class='active'/>
                                </c:when>
                                <c:otherwise>
                                    <input type="submit" name="listOfIngredientsFormAccept"
                                           value="<spring:message code="listOfIngredientsForm.accept" text="listOfIngredientsForm.accept"/>"/>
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
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld"></td>
                </tr>
            </table>

            <table class="form-table">
                <tr>
                    <td class="display-table-container width100">
                        <display:table
                                requestURI="caseedit_productspecification.htm"
                                name="caseEdit_ListOfIngredientsFormBean.listOfIngredientsRows"
                                pagesize="10000" id="ingredientRow"
                                partialList="false" sort="list" defaultsort="1">
                            <%@include file="includes/displayTagLanguageSelection.jsp" %>

                            <display:column property="ingredientId" sortable="false" title=""
                                            class="hidden" headerClass="hidden"/>

                            <display:column sortable="true"
                                            titleKey="listOfIngredientsForm.ingredientName">
                                <a href="<%=request.getContextPath()%>/app/caseedit_productspecification.htm?action=listOfIngredientsFormView&caseId=${caseEdit_ListOfIngredientsFormBean.caseId}&incidentId=${caseEdit_ListOfIngredientsFormBean.incidentId}&dateSubmitted=${caseEdit_ListOfIngredientsFormBean.dateSubmitted}&validationValue=${ingredientRow.validationValue}&productIngredientId=${ingredientRow.productIngredientId}">
                                        ${ingredientRow.ingredientName}</a>
                            </display:column>

                            <display:column property="LCL" sortable="true"
                                            titleKey="listOfIngredientsForm.LCL"
                                            decorator="hc.radar.app.util.ShortTextWrapper"/>

                            <display:column property="UCL" sortable="true"
                                            titleKey="listOfIngredientsForm.UCL"
                                            decorator="hc.radar.app.util.ShortTextWrapper"/>

                            <display:column property="validationValue"
                                            sortable="true"
                                            titleKey="listOfIngredientsForm.validation"
                                            decorator="hc.radar.app.util.ShortTextWrapper"/>

                            <display:column property="mayContainString"
                                            sortable="true"
                                            titleKey="caseViewForm.productSpecification.mayContain"
                                            decorator="hc.radar.app.util.ShortTextWrapper"/>

                        </display:table></td>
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

            <table class="form-table">

                <tr>
                    <td class="alignRight">
                        <div class="button-container">

                            <form:form
                                    action="<%= request.getContextPath() + \"/app/caseedit_productspecification.htm\" %>"
                                    method="post">
                                <input type="hidden" name="ingredientId" id="ingredientId" value="">
                                <input type="hidden" name="ingredientName" id="ingredientName" value="">
                                <input type="hidden" name="ingredientNameTypeId" id="ingredientNameTypeId" value="">
                                <input type="hidden" name="LCL" id="LCL" value="">
                                <input type="hidden" name="NCL" id="NCL" value="">
                                <input type="hidden" name="UCL" id="UCL" value="">
                                <input type="hidden" name="validationId" id="validationId" value="">
                                <input type="hidden" name="validationValue" id="validationValue" value="">
                                <input type="hidden" name="productIngredientId" id="productIngredientId" value="">
                                <input type="hidden" name="condition" id="condition" value="">
                                <input type="hidden" name="conditionF" id="conditionF" value="">
                                <input type="hidden" name="conditionId" id="conditionId" value="">
                                <input type="hidden" name="conditionIdF" id="conditionIdF" value="">
                                <input type="hidden" name="mayContain" id="mayContain" value="">

                                <input type="hidden" name="action" id="action" value="">
                                <input type="submit" onclick="setAction(1)" name="listOfIngredientsFormAdd"
                                       value="<spring:message code="listOfIngredientsForm.add" text="listOfIngredientsForm.add"/>"/>
                                <input type="submit" name="listOfIngredientsFormBack"
                                       value="<spring:message code="listOfIngredientsForm.back" text="listOfIngredientsForm.back"/>"/>

                            </form:form>

                        </div>
                    </td>
                </tr>

            </table>

        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>
