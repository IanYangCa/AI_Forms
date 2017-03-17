	<div id="divCaseCategoryHead" >
   		
   	</div>	
 
    
    <!-- NEW drop down organization -->
    <div id="div_caseCategoryLevel1" >
        <table class="form-table">
	        <tr>
	            <td class="frm-lbl"><spring:message code="caseSearchForm.categoryLevel1" text="caseSearchForm.categoryLevel1"/></td>
	            <td class="frm-fld">	 
					<div class="form-field">
						<input type="hidden" name="caseCatId" id="caseCatId" tabindex="44"/>
					</div>
				</td>
	          </tr>
        </table>
    </div> 
     
     <!-- end of drop down organization -->
     
  	<div id="div_caseCategoryEffectiveDate" >
        <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.caseCategoryEffectiveDate" text="caseSearchForm.caseCategoryEffectiveDate"/></td>
            <td class="frm-fld">
	            <spring:message code="caseSearchForm.dateFrom" text="caseSearchForm.dateFrom"/>
	            <form:input path="caseCategoryEffectiveDateStartDateS" tabindex="45" cssClass="datePickerPlaceholderClass"/>
	            <spring:message code="caseSearchForm.dateTo" text="caseSearchForm.dateTo"/>
	            <form:input path="caseCategoryEffectiveDateStartDateE" tabindex="46" cssClass="datePickerPlaceholderClass"/>
            </td>
        </tr>
        </table>
    </div> 