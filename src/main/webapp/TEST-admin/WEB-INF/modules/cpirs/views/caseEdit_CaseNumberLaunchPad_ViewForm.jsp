<%@include file="includes/header.jsp" %>

<%
    String slocale = RequestContextUtils.getLocale(request).toString();
%>
<script type="text/javascript">


    function validate() {
        return true;
    }
    function setFocus() {
        $("#edit").focus();
    }

</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseNumberLaunchPadForm">
        <h1><spring:message code="caseEdit_CaseNumberLaunchPadForm.title_view"
                            text="caseEdit_CaseNumberLaunchPadForm.title_view"/></h1>


        <form:form action="${contextPath}/app/caseedit_casenumberlaunchpad.htm"
                   modelAttribute="caseNumberLaunchPadFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">

            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${caseNumberLaunchPadFormBean.prompt }</strong></form:label>
            </p>
            </br>
            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseNumberLaunchPadForm.systemTypeID"
                                                        text="caseEdit_CaseNumberLaunchPadForm.systemTypeID"/></td>
                    <td class="frm-fld">${caseNumberLaunchPadFormBean.systemTypeIDStr }</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseNumberLaunchPadForm.urlTemplateEn"
                                                        text="caseEdit_CaseNumberLaunchPadForm.urlTemplateEn"/></td>
                    <td class="frm-fld">${caseNumberLaunchPadFormBean.urlTemplateEn}</td>

                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseNumberLaunchPadForm.programmeIDStr"
                                                        text="caseEdit_CaseNumberLaunchPadForm.programmeIDStr"/></td>
                    <td class="frm-fld">${caseNumberLaunchPadFormBean.programmeIDStr}</td>

                </tr>

            </table>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td>
                            <c:choose>
                                <c:when test="${empty disabledLink}">
                                    <a href="<%= request.getContextPath()%>/app/caseedit_casenumberlaunchpad.htm?caseNumberLaunchPadId=${caseNumberLaunchPadFormBean.id}&action=edit"
                                       id="edit">
                                        <spring:message code="formButton.edit" text="formButton.edit"/></a>
                                </c:when>
                                <c:otherwise>
                                    <a style="text-decoration:none;color:#888"><spring:message code="formButton.edit"
                                                                                               text="formButton.edit"/></a>
                                </c:otherwise>
                            </c:choose>
                        </td>
                        <!--    <td>
		                 <c:choose>
		                 <c:when test="${empty disabledLink}">
		                 <a href="<%= request.getContextPath()%>/app/caseedit_casenumberlaunchpad.htm?caseNumberLaunchPadId=${caseNumberLaunchPadFormBean.id}&action=delete">
									<spring:message code="formButton.delete" text="formButton.delete" /></a>
									</c:when>
						<c:otherwise>
						<a style="text-decoration:none;color:#888"><spring:message code="formButton.delete" text="formButton.delete" /></a>					
						</c:otherwise>	
						</c:choose>	
	                 </td>  -->
                        <td>
                            <input type="submit" name="cancel"
                                   value="<spring:message code="formButton.back" text="formButton.back"/>"/>
                        </td>
                    </tr>
                </table>
            </div>
        </form:form>

    </div>
</div>
<%@include file="includes/footer.jsp" %>