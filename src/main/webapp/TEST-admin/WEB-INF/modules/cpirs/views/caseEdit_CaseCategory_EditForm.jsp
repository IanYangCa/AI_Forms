<%@include file="includes/header.jsp" %>
<!--[if IE 9]>
<script type="text/javascript">
window.console = window.console || {};
window.console.log = window.console.log || function() {};
</script>
<![endif]-->


<c:set var="contextPath" value="${pageContext.request.contextPath}" />
<c:set var="isEnglish" value="${! requestScope.isLocaleFrench }"/>


<link type="text/css" href="${contextPath}/resources/radar/css/vtrepeat.css" rel="stylesheet"/>
<link type="text/css" href="${contextPath}/resources/radar/css/radarMultipleSelectTreeBox.css" rel="stylesheet"/>
<link type="text/css" href="${contextPath}/resources/radar/css/angular-material.min.css" rel="stylesheet"/>


<script type="text/javascript" src="${contextPath}/resources/js/radar_case_tombstone.js"></script> 
<!-- angular.1.5.3 -->
<script type="text/javascript" src="${contextPath}/resources/js/angular-1.5.3.min.js"></script>
<script type="text/javascript" src="${contextPath}/resources/js/angular-animate.min.js"></script>
<script type="text/javascript" src="${contextPath}/resources/js/angular-aria.min.js"></script>
<script script type="text/javascript" src="${contextPath}/resources/js/angular-material-1.1.1.min.js"></script>
<script type="text/javascript" src="${contextPath}/resources/js/ui-bootstrap-tpls-0.12.0.min.js"></script>
<script type="text/javascript" src="${contextPath}/resources/js/radarMultipleSelectTree.js"></script>

<div class="content"  data-ng-app="radarWeb">

    <div id="caseEdit_CaseCategory_EditForm">

        <c:choose>
            <c:when test="${empty caseCategoryFormBean.original}">
                <h1><spring:message code="caseEdit_CaseCategory_EditForm.title_add"
                                    text="caseEdit_CaseCategory_EditForm.title_add"/></h1>
            </c:when>
            <c:otherwise>
                <h1><spring:message code="caseEdit_CaseCategory_EditForm.title_edit"
                                    text="caseEdit_CaseCategory_EditForm.title_edit"/></h1>
            </c:otherwise>
        </c:choose>
		<span class="error" id="LoadStatus"></span>
        <form:form action="${contextPath}/app/caseedit_casecategory.htm"
                   modelAttribute="caseCategoryFormBean"
                   name="frm"
                   method="post">

            <form:input path="caseId" id="caseId" type="hidden"/>
            <form:input path="caseNo" id="caseNo" type="hidden"/>
            <form:input path="position" id="position" type="hidden"/>
            <form:input path="originalId" id="originalId" type="hidden"/>
            <form:input path="caseCategoryId" id="caseCategoryId" type="hidden"/>
            <form:input path="programmeId" id="programmeId" type="hidden"/>
            <form:input path="originalFullName" id="originalFullName" type="hidden" />
            
            <input type="hidden"  name="selectedNodes" ng-model="frm.selectedNodes" value="" />
             
            <input type="hidden"  name="selectedIds" ng-value="frm.selectedIds" />
            
            
            <form:input path="selectedNodesJson" id="selectedNodesJson" type="hidden"/>
            
            <input type="hidden" name="editMode" ng-model="frm.editMode" value="${caseCategoryFormBean.originalId != null}"/>
			 
            <span><spring:message code="general.form.mandatory.field" text="general.form.mandatory.field"/></span>
            <br>
            <span><spring:message code="general.form.date.format" text="general.form.date.format"/></span>
            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${caseCategoryFormBean.prompt }</strong></form:label>
            </p>
            
            <div>
                    &nbsp;&nbsp;<span class="frm-lbl"><spring:message code="caseEdit_CaseCategory_EditForm.caseNo"
                                                        text="caseEdit_CaseCategory_EditForm.caseNo"/></span>
                    <span class="frm-fld">
                        <strong>${caseCategoryFormBean.caseNo }</strong>
            			<span class="button-container">
		            		<input type="button" value="<spring:message code="formButton.detail" text="formButton.detail"/>"
                           		id="tombstone_btn"/>
		        		</span>
                    </span>
              </div>
              <div id="tombstone_data"></div>
              </br>
              <div class="alert alert-info" >
              			
                              
                        <c:choose>
            				<c:when test="${empty caseCategoryFormBean.original}">
                				<p><strong><spring:message code="caseEdit_CaseCategory_AddForm.instruction.title"
                                                        text="caseEdit_CaseCategory_AddForm.instruction.title"/></strong>
	                              <p>
	                              <ol>
	                                 <li><spring:message code="caseEdit_CaseCategory_AddForm.instruction.line1"
	                                                        text="caseEdit_CaseCategory_AddForm.instruction.line1"/></li>
	                                 <li><spring:message code="caseEdit_CaseCategory_AddForm.instruction.line2"
	                                                        text="caseEdit_CaseCategory_AddForm.instruction.line2"/></li></li>
	                                 <li><spring:message code="caseEdit_CaseCategory_AddForm.instruction.line3"
	                                                        text="caseEdit_CaseCategory_AddForm.instruction.line3"/></li></li>
	                                 <li><spring:message code="caseEdit_CaseCategory_AddForm.instruction.line4"
	                                                        text="caseEdit_CaseCategory_AddForm.instruction.line4"/></li></li>
	                                 <li><spring:message code="caseEdit_CaseCategory_AddForm.instruction.line5"
	                                                        text="caseEdit_CaseCategory_AddForm.instruction.line5"/></li></li>
	                              </ol>
            				</c:when>
            				<c:otherwise>
                					<p><strong><spring:message code="caseEdit_CaseCategory_EditForm.instruction.title"
                                                        text="caseEdit_CaseCategory_EditForm.instruction.title"/></strong>
	                              	<p>
	                              	<ol>
	                                 <li><spring:message code="caseEdit_CaseCategory_EditForm.instruction.line1"
	                                                        text="caseEdit_CaseCategory_EditForm.instruction.line1"/></li>
	                                 <li><spring:message code="caseEdit_CaseCategory_EditForm.instruction.line2"
	                                                        text="caseEdit_CaseCategory_EditForm.instruction.line2"/></li></li>
	                                 <li><spring:message code="caseEdit_CaseCategory_EditForm.instruction.line3"
	                                                        text="caseEdit_CaseCategory_EditForm.instruction.line3"/></li></li>
	                                 <li><spring:message code="caseEdit_CaseCategory_EditForm.instruction.line4"
	                                                        text="caseEdit_CaseCategory_EditForm.instruction.line4"/></li></li>
	                                 <li><spring:message code="caseEdit_CaseCategory_EditForm.instruction.line5"
	                                                        text="caseEdit_CaseCategory_EditForm.instruction.line5"/></li></li>
	                              </ol>
            				</c:otherwise>
        				</c:choose>
               </div>
              
             
              
                   
                <c:if test="${!empty caseCategoryFormBean.original}">
                    <div id="orig">
                        &nbsp;&nbsp;<span class="frm-lbl"><spring:message code="caseEdit_CaseCategory_EditForm.original"
                                                            text="caseEdit_CaseCategory_EditForm.original"/></span>
                        <span class="frm-fld"><category:display category="${caseCategoryFormBean.original}" full="true" separator=">"/></span>
                    </div>
                    </br>
                </c:if>
            <table id="jsenabled" class="form-table" ng-controller="RadarMultiSelectCtrl" programme="${caseCategoryFormBean.programmeId }" parent="1400" radarlabel="${isEnglish}">
                
                 
               
                 <tr>
                            <td class="active">
                            	111<strong><span width:250px;"><spring:message code="caseEdit_CaseCategory_AddForm.available"
						           					text="caseEdit_CaseCategory_AddForm.available"/></span></strong>
						           		<p class="text-info pt-5 pb-0  small"><span class="glyphicon glyphicon-info-sign small"></span></span><span style="margin-left:5px;width:250px;"><spring:message code="caseEdit_CaseCategory_AddForm.available1"
						           					text="caseEdit_CaseCategory_AddForm.available1"/></span></p>
                            	
                            </td>
                            <td></td>
                            	
                            <td class="active">
                            	<!--  
                            	<c:if test="${empty caseCategoryFormBean.original}">
                            		<span class="formError">*</span>
                            	</c:if>
                            	-->
                            	<span class="formError">*</span>
                            	
						         <c:choose>
		            				<c:when test="${empty caseCategoryFormBean.original}">
		            					<strong><span margin-left:5px;width:250px;"><spring:message code="caseEdit_CaseCategory_AddForm.selected"
						           					text="caseEdit_CaseCategory_AddForm.selected"/></span></strong>
		            					<p class="text-info pt-5 pb-0  small"><span class="glyphicon glyphicon-info-sign small"></span></span><span style="margin-left:5px;width:250px;"><spring:message code="caseEdit_CaseCategory_AddForm.selected1"
						           					text="caseEdit_CaseCategory_AddForm.selected1"/></span></p>
		            				</c:when>
		            				<c:otherwise>
		                				<strong><span margin-left:5px;width:250px;"><spring:message code="caseEdit_CaseCategory_EditForm.selected"
						           					text="caseEdit_CaseCategory_EditForm.selected"/></span></strong>
		            				</c:otherwise>
		        				</c:choose>
								
                            </td>
                 
                  </tr>
                  <tr>
                 	<td class="active">
                 		<input type="hidden" ng-value="searchText" />
	                    			&nbsp;<spring:message code="caseEdit_CaseCategory_EditForm.searchText" />
									&nbsp;<input type="text" name="searchText" id="searchText" ng-model="cachedSearchText" ng-change="clickSearch()" tabindex= "1" />
	                     <input id="searchButton" type="button" name="button" class="button-input" ng-click="clickClear()"
	                                       value='<spring:message code="caseEdit_CaseCategory_EditForm.clearText"/>' tabindex="2"/>
                 	</td>
                 		
                 	<td>              		
                 	</td>
                 	<td class="active">
                 	</td>
                 </tr>
                  <tr>
                    	<td style="width:550px;" class="active">
                    	  <div  class="virtualRepeatdemoVerticalUsage white">
								    <!--
								      [TREE attribute]
								      angular-treeview: the treeview directive
								      tree-id : each tree's unique id.
								      tree-model : the tree model on $scope.
								      node-id : each node's id
								      node-label : each node's label
								      node-children: each node's children
								    -->
									<c:choose>
									<c:when test="${isEnglish}">
									    <div class="tree-light"
									      data-angular-treeview="true"
									      data-tree-id="mytree"
									      data-tree-model="displayTree"
									      data-node-id="id"
									      data-node-label="nameEn"
									      data-node-children="subItems"
									      data-search-query='searchText' 
									      data-node-tabIndex = "3" 
									      data-node-sequence = "sequence" >
									    </div>
									</c:when>
									<c:otherwise>
									    <div class="tree-light"
									      data-angular-treeview="true"
									      data-tree-id="mytree"
									      data-tree-model="displayTree"
									      data-node-id="id"
									      data-node-label="nameFr"
									      data-node-children="subItems"
									      data-search-query='searchText' 
									      data-node-tabIndex = "3"
									      data-node-sequence = "sequence" >
									    </div>
									</c:otherwise>
									</c:choose>
								</div>
                    		
                    	</td>
                    	<td style="width:30px; >
                                        <div class="text-center">
                                            <br/> <br/>
                                            <br/><span class="glyphicon glyphicon-circle-arrow-right text-info"></span>
                                            
                                            <br/>
                                       		<br/>
                                            <span class="glyphicon glyphicon-circle-arrow-left text-info"></span>
                                        </div>
                        </td>
                    	<td class="active"">
                    			<c:choose>
		            				<c:when test="${empty caseCategoryFormBean.original}">
		            					<div class="selectedBoxRight" ng-controller="DialogSelectedCtrl">								
									        <ul><li data-ng-repeat="s in frm.selectedNodes" ng-click="remove($index)">{{s.parentPath}}</li></ul>									   
	                    				</div>
		            				</c:when>
		            				<c:otherwise>
		                				<div class="selectedBoxRight" ng-controller="DialogSelectedCtrl">								
									        <ul><li data-ng-repeat="s in frm.selectedNodes">{{s.parentPath}}</li></ul>									   
	                    				</div>
		            				</c:otherwise>
		        				</c:choose>
	                    		
                    		
                    	</td>
                    </tr>
                
            </table>
            <br/>
           
            <div>
                    <span class="frm-lbl">
                        <span class="formError">*</span>
                        <spring:message code="caseEdit_CaseCategory_EditForm.updateDate"
                                        text="caseEdit_CaseCategory_EditForm.updateDate"/>
                    </span>
                    <span class="frm-fld">
                        <input type="text" id="updateDate" name="updateDate" maxlength="10" class="datePickerPlaceholderClass"
                               value="${caseCategoryFormBean.updateDate}" style="background: white;"/>
                    </span>
                </div>
            <br/>

            <div class="button-container alignCenter">
                            <c:choose>
                                <c:when test="${!empty caseCategoryFormBean.original}">
                                    <span class="caseEditPrompt"><spring:message code="caseEdit.form.prompt.edit"
                                                                                 text="caseEdit.form.prompt.edit"/></span>
                                </c:when>
                                <c:otherwise>
                                    <span class="caseEditPrompt"><spring:message
                                            code="caseEdit.form.prompt.add.category"
                                            text="caseEdit.form.prompt.add.category"/></span>
                                </c:otherwise>
                            </c:choose>
                            <br/><br/>
                            <c:set var="disableBtn" value=" disabled='disabled'"/>
<%--                             <c:if test="${isAuthorized}"> --%>
                                <c:set var="disableBtn" value=""/>
<%--                             </c:if> --%>
                            
                            <input type="submit" name="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"  tabindex="9002"/>
                            <input type="submit" name="save" id="ButtonYES" 
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>"
                                   class="active" ${disableBtn }  tabindex="9003"/>
                                 
            </div>
        </form:form>

    </div>
</div>

<%@include file="includes/footer.jsp" %>
<script type="text/javascript">
var contextPath = "${contextPath}";

function setFocus() {
	/*
    $("#updateDate").datepicker(pickerOpts);
    $("#updateDate").focus();
    */
    var src = "${caseCategoryFormBean.caseId}";
    case_tombstone_toggle(src, "${contextPath}");
    $("#searchText").focus();
	//case_tombstone(${caseCategoryFormBean.caseId}, true, false);
}

</script>
<!-- for 8.1  -->
<style>
	input[type="submit"]:disabled
	{
	    background:#CCC;
	}
</style>

