  	<div id="divCaseGovernanceHead" >
   	
   	</div>	
     <!-- NEW drop down organization -->
     	<div id="div_caseGovernanceLevel1" >
        <table class="form-table">
	        <tr>
	            <td class="frm-lbl"><spring:message code="caseSearchForm.caseGovernanceLevel1" text="caseSearchForm.caseGovernanceLevel1"/></td>
	            <td class="frm-fld">
	            
 					<div class="form-field">
						<input type="hidden" name="caseGovCatId" id="caseGovCatId" tabindex="57"/>
					</div>
				</td>
	        </tr>
        </table>
    </div>    
  	<div id="div_caseGovernanceEffectiveDate" >
        <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.caseGovernanceEffectiveDate" text="caseSearchForm.caseGovernanceEffectiveDate"/></td>
            <td class="frm-fld">
	            <spring:message code="caseSearchForm.dateFrom" text="caseSearchForm.dateFrom"/>
	            <form:input path="caseGovernanceEffectiveDateStartDateS" tabindex="58" cssClass="datePickerPlaceholderClass"/>
	            <spring:message code="caseSearchForm.dateTo" text="caseSearchForm.dateTo"/>
	            <form:input path="caseGovernanceEffectiveDateStartDateE" tabindex="59" cssClass="datePickerPlaceholderClass"/>
            </td>
        </tr>
        </table>
    </div>    