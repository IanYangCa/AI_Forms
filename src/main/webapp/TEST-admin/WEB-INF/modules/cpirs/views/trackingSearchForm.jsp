<%@page import="org.apache.commons.lang.StringUtils" %>

<%-- 
    Document   : trackingSearchForm
    Author     : C. Ly
--%>
<%
    String slocale = RequestContextUtils.getLocale(request).toString();
    request.setAttribute("selectedMenu", CpirsUIConstants.URL_TRACKING_SEARCH);
%>
<%@include file="includes/header.jsp" %>
<script type="text/javascript">
    function setFocus() {
        document.getElementById("caseNoToSearch").focus();
    }
    function resetForm(thisForm) {
        thisForm.action.value = '<%=CpirsUIConstants.CLEAR%>';
        thisForm.submit();
    }
</script>

<%
    request.removeAttribute("selectedMenu");
%>
<c:set var="submissionCode"><spring:message code="trackingForm.submissionCode"/></c:set>
<c:set var="statusCode"><spring:message code="trackingForm.statusCode"/></c:set>
<c:set var="startDate"><spring:message code="trackingForm.dateFrom"/></c:set>
<c:set var="endDate"><spring:message code="trackingForm.dateTo"/></c:set>

<c:set var="actionURI">
    <%= request.getContextPath() + "/" + CpirsUIConstants.URL_TRACKING_SEARCH%>
</c:set>

<div class="content">
    <div id="trackingSearchForm">

        <h1><spring:message code="trackingForm.formHeader.search" text="trackingForm.formHeader.search"/></h1>
        <form:form action="${actionURI}"
        		   modelAttribute="trackingFormBean"	
                   method="post"
                   name="frm"
                   enctype="application/x-www-form-urlencoded">
                   
            <table class="form-table">
            
            	 <tr>
                    <td class="frm-lbl"><spring:message code="trackingForm.programName"
                                                        text="trackingForm.programName"/>:
                    </td>
                    <td class="frm-fld">
                        <form:select path="programId" tabindex="4" style="width: 20em;">
                            <form:options items="${programList}"/>
                        </form:select>
                    </td>
                </tr>
            	<tr>
                    <td></td>
                    <td>
                        <div class="error"><form:errors path="programId"/></div>
                    </td>
                </tr>
            
				<tr>
                    <td class="frm-lbl"><spring:message code="trackingForm.caseNoToSearch"/></td>
                    <td class="frm-fld"><form:input path="caseNoToSearch" tabindex="1" maxlength="20" size="20"/></td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="error"><form:errors path="caseNoToSearch"/></div>
                    </td>
                </tr>

				
                <tr>
                    <td class="frm-lbl"><spring:message code="trackingForm.submissionCode"/>:</td>
                    <td class="frm-fld"><form:input path="submissionCode" tabindex="3" maxlength="20" size="20"/></td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="error"><form:errors path="submissionCode"/></div>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="trackingForm.statusCode"
                                                        text="trackingForm.statusCode"/>:
                    </td>
                    <td class="frm-fld">
                        <form:select path="statusCode" tabindex="4" style="width: 20em;">
                            <form:options items="${statusCodeList}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="error"><form:errors path="statusCode"/></div>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="trackingForm.arrivalDate"
                                                        text="trackingForm.arrivalDate"/></td>
                    <td class="frm-fld">
                        <spring:message code="trackingForm.dateFrom" text="trackingForm.dateFrom"/>
                        <form:input tabindex="5" path="startDate" cssClass="datePickerPlaceholderClass"/>
                        <spring:message code="trackingForm.dateTo" text="trackingForm.dateTo"/>
                        <form:input tabindex="6" path="endDate" cssClass="datePickerPlaceholderClass"/>
                    </td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="error"><form:errors path="startDate"/></div>
                    </td>
                </tr>

                <tr>
                    <td colspan="2">

                        <br/>
                        <input type="hidden" name="${CpirsUIConstants.ACTION}"
                               value="${CpirsUIConstants.SEARCH_RESULT}"/>

                        <div class="button-container alignCenter">
                            <input type="submit" name="search" tabindex="7"
                                   value="<spring:message code="formButton.search"/>"
                                   title="<spring:message code="formButton.search"/>"/>
                            <input type="button"
                                   onclick="window.location='<%= request.getContextPath() + "/" + CpirsUIConstants.URL_NEW_TRACKING_SEARCH%>';"
                                   tabindex="8" value="<spring:message code="formButton.clear"/>"
                                   title="<spring:message code="formButton.clear"/>"/>
                            <input type="button" onclick="window.location='<%= request.getContextPath()%>';"
                                   tabindex="9" value="<spring:message code="formButton.close"/>"
                                   title="<spring:message code="formButton.close"/>"/>
                        </div>
                    </td>
                </tr>

            </table>
        </form:form></div>
</div>
<%@include file="includes/footer.jsp" %>
