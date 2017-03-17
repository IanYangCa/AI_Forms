<%@include file="includes/header.jsp" %>
<script type="text/javascript">
	function setFocus()	{ 
		$("#cancel").focus();
	}	
</script>
<c:set var="locale" value="${pageContext.response.locale}" />
<div class="content">
	<h1><spring:message code="templateManager.deleteTemplate.title" text="templateManager.deleteTemplate.title"/></h1>

	<c:set var="contextPath">
		<%= request.getContextPath()%>
	</c:set>

	<div id="deleteTemplate">
			<form:form action="${contextPath}/app/templatemanager.htm" 
				modelAttribute="templateFormBean" 
				name="frm" 
				method="post"
				enctype="multipart/form-data"
				onsubmit="return validate();">
		
				<!-- Reset the values of the following variables into the bean -->
				<form:input path="id" id="id" type="hidden"/>
				<form:input path="templateUUID" id="templateUUID" type="hidden"/>
				<form:input path="schemaUUID" id="schemaUUID" type="hidden"/>
				<form:input path="rulePackageUUID" id="rulePackageUUID" type="hidden"/>
				<form:input path="formIdentifier" id="formIdentifier" type="hidden"/>
		
        		<table class="form-table">
        			<tr>
	            		<td class="frm-lbl"><spring:message code="templateManager.templateForm.descriptionE"/></td>
	            		<td class="frm-fld">${templateFormBean.descriptionE}</td>
	        		</tr>
	        		<tr>
	            		<td class="frm-lbl"><spring:message code="templateManager.templateForm.descriptionF"/></td>
	            		<td class="frm-fld">${templateFormBean.descriptionF}</td>
	        		</tr>
	        		<tr>
	            		<td class="frm-lbl"><spring:message code="templateManager.templateForm.annotationType"/></td>
	            		<td class="frm-fld">${templateFormBean.annotationTypeName}</td>
	        		</tr>
	        		<tr>
	            		<td class="frm-lbl"><spring:message code="templateManager.templateForm.submissionType"/></td>
	            		<td class="frm-fld">${templateFormBean.submissionTypeName}</td>
	        		</tr>
        			<tr>
	            		<td class="frm-lbl"><spring:message code="templateManager.templateForm.formTypeName"/></td>
	            		<td class="frm-fld">${templateFormBean.formTypeName}</td>
	        		</tr>
        			<tr>
	            		<td class="frm-lbl"><spring:message code="templateManager.templateForm.languageName"/></td>
	            		<td class="frm-fld">${templateFormBean.languageName}</td>
	        		</tr>
        			<tr>
	            		<td class="frm-lbl"><spring:message code="templateManager.templateForm.state"/></td>
	            		<td class="frm-fld">${templateFormBean.stateName}</td>
	        		</tr>
	        		<tr>
	            		<td class="frm-lbl"><spring:message code="templateManager.templateForm.status"/></td>
	            		<td class="frm-fld">${templateFormBean.statusName}</td>
	        		</tr>
					<tr>
	            		<td class="frm-lbl"><spring:message code="templateManager.templateForm.programName"/></td>
	            		<td class="frm-fld">${templateFormBean.programName}</td>
	        		</tr>
				
	        		<tr>
	            		<td class="frm-lbl"><spring:message code="templateManager.templateForm.formIdentifier"/></td>
	            		<td class="frm-fld">${templateFormBean.formIdentifier}</td>
	        		</tr>
	        		<tr>
	            		<td class="frm-lbl"><spring:message code="templateManager.templateForm.templateFileName"/></td>
	            		<td class="frm-fld">
		            		<a href="<%=request.getContextPath()%>/CaseSearchDocRetrieval?uuid=${templateFormBean.templateUUID}">${templateFormBean.templateFileName}</a>
	            		</td>
	        		</tr>
	        		
	        		<tr>
	            		<td class="frm-lbl"><spring:message code="templateManager.templateForm.schemaName"/></td>
	            		<td class="frm-fld">
		            		<a href="<%=request.getContextPath()%>/CaseSearchDocRetrieval?uuid=${templateFormBean.schemaUUID}">${templateFormBean.schemaName}</a>
	            		</td>
	        		</tr>
	        		
	        		<tr>
	            		<td class="frm-lbl"><spring:message code="templateManager.templateForm.rulePackageName"/></td>
	            		<td class="frm-fld">
		            		<a href="<%=request.getContextPath()%>/CaseSearchDocRetrieval?uuid=${templateFormBean.rulePackageUUID}">${templateFormBean.rulePackageName}</a>
	            		</td>
	        		</tr>
	        		
	        		<tr>
	            		<td class="frm-lbl"><spring:message code="formRegistry.comments"/></td>
	            		<td class="frm-fld"><form:textarea path="noteE" rows="3" cols="60" maxlength="1000" readonly="true" style="border: none;border-color: Transparent; overflow: hidden; outline:none;"/></td>
	        		</tr>
	        		<tr>
	            		<td class="frm-lbl"><spring:message code="formRegistry.commentsF"/></td>
	            		<td class="frm-fld"><form:textarea path="noteF" rows="3" cols="60" maxlength="1000" readonly="true" style="border: none; border-color: Transparent; overflow: hidden; outline:none;"/></td>
	        		</tr>
	        		
        		</table>
        		
   				<br/><br/>		
   				<div class="button-container alignCenter">
	   				<table>
	   					<tr>
                 			<td align="center">
                 				<span class="caseEditPrompt"><spring:message code="templateManager.form.prompt.delete" text="templateManager.form.prompt.delete"/></span>
                 				<br/><br/>
                 			</td>
                 		</tr>
	       				<tr>
       						<td>
       							<input tabindex="1" type="submit" name="cancel" id="cancel" value="<spring:message code="formButton.no" text="formButton.no"/>"/>
       							<input tabindex="2" type="submit" name="delete" id="delete" value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>
								
							</td>					       
	       				</tr>
	   				</table>  
    			</div>		
			</form:form>
	</div>	
	  
</div>

<%@include file="includes/footer.jsp" %>