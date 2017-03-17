<%@include file="includes/header.jsp" %>
<c:set var="locale" value="${pageContext.response.locale}" />

<script type="text/javascript">
$(document).ready( function()
		{
			$("#stateId").focus();
			
			var formTypeId = $('#formTypeId option:selected').val();
			
			if( (formTypeId == 0))
			{
				$('#statusId').css({"pointer-events": "none", "cursor": "default", "background-color": "#A9A9A9"});
				$("#statusId").prop( "selectedIndex", 0 );
			}
			else if( (formTypeId == 535060))
			{
				$('#statusId').css({"pointer-events": "none", "cursor": "default", "background-color": "#A9A9A9"}); 
				$("#statusId").prop( "selectedIndex", 1 );
			}
			else if( (formTypeId == 535059))
			{
				$('#statusId').css({"pointer-events": "none", "cursor": "default", "background-color": "#A9A9A9"});
				$("#statusId").prop( "selectedIndex", 1 );
			}
			else if( (formTypeId == 535061))
			{
				$('#statusId').css({"pointer-events": "auto", "cursor": "default", "background-color": "#FFFFFF"});
				$("#statusId").prop( "selectedIndex", '${templateFormBean.statusId}' );
			}
			
			$("#formTypeId").click(function ()
			{
				var formTypeId2 = $('#formTypeId option:selected').val();
			 
				if( (formTypeId2 == 0))
				{
					$('#statusId').css({"pointer-events": "none", "cursor": "default", "background-color": "#A9A9A9"});
					$("#statusId").prop( "selectedIndex", 0 );
				}
				else if( (formTypeId2 == 535060))
				{
					$('#statusId').css({"pointer-events": "none", "cursor": "default", "background-color": "#A9A9A9"});
					$("#statusId").prop( "selectedIndex", 1 );
				}
				else if( (formTypeId2 == 535059))
				{
					$('#statusId').css({"pointer-events": "none", "cursor": "default", "background-color": "#A9A9A9"});
					$("#statusId").prop( "selectedIndex", 1 );
				}
				else if( (formTypeId2 == 535061))
				{
					$('#statusId').css({"pointer-events": "auto", "cursor": "default", "background-color": "#FFFFFF"});
					$("#statusId").prop( "selectedIndex", 0 );
				}
			});
		});	

</script>

<div class="content">
	<h1><spring:message code="templateManager.searchTemplate.title" text="templateManager.searchTemplate.title"/></h1>

	<c:set var="contextPath">
		<%= request.getContextPath()%>
	</c:set>

	<div id="searchTemplate">
			<form:form action="${contextPath}/app/templatemanager.htm" 
				modelAttribute="templateFormBean" 
				name="frm" 
				method="post"
				enctype="multipart/form-data"
				onsubmit="return validate();">
		
				<form:errors path="*" cssClass="formError" htmlEscape="false"/>
		
				<table class="form-table">
					<tr>
	            		<td class="frm-lbl">
	            			<spring:message code="templateManager.templateForm.state" />
	            		</td>
	            		<td class="frm-fld">
							<form:select path="stateId" tabindex="1" id="stateId">
								<form:options items="${templateFormBean.stateMap}"/>
							</form:select>
	            		</td>	        
	        		</tr>
					<tr>
	            		<td class="frm-lbl">
	            			<spring:message code="templateManager.templateForm.formTypeName" />
	            		</td>
	            		<td class="frm-fld">
							<form:select path="formTypeId" tabindex="2">
								<form:options items="${templateFormBean.formTypeMap}"/>
							</form:select>
	            		</td>	        
	        		</tr>	  
	        		<tr>
	            		<td class="frm-lbl">
	            			<spring:message code="templateManager.templateForm.status" />
	            		</td>
	            		<td class="frm-fld">
							<form:select path="statusId" tabindex="3">
								<form:options items="${templateFormBean.statusMap}"/>
							</form:select>
	            		</td>	        
	        		</tr>
					
	        		
	        			   	     
				</table>
        		
   				<br/><br/>		
   				<div class="button-container alignCenter">
	   				<table>
	       				<tr>
       						<td><input  tabindex="4" type="submit" name="search" value="<spring:message code="formButton.search" text="formButton.search"/>"/></td>
							<td><input  tabindex="5" type="submit" name="cancel" value="<spring:message code="formButton.cancel" text="formButton.cancel"/>"/></td>					       
	       				</tr>
	   				</table>  
    			</div>		
			</form:form>
	</div>	
	  
</div>

<%@include file="includes/footer.jsp" %>