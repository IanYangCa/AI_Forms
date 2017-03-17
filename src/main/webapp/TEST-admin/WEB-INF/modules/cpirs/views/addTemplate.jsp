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
		$("#submissionTypeId").prop( "selectedIndex", 1 );
	}
	else if( (annotationTypeId == 3))
	{
		$('#submissionTypeId').css({"pointer-events": "auto", "cursor": "default", "background-color": "#FFFFFF"});
		$("#submissionTypeId").prop( "selectedIndex", 1 );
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
	<h1><spring:message code="templateManager.addTemplate.title" text="templateManager.addTemplate.title"/></h1>

	<c:set var="contextPath">
		<%= request.getContextPath()%>
	</c:set>

	<div id="addTemplate">
   		<div class="form-required-msg"><spring:message code="label.fields.mandatory" /></div>
			<form:form action="${contextPath}/app/templatemanager.htm" 
				modelAttribute="templateFormBean" 
				name="frm" 
				method="post"
				enctype="multipart/form-data"
				onsubmit="return validate();">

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
	            		<td class="frm-fld"><form:input path="descriptionF" tabindex="2" size="140" maxlength="120"/></td>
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
							<form:select path="languageId" tabindex="6" id="languageId">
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
							<form:select id="statusId" path="statusId" tabindex="8">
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
	            		<td class="frm-fld"><form:input path="formIdentifier" tabindex="10" id="formIdentifier" size="60" maxlength="50"/></td>
	        		</tr>
	        		
	        		<tr>
            			<td class="frm-lbl">
            			<span class="required">
            			<spring:message code="templateManager.templateForm.templateFileName" text="templateManager.templateForm.templateFileName"/></span></td>
	        			<td class="frm-fld"><form:input path="fileData"  tabindex="11" id="fileData" type="file" size="100"/></td>
        			</tr>
        			
        			<tr>
            			<td class="frm-lbl">
            			<span class="required">
            			<spring:message code="templateManager.templateForm.schemaName" text="templateManager.templateForm.schemaName"/></span></td>
	        			<td class="frm-fld">
	        				<input name="schemaFileData" tabindex="12" id="schemaFileData1" type="file" size="100"/>
	        				<input name="schemaFileData" tabindex="12" id="schemaFileData2" type="file" size="100" disabled='disabled' class='active'/>
	        			</td>
        			</tr>
        			
        			<tr>
            			<td class="frm-lbl">
            			<span class="required">
            			<spring:message code="templateManager.templateForm.rulePackageName" text="templateManager.templateForm.rulePackageName"/></span></td>
	        			<td class="frm-fld">
	        				<input name="rulePackageFileData" tabindex="13" id="rulePackageFileData1" type="file" size="100"/>
	        				<input name="rulePackageFileData" tabindex="13" id="rulePackageFileData2" type="file" size="100" disabled='disabled' class='active'/>
	        			</td>
        			</tr>
        			
	        		<tr>
	            		<td class="frm-lbl"><spring:message code="formRegistry.comments"/></td>
	            		<td class="frm-fld"><form:textarea path="noteE" tabindex="14" rows="3" cols="60" maxlength="1000"  id="noteE"/></td>
	        		</tr>
	        		
	        		<tr>
	            		<td class="frm-lbl"><spring:message code="formRegistry.commentsF"/></td>
	            		<td class="frm-fld"><form:textarea path="noteF" tabindex="15" rows="3" cols="60" maxlength="1000"/></td>
	        		</tr>
				</table>
        		
   				<br/><br/>		
   				<div class="button-container alignCenter">
	   				<table>
	   					<tr>
                 			<td align="center">
                 				<span class="caseEditPrompt"><spring:message code="templateManager.form.prompt.add" text="templateManager.form.prompt.add"/></span>
                 				<br/><br/>
                 			</td>
                 		</tr>
	       				<tr>
	       					<td>
       							<input  tabindex="16" type="submit" name="cancel" value="<spring:message code="formButton.no" text="formButton.no"/>"/>
       							<input  tabindex="17" type="submit" name="saveAdd" value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>
									
							</td>				       
	       				</tr>
	   				</table>  
    			</div>		
    			
			</form:form>
	</div>	
	  
</div>

<%@include file="includes/footer.jsp" %>