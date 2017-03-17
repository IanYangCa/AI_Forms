	<div id="divProductCategoryHead" >
   		
   	</div>	
   <!-- NEW drop down organization -->
      	<div id="div_productCategoryLevel1" >
        <table class="form-table">
	        <tr>
	            <td class="frm-lbl"><spring:message code="caseSearchForm.categoryLevel1" text="caseSearchForm.categoryLevel1"/></td>
	            <td class="frm-fld">
						<div class="form-field">
							<input type="hidden" name="caseProdCatId" id="caseProdCatId" tabindex="107"/>
						</div>						
				</td>
	        </tr>
        </table>
    </div>   
   <div id="div_productCategoryEffectiveDate" >
        <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="caseSearchForm.productCategoryEffectiveDate" text="caseSearchForm.productCategoryEffectiveDate "/></td>
            <td class="frm-fld">
	            <spring:message code="caseSearchForm.dateFrom" text="caseSearchForm.dateFrom"/>
	            <form:input path="productCategoryEffectiveDateStartDateS" tabindex="108" cssClass="datePickerPlaceholderClass"/>
	            <spring:message code="caseSearchForm.dateTo" text="caseSearchForm.dateTo"/>
	            <form:input path="productCategoryEffectiveDateStartDateE" tabindex="109" cssClass="datePickerPlaceholderClass"/>
            </td>
        </tr>
        </table>
    </div>  