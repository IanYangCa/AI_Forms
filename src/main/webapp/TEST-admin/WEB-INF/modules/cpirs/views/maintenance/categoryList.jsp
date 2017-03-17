<%-- 
    Document   : categoryList
    Author     : C. Ly, A. Hasan
--%>

<%
request.setAttribute("selectedMenu", CpirsUIConstants.USL_CATEGORY_LIST_ALL);
%>
<%@include file="../includes/header.jsp" %>
 

<c:set var="programs_Name"><spring:message code="categoryForm.programs_Name"/></c:set>
<c:set var="idCode"><spring:message code="categoryList.label.idCode"/></c:set>
<c:set var="nameE"><spring:message code="categoryForm.nameE"/></c:set>
<c:set var="nameF"><spring:message code="categoryForm.nameF"/></c:set>
<c:set var="systemFlag"><spring:message code="categoryForm.systemFlag"/></c:set>
<c:set var="systemFlagYes"><spring:message code="categoryForm.systemFlagYes"/></c:set>
<c:set var="expiredFlag"><spring:message code="categoryForm.expiredFlag"/></c:set>
<c:set var="expiredFlagYes"><spring:message code="categoryForm.expiredFlagYes"/></c:set>
<c:set var="expiredFlagNo"><spring:message code="categoryForm.expiredFlagNo"/></c:set>
<c:set var="expiredDate"><spring:message code="categoryForm.expiredDate"/></c:set>
<c:set var="subcategoriesLinkLabel"><spring:message code="displayTable.action.link.subcategories"/></c:set>
<c:set var="languageSuffixPropertyName">${((isLocaleFrench)?'Fr':'En')}</c:set>

	

   <util:message/>
   <h1>
       <spring:message code="categoryForm.formHeader.list"/>
   </h1>
           	<%--action="${contextPath}/app/categoryList.htm" --%>
	<form:form 
		modelAttribute="categoryFormBean" 
		action="${pageContext.request.contextPath }/app/category2.htm"
		name="myform" 
		id="myform"
		method="post">
<div class="content">
			<input type="hidden" name="parentId" value="${categoryFormBean.parentId}"/>
			<input type="hidden" name="id" value="${categoryFormBean.id}"/>
<%--
			<div class="widthFull">
				<br/><br/>
				<c:forEach var="item" items = "${categoryFormBean.caseProgrammeMap}" ><br/></c:forEach>
			</div>
 --%>



 <div class="display-table-container">
 		<div id="caseProgrammeBlk">
          		<span style="float:left; width:13em;"><b><spring:message code="categoryForm.selectPrograms" />:</b>&nbsp;<br/><c:forEach var="item" items = "${categoryFormBean.caseProgrammeMap}" >&nbsp;<br/></c:forEach></span>
					<form:checkbox path="caseProgrammeId" cssClass="all_sel" value="-99999" id="programAll"/><label for="programAll"> <spring:message code="categoryForm.programAll"/><br/></label>
					<%-- value="9999", this value is used to keep checkBox "ALL" status only. controller would not process it --%>
					<span><form:checkboxes items="${categoryFormBean.caseProgrammeMap}" cssClass="mod_sel" path="caseProgrammeId" delimiter="<br>" /></span>
					<span><br/>
				</span>
		</div>
        <h4 class="floatNone alignLeft">
            <font size="2"><spring:message code="categoryForm.root" /><c:if test="${not empty categoryPath}">&nbsp;->&nbsp;</c:if>${categoryPath}</font>
        </h4>
        <display:table requestURI="category2.htm" name="partialList.list" 
        	id="category" partialList="true" size="${partialList.totalSize}" excludedParams="_caseProgrammeId" 
        	sort="external" defaultsort="1" defaultorder="ascending" pagesize="10" offset="0">
            <%@include file="../includes/displayTagLanguageSelection.jsp" %>
            
            <display:setProperty name="basic.msg.empty_list">
                <div class="empty-list"><spring:message code="help.categoryList.empty"/></div>
            </display:setProperty>
            <display:setProperty name="paging.banner.item_name"><spring:message code="item.category"/>
            </display:setProperty>
            <display:setProperty name="paging.banner.items_name"><spring:message code="item.categories"/>
            </display:setProperty>


 <c:if test="${isLocaleFrench}">
            <display:column sortable="false" title="${CpirsUIConstants.SUB_CATEGORIES_F}">
            <c:if test="${(isMaxCategoryLevel == false) or (category.parentId==-99)}">
                <a href="category2.htm?${CpirsUIConstants.ID}=${category.id}&${CpirsUIConstants.ACTION}=${CpirsUIConstants.LIST}&caseProgrammeId=${categoryFormBean.caseProgrammeId}&${SORT_BY_NAME}=${SORT_BY_VALUE}&${ORDER_NAME}=${ORDER_VALUE}">
                ${subcategoriesLinkLabel}</a>
            </c:if>
            </display:column>
            </c:if>
            
            <c:if test="${!isLocaleFrench}">
            <display:column sortable="false" title="${CpirsUIConstants.SUB_CATEGORIES}">
            <c:if test="${(isMaxCategoryLevel == false) or (category.parentId==-99)}">
                <a href="category2.htm?${CpirsUIConstants.ID}=${category.id}&${CpirsUIConstants.ACTION}=${CpirsUIConstants.LIST}&caseProgrammeId=${categoryFormBean.caseProgrammeId}&${SORT_BY_NAME}=${SORT_BY_VALUE}&${ORDER_NAME}=${ORDER_VALUE}">
                ${subcategoriesLinkLabel}</a>
            </c:if>
            </display:column>
            </c:if>
                        
			 <display:column sortable="false" title="${idCode}">
            	${category.id }
             </display:column>
       
			 <display:column  sortable="true" sortName="nameE" title="${nameE}">
            <a href="category2.htm?${CpirsUIConstants.ID}=${category.id}&${CpirsUIConstants.ACTION}=${CpirsUIConstants.VIEW}&caseProgrammeId=${categoryFormBean.caseProgrammeId}&${PAGE_NAME}=${PAGE_VALUE}&${SORT_BY_NAME}=${SORT_BY_VALUE}&${ORDER_NAME}=${ORDER_VALUE}">${category.nameE}</a>
             </display:column>
            
            <display:column sortable="true" sortName="nameF" title="${nameF}">
              <a href="category2.htm?${CpirsUIConstants.ID}=${category.id}&${CpirsUIConstants.ACTION}=${CpirsUIConstants.VIEW}&caseProgrammeId=${categoryFormBean.caseProgrammeId}&${PAGE_NAME}=${PAGE_VALUE}&${SORT_BY_NAME}=${SORT_BY_VALUE}&${ORDER_NAME}=${ORDER_VALUE}">${category.nameF}</a>
            </display:column>
            
            
            
            
            <display:column sortable="false" title="${systemFlag}">
	            <c:if test="${(category.systemFlag == 1)}">
	                <a name="systemFlag">${systemFlagYes}</a>
	            </c:if>
	            <c:if test="${(category.systemFlag != 1)}">
	                <a name="systemFlag"></a>
	            </c:if>
            </display:column>

			<display:column sortable="false" title="${expiredFlag}">
	            <c:if test="${(category.expiredDate == null)}">
	                <a name="expiredFlag">${expiredFlagNo}</a>
	            </c:if>
	            <c:if test="${(category.expiredDate != null)}">
	                 <a name="expiredFlag">${expiredFlagYes}</a>
	            </c:if>
            </display:column>
             <display:column property="programs_Name" sortable="false" sortName="programs_Name" title="${programs_Name}"/>
          </display:table>
    </div>
    <div class="button-container">
		<table>
			<tr>
                <c:if test="${! categoryExpired && (not empty categoryFormBean.caseProgrammeId) }">
	                <td><div><a href="category2.htm?${CpirsUIConstants.ID}=${categoryFormBean.id}&${CpirsUIConstants.ACTION}=${CpirsUIConstants.NEW}&caseProgrammeId=${categoryFormBean.caseProgrammeId}&${PAGE_NAME}=${PAGE_VALUE}&${SORT_BY_NAME}=${SORT_BY_VALUE}&${ORDER_NAME}=${ORDER_VALUE}" title="<spring:message code="categoryList.new"/>"><spring:message code="categoryList.new"/></a></div></td>
	                <td><div><a href="categoryLoader.htm?${CpirsUIConstants.ID}=${categoryFormBean.id}&parentId=${categoryFormBean.parentId}${categoryFormBean.programIds}" title="<spring:message code="categoryList.loader.title"/>"><spring:message code="categoryList.loader"/></a></div></td>
	                <td><div><a href="category2.htm?${CpirsUIConstants.ACTION}=download&caseProgrammeId=${categoryFormBean.caseProgrammeId}" title="<spring:message code="formButton.exportExcel"/>"><spring:message code="formButton.exportExcel"/></a></div></td>
	                
					</td>
	            </c:if>
				<td>
					<div>
						<%-- Back button or at the Root a close button. --%>
						<c:choose>
						<c:when test="${not empty categoryPath}"> 
								<a href="category2.htm?${CpirsUIConstants.ID}=${categoryFormBean.parentId}&${CpirsUIConstants.ACTION}=${CpirsUIConstants.LIST}&caseProgrammeId=${categoryFormBean.caseProgrammeId}&${PAGE_NAME}=${PAGE_VALUE}&${SORT_BY_NAME}=${SORT_BY_VALUE}&${ORDER_NAME}=${ORDER_VALUE}"
					    		 title="<spring:message code="formButton.back"/>"><spring:message code="formButton.back"/></a>	        			
						</c:when>
						<c:otherwise>
								<a href="<%= request.getContextPath() %>/" title="<spring:message code="formButton.close"/>"><spring:message code="formButton.close"/></a>
						</c:otherwise> 
						</c:choose>     
	                </div>
				</td>
			</tr>
		</table>
	</div>

</div>

		</form:form>


<%@include file="../includes/footer.jsp" %>
<script type="text/javascript">
	function setFocus() {
		$('#caseProgrammeId1').focus();
	}
	
	$(document).ready(function() {
			
		$('#caseProgrammeBlk').change(function(e){
			if(e && e.target.className === "mod_sel"){
				$(".all_sel").attr("checked",false);
			}else{
				if($(".all_sel:first").is(':checked')){
					$(".mod_sel").attr('checked',true);
				}
			}
			document.myform.submit();
		});
		
	});
	
</script>

<%-- request.removeAttribute("selectedMenu");--%>
