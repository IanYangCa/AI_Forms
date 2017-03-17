<%@include file="includes/header.jsp" %>
<%@ page import="hc.radar.app.controller.CaseEdit_CaseDispositionFormBean" %>

<%@page import="java.util.List" %>
<%@page import="hc.radar.app.util.MatchedFieldHighlight" %>
<%
    String slocale = RequestContextUtils.getLocale(request).toString();
%>


<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>
   
    <div id="caseEdit_CaseDispositionForm">

        <c:choose>
            <c:when test="${!empty caseDispositionFormBean.caseNo}">
                <h1><spring:message code="caseEdit.form.disposition.prompt.title.edit"
                                    text="caseEdit.form.disposition.prompt.title.edit"/></h1>
            </c:when>
            <c:otherwise>
                <h1><spring:message code="caseEdit.form.disposition.prompt.title.add" text="caseEdit.form.disposition.prompt.title.add"/></h1>
            </c:otherwise>
        </c:choose>
      
		 <span class="error">${caseDispositionFormBean.prompt}</span>
		
        <form:form action="${contextPath}/app/caseedit_casedisposition.htm"
                   modelAttribute="caseDispositionFormBean"
                   name="frm"
                   method="post">

            <span><spring:message code="general.form.mandatory.field" text="general.form.mandatory.field"/></span>
            </br>
            <span><spring:message code="general.form.date.format" text="general.form.date.format"/></span>
            
            <table class="form-table">
                <tr>
                	
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseMetaForm.caseNo"
                                                        text="caseEdit_CaseMetaForm.caseNo"/></td>
                     <td class="frm-fld">                                  
                    	<strong>${caseDispositionFormBean.caseNo} </strong>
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
				<br/>
				<br/>
				<tr>
                    <td class="frm-lbl"><span class="required"> </span>
                        <spring:message code="caseEditForm_DispositionMeta.dispositionFunction"
                                                        text="caseEditForm_DispositionMeta.dispositionFunction"/></td>
                    <td class="frm-fld">
                        <form:select path="dispositionFunction" style="width: 30em;">
                            <form:options items="${caseDispositionFormBean.dispositionFunctionMap}"/>
                        </form:select>
                    </td>
                </tr>
                 
                <tr>
                    <td class="frm-lbl"><span class="required"> </span>
                        <spring:message code="caseEditForm_DispositionMeta.dispositionActivity"
                                                        text="caseEditForm_DispositionMeta.dispositionActivity"/></td>
                    <td class="frm-fld">
                        <form:select path="dispositionActivity" style="width: 30em;">
                            <form:options items="${caseDispositionFormBean.dispositionActivityMap}"/>
                        </form:select>
                    </td>
                </tr>
                 <tr>
                    <td class="frm-lbl"><span class="required"> </span>
                        <spring:message code="caseEditForm_DispositionMeta.dispositionAuthority"
                                                        text="caseEditForm_DispositionMeta.dispositionAuthority"/></td>
                     <td class="frm-fld"><form:input path="dispositionAuthority" id="dispositionAuthority" type="text" size="50"
                                            maxlength="100" value="${caseDispositionFormBean.dispositionAuthority}"/> </td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEditForm_DispositionMeta.retentionPeriod"
                                                        text="caseEditForm_DispositionMeta.retentionPeriod"/></td>
                    <td class="frm-fld"><form:input path="retentionPeriod" id="retentionPeriod" type="text" size="2"
                                            maxlength="2" value="${caseDispositionFormBean.retentionPeriod}"/> </td>
                </tr>
                
                <tr>
                    <td class="frm-lbl">

                    <spring:message code="caseEditForm_DispositionMeta.dispositionTriggerDate"
                           text="caseEditForm_DispositionMeta.dispositionTriggerDate"/></td>
                    <td class="frm-fld"><form:input id="dispositionTriggerDate" path="dispositionTriggerDate" 
                    value="${caseDispositionFormBean.dispositionTriggerDate}" maxlength="1000" cssClass="datePickerPlaceholderClass"/></td>
                </tr>               

                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEditForm_DispositionMeta.dispositionAction"
                                                        text="caseEditForm_DispositionMeta.dispositionAction"/></td>
                    <td class="frm-fld">
                        <form:select path="dispositionAction" style="width: 30em;">
                            <form:options items="${caseDispositionFormBean.dispositionActionMap}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                <td>
                        <input type="hidden" name="caseId" id="caseId" value="${caseDispositionFormBean.caseId}">
                        <input type="hidden" name="caseNo" id="caseNo" value="${caseDispositionFormBean.caseNo}">
                        <input type="hidden" name="programId" id="programId" value="${caseDispositionFormBean.programId}">
                       
                     </td>
                </tr>
            </table>
            <br/>

            <div class="button-container alignCenter">
                        
                        <table width="100%">
                            <tr>
                                <td align="center">
                                    <c:choose>
                                        <c:when test="${!empty caseDispositionFormBean.caseNo}">
                                            <span class="caseEditPrompt"><spring:message
                                                    code="caseEdit.form.disposition.prompt.edit"
                                                    text="caseEdit.form.disposition.prompt.edit"/></span>
                                        </c:when>
                                        <c:otherwise>
                                            <span class="caseEditPrompt"><spring:message
                                                    code="caseEdit.form.disposition.prompt.add"
                                                    text="caseEdit.form.disposition.prompt.add"/></span>
                                        </c:otherwise>
                                    </c:choose>

                                    <br/><br/>
                                </td>
                            </tr>
                            <tr>
                                <td align="center">
                                    <input type="submit" name="cancel"
                                           value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                                    <input type="submit" name="save"
                                           value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>
                                </td>
                            </tr>
                            <tr></tr>
                           
                        </table>
            </div>
        </form:form>

    </div>
</div>
<%@include file="includes/footer.jsp" %>
<script type="text/javascript">
    $(document).ready(function () {

    var src = "${caseDispositionFormBean.caseId}";
    case_tombstone_toggle(src, "${contextPath}");

    });

</script>

