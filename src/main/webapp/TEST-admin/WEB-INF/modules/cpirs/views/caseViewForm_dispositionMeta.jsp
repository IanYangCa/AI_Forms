
<table class="form-table">
    
    <tr>
        <td class="frm-lbl2"><spring:message
                code="caseEditForm_DispositionMeta.dispositionFunction"
                text="caseEditForm_DispositionMeta.dispositionFunction"/></td>
        <td class="frm-fld2" maxlength="1000" tabindex="31">
            <span>${fn:escapeXml(caseViewFormBean.dispositionFunction)}</span>
        </td>
    </tr>
    <tr>
        <td class="frm-lbl2"><spring:message
                code="caseEditForm_DispositionMeta.dispositionActivity"
                text="caseEditForm_DispositionMeta.dispActivity"/></td>
        <td class="frm-fld2" maxlength="1000" tabindex="32">
            <span>${fn:escapeXml(caseViewFormBean.dispositionActivity)}</span>
        </td>
    </tr>
    <tr>
        <td class="frm-lbl2"><spring:message
                code="caseEditForm_DispositionMeta.dispositionAuthority"
                text="caseEditForm_DispositionMeta.dispositionAuthority"/></td>
        <td class="frm-fld2" maxlength="1000" tabindex="33">
            <span>${fn:escapeXml(caseViewFormBean.dispositionAuthority)}</span>
        </td>
    </tr>
    <tr>
        <td class="frm-lbl2"><spring:message
                code="caseEditForm_DispositionMeta.retentionPeriod"
                text="caseEditForm_DispositionMeta.dispositionretentionPeriod"/></td>
        <td class="frm-fld2" maxlength="1000" tabindex="34">
            <span>${fn:escapeXml(caseViewFormBean.retentionPeriod)}</span>
        </td>
    </tr>
    <tr>
        <td class="frm-lbl2"><spring:message
                code="caseEditForm_DispositionMeta.dispositionTriggerDate"
                text="caseEditForm_DispositionMeta.dispositionTriggerDate"/></td>
        <td class="frm-fld2" maxlength="1000" tabindex="35">
            <span>${fn:escapeXml(caseViewFormBean.retentionTriggerDate)}</span>
        </td>
    </tr>
    <tr>
        <td class="frm-lbl2"><spring:message
                code="caseEditForm_DispositionMeta.dispositionAction"
                text="caseEditForm_DispositionMeta.dispositionAction"/></td>
        <td class="frm-fld2" maxlength="1000" tabindex="36">
            <span>${fn:escapeXml(caseViewFormBean.dispositionAction)}</span>
        </td>
    </tr>
    
    <c:if test="${empty caseViewFormBean.caseLockedBy}">
	<tr>
        <td colspan="3">&nbsp;</td>
        <td>
            <table class="form-table">
                <tr>
		            <td class="alignRight">
		                 <div class="button-container">
		                     <form
		                             action="<%=request.getContextPath()%>/app/caseedit_casedisposition.htm"
		                             method="post">
		                         <input type="hidden" name="id" id="id"
		                                value="${caseViewFormBean.id}"> <input type="hidden"
		                                                                       name="caseNo" id="caseNo"
		                                                                       value="${caseViewFormBean.caseNo}">
		                         <c:choose>
		                             <c:when
		                                     test="${(((caseViewFormBean.primaryOfficer) || (superUser == '1')) 
		                                     && (disabled == '') && (caseViewFormBean.caseDateClosed !=''))}">

		                                 <input type="submit" name="edit"
		                                        style="width: 75px; overflow: visible;" class="active"
		                                        value="<spring:message code='formButton.edit' text='formButton.edit' />"/>
		                             </c:when>
		                             <c:otherwise>
		                                 <input type="submit" name="edit"
		                                        style="width: auto; overflow: visible;" class="active"
		                                        value="<spring:message code='formButton.edit' text='formButton.edit' />"
		                                        class="active" disabled="disabled"/>
		                             </c:otherwise>
		                             
		                         </c:choose>
		                     </form>
		                 </div>
		                
		            </td>
		        </tr>

            </table>
        </td>
    </tr>
        
    </c:if>
   
    <c:if test="${!empty caseViewFormBean.caseLockedBy}">
    <tr>
        <td colspan="3">&nbsp;</td>
        <td>
            <table class="form-table">
                <tr>
					<td class="alignRight">          
                 		<div class="button-container">
                    		<input type="submit" name="edit"
                            	style="width: auto; overflow: visible;"
                            	value="<spring:message code='formButton.edit' text='formButton.edit' />"
                            	class="active" disabled="disabled"/>
                 		</div>
                        
            		</td>
                    
                </tr>

            </table>
        </td>
    </tr>
        

    </c:if>
</table>
