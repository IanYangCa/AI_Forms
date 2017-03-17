<table class="form-table">
	<tr>
		<td class="frm-lbl"><span class="required"><spring:message
					code="ID"
					text="ID" /></span></td>
		<td><input type="text" name="id[]" value="0" class="id" /></td>	
	</tr>
	
	<tr>
		<td class="frm-lbl"><span class="required"><spring:message
					code="caseDocUpload.form.effectiveDate"
					text="caseDocUpload.form.effectiveDate" /></span></td>
		<td class="frm-fld"><form:input type="text" id="effectiveDate"
				path="effectiveDate" cssClass="datePickerPlaceholderClass" /></td>
	</tr>
	<tr>
		<td class="frm-lbl"><spring:message
				code="caseDocUpload.form.authority"
				text="caseDocUpload.form.authority" /></td>
		<td class="frm-fld"><form:input path="author" id="author"
				type="text" size="45" /></td>
	</tr>
	<tr>
		<td class="frm-lbl"><span class="required"></span> <spring:message
				code="caseDocUpload.form.title" text="caseDocUpload.form.title" /></td>
		<td class="frm-fld"><form:input path="title" type="text"
				size="45" maxlength="255" /></td>
	</tr>
	<tr>
		<td class="frm-lbl"><span class="required"></span> <spring:message
				code="caseDocUpload.form.type" text="caseDocUpload.form.type" /></td>
		<td class="frm-fld"><form:select path="type" style="width: 30em;">
				<option value=""></option>
				<form:options items="${caseDocType}" />
			</form:select></td>
	</tr>

</table>

