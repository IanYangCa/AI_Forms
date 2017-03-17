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

    $(document).ready(function () {

        var src = "${caseDeleteFormBean.id}";
        case_tombstone_static(src, "${contextPath}");

    });
</script>

<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_CaseMetaForm">

        <h1><spring:message code="caseEdit_CaseDeleteForm.title" text="caseEdit_CaseDeleteForm.title"/></h1>
        <c:if test="${not empty caseDeleteFormBean.locker}">
            <div class="deepyellowBG"><spring:message
                    code="caseViewForm.caseLockedBy"/>&nbsp;${caseDeleteFormBean.locker}</div>
        </c:if>
        <c:if test="${(sessionScope.isAuthorized || isSuperUser) && (not empty caseDeleteFormBean.locker)}">
            <a href="<%= request.getContextPath()%>/app/caseedit_casedelete.htm?id=${caseDeleteFormBean.id}&action=unlock">
                <spring:message code="caseViewForm.unlockCase"/>
            </a>
        </c:if>
        <form:form action="${contextPath}/app/caseedit_casedelete.htm"
                   modelAttribute="caseDeleteFormBean"
                   name="frm"
                   method="post"
                   onsubmit="return validate();">

            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <form:input path="id" id="id" type="hidden"/>
            <form:input path="caseNo" id="caseNo" type="hidden"/>
            <form:input path="subjectXId" id="subjectXId" type="hidden"/>
            <form:input path="subjectXName" id="subjectXName" type="hidden"/>
            <form:input path="actionSearch" id="actionSearch" type="hidden"/>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseDeleteForm.caseNo"
                                                        text="caseEdit_CaseDeleteForm.caseNo"/></td>
                    <td class="frm-fld"><strong>${caseDeleteFormBean.caseNo}</strong></td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld">
                        <div id="tombstone_data"></div>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld"><br/></td>
                </tr>
            </table>
            </td>
            </tr>
            </table>

            <br/>

            <div class="button-container alignCenter">
                <table width="100%">
                    <tr>
                        <td align="center">
                 	<span class="caseEditPrompt">
                 	<spring:message code="caseEdit_CaseDeleteForm.info1" text="caseEdit_CaseDeleteForm.info1"/>
                 	</span>
                        </td>
                    </tr>
                    <tr>
                        <!-- 					<td align="center"> -->
                        <!--                  	<span class="caseEditPrompt"> -->
                            <%--                  	<spring:message code="caseEdit_CaseDeleteForm.info2" text="caseEdit_CaseDeleteForm.info2"/> --%>
                        <!--                  	</span> -->
                        <!--                  	<br/><br/> -->
                        <!-- 					</td> -->
                        <td align="center">
                            <c:choose>
                                <c:when test="${caseDeleteFormBean.subjectXId == 1}">
							<span class="caseEditPrompt"><spring:message code="caseEdit_CaseDeleteForm.infoProduct"
                                                                         text="caseEdit_CaseDeleteForm.infoProduct"/></span>
                                </c:when>
                                <c:when test="${caseDeleteFormBean.subjectXId == 2}">
							<span class="caseEditPrompt"><spring:message code="caseEdit_CaseDeleteForm.infoSubstance"
                                                                         text="caseEdit_CaseDeleteForm.infoSubstance"/></span>
                                </c:when>
                                <c:when test="${caseDeleteFormBean.subjectXId == 3}">
							<span class="caseEditPrompt"><spring:message code="caseEdit_CaseDeleteForm.infoContact"
                                                                         text="caseEdit_CaseDeleteForm.infoContact"/></span>
                                </c:when>
                                <c:otherwise>
							<span class="caseEditPrompt"><spring:message code="caseEdit_CaseDeleteForm.infoSubjectX"
                                                                         text="caseEdit_CaseDeleteForm.infoSubjectX"/></span>
							<span class="caseEditPrompt"><strong><spring:message
                                    code="${caseDeleteFormBean.subjectXName}"
                                    text="${caseDeleteFormBean.subjectXName}, "/></strong></span>
							<span class="caseEditPrompt"><strong><spring:message
                                    code="${caseDeleteFormBean.subjectXName}"
                                    text="${caseDeleteFormBean.subjectXName}"/></strong></span>
							<span class="caseEditPrompt"><spring:message
                                    code="caseEdit_CaseDeleteForm.infoSubjectXCategories"
                                    text="caseEdit_CaseDeleteForm.infoSubjectXCategories"/></span>
                                </c:otherwise>
                            </c:choose>
                        </td>
                    </tr>
                    <tr>
                        <td align="center">
                 	<span class="caseEditPrompt">
                 	<spring:message code="caseEdit_CaseDeleteForm.info3" text="caseEdit_CaseDeleteForm.info3"/>
                 	</span>
                        </td>
                    </tr>
                    <tr>
                        <td align="center">
                 	<span class="caseEditPrompt">
                 	<spring:message code="caseEdit_CaseDeleteForm.info4" text="caseEdit_CaseDeleteForm.info4"/>
                 	</span>
                        </td>
                    </tr>
                    <tr>
                        <td></br></br></td>
                    </tr>
                    <tr>
                        <td align="center">
                 	<span class="caseEditPrompt">
                 	<spring:message code="caseEdit_CaseDeleteForm.prompt.deleteYes"
                                    text="caseEdit_CaseDeleteForm.prompt.deleteYes"/>
                 	</span>
                            <br/><br/>
                        </td>
                    </tr>
                    <tr>
                        <td align="center">
                            <c:set var="disableBtn" value=" disabled='disabled'"/>
                            <c:if test="${empty caseDeleteFormBean.locker }">
                                <c:set var="disableBtn" value=""/>
                            </c:if>
                            <input type="submit" name="cancel" id="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="save" id="save"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>"
                                   class="active" ${disableBtn }/>
                        </td>
                    </tr>
                </table>
            </div>
        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>