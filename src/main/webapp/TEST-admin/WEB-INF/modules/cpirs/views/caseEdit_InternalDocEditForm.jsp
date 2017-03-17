<%@include file="includes/header.jsp"%>
<style type="text/css">
.hiddenError
{ 
	display: none;
}
</style> 
<script type="text/javascript">
function validate() 
{
	refreshErrorMsgs();
	var MAX_FILE_SIZE = 73400320;

	var isRequiredFieldErr = 0;
	var isInvalidDate = 0;
	var isPhysicalLocErr = 0;
	var isDigitalFileRequired = 0;
	var isZeroFileSize = 0;
	var isFileTooBig = 0;
	var isHarmTypeFiled = 0;
	var isZipHarmTypeFiled = 0;
	

	
	var title = $("#title").val();
	if($.trim(title).length===0){
		isRequiredFieldErr = 1; 
	}
	var author = $("#author").val();
	if($.trim(author).length===0){
		isRequiredFieldErr = 1; 
	}				
	var type = $("#typeOptionId").val();
	if($.trim(type).length===0){
		isRequiredFieldErr = 1; 
	}
	var effectiveDate = $("#effectiveDate").val();
	if($.trim(effectiveDate).length===0){
		isRequiredFieldErr = 1; 
	} else {
		if(!validateDate(effectiveDate)) {
			isInvalidDate = 1;
		}
	}			
	
	var medium = $("#medium").val();

	var location = $("#location").val();
	if(( medium === "1552" ) && ((!location) || ($.trim(location).length===0))){
		isPhysicalLocErr = 1;
	}
	var obj = $("#fileData")[0];
	var file = obj.files[0];
	if( medium === "1551" ){
			if(!file){
// 				isDigitalFileRequired = true;
			} 
	}
	
	if(file) {
		var fileSize = file.size;
		if( fileSize > MAX_FILE_SIZE ){
			isFileTooBig = 1;
		}
		if(file.size===0) {						
			isZeroFileSize = 1;
		}
		var ext = file.name.split('.').pop().toLowerCase();
		if ( ext == 'dll' || ext == 'exe' || ext == 'bat' || ext == 'cmd' || ext == 'msi'){
			isHarmTypeFiled = 1;
		}
		if (ext == 'zip'){
			isZipHarmTypeFiled = 1;
		}
	}
			
		
	if(isRequiredFieldErr){
		$("#mandatoryFileds").removeClass( "hiddenError" ).addClass( "formError" );
	}
	if(isInvalidDate){
		$("#invalidDateFileds").removeClass( "hiddenError" ).addClass( "formError" );
	}		
	if(isPhysicalLocErr){
		$("#pLocationFileds").removeClass( "hiddenError" ).addClass( "formError" );
	}
	if(isDigitalFileRequired){
		$("#noDigitalFile").removeClass( "hiddenError" ).addClass( "formError" );
	}
	if(isZeroFileSize){
		$("#zeroSizeFile").removeClass( "hiddenError" ).addClass( "formError" );
	}
	if(isFileTooBig){
		$("#overSizeFile").removeClass( "hiddenError" ).addClass( "formError" );
	}		
	if(isHarmTypeFiled){
		$("#harmTypeFileds").removeClass( "hiddenError" ).addClass( "formError" );
	}
	if(isZipHarmTypeFiled){
		$("#zipHarmTypeFileds").removeClass( "hiddenError" ).addClass( "formError" );
	}
	if( isRequiredFieldErr || isInvalidDate || isPhysicalLocErr || isDigitalFileRequired || isZeroFileSize || isFileTooBig || isHarmTypeFiled || isZipHarmTypeFiled ) {
		$("#errroMsgs").attr("tabindex",-1).focus();
		return false;
	}
	
	return true;
}
function validateDate(dtValue)
{

	var dtRegex = new RegExp(/\b\d{4}[\-]\d{2}[\-]\d{2}\b/);
//		/^\d{4}-((0\d)|(1[012]))-(([012]\d)|3[01])$/
	return dtRegex.test(dtValue);
}

function refreshErrorMsgs() {
	$("#mandatoryFileds").removeClass( "formError" ).addClass(  "hiddenError" );

	$("#invalidDateFileds").removeClass( "formError" ).addClass( "hiddenError" );

	$("#pLocationFileds").removeClass( "formError" ).addClass( "hiddenError" );
	
	$("#noDigitalFile").removeClass( "formError" ).addClass( "hiddenError" );

	$("#zeroSizeFile").removeClass( "formError" ).addClass( "hiddenError" );

	$("#overSizeFile").removeClass( "formError" ).addClass( "hiddenError" );

	$("#pLocationFileds").removeClass( "formError" ).addClass( "hiddenError" );

	$("#harmTypeFileds").removeClass( "formError" ).addClass( "hiddenError" );

	$("#zipHarmTypeFileds").removeClass( "formError" ).addClass( "hiddenError" );		
}

	function setFocus() {
		$("#title0").focus();
	}
	$(document).ready(function() {

		var src = "${caseEdit_InternalDocFormBean.caseId}";
		case_tombstone_toggle(src, "${contextPath}");
	});
</script>
<div class="content">

	<c:set var="contextPath">
		<%=request.getContextPath()%>
	</c:set>

	<div id="caseEdit_InternalDocForm">
		<h1>
			<c:choose>
				<c:when test="${caseEdit_InternalDocFormBean.externalDocumentFlag eq 0}">
					<spring:message code="caseInternalDocEdit.formHeader.edit"
						text="caseInternalDocEdit.formHeader.edit" />
				</c:when>
				<c:otherwise>
					<spring:message code="caseExternalDocEdit.formHeader.edit"
						text="caseExternalDocEdit.formHeader.edit" />
				</c:otherwise>					
			</c:choose>
		</h1>
			<div id = errroMsgs>
				<span id="mandatoryFileds" class="hiddenError"><spring:message
						code="caseDocUpload.form.error.required"
						text="caseDocUpload.form.error.required" /></span>										
				<span id="invalidDateFileds" class="hiddenError"><spring:message
						code="caseEdit.form.error.invalidDate"
						text="caseEdit.form.error.invalidDate" /></span>
	 			<span id="noDigitalFile" class="hiddenError"><spring:message 
	 					code="caseDocUpload.form.error.digitalFile.required"
	 					text="caseDocUpload.form.error.digitalFile.required" /></span>						
				<span id="pLocationFileds" class="hiddenError"><spring:message
						code="caseDocUpload.form.error.physicalLocation.empty"
						text="caseDocUpload.form.error.physicalLocation.empty" /></span>
				<span id="harmTypeFileds" class="hiddenError"><spring:message
						code="caseDocUpload.form.error.harmType"
						text="caseDocUpload.form.error.harmType" /></span>					
				<span id="zipHarmTypeFileds" class="hiddenError"><spring:message
						code="caseDocUpload.form.error.zipHarmType"
						text="caseDocUpload.form.error.zipHarmType" /></span>										
	 			<span id="zeroSizeFile" class="hiddenError"><spring:message 
	 					code="caseDocUpload.form.error.zeroSize"
	 					text="caseDocUpload.form.error.zeroSize" /></span>					 
				<span id="overSizeFile" class="hiddenError"><spring:message
						code="caseDocUpload.form.error.fileTooBig"
						text="caseDocUpload.form.error.fileTooBig" /></span>
			</div>						
			<br />			
		<c:if test="${not empty caseEdit_InternalDocFormBean.locker}">
			<div class="deepyellowBG">
				<spring:message code="caseViewForm.caseLockedBy" />
				&nbsp;${caseEdit_InternalDocFormBean.locker}
			</div>
		</c:if>

		<form:form action="${contextPath}/app/caseedit_doc.htm"
			modelAttribute="caseEdit_InternalDocFormBean" name="frm"
			method="post" enctype="multipart/form-data">

			<form:input path="caseId" id="caseId" type="hidden" />
			<form:input path="caseNo" id="caseNo" type="hidden" />
			<form:input path="type" id="type" type="hidden" />
			<form:input path="filename" id="filename" type="hidden" />
			<form:input path="externalDocumentFlag" id="externalDocumentFlag" type="hidden" />
			<form:input path="lastUpdatedDateStr" id="lastUpdatedDateStr"
				type="hidden" />
			<form:input path="lastUpdateAccount" id="lastUpdateAccount"
				type="hidden" />
				
			<form:input path="lastUpdatedDateStr" id="lastUpdatedDateStr"
				type="hidden" />
			<form:errors path="*" cssClass="formError" htmlEscape="false" />

            <p>
                <form:label for="prompt" path="prompt" cssClass="formPrompt">
                    <strong>${caseEdit_InternalDocUploadFormBean.prompt}</strong>
                </form:label>
            </p>
            
			<table class="form-table">
				<tr>
					<td class="frm-lbl"><spring:message
							code="caseSearchForm.caseNo" text="caseSearchForm.caseNo" /></td>
					<td class="frm-fld"><strong>${caseEdit_InternalDocFormBean.caseNo }</strong>
						<span class="button-container"> <input type="button"
							value='<spring:message code="formButton.detail" text="formButton.detail"/>'
							id="tombstone_btn" />
					</span></td>
				</tr>
				<tr>
					<td class="frm-lbl"></td>
					<td class="frm-fld"><div id="tombstone_data"></div></td>
				</tr>
				<c:choose>
					<c:when test="${caseEdit_InternalDocFormBean.disableTitleType}">
					   	<form:input path="title" id="title" type="hidden" />	
						<form:input path="typeOptionId" id="typeOptionId" type="hidden" />					
						<tr>
							<td class="frm-lbl"><spring:message
									code="caseDocUpload.form.title" text="caseDocUpload.form.title" /></td>
							<td class="frm-fld" >${caseEdit_InternalDocFormBean.title}</td>
						</tr>
						<tr>
							<td class="frm-lbl"><spring:message
									code="caseDocUpload.form.type" text="caseDocUpload.form.type" /></td>
							<td class="frm-fld" >${caseEdit_InternalDocFormBean.type}</td>
						</tr>
					</c:when>
					<c:otherwise>
						<tr>
							<td class="frm-lbl"><span class="required"></span> <spring:message
									code="caseDocUpload.form.title" text="caseDocUpload.form.title" /></td>
							<td class="frm-fld" ><form:input path="title" type="text" tabindex="1"
									size="45" maxlength="255" /></td>
						</tr>
						<tr>
							<td class="frm-lbl"><span class="required"></span> <spring:message
									code="caseDocUpload.form.type" text="caseDocUpload.form.type" /></td>						
									
							<td class="frm-fld">
							    <form:select path="typeOptionId" style="width: 30em;" tabindex="2" >
									<form:options items="${caseDocType}" />
								</form:select>
							</td>
						</tr>
					</c:otherwise>					
				</c:choose>			

				<tr>
					<td class="frm-lbl"><spring:message
							code="caseDocUpload.form.authority"
							text="caseDocUpload.form.authority" /></td>
					<td class="frm-fld"><form:input path="author" tabindex="3"
							type="text" size="45" maxlength="128"/></td>
				</tr>				
				<tr>
					<td class="frm-lbl"><span class="required"><spring:message
								code="caseDocUpload.form.effectiveDate"
								text="caseDocUpload.form.effectiveDate" /></span></td>
					<td class="frm-fld"><form:input type="text" id="effectiveDate" path="effectiveDate" cssClass="datePickerPlaceholderClass" tabindex="4"/></td>
				</tr>
				<tr>
					<td class="frm-lbl"><spring:message
							code="caseDocUpload.form.medium" text="caseDocUpload.form.medium" /></td>
					<td class="frm-fld">
						<form:select path="medium" style="width: 30em;" tabindex="5">
							<form:options items="${infoResourceMedium}" />
						</form:select>
					</td>							
				</tr>
				<tr>
					<td class="frm-lbl"><spring:message
							code="caseDocUpload.form.location" text="caseDocUpload.form.location" /></td>
					<td class="frm-fld"><form:input path="location" type="text" tabindex="6"
							size="45" maxlength="1400" /></td>
				</tr>										
				<tr>
					<td class="frm-lbl"><spring:message
							code="caseInternalDoc.form.filename"
							text="caseInternalDoc.form.filename" /></td>
					<td class="frm-fld">
						<c:choose>
        					<c:when test="${caseEdit_InternalDocFormBean.formVersion>=8 && caseEdit_InternalDocFormBean.hCXSSubmission==1}">
        						<a href="<%= request.getContextPath()%>/HtmlFormTemplateRetrieval?uuid=${caseEdit_InternalDocFormBean.internalDocumentUuid}&formId=${caseEdit_InternalDocFormBean.formIdentifier}&lang=en&caseId=${caseEdit_InternalDocFormBean.caseId}&filename=${caseEdit_InternalDocFormBean.filenameHtml}" onclick="window.open(this.href); return false;" onkeypress="window.open(this.href); return false;">${caseEdit_InternalDocFormBean.filenameHtml} </a><br>
								<a href="<%= request.getContextPath()%>/JsonObjectDocRetrieval1?uuid=${caseEdit_InternalDocFormBean.internalDocumentUuid}&formId=${caseEdit_InternalDocFormBean.formIdentifier}&lang=en&caseId=${caseEdit_InternalDocFormBean.caseId}&filename=${caseEdit_InternalDocFormBean.filename}" onclick="window.open(this.href); return false;" onkeypress="window.open(this.href); return false;">${caseEdit_InternalDocFormBean.filename} </a>
							
							</c:when>
						<c:otherwise>											
						<a href="<%= request.getContextPath()%>/CaseSearchDocRetrieval?uuid=${caseEdit_InternalDocFormBean.internalDocumentUuid}&filename=${caseEdit_InternalDocFormBean.filename}">
							${caseEdit_InternalDocFormBean.filename }	
						</a>
						</c:otherwise>
						</c:choose>
					</td>
				</tr>							
				<tr>
					<c:choose>
        				<c:when test="${caseEdit_InternalDocFormBean.formVersion>=8 && caseEdit_InternalDocFormBean.hCXSSubmission==1}">
        				
        				</c:when>	
        				<c:otherwise>   
        					<td class="frm-lbl"><span class="required"> </span> <spring:message
							code="caseDocUpload.form.selectFile"
							text="caseDocUpload.form.selectFile" /></td>
							<td class="frm-fld"><form:input path="fileData" id="fileData" tabindex="7"
							type="file" /></td>     				
        				</c:otherwise>
					</c:choose>
					
				
				</tr>
				

				
				<tr>
					<td><br /></td>
					<td><br /></td>
				</tr>
				<tr class="fontSize80">
					<td class="frm-lbl"><spring:message
							code="caseInternalDoc.form.updatedDate"
							text="caseInternalDoc.form.updatedDate" /></td>
					<td class="frm-fld" tabindex="8">${caseEdit_InternalDocFormBean.lastUpdatedDateStr}</td>
				</tr>
				<tr class="fontSize80">
					<td class="frm-lbl"><spring:message
							code="caseInternalDoc.form.updatedUser"
							text="caseInternalDoc.form.updatedUser" /></td>
					<td class="frm-fld" tabindex="9">${caseEdit_InternalDocFormBean.lastUpdateAccount}</td>
				</tr>
				
			</table>
			<br />

			<div class="button-container alignCenter">
				<table>
					<tr>
						<td align="center"><span class="caseEditPrompt"><spring:message
									code="caseInternalDocEdit.form.prompt.edit"
									text="caseInternalDocEdit.form.prompt.edit" /></span> <br /> <br /></td>
					</tr>
					<tr>
						<td><input type="hidden" name="documentUuid"
							id="documentUuid"
							value="${caseEdit_InternalDocFormBean.internalDocumentUuid}">
							<input type="hidden" name="infoResourceId"
							id="infoResourceId"
							value="${caseEdit_InternalDocFormBean.infoResourceId}">
							<c:set
								var="disableBtn" value=" disabled='disabled'" /> <c:if
								test="${(caseEdit_InternalDocFormBean.isCreatedBy|| isSuperUser) && empty caseEdit_InternalDocFormBean.locker }">
								<c:set var="disableBtn" value="" />
							</c:if> <input type="submit" name="editNo" id="editNo"
							value="<spring:message code="caseInternalDocEdit.form.no" text="caseInternalDocEdit.form.no"/>" tabindex="8" />
							<input type="submit" name="editYes" id="editYes" onClick="return validate();"
							value="<spring:message code="caseInternalDocEdit.form.yes" text="caseInternalDocEdit.form.yes" />"
							class="active" ${disableBtn } tabindex="9"/></td>
					</tr>
				</table>
			</div>

		</form:form>
	</div>
</div>
<%@include file="includes/footer.jsp"%>