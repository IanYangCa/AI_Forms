<%@include file="includes/header.jsp" %>

<script type="text/javascript">

    function setFocus()
    {
        $("#firstLink").focus();
    }

    $(document).ready(function ()
    {
        var src = "${productCategoryFormBean.caseId}";
        case_tombstone_toggle(src, "${contextPath}");
    });

</script>

<div class="content">

	<c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_ProductCategoryForm">

        <h1><spring:message code="caseEdit_ProductCategoryForm.view.title"
                            text="caseEdit_ProductCategoryForm.view.title"/></h1>

        <c:if test="${not empty productCategoryFormBean.locker}">
            <div class="deepyellowBG"><spring:message
                    code="caseViewForm.caseLockedBy"/>&nbsp;${productCategoryFormBean.locker}</div>
        </c:if>
        <c:if test="${isSuperUser && (not empty productCategoryFormBean.locker)}">
            <a href="${contextPath}/app/caseedit_productcategory.htm?caseId=${productCategoryFormBean.caseId}&caseNo=${productCategoryFormBean.caseNo}&prdctCategoryId=${productCategoryFormBean.prdctCategoryId }&originalId=${productCategoryFormBean.originalId}&updateDate=${productCategoryFormBean.updateDate}&position=${productCategoryFormBean.position}&productId=${productCategoryFormBean.productId}&action=unlockView"
               id="firstLink">
                <spring:message code="caseViewForm.unlockCase"/>
            </a>
        </c:if>

            <p>
                <label for="prompt" path="prompt" class="formPrompt"><strong>${productCategoryFormBean.prompt }</strong></label>
            </p>
            <table class="form-table">
		        <form:form action="${contextPath}/app/caseedit_productcategory.htm"
		                   modelAttribute="productCategoryFormBean"
		                   name="frm"
		                   method="post"
		                   enctype="multipart/form-data"
		                   onsubmit="return validate();">
		
		
		            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
		            <form:input path="caseId" id="caseId" type="hidden"/>
		            <form:input path="position" id="position" type="hidden"/>
		            <form:input path="id" id="id" type="hidden"/>
		            <form:input path="productId" id="productId" type="hidden"/>
		            <form:input path="prdctCategoryId" id="prdctCategoryId" type="hidden"/>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.caseNo" text="caseViewForm.caseNo"/></td>
                    <td class="frm-fld">
                        <strong>${productCategoryFormBean.caseNo }</strong>
	 		          	<span class="button-container">
				            <input type="button" value="<spring:message code="formButton.detail" text="formButton.detail"/>"
		                           id="tombstone_btn"/>
				        </span>
                    </td>
                </tr>

                <tr>
                    <td colspan="2">
                        <div id="tombstone_data"></div>
                    </td>
                </tr>
                <tr id="orig">
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseCategory_DeleteForm.original"
                                                        text="caseEdit_CaseCategory_DeleteForm.original"/></td>
                        <%--   <td class="frm-fld">${productCategoryFormBean.productCategories.label}</td>--%>
                    <td class="frm-fld"><category:display category="${productCategoryFormBean.original}"
                                                          full="true" separator=">"/></td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_ProductCategory_EditForm.updateDate"
                                        text="caseEdit_ProductCategory_EditForm.updateDate"/>
                    </td>
                    <td class="frm-fld">
                            ${productCategoryFormBean.updateDate}
                    </td>
                </tr>
                <tr><td colspan="2">
		            <div class="button-container alignCenter">
                            <c:choose>
                                <c:when test="${empty productCategoryFormBean.locker && isAuthorized}">
                                    <a href="<%= request.getContextPath()%>/app/caseedit_productcategory.htm?caseId=${productCategoryFormBean.caseId}&caseNo=${productCategoryFormBean.caseNo}&prdctCategoryId=${productCategoryFormBean.prdctCategoryId }&originalId=${productCategoryFormBean.originalId}&updateDate=${productCategoryFormBean.updateDate}&position=${productCategoryFormBean.position}&productId=${productCategoryFormBean.productId}&action=edit"
                                       id="firstLink">
                                        <spring:message code="formButton.edit" text="formButton.edit"/></a>
                                </c:when>
                                <c:otherwise>
                                    <a style="text-decoration:none;color:#888"><spring:message code="formButton.edit"
                                                                                               text="formButton.edit"/></a>
                                </c:otherwise>
                            </c:choose>
                            <c:choose>
                                <c:when test="${empty productCategoryFormBean.locker && isAuthorized && empty productCategoryFormBean.notes}">
                                    <a href="<%= request.getContextPath()%>/app/caseedit_productcategory.htm?caseId=${productCategoryFormBean.caseId}&caseNo=${productCategoryFormBean.caseNo}&prdctCategoryId=${productCategoryFormBean.prdctCategoryId }&originalId=${productCategoryFormBean.originalId}&updateDate=${productCategoryFormBean.updateDate}&position=${productCategoryFormBean.position}&productId=${productCategoryFormBean.productId}&action=delete">
                                        <spring:message code="formButton.delete" text="formButton.delete"/></a>
                                </c:when>
                                <c:otherwise>
                                    <a style="text-decoration:none;color:#888"><spring:message code="formButton.delete"
                                                                                               text="formButton.delete"/></a>
                                </c:otherwise>
                            </c:choose>
                            <input type="submit" name="cancel" id="firstLink"
                                   value="<spring:message code="formButton.back" text="formButton.back"/>"/>
        		    </div>
                </td></tr>
                
        		</form:form>
                
                <tr>
	                <td colspan="2" class="display-table-container widthFull">
			            <h2><spring:message code="caseSearchForm.notes.title"/></h2>
		            <display:table
		                    requestURI="caseedit_productcategory.htm"
		                    name="productCategoryFormBean.notes"
		                    pagesize="10000"
		                    defaultsort="1" defaultorder="ascending" partialList="false" sort="list"
		                    id="note">
		                <%@include file="includes/displayTagLanguageSelection.jsp" %>
		                <display:setProperty name="paging.banner.page.selected">&nbsp;</display:setProperty>
		
		                <display:column
		                		sortProperty="id"
		                        sortable="true"
		                        sortName="id"
		                        titleKey="caseViewForm.view.notes.id"
		                        class="column-width-id">
		                    <a href="<%= request.getContextPath()%>/app/caseedit_note.htm?caseId=${productCategoryFormBean.caseId}&originalId=${productCategoryFormBean.originalId }&noteTypeId=${productCategoryFormBean.prdctCategoryId }&noteType=${note.noteType }&noteId=${note.id}&action=view&from=productCategory">${note.id}</a>
		                </display:column>
		                <display:column property="modifiedDate"
		                                sortable="true"
		                                titleKey="caseViewForm.view.notes.modified"
		                                decorator="hc.radar.app.util.ShortDateWrapper"
		                                class="column-width-note-date"
		                        />
		                <display:column property="effectiveDate"
		                                sortable="true"
		                                titleKey="caseViewForm.view.notes.effectiveDate"
		                                decorator="hc.radar.app.util.ShortDateWrapper"
		                                class="column-width-note-date"
		                        />
		                <display:column property="creationUser"
		                                sortable="true"
		                                titleKey="caseViewForm.view.notes.creationUser"
		                                class="column-width-note-author"
		                        />
		                <display:column property="content"
		                                sortable="false"
		                                titleKey="caseViewForm.view.notes.content"
		                                decorator="hc.radar.app.util.ShortTextWrapper"
		                                escapeXml="false"/>
		            </display:table>
                </td>
                </tr>
			    <tr>
			    	<td>&nbsp;</td>
			        <td class="alignRight">
			            <div class="button-container">
			                <form action="<%= request.getContextPath()%>/app/caseedit_note.htm" method="post">
			                    <input type="hidden" name="id" id="id" value="${productCategoryFormBean.caseId}">
			                    <input type="hidden" name="caseId" value="${productCategoryFormBean.caseId}">
			                    <input type="hidden" name="caseNo" value="${productCategoryFormBean.caseNo}">
			                    <input type="hidden" name="noteType" value="productCategory">
			                    <input type="hidden" name="noteTypeId" value="${productCategoryFormBean.prdctCategoryId}">
			                    <input type="hidden" name="originalId" value="${productCategoryFormBean.originalId}">
			                    <input type="hidden" name="from" value="productCategory">
			                    <input type="submit" name="add" style="width: auto; overflow: visible;"
			                           value="<spring:message code="formButton.add" text="formButton.add" />" ${disabled} />
			                </form>
			            </div>
			        </td>
			    </tr>
            </table>

    </div>
</div>
<%@include file="includes/footer.jsp" %>

