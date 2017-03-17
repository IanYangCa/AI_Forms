<%@include file="includes/header.jsp" %>

<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#deleteNo").focus();
    }
    $(document).ready(function () {

        var src = "${caseEdit_ListOfIngredientsDeleteFormBean.caseId}";
        case_tombstone_toggle(src, "${contextPath}");

    })
</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_ListOfIngredientsDeleteForm">
        <h1><spring:message code="listOfIngredientsDelete.formHeader.delete"
                            text="listOfIngredientsDelete.formHeader.delete"/></h1>

        <c:if test="${not empty caseEdit_ListOfIngredientsDeleteFormBean.locker}">
            <div class="deepyellowBG"><spring:message
                    code="caseViewForm.caseLockedBy"/>&nbsp;${caseEdit_ListOfIngredientsDeleteFormBean.locker}</div>
        </c:if>
        <c:if test="${isSuperUser && (not empty caseEdit_ListOfIngredientsDeleteFormBean.locker)}">
            <a href="<%=request.getContextPath()%>/app/caseedit_productspecification.htm?action=unlockView2&caseId=${caseEdit_ListOfIngredientsDeleteFormBean.caseId}&incidentId=${caseEdit_ListOfIngredientsDeleteFormBean.incidentId}&dateSubmitted=${caseEdit_ListOfIngredientsDeleteFormBean.dateSubmitted}&uuid=${caseEdit_ListOfIngredientsDeleteFormBean.uuid}"
               id="unlockView2">
                <spring:message code="caseViewForm.unlock"/>
            </a>
        </c:if>

        <form:form action="${contextPath}/app/caseedit_productspecification.htm"
                   modelAttribute="caseEdit_ListOfIngredientsDeleteFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">

            <form:input path="caseId" id="caseId" type="hidden"/>
            <form:input path="caseNo" id="caseNo" type="hidden"/>
            <form:input path="incidentId" id="incidentId" type="hidden"/>
            <form:input path="dateSubmitted" id="dateSubmitted" type="hidden"/>
            <form:input path="incidentName" id="incidentName" type="hidden"/>
            <form:input path="uuid" id="uuid" type="hidden"/>
            <form:input path="formId" id="formId" type="hidden"/>
            <form:errors path="*" cssClass="formError" htmlEscape="false"/>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseSearchForm.caseNo" text="caseSearchForm.caseNo"/></td>
                    <td class="frm-fld">
                        <strong>${caseEdit_ListOfIngredientsDeleteFormBean.caseNo }</strong>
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
                    <td class="frm-lbl"><spring:message code="listOfIngredientsDelete.form.dateSubmitted"
                                                        text="listOfIngredientsDelete.form.dateSubmitted"/></td>
                    <td class="frm-fld">${caseEdit_ListOfIngredientsDeleteFormBean.dateSubmitted }</td>
                </tr>
				<tr>
                    <td class="frm-lbl"><spring:message code="listOfIngredientsDelete.form.productSpecificationName"
                                                        text="listOfIngredientsDelete.form.productSpecificationName"/></td>
                    <c:choose> 
                    <c:when test="${caseEdit_ListOfIngredientsDeleteFormBean.packageUUID == '0'}"> 
                      <td class="frm-fld2">${caseEdit_ListOfIngredientsDeleteFormBean.filename}</td>
                    </c:when>                                  
                     <c:otherwise>                                   
                                                        
                    <td class="frm-fld"><a
                                    href="<%=request.getContextPath()%>/HtmlFormTemplateRetrieval?uuid=${caseEdit_ListOfIngredientsDeleteFormBean.packageUUID}&filename=${caseEdit_ListOfIngredientsDeleteFormBean.filename}&caseId=${caseEdit_ListOfIngredientsDeleteFormBean.caseId}&formId=${caseEdit_ListOfIngredientsDeleteFormBean.formId}" onclick="window.open(this.href); return false;">
                                ${caseEdit_ListOfIngredientsDeleteFormBean.fileNameHtmlExtension}</a></td>
                      </c:otherwise>
                      </c:choose>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="listOfIngredientsDelete.form.ingredients"
                                                        text="listOfIngredientsDelete.form.ingredients"/></td>
                    <td class="frm-fld">
                        <form:textarea path="ingredients" id="ingredients" type="text" row="4" cols="60"/>
                    </td>
                </tr>

            </table>

            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td align="center">
                            <span class="caseEditPrompt"><spring:message
                                    code="listOfIngredientsDelete.form.prompt.delete"
                                    text="listOfIngredientsDelete.form.prompt.delete"/></span>
                            <br/><br/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type="submit" name="deleteNo" id="deleteNo"
                                   value="<spring:message code="listOfIngredientsDelete.form.no" text="listOfIngredientsDelete.form.no"/>"/>

                            <c:choose>
                                <c:when test="${ (empty caseEdit_ListOfIngredientsDeleteFormBean.locker) && isAuthorized }">
                                    <input type="submit" name="deleteYes" id="deleteYes"
                                           value="<spring:message code="listOfIngredientsDelete.form.yes" text="listOfIngredientsDelete.form.yes"/>"/>
                                </c:when>
                                <c:otherwise>
                                    <input type="submit" name="deleteYes" id="deleteYes"
                                           value="<spring:message code="listOfIngredientsDelete.form.yes" text="listOfIngredientsDelete.form.yes"/>"
                                           class="active" disabled="disabled"/>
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
