  <!-- NEW drop down organization -->
  <div id="div_caseSubstanceCategoryLevel1" >
        <table class="form-table">
	        <tr>
	            <td class="frm-lbl"><spring:message code="caseSearchForm.categoryLevel1" text="caseSearchForm.categoryLevel1"/></td>
	            <td class="frm-fld">
						<div class="form-field">
							<input type="hidden" name="caseSubstanceCatId" id="caseSubstanceCatId"  tabindex="127"/>
						</div>							
				</td>
	        </tr>
        </table>
    </div>    

 <div id="div_substanceEffectiveDate" >
        <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.substanceEffectiveDate" text="caseSearchForm.substanceEffectiveDate"/></td>
            <td class="frm-fld">
	            <spring:message code="caseSearchForm.dateFrom" text="caseSearchForm.dateFrom"/>
	            <form:input path="caseSubstanceEffectiveDateStartDateS" tabindex="128" cssClass="datePickerPlaceholderClass"/>
	            <spring:message code="caseSearchForm.dateTo" text="caseSearchForm.dateTo" />
	            <form:input path="caseSubstanceEffectiveDateStartDateE" tabindex="129" cssClass="datePickerPlaceholderClass"/>
            </td>
        </tr>
        </table>
    </div>  