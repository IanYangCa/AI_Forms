<%@include file="../includes/header.jsp"%>

<script type="text/javascript">
$(document).ready(function() {
	$(".all_sel").click (function ()
	{
		var thisCheck = $(this);
		if (thisCheck.is (':checked'))
		{
			$(".mod_sel").attr('checked',true);
		}
	});
			
	$(".mod_sel").click (function ()
	{
		$(".all_sel").attr('checked',false);
	});
	$("#program").focus();	
});

function validate()
{
	return true;
}
function setFocus()
{
}
function limitAreaFieldText(targetField, maxSize)
{
    if (targetField.value.length > maxSize)
    {
        targetField.value = targetField.value.substring(0, maxSize);
    } 
}
</script>
<div class="content">

<c:set var="contextPath">
	<%= request.getContextPath()%>
</c:set>

<div id="broadcastMessageForm">
    <h1><spring:message code="broadcastMessage.header" text="broadcastMessage.header"/></h1>

	<form:form action="${contextPath}/app/broadcastMessageForm.htm" 
		modelAttribute="formBean" 
		name="frm" 
		method="post"
		enctype="multipart/form-data"
		onsubmit="return validate();">
		
		<span><spring:message code="general.form.mandatory.field" text="general.form.mandatory.field" /></span>

        <p>
            <form:label for="prompt" path="prompt" cssClass="formPrompt"><strong>${formBean.prompt }</strong></form:label>
        </p>

        <table class="form-table">
        <tr>
			<td class="frm-lbl"><span class="required"></span><spring:message code="categoryForm.selectPrograms" text="categoryForm.selectPrograms"/>:</td>
			<td class="frm-fld">
				<form:checkbox path="programAll" tabindex="1" id="program" cssClass="all_sel"/><spring:message code="categoryForm.programAll"/><br>
				<form:checkboxes tabindex="2" items="${formBean.programmeMap}" cssClass="mod_sel"  path="programmeId"   delimiter="<br>" /><br/><br/>
			</td>
		</tr>
        <tr>
			<td class="frm-lbl"><span class="required"></span><spring:message code="broadcastMessage.title" text="broadcastMessage.title"/></td>
			<td class="frm-fld"><form:textarea tabindex="3" path="title" id="title" type="text" row="2" cols="70" onkeyup="limitAreaFieldText(this,64);" /></td>
		</tr>
        
        <tr>
            <td class="frm-lbl"><span class="required"></span><spring:message code="broadcastMessage.content" text="broadcastMessage.content"/></td>
            <td class="frm-fld" ><form:textarea tabindex="4" path="content" id="content" type="text" row="20" cols="70" onkeyup="limitAreaFieldText(this,4000);" /></td>
        </tr>

        </table>
        	
        <br/>
        <div class="button-container alignCenter">
             <table>
             <tr>
                 <td align="center">
                 	<span class="caseEditPrompt"><spring:message code="broadcastMessage.yesNo" text="broadcastMessage.yesNo"/></span>
                 	<br/><br/>
                 </td>
             </tr>
             <tr>
             	<td>
                 <a href="<%= request.getContextPath() %>/" tabindex="5" title="<spring:message code="formButton.no"/>"><spring:message code="formButton.no"/></a>
                 <input type="submit" name="save" tabindex="6" value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>
                 </td>
             </tr>
             </table> 
         </div>
	</form:form>
</div>	
</div>	
<%@include file="../includes/footer.jsp"%>