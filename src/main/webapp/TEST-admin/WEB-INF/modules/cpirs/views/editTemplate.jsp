<%@include file="includes/header.jsp" %>
<c:set var="locale" value="${pageContext.response.locale}" />

<script type="text/javascript">
function setFocus()
{
	$("#descriptionE").focus();	
}
$(document).ready( function()
{
	$("#stateId").focus();
	
	var formTypeId = $('#formTypeId option:selected').val();
	
	if( (formTypeId == 0))
	{
		$('#statusId').css({"pointer-events": "none", "cursor": "default", "background-color": "#A9A9A9"});
		$("#statusId").prop( "selectedIndex", 0 );
		$("#schemaFileData1").hide();
        $("#schemaFileData2").show();
        $("#rulePackageFileData1").hide();
        $("#rulePackageFileData2").show();
	}
	else if( (formTypeId == 535060))
	{
		$('#statusId').css({"pointer-events": "auto", "cursor": "default", "background-color": "#FFFFFF"});
		$("#statusId").prop( "selectedIndex", '${templateFormBean.statusId}' );
		$("#schemaFileData1").hide();
        $("#schemaFileData2").show();
        $("#rulePackageFileData1").hide();
        $("#rulePackageFileData2").show();
	}
	else if( (formTypeId == 535059))
	{
		$('#statusId').css({"pointer-events": "none", "cursor": "default", "background-color": "#A9A9A9"});
		$("#statusId").prop( "selectedIndex", 1 );
		$("#schemaFileData1").hide();
        $("#schemaFileData2").show();
        $("#rulePackageFileData1").hide();
        $("#rulePackageFileData2").show();
	}
	else if( (formTypeId == 535061))
	{
		$('#statusId').css({"pointer-events": "auto", "cursor": "default", "background-color": "#FFFFFF"});
		$("#statusId").prop( "selectedIndex", '${templateFormBean.statusId}' );
		$("#schemaFileData1").show();
        $("#schemaFileData2").hide();
        $("#rulePackageFileData1").show();
        $("#rulePackageFileData2").hide();
	}
	
	$("#formTypeId").click(function ()
	{
		var formTypeId2 = $('#formTypeId option:selected').val();
	 
		if( (formTypeId2 == 0))
		{
			$('#statusId').css({"pointer-events": "none", "cursor": "default", "background-color": "#A9A9A9"});
			$("#statusId").prop( "selectedIndex", 0 );
			$("#schemaFileData1").hide();
       		$("#schemaFileData2").show();
        	$("#rulePackageFileData1").hide();
        	$("#rulePackageFileData2").show();
		}
		else if( (formTypeId2 == 535060))
		{
			$('#statusId').css({"pointer-events": "auto", "cursor": "default", "background-color": "#FFFFFF"});
			$("#statusId").prop( "selectedIndex", 0 );
			$("#schemaFileData1").hide();
        	$("#schemaFileData2").show();
        	$("#rulePackageFileData1").hide();
        	$("#rulePackageFileData2").show();
		}
		else if( (formTypeId2 == 535059))
		{
			$('#statusId').css({"pointer-events": "none", "cursor": "default", "background-color": "#A9A9A9"});
			$("#statusId").prop( "selectedIndex", 1 );
			$("#schemaFileData1").hide();
        	$("#schemaFileData2").show();
        	$("#rulePackageFileData1").hide();
        	$("#rulePackageFileData2").show();
		}
		else if( (formTypeId2 == 535061))
		{
			$('#statusId').css({"pointer-events": "auto", "cursor": "default", "background-color": "#FFFFFF"});
			$("#statusId").prop( "selectedIndex", 0 );
			$("#schemaFileData1").show();
        	$("#schemaFileData2").hide();
        	$("#rulePackageFileData1").show();
        	$("#rulePackageFileData2").hide();
		}
	});
	
	//===
	
	var annotationTypeId = $('#annotationTypeId option:selected').val();
	
	if( (annotationTypeId == 1))
	{
		$('#submissionTypeId').css({"pointer-events": "none", "cursor": "default", "background-color": "#A9A9A9"});
		$("#submissionTypeId").prop( "selectedIndex", 0 );
	}
	else if( (annotationTypeId == 2))
	{
		$('#submissionTypeId').css({"pointer-events": "auto", "cursor": "default", "background-color": "#FFFFFF"});
		//$("#submissionTypeId").prop( "selectedIndex", '${templateFormBean.submissionTypeId}' );
	}
	else if( (annotationTypeId == 3))
	{
		$('#submissionTypeId').css({"pointer-events": "auto", "cursor": "default", "background-color": "#FFFFFF"});
		//$("#submissionTypeId").prop( "selectedIndex", '${templateFormBean.submissionTypeId}' );
	}
	
	$("#annotationTypeId").click(function ()
	{
		var annotationTypeId2 = $('#annotationTypeId option:selected').val();
	 
		//alert("annotationTypeId2 = " + annotationTypeId2);
		
		if( (annotationTypeId2 == 1))
		{
			$('#submissionTypeId').css({"pointer-events": "none", "cursor": "default", "background-color": "#A9A9A9"});
			$("#submissionTypeId").prop( "selectedIndex", 0 );
		}
		else if( (annotationTypeId2 == 2))
		{
			$('#submissionTypeId').css({"pointer-events": "auto", "cursor": "default", "background-color": "#FFFFFF"});
			$("#submissionTypeId").prop( "selectedIndex", 1 );
		}
		else if( (annotationTypeId2 == 3))
		{
			$('#submissionTypeId').css({"pointer-events": "auto", "cursor": "default", "background-color": "#FFFFFF"});
			$("#submissionTypeId").prop( "selectedIndex", 1 );
		}
	});
});	

</script>

<div class="content">
	<h1><spring:message code="templateManager.editTemplate.title" text="templateManager.editTemplate.title"/></h1>

	<c:set var="contextPath">
		<%= request.getContextPath()%>
	</c:set>

	<div id="editTemplate">
   		<div class="form-required-msg"><spring:message code="label.fields.mandatory" /></div>
			<form:form action="${contextPath}/app/templatemanager.htm" 
				modelAttribute="templateFormBean" 
				name="frm" 
				method="post"
				enctype="multipart/form-data"
				onsubmit="return validate();">
		
				<!-- Reset the values of the following variables into the bean -->
				<form:input path="id" id="id" type="hidden"/>
				<form:input path="templateUUID" id="templateUUID" type="hidden"/>
				<form:input path="templateFileName" id="templateFileName" type="hidden"/>
				<form:input path="schemaUUID" id="schemaUUID" type="hidden"/>
				<form:input path="schemaName" id="schemaName" type="hidden"/>
				<form:input path="rulePackageUUID" id="rulePackageUUID" type="hidden"/>
				<form:input path="rulePackageName" id="rulePackageName" type="hidden"/>
				
				<form:errors path="*" cssClass="formError" htmlEscape="false"/>
				<p>
            		<form:label for="prompt" path="prompt" cssClass="formPrompt"><strong>${templateFormBean.prompt}</strong></form:label>
        		</p>

				<table class="form-table">
				
					<tr>
	            		<td class="frm-lbl"><span class="required"><spring:message code="templateManager.templateForm.descriptionE"/></span></td>
	            		<td class="frm-fld"><form:input path="descriptionE" id="descriptionE" tabindex="1" size="140" maxlength="120"/></td>
	        		</tr>
	        		<tr>
	            		<td class="frm-lbl"><span class="required"><spring:message code="templateManager.templateForm.descriptionF"/></span></td>
	            		<td class="frm-fld"><form:input path="descriptionF"  tabindex="2" size="140" maxlength="120"/></td>
	        		</tr>
	        		
	        		<tr>
	            		<td class="frm-lbl">
	            			<span class="required">
	            			<spring:message code="templateManager.templateForm.annotationType" />
	            			</span>
	            		</td>
	            		<td class="frm-fld">
							<form:select id="annotationTypeId" path="annotationTypeId" tabindex="3">
								<form:options items="${templateFormBean.annotationTypeMap}"/>
							</form:select>
	            		</td>	        
	        		</tr>
	        		
	        		<tr>
	            		<td class="frm-lbl">
	            			<span class="required">
	            			<spring:message code="templateManager.templateForm.submissionType" />
	            			</span>
	            		</td>
	            		<td class="frm-fld">
							<form:select path="submissionTypeId" tabindex="4" id="submissionTypeId">
								<form:options items="${templateFormBean.submissionTypeMap}"/>
							</form:select>
	            		</td>	        
	        		</tr>	     
	        		
	        		<tr>
	            		<td class="frm-lbl">
	            			<span class="required">
	            			<spring:message code="templateManager.templateForm.formTypeName" />
	            			</span>
	            		</td>
	            		<td class="frm-fld">
							<form:select path="formTypeId" tabindex="5">
								<form:options items="${templateFormBean.formTypeMap}"/>
							</form:select>
	            		</td>	        
	        		</tr>	  
	        		
	        		<tr>
	            		<td class="frm-lbl">
	            			<span class="required">
	            			<spring:message code="templateManager.templateForm.languageName" />
	            			</span>
	            		</td>
	            		<td class="frm-fld">
							<form:select path="languageId" tabindex="6">
								<form:options items="${templateFormBean.languageMap}"/>
							</form:select>
	            		</td>	        
	        		</tr>	   
	        		
					<tr>
	            		<td class="frm-lbl">
	            			<span class="required">
	            			<spring:message code="templateManager.templateForm.state" />
	            			</span>
	            		</td>
	            		<td class="frm-fld">
							<form:select path="stateId" tabindex="7" id="stateId">
								<form:options items="${templateFormBean.stateMap}"/>
							</form:select>
	            		</td>	        
	        		</tr>
	        		
	        		<tr>
	            		<td class="frm-lbl">
	            			<span class="required">
	            			<spring:message code="templateManager.templateForm.status" />
	            			</span>
	            		</td>
	            		<td class="frm-fld">
							<form:select path="statusId" tabindex="8">
								<form:options items="${templateFormBean.statusMap}"/>
							</form:select>
	            		</td>	        
	        		</tr>
				
					<tr>
						<td colspan="2" >
							<div class="help-text"><spring:message code="userForm.helpText.userGroup" /></div>
						</td>
					</tr> 
					
					<tr>
	            		<td class="frm-lbl">
	            			<span class="required">
	            			<spring:message code="templateManager.templateForm.programName" />
	            			</span>
	            		</td>
	            		<td class="frm-fld">
							<form:select path="selectedProgramIds" tabindex="9">
								<form:options items="${templateFormBean.programMap}"/>
							</form:select>
	            		</td>	        
	        		</tr>	  
	        
	        		<tr>
	            		<td class="frm-lbl">
	            			<span class="required">
	            			<spring:message code="templateManager.templateForm.formIdentifier"/>
	            			</span>
	            		</td>
	            		<td class="frm-fld"><form:input path="formIdentifier" tabindex="10" size="60" maxlength="50"/></td>
	        		</tr>
	        		
	        		<tr>
	            		<td class="frm-lbl"><spring:message code="templateManager.templateForm.templateFileNameCurrent"/></td>
	            		<td class="frm-fld">
		            		<a tabindex="11" href="<%=request.getContextPath()%>/CaseSearchDocRetrieval?uuid=${templateFormBean.templateUUID}">${templateFormBean.templateFileName}</a>
	            		</td>
	        		</tr>
	        		
	        		<tr>
            			<td class="frm-lbl"><spring:message code="templateManager.templateForm.templateFileName" text="templateManager.templateForm.templateFileName"/></td>
	        			<td class="frm-fld"><form:input path="fileData"  tabindex="12" id="fileData" type="file" size="100"/></td>
        			</tr>
        			
        			
        			<tr>
	            		<td class="frm-lbl"><spring:message code="templateManager.templateForm.schemaNameCurrent"/></td>
	            		<td class="frm-fld">
		            		<a tabindex="13" href="<%=request.getContextPath()%>/CaseSearchDocRetrieval?uuid=${templateFormBean.schemaUUID}">${templateFormBean.schemaName}</a>
	            		</td>
	        		</tr>
	        		
	        		<tr>
            			<td class="frm-lbl"><spring:message code="templateManager.templateForm.schemaName" text="templateManager.templateForm.schemaName"/></td>
	        			<td class="frm-fld">
	        				<input name="schemaFileData" tabindex="14" id="schemaFileData1" type="file" size="100"/>
	        				<input name="schemaFileData" tabindex="14" id="schemaFileData2" type="file" size="100" disabled='disabled' class='active'/>
	        			</td>
        			</tr>
        			
        			<tr>
	            		<td class="frm-lbl"><spring:message code="templateManager.templateForm.rulePackageNameCurrent"/></td>
	            		<td class="frm-fld">
		            		<a tabindex="15" href="<%=request.getContextPath()%>/CaseSearchDocRetrieval?uuid=${templateFormBean.rulePackageUUID}">${templateFormBean.rulePackageName}</a>
	            		</td>
	        		</tr>
	        		
	        		<tr>
            			<td class="frm-lbl"><spring:message code="templateManager.templateForm.rulePackageName" text="templateManager.templateForm.rulePackageName"/></td>
	        			<td class="frm-fld">
	        				<input name="rulePackageFileData" tabindex="16" id="rulePackageFileData1" type="file" size="100"/>
	        				<input name="rulePackageFileData" tabindex="16" id="rulePackageFileData2" type="file" size="100" disabled='disabled' class='active'/>
	        			</td>
        			</tr>
        			
        			
	        		<tr>
	            		<td class="frm-lbl"><spring:message code="formRegistry.comments"/></td>
	            		<td class="frm-fld"><form:textarea path="noteE" tabindex="17" rows="3" cols="60" maxlength="1000"/></td>
	        		</tr>
	        		<tr>
	            		<td class="frm-lbl"><spring:message code="formRegistry.commentsF"/></td>
	            		<td class="frm-fld"><form:textarea path="noteF" tabindex="18" rows="3" cols="60" maxlength="1000"/></td>
	        		</tr>
				</table>
        		
   				<br/><br/>		
   				<div class="button-container alignCenter">
	   				<table>
	   					<tr>
                 			<td align="center">
                 				<span class="caseEditPrompt"><spring:message code="caseEdit.form.prompt.edit" text="caseEdit.form.prompt.edit"/></span>
                 				<br/><br/>
                 			</td>
                 		</tr>
	       				<tr>
       						<td>
       							<input  tabindex="19" type="submit" name="cancel" value="<spring:message code="formButton.no" text="formButton.no"/>"/>
       							<input  tabindex="20" type="submit" name="saveEdit" value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>
							</td>					       
	       				</tr>
	   				</table>  
    			</div>		
			</form:form>
	</div>	
	  
</div>

<%@include file="includes/footer.jsp" %>