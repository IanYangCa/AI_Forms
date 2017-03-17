<%@include file="../includes/header.jsp"%>
<script type="text/javascript">
function validate() {
	return true;
}
function setFocus() {
	$("#fileData").focus();	
}
</script>
<div class="content">

<c:set var="contextPath">
	<%= request.getContextPath()%>
</c:set>
<div id="rulePackageUpload">
    <h1><spring:message code="rule.formTitle.upload" text="rule.formTitle.upload"/></h1>
	<form:form action="${contextPath}/app/rulePackageUpload.htm" 
		modelAttribute="formBean" 
		name="frm" 
		method="post"
		enctype="multipart/form-data" 
		onsubmit="return validate();">
	
		<span><spring:message code="general.form.mandatory.field" text="general.form.mandatory.field" /></span>

    	<form:errors path="*" cssClass="formError" htmlEscape="false"/>

        <p>
            <form:label for="prompt" path="prompt" cssClass="formPrompt"><strong>${formBean.prompt }</strong></form:label>
        </p>
        
        <table class="form-table">
        <tr>
            <td class="frm-lbl"><span class="required"> </span><spring:message code="rule.label.uploadFile" text="rule.label.uploadFile"/></td>
	        <td class="frm-fld"><form:input path="fileData" id="fileData" type="file" size="60"/></td>
        </tr>
        </table>
        <br/>
        <div class="button-container alignCenter">
             <table>
             	 <tr>
                 <td align="center">
                 	<span class="caseEditPrompt"><spring:message code="rule.formPrompt.uploadFile" text="rule.formPrompt.uploadFile"/></span>
                 	<br/><br/>
                 </td>
                 </tr>
                 <tr>
                 	 <td>            	
                	                		          	
                 	 <input type="button" onclick="window.location='<%= request.getContextPath()%>';"
					            value="<spring:message code="formButton.no"/>" title="<spring:message code="formButton.no"/>"/>
                 	 <input type="submit" name="upload" value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>
                     </td>             	
                </tr>      
                 
             </table>  
         </div>
	</form:form>
</div>
</div>	
<%@include file="../includes/footer.jsp"%>