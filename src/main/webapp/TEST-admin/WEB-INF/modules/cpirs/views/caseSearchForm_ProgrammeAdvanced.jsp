       <!-- start programme drop down list -->
     	<div id="div_programme" >
        <table class="form-table">
	        <tr>
	            <td class="frm-lbl"><spring:message code="caseSearchForm.caseProgramme" text="caseSearchForm.caseProgramme"/></td>
	            <td class="frm-fld">
					<form:select tabindex="6" id = "caseProgrammeId" path="caseProgrammeId" style="width: 25em;">
					<%	   User loggedInUserStr1 = CpirsHelper.getLoggedInUser();
	            	List<Role>rolesList=loggedInUserStr1.getRoles();	            	
	            	for(Role role : rolesList)
	            	{
	            		if(role.getRoleId()!=null && role.getRoleId().equals(CpirsServiceConstants.ROLE_ID_SU))
	            		{
	            	%>
	            	
	            		<option value="0"></option>
	            		<%	
	            		}					            	
	            	}
	            	%> 
						
						<form:options items="${caseSearchFormBeanAdvanced.caseProgrammeMap}" />
					</form:select>
	            </td>
	        </tr>
        </table>
    </div>  
   
    <!-- end of programme drop down list -->