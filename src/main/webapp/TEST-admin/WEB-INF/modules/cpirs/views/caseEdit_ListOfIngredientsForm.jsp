<%@include file="includes/header.jsp" %>
<%@include file="archiveWizard_ProductIndexDisplay.jsp" %>
<%@ page import="hc.radar.domain.online.users.User" %>
<%@ page import="hc.radar.app.controller.CpirsHelper" %>
<%@ page import="hc.radar.app.controller.ListOfIngredientsRow" %>
<%@ page import="hc.radar.app.controller.CaseEdit_ListOfIngredientsFormBean" %>


<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {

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

    <div id="caseEdit_ListOfIngredientsForm">
        <%
            if ("ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
        %>
        <h1><spring:message code="caseEditForm.productSpecification.Summary.archiveWizard.title"
                            text="caseEditForm.productSpecification.Summary.archiveWizard.title"/></h1>
        <%
        } else {
        %>
        <h1><spring:message code="listOfIngredientsForm.formHeader" text="listOfIngredientsForm.formHeader"/></h1>
        <%
            }
        %>
        <form:form action="${contextPath}/app/caseedit_productspecification.htm"
                   modelAttribute="caseEdit_ListOfIngredientsFormBean"
                   id="listOfIngredientsFormBean"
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
            <form:input path="packageUUID" id="packageUUID" type="hidden"/>
            <form:input path="packageName" id="packageName" type="hidden"/>
            <form:input path="viewOnly" id="viewOnly" type="hidden" value="true"/>
            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
              <form:input path="formId" id="formId" type="hidden"/>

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
                    <td class="frm-lbl2"><spring:message code="listOfIngredientsForm.productSubmission"
                                                         text="listOfIngredientsForm.productSubmission"/></td>
					<!-- wma radar859 TODO  add bean.UUID for 4 ingredients raleted forms -->
                    <c:choose>
                       
                        <c:when test="${caseEdit_ListOfIngredientsFormBean.addNewSpecification || caseEdit_ListOfIngredientsFormBean.packageUUID == '0'}">
                            <td class="frm-fld2">${caseEdit_ListOfIngredientsFormBean.packageName}</td>
                        </c:when>
                        <c:otherwise>
                            <td class="frm-fld2"><a
                                    href="<%=request.getContextPath()%>/HtmlFormTemplateRetrieval?uuid=${caseEdit_ListOfIngredientsFormBean.packageUUID}&filename=${caseEdit_ListOfIngredientsFormBean.packageName}&caseId=${caseEdit_ListOfIngredientsFormBean.caseId}&formId=${caseEdit_ListOfIngredientsFormBean.formId}" onclick="window.open(this.href); return false;">${caseEdit_ListOfIngredientsFormBean.fileNameHtmlExtension}</a></td>
                        </c:otherwise>
                    </c:choose>

                    <td class="frm-lbl2" class="alignLeft"><spring:message code="listOfIngredientsForm.accepted"
                                                                           text="listOfIngredientsForm.accepted"/></td>
                    <td class="frm-fld2" class="alignLeft"><span style='background-color: yellow;'>
                            ${caseEdit_ListOfIngredientsFormBean.acceptedString}
                            </span></td>
                </tr>
                <tr>
                    <td class="frm-lbl2"><spring:message code="listOfIngredientsForm.receivedDate"
                                                         text="listOfIngredientsForm.receivedDate"/></td>
                    <td class="frm-fld2">${caseEdit_ListOfIngredientsFormBean.dateSubmitted}</td>
                </tr>
                <tr>
                    <td class="frm-lbl2"><spring:message code="listOfIngredientsForm.regulatoryId"
                                                         text="listOfIngredientsForm.regulatoryId"/></td>
                    <td class="frm-fld2"><strong>${caseEdit_ListOfIngredientsFormBean.regulatoryId}</strong></td>

                    <td class="alignLeft">
                        <div class="button-container">

                           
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
                            
                            
                            <!--  -->

                        </div>
                    </td>
                </tr>
            </table>

            <table class="form-table">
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
                                partialList="false" sort="list" defaultsort="1" defaultorder="ascending">
                            <%@include file="includes/displayTagLanguageSelection.jsp" %>

                            <display:column property="ingredientId" sortable="false" title=""
                                            class="hidden" headerClass="hidden"/>

                            <display:column sortable="true"
                                            titleKey="listOfIngredientsForm.ingredientName">
                                 <a href="<%=request.getContextPath()%>/app/caseedit_productspecification.htm?action=listOfIngredientsFormView&caseId=${caseEdit_ListOfIngredientsFormBean.caseId}&incidentId=${caseEdit_ListOfIngredientsFormBean.incidentId}&dateSubmitted=${caseEdit_ListOfIngredientsFormBean.dateSubmitted}&validationValue=${ingredientRow.validationValue}&productIngredientId=${ingredientRow.productIngredientId}&caseId=${caseEdit_ListOfIngredientsFormBean.caseId}&formId=${caseEdit_ListOfIngredientsFormBean.formId}">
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
                                <input type="hidden" name="action" id="action" value="">
                                <%
                                    if ("ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
                                %>
                                <input type="submit" name="cancelArchive"
                                       value="<spring:message code="formButton.cancelArchival" text="formButton.cancelArchival"/>"/>
                                <input type="submit" name="continueArchive"
                                       value="<spring:message code="formButton.nextStep" text="formButton.nextStep"/>"/>
                                <%
                                } else {
                                %>

                                <br/>

                                <!-- -->


                                <c:choose>
                                    <c:when test="${ !( isAuthorized && (disabledLink != '1')) }">
                                        <input type="submit" onclick="setAction(1)" name="listOfIngredientsFormAdd"
                                               value="<spring:message code="listOfIngredientsForm.add" text="listOfIngredientsForm.add" />"
                                               disabled='disabled' class='active'/>
                                        <input type="submit" name="listOfIngredientsFormBack" id="firstLink"
                                               value="<spring:message code="listOfIngredientsForm.back" text="listOfIngredientsForm.back"/>"/>
                                    </c:when>
                                    <c:otherwise>
                                        <%
                                            ListOfIngredientsRow listOfIngredientsRow =
                                                    (ListOfIngredientsRow) pageContext.getAttribute("ingredientRow");

                                            if (
                                                    (listOfIngredientsRow != null)
                                                    ) {
                                        %>
                                        <input type="submit" onclick="setAction(1)" name="listOfIngredientsFormAdd"
                                               id="firstLink"
                                               value="<spring:message code="listOfIngredientsForm.add" text="listOfIngredientsForm.add"/>"/>
                                        <input type="submit" name="listOfIngredientsFormBack"
                                               value="<spring:message code="listOfIngredientsForm.back" text="listOfIngredientsForm.back"/>"/>
                                        <% } else {%>
                                        <c:choose>
                                            <c:when test="${ !( isAuthorized && (disabledLink != '1')) }">
                                                <input type="submit" onclick="setAction(1)"
                                                       name="listOfIngredientsFormAdd"
                                                       value="<spring:message code="listOfIngredientsForm.add" text="listOfIngredientsForm.add"/>"
                                                       disabled='disabled' class='active'/>
                                                <input type="submit" name="listOfIngredientsFormBack" id="firstLink"
                                                       value="<spring:message code="listOfIngredientsForm.back" text="listOfIngredientsForm.back"/>"/>
                                            </c:when>
                                            <c:otherwise>
                                                <input type="submit" onclick="setAction(1)"
                                                       name="listOfIngredientsFormAdd" id="firstLink"
                                                       value="<spring:message code="listOfIngredientsForm.add" text="listOfIngredientsForm.add"/>"/>
                                                <input type="submit" name="listOfIngredientsFormBack"
                                                       value="<spring:message code="listOfIngredientsForm.back" text="listOfIngredientsForm.back"/>"/>
                                            </c:otherwise>
                                        </c:choose>

                                        <% }%>

                                    </c:otherwise>
                                </c:choose>
                                <!-- -->

                                <%
                                    }
                                %>

                            </form:form>

                        </div>
                    </td>
                </tr>

            </table>


        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>
<script type="text/javascript">
    function setFocus() {

        $("#firstLink").focus();


    }
</script>