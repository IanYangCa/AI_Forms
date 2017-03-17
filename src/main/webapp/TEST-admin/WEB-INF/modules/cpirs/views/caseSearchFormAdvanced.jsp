
<%@page import="org.apache.commons.lang.StringUtils" %>
<%@page import="hc.radar.domain.online.lookup.Role" %>
<%@page import="hc.radar.domain.online.users.User" %>
<%@page import="hc.radar.domain.online.cases.Program" %>
<%@page import="java.util.List" %>
<%@page import="hc.radar.app.util.MatchedFieldHighlight" %>

<%
String slocale = RequestContextUtils.getLocale(request).toString();

User loggedInUserStr = CpirsHelper.getLoggedInUser();
List<Program>programs=loggedInUserStr.getPrograms();

request.setAttribute("selectedMenu", "caseSearchAdvanced.htm");
String getContextPath =request.getContextPath();
%>
<%@include file="includes/header.jsp" %>


<link type="text/css" href="<%=request.getContextPath() %>/resources/radar/css/cpirs.css" rel="stylesheet" />

<script type="text/javascript" src="${pageContext.request.contextPath}/resources/js/jquery.optionTree.js"></script>
<script type="text/javascript" src="<%=request.getContextPath() %>/resources/js/jquery.dataTables.min.js"></script>
<script type="text/javascript">
  	function noBack(){window.history.forward()}
  	noBack();
  	window.onload=noBack;
  	window.onpageshow=function(evt){if(evt.persisted)noBack()};
  	window.onunload=function(){void(0)};
 
  	var programs='<%=programs.size()%>';
  	
	var categoryList="<spring:message code='caseSearchForm.advancedSearch.categoryList' text='caseSearchForm.advancedSearch.categoryList' javaScriptEscape='true' />";
	var resourceList="<spring:message code='caseSearchForm.advancedSearch.resourceList' text='caseSearchForm.advancedSearch.resourceList' javaScriptEscape='true' />";
	var primaryOfficerList ="<spring:message code='caseSearchForm.advancedSearch.primaryOfficerList' text='caseSearchForm.advancedSearch.primaryOfficerList' javaScriptEscape='true' />";
	var userDefinedCategoryListServlet ="<spring:message code='caseSearchForm.advancedSearch.userDefinedCategoryListServlet' text='caseSearchForm.advancedSearch.userDefinedCategoryListServlet' javaScriptEscape='true' />";
	var userDefinedRegulatoryTypeListServlet ="<spring:message code='caseSearchForm.advancedSearch.userDefinedRegulatoryTypeListServlet' text='caseSearchForm.advancedSearch.userDefinedRegulatoryTypeListServlet' javaScriptEscape='true' />";
	var userDefinedStatusListServlet="<spring:message code='caseSearchForm.advancedSearch.userDefinedStatusListServlet' text='caseSearchForm.advancedSearch.userDefinedStatusListServlet' javaScriptEscape='true' />";
	var userDefinedSubjectListServlet="<spring:message code='caseSearchForm.advancedSearch.userDefinedSubjectListServlet' text='caseSearchForm.advancedSearch.userDefinedSubjectListServlet' javaScriptEscape='true' />";
	var caseNoteAuthorServlet="<spring:message code='caseSearchForm.advancedSearch.caseNoteAuthorServlet' text='caseSearchForm.advancedSearch.caseNoteAuthorServlet' javaScriptEscape='true' />";
	var contactNoteAuthorServlet="<spring:message code='caseSearchForm.advancedSearch.contactNoteAuthorServlet' text='caseSearchForm.advancedSearch.contactNoteAuthorServlet' javaScriptEscape='true' />";
	var productNoteAuthorServlet="<spring:message code='caseSearchForm.advancedSearch.productNoteAuthorServlet' text='caseSearchForm.advancedSearch.productNoteAuthorServlet' javaScriptEscape='true' />";
	var documentFileExtensionTypeServlet="<spring:message code='caseSearchForm.advancedSearch.documentFileExtensionTypeServlet' text='caseSearchForm.advancedSearch.documentFileExtensionTypeServlet' javaScriptEscape='true' />";
	
	//Category roots
	var caseTypeIdRoot="<spring:message code='caseSearchForm.advancedSearch.caseTypeIdRoot' text='caseSearchForm.advancedSearch.caseTypeIdRoot' javaScriptEscape='true' />";
	var casePriorityIdRoot ="<spring:message code='caseSearchForm.advancedSearch.casePriorityIdRoot' text='caseSearchForm.advancedSearch.casePriorityIdRoot' javaScriptEscape='true' />";
	var caseActivityIdRoot ="<spring:message code='caseSearchForm.advancedSearch.caseActivityIdRoot' text='caseSearchForm.advancedSearch.caseActivityIdRoot' javaScriptEscape='true' />";
	var caseStatusIdRoot ="<spring:message code='caseSearchForm.advancedSearch.caseStatusIdRoot' text='caseSearchForm.advancedSearch.caseStatusIdRoot' javaScriptEscape='true' />";
	var caseOutcomeIdRoot ="<spring:message code='caseSearchForm.advancedSearch.caseOutcomeIdRoot' text='caseSearchForm.advancedSearch.caseOutcomeIdRoot' javaScriptEscape='true' />";
	var contactContextIdRoot ="<spring:message code='caseSearchForm.advancedSearch.contactContextIdRoot' text='caseSearchForm.advancedSearch.contactContextIdRoot' javaScriptEscape='true' />";
	var productRegulatoryTypeRoot="<spring:message code='caseSearchForm.advancedSearch.productRegulatoryTypeRoot' text='caseSearchForm.advancedSearch.productRegulatoryTypeRoot' javaScriptEscape='true' />";
	var caseCategoryRoot ="<spring:message code='caseSearchForm.advancedSearch.caseCategoryRoot' text='caseSearchForm.advancedSearch.caseCategoryRoot' javaScriptEscape='true' />";
	var caseGovernanceRoot ="<spring:message code='caseSearchForm.advancedSearch.caseGovernanceRoot' text='caseSearchForm.advancedSearch.caseGovernanceRoot' javaScriptEscape='true' />";
	var productCategoryRoot="<spring:message code='caseSearchForm.advancedSearch.productCategoryRoot' text='caseSearchForm.advancedSearch.productCategoryRoot' javaScriptEscape='true' />";
	var substanceCategoryRoot="<spring:message code='caseSearchForm.advancedSearch.substanceCategoryRoot' text='caseSearchForm.advancedSearch.substanceCategoryRoot' javaScriptEscape='true' />";
	var productStatusTypeRoot="<spring:message code='caseSearchForm.advancedSearch.productStatusTypeRoot' text='caseSearchForm.advancedSearch.productStatusTypeRoot' javaScriptEscape='true' />";
	var productSpecificationMayContainTypeRoot="<spring:message code='caseSearchForm.advancedSearch.productSpecificationMayContainTypeRoot' text='caseSearchForm.advancedSearch.productSpecificationMayContainTypeRoot' javaScriptEscape='true' />";
	var productSpecificationStatusTypeRoot="<spring:message code='caseSearchForm.advancedSearch.productSpecificationStatusTypeRoot' text='caseSearchForm.advancedSearch.productSpecificationStatusTypeRoot' javaScriptEscape='true' />";
	var substanceRegulatoryTypeRoot="<spring:message code='caseSearchForm.advancedSearch.substanceRegulatoryTypeRoot' text='caseSearchForm.advancedSearch.substanceRegulatoryTypeRoot' javaScriptEscape='true' />";
	var substanceStatusTypeRoot="<spring:message code='caseSearchForm.advancedSearch.substanceStatusTypeRoot' text='caseSearchForm.advancedSearch.substanceStatusTypeRoot' javaScriptEscape='true' />";
	var primaryContactRoot="<spring:message code='caseSearchForm.advancedSearch.primaryContactRoot' text='caseSearchForm.advancedSearch.primaryContactRoot' javaScriptEscape='true' />";
	var resourceFunctionTypeRoot="<spring:message code='caseSearchForm.advancedSearch.resourceFunctionTypeRoot' text='caseSearchForm.advancedSearch.resourceFunctionTypeRoot' javaScriptEscape='true' />";
	var resourceActivityTypeRoot="<spring:message code='caseSearchForm.advancedSearch.resourceActivityTypeRoot' text='caseSearchForm.advancedSearch.resourceActivityTypeRoot' javaScriptEscape='true' />";
	var resourceStatusTypeRoot="<spring:message code='caseSearchForm.advancedSearch.resourceStatusTypeRoot' text='caseSearchForm.advancedSearch.resourceStatusTypeRoot' javaScriptEscape='true' />";
	var contactTypeInfoRoot = "<spring:message code='caseSearchForm.advancedSearch.contactTypeInfoRoot' text='caseSearchForm.advancedSearch.contactTypeInfoRoot' javaScriptEscape='true' />";
	var casePeriodOfPermissionRoot="<spring:message code='caseSearchForm.advancedSearch.casePeriodOfPermissionRoot' text='caseSearchForm.advancedSearch.casePeriodOfPermissionRoot' javaScriptEscape='true' />";
	var caseNoCrossWalkRoot="<spring:message code='caseViewForm.caseNumberCrossWalk.crossWalkDefaultParentID' text='caseViewForm.caseNumberCrossWalk.crossWalkDefaultParentID' javaScriptEscape='true' />";
	var programPicklistMessage ="<spring:message code='caseSearchForm.advancedSearch.programPicklistMessage' text='caseSearchForm.advancedSearch.programPicklistMessage' javaScriptEscape='true' />"; 
	var programPickListMessageTitle ="<spring:message code='caseSearchForm.advancedSearch.programPickListMessageTitle' text='caseSearchForm.advancedSearch.programPickListMessageTitle' javaScriptEscape='true' />"; 
	var programButtonMessageYes = "<spring:message code='caseSearchForm.advancedSearch.programButtonMessageYes' text='caseSearchForm.advancedSearch.programButtonMessageYes' javaScriptEscape='true' />"; 
	var programButtonMessageNo ="<spring:message code='caseSearchForm.advancedSearch.programButtonMessageNo' text='caseSearchForm.advancedSearch.programButtonMessageNo' javaScriptEscape='true' />"; 
	var emptyText = "<spring:message code='caseSearchForm.advancedSearch.emptyText' text='caseSearchForm.advancedSearch.emptyText' javaScriptEscape='true' />";
	var searchAgainAdvancedMsg ="<spring:message code='caseSearchForm.advancedSearch.searchAgainAdvanced' text='caseSearchForm.advancedSearch.searchAgainAdvanced' javaScriptEscape='true' />";
	var searchAgainAdvancedErrMsg ="<spring:message code='caseSearchForm.advancedSearch.validationError' text='caseSearchForm.advancedSearch.validationError' javaScriptEscape='true' />";
	var slocale='<%=slocale%>';
	var getContextPath='<%=getContextPath%>';
	var src="${caseSearchFormBeanAdvanced.source}";	
	var pickerOpts ='<%=isLocaleFrench?"pickerOptsFr":"pickerOptsEn"%>';
	var caseCatIdPreselect = "${caseSearchFormBeanAdvanced.caseCatIdPreselect}";

	var caseGovCatIdPreselect = "${caseSearchFormBeanAdvanced.caseGovCatIdPreselect}";
	var casePeriodOfPermCatIdPreselect = "${caseSearchFormBeanAdvanced.casePeriodOfPermCatIdPreselect}";
	var caseProdCatIdPreselect = "${caseSearchFormBeanAdvanced.caseProdCatIdPreselect}";
	var caseSubstanceCatIdPreselect = "${caseSearchFormBeanAdvanced.caseSubstanceCatIdPreselect}";
	var caseUserDefineSubCatIdPreselect = "${caseSearchFormBeanAdvanced.caseUserDefineSubCatIdPreselect}";
	var caseUserDefinedSubjectTypePreselect = "${caseSearchFormBeanAdvanced.caseUserDefinedSubjectType}";
	
	</script>

<script type="text/javascript" src="<%=request.getContextPath() %>/resources/js/advancedSearch.js"></script>


<% request.removeAttribute("selectedMenu"); %>

<c:set var="actionURI">
	<%= request.getContextPath() + CpirsUIConstants.URL_CASE_SEARCH_FORM_ADVANCED%>
</c:set>

<div id="caseSearchFormAdvanced">
    <h1><spring:message code="caseSearchForm.formHeader.search.advanced"/></h1>
    
    <form:form title="" 
		modelAttribute="caseSearchFormBeanAdvanced" 
    	method="post" 
    	action="${actionURI}"
    	enctype="application/x-www-form-urlencoded;charset=UTF-8">
    <form:errors path="*" cssClass="formError" htmlEscape="false"/>

    <span class="error">${caseSearchFormBeanAdvanced.prompt}</span>
    
    <div class="form-table">
		
		    <div>
			   	<div id ="isActiveAdvancedSearch" >
			   	<h2 style="background-color:#DFEFFC"><spring:message code="caseSearchForm.subheader.caseSearchActiveType" text="caseSearchForm.subheader.caseSearchActiveType"/></h2>
		    	<form:radiobutton id="caseSearchActiveNotActive" path="caseSearchActive" value="2" tabindex="1"/><spring:message code="caseSearchForm.caseSearchActiveNotActive" text="caseSearchForm.caseSearchActiveNotActive"/>
		    	&nbsp;&nbsp;&nbsp;<form:radiobutton id="caseSearchActive" path="caseSearchActive" value="1" tabindex="2"/><spring:message code="caseSearchForm.caseSearchActive" text="caseSearchForm.caseSearchActive"/>	    	
		    	&nbsp;&nbsp;&nbsp;<form:radiobutton id="caseSearchNotActive" path="caseSearchActive" value="0" tabindex="3"/><spring:message code="caseSearchForm.caseSearchNotActive" text="caseSearchForm.caseSearchNotActive"/>
		    	</div>
		    
		    </div>
   </div>
   	<h2 style="background-color:#DFEFFC"><spring:message code="caseSearchForm.subheader.searchCriteria" text="caseSearchForm.subheader.searchCriteria"/></h2>
      	<div id="div_CaseSearchBasic" >
       <div class="form-table">
    	 <div>
         	
         	<div class="caseSearchTipsText">
         		<span class="caseSearchTypePrompt">*<spring:message code="caseSearchForm.basicSearch.promptTips" text="caseSearchForm.basicSearch.promptTips"/></span>
         		
         	</div>
         	<div class="caseSearchTipsNumber left-div">
         		<span class="caseSearchTypePrompt"><spring:message code="caseSearchForm.basicSearch.promptOne" text="caseSearchForm.basicSearch.promptOne"/></span>
         		
         	</div>
         	<div class="caseSearchTips left-div">
         		<span class="caseSearchTypePrompt"><spring:message code="caseSearchForm.basicSearch.prompt" text="caseSearchForm.basicSearch.prompt"/></span>
         	</div>
         </div>
         <div>
         	<div class="caseSearchTips">
         		&nbsp;
         	</div>
         	<div class="caseSearchTipsNumber left-div">
         		<span class="caseSearchTypePrompt"><spring:message code="caseSearchForm.basicSearch.promptTwo" text="caseSearchForm.basicSearch.promptTwo"/></span>         		
         	</div>
         	<div class="caseSearchTips">
         		<span class="caseSearchTypePrompt"><spring:message code="caseSearchForm.basicSearch.prompt1" text="caseSearchForm.basicSearch.prompt1"/></span>
         	</div>
         </div>
    	</div>	
    </div>  
      <div class="submitButtonsTop">
     
<div id="submitButtonsTop"  class="form-table">
 <div>
        <div >
            <div id ="submitButtonsTop1" class="button-container alignCenter">
                <input type="hidden" name="${CpirsUIConstants.ACTION}" value="${CpirsUIConstants.SEARCH_RESULT}"/>                
 				  <input id = "hiddenProgramId" type="hidden" name="hiddenProgramIdName"/>  
 				  <input id = "userDefinedCatRootQuickSearch" type="hidden" name="userDefinedCatRoot"/> 
 				   <input id = "userDefinedCatRootAvanced" type="hidden" name="userDefinedCatRootAvanced"/>  
 				          
 				 	 <input id = 'caseID' type='hidden' name='caseID'>
 				 
 				  
                
                <div>
                   <!--  <tr> -->
                      <!--    <td>--><input class ="searchButtonAdv" type="submit" name="search" value="<spring:message code="formButton.search" text="formButton.search"/>" title="<spring:message code="formButton.search"/>" tabindex="4"/></td>
                       <!-- <td>--><input type="submit" name="clear" value="<spring:message code="formButton.clear" text="formButton.clear"/>" title="<spring:message code="formButton.clear"/>" tabindex="5"/></td>
                  
                   <!--  </tr>-->
                </div>  
            </div>
           
        </td>
    </tr>
    </div>
    
</div>
      <div class="dropDownProgramme">
     <%@include file="caseSearchForm_ProgrammeAdvanced.jsp"%>    
      </div>      
   
 <div id="accordion">
	      <h3 id="caseMetaHdr" >
			<a href="#section1" tabindex="7">
				<spring:message code="caseViewForm.details.title" text="caseViewForm.details.title" />
			 	<span class="openCloseSpan">
					<img class="openAlltables" src="<%=request.getContextPath() %>/resources/radar/images/openall.png" tabindex="8"/>
					<img class="closeAlltables" src="<%=request.getContextPath() %>/resources/radar/images/closeall.png" tabindex="9"/>
				</span>
			</a>
		 </h3>
	   	<div id="caseMeta">    		
	   		<%@include file="caseSearchForm_Case.jsp"%>
			<div id="accordionCase">
			<h3 id="caseNumberCrossWalkHdr" >
					<a href="#section2"  tabindex="22">
						<spring:message code="caseSearchForm.caseNumberCrossWalk.title" text="caseSearchForm.caseNumberCrossWalk.title" />
						<span class="openCloseSpan">
							<img class="openAlltables" src="<%=request.getContextPath() %>/resources/radar/images/openall.png" tabindex="23"/>
							<img class="closeAlltables" src="<%=request.getContextPath() %>/resources/radar/images/closeall.png" tabindex="24"/>
						</span>
					</a>
				</h3>
				<div id="caseNumberCrossWalk">     
	   				<%@include file="caseSearchForm_CaseNumberCrossWalk.jsp"%>
	    		</div><!-- end of case Number Cross Walk note -->
	    		<h3 id="caseNotesHdr" >
					<a href="#section2" tabindex="27">
						<spring:message code="caseSearchForm.notes.title" text="caseSearchForm.notes.title" />
						<span class="openCloseSpan" >
							<img class="openAlltables" src="<%=request.getContextPath() %>/resources/radar/images/openall.png" tabindex="28"/>
							<img class="closeAlltables" src="<%=request.getContextPath() %>/resources/radar/images/closeall.png" tabindex="29"/>
						</span>
					</a>
				</h3>
				<div id="caseNotes">     
	   				<%@include file="caseSearchForm_CaseNote.jsp"%>
	    		</div><!-- end of case note -->
	    		    
	    		<h3 id="caseCategoriesHdr" >
					<a href="#section3" tabindex="34">
						<spring:message code="caseViewForm.categories.title" text="caseViewForm.categories.title" />
						<span class="openCloseSpan" >
							<img class="openAlltables" src="<%=request.getContextPath() %>/resources/radar/images/openall.png" tabindex="35"/>
							<img class="closeAlltables" src="<%=request.getContextPath() %>/resources/radar/images/closeall.png" tabindex="36"/>
						</span>
					</a>
				</h3>
				<div id="caseCategories">
	   				<%@include file="caseSearchForm_CaseCategory.jsp"%>
				</div><!-- end of case category -->
			</div><!-- end of case accordion -->
		</div>  <!-- end of case -->   
	
	    <h3 id="caseGovernanceHdr" >
			<a href="#section4" tabindex="47">
				<spring:message code="caseViewForm.governance.title" text="caseViewForm.governance.title" />
				<span class="openCloseSpan" >
					<img class="openAlltables" src="<%=request.getContextPath() %>/resources/radar/images/openall.png" tabindex="48"/>
					<img class="closeAlltables" src="<%=request.getContextPath() %>/resources/radar/images/closeall.png" tabindex="49"/>
				</span>
			</a>
		</h3>
		<div id="caseGovernance">
	    	<%@include file="caseSearchForm_CaseGovernance.jsp"%>    
	   </div><!-- end of case governance -->
	   		
	   <h3 id="caseProductHdr" >
			<a href="#section5" tabindex="60">
				<spring:message code="caseViewForm.product.title" text="caseViewForm.product.title" />
				<span class="openCloseSpan" >
					<img class="openAlltables" src="<%=request.getContextPath() %>/resources/radar/images/openall.png" tabindex="61"/>
					<img class="closeAlltables" src="<%=request.getContextPath() %>/resources/radar/images/closeall.png" tabindex="62"/>
				</span>
			</a>
		</h3>
		<div id="caseProduct">
	   		<%@include file="caseSearchForm_Product.jsp"%>
			<div id="accordionProduct"> 
		  			<h3 id="caseProductAliasHdr">
						<a href="#section6" tabindex="77">
							<spring:message code="caseViewForm.productOtherNames.title" text="caseViewForm.productOtherNames.title" />
							<span class="openCloseSpan" >
								<img class="openAlltables" src="<%=request.getContextPath() %>/resources/radar/images/openall.png" tabindex="78"/>
								<img class="closeAlltables" src="<%=request.getContextPath() %>/resources/radar/images/closeall.png" tabindex="79"/>
							</span>
						</a>
					</h3>
					<div id="ProductAlias">
		     			  <%@include file="caseSearchForm_ProductOtherName.jsp"%>
		   			</div><!-- end of product alias -->
		   			
		     		<h3 id="caseProductNoteHdr" >
						<a href="#section7" tabindex="81">
							<spring:message code="caseViewForm.productNotes.title" text="caseViewForm.productNotes.title" />
							<span class="openCloseSpan" >
								<img class="openAlltables" src="<%=request.getContextPath() %>/resources/radar/images/openall.png" tabindex="82"/>
								<img class="closeAlltables" src="<%=request.getContextPath() %>/resources/radar/images/closeall.png" tabindex="83"/>
							</span>
						</a>
					</h3>
					<div id="ProductNote">
		  	  			<%@include file="caseSearchForm_ProductNote.jsp"%>
		   			</div><!-- end of product note -->
		   			   
		  			<h3 id="caseProductSpecificationHdr" >
						<a href="#section8" tabindex="88">
							<spring:message code="caseViewForm.productSpecification.title" text="caseViewForm.productSpecification.title" />
							<span class="openCloseSpan" >
				
								<img class="openAlltables" src="<%=request.getContextPath() %>/resources/radar/images/openall.png" tabindex="89"/>
								<img class="closeAlltables" src="<%=request.getContextPath() %>/resources/radar/images/closeall.png" tabindex="90"/>
							</span>
						</a>
					</h3>
					
					<div id="ProductSpecification">
						<div id="div_CaseSearchProductSpecification" >
	       				<table class="form-table">
         				<tr>
         					<td class="caseSearchTipsText">
         						<span class="caseSearchTypePrompt">*<spring:message code="caseSearchForm.quickSearch.promptTips" text="caseSearchForm.quickSearch.promptTips"/></span>
         	
         					</td>
         					<td class="caseSearchTips">
         					&nbsp;
         					</td>         
         					<td class="caseSearchTips">
         						<span class="caseSearchTypePrompt"><spring:message code="caseSearchForm.advancedSearchProductSpecification.prompt1" text="caseSearchForm.advancedSearchProductSpecification.prompt1"/></span>
         					</td>
         				</tr>
    					</table>	
    				</div>  
		  				<%@include file="caseSearchForm_ProductSpecification.jsp"%>
		   			</div><!-- end of product specification -->
		   			   
		     		<h3 id="caseProductCategoriesHdr" >
						<a href="#section9" tabindex="97">
							<spring:message code="caseViewForm.productCategories.title" text="caseViewForm.productCategories.title" />
							<span class="openCloseSpan" >
								<img class="openAlltables" src="<%=request.getContextPath() %>/resources/radar/images/openall.png" tabindex="98"/>
								<img class="closeAlltables" src="<%=request.getContextPath() %>/resources/radar/images/closeall.png" tabindex="99"/>
							</span>
						</a>
					</h3>
					<div id="caseProductCategories">
		     			<%@include file="caseSearchForm_ProductCategories.jsp"%>   
		    		</div><!-- end of product categories -->    		 
	    	</div><!-- end of product accrodion -->
	    </div><!-- end of product -->
		
	   	<h3 id="caseSubstanceHdr" >
			<a href="#section10" tabindex="110">
				<spring:message code="caseViewForm.substance.title" text="caseViewForm.substance.title" />
				<span class="openCloseSpan" >
					<img class="openAlltables" src="<%=request.getContextPath() %>/resources/radar/images/openall.png" tabindex="111"/>
					<img class="closeAlltables" src="<%=request.getContextPath() %>/resources/radar/images/closeall.png" tabindex="112"/>
				</span>
			</a>
		</h3>
		<div id="caseSubstance">
	 		<%@include file="caseSearchForm_Substance.jsp"%>
	    	<div id="accordionSubstance">
	     		<h3 id="caseSubstanceCategoriesHdr" >
					<a href="#section11" tabindex="117">
						<spring:message code="caseViewForm.substanceCategories.title" text="caseViewForm.substanceCategories.title" />
						<span class="openCloseSpan" >
							<img class="openAlltables" src="<%=request.getContextPath() %>/resources/radar/images/openall.png" tabindex="118"/>
							<img class="closeAlltables" src="<%=request.getContextPath() %>/resources/radar/images/closeall.png" tabindex="119"/>
						</span>
					</a>
				</h3>
				<div id="caseSubstanceCategories">
		 			<%@include file="caseSearchForm_SubstanceCategories.jsp"%>
	 			</div><!-- end ocase substance cat -->
	 		</div><!-- end of substance accordion -->
		</div ><!-- end of new substance -->
	
	   	<h3 id="caseUserDefinedSubjectHdr" >
				<a href="#section12" tabindex="130">
					<spring:message code="caseViewForm.userDefinedSubject.title" text="caseViewForm.userDefinedSubject.title" />
					<span class="openCloseSpan" >
						<img class="openAlltables" src="<%=request.getContextPath() %>/resources/radar/images/openall.png" tabindex="131"/>
						<img class="closeAlltables" src="<%=request.getContextPath() %>/resources/radar/images/closeall.png" tabindex="132"/>
					</span>
				</a>
			</h3>		
		<div id="caseUserDefinedSubject">
	  	 	<%@include file="caseSearchForm_UserDefinedSub.jsp"%>
	  
	  		<div id="accordionUserDefined">
	     		<h3 id="caseUserDefinedSubjectCategoriesHdr" >
					<a href="#section13" tabindex="138">
						<spring:message code="caseViewForm.userDefinedSubjectCategories.title" text="caseViewForm.userDefinedSubjectCategories.title" />
						<span class="openCloseSpan" >
							<img class="openAlltables" src="<%=request.getContextPath() %>/resources/radar/images/openall.png" tabindex="139"/>
							<img class="closeAlltables" src="<%=request.getContextPath() %>/resources/radar/images/closeall.png" tabindex="140"/>
						</span>
					</a>
				</h3>
				<div id="caseUserDefinedSubjectCategories">
					  <%@include file="caseSearchForm_UserDefinedSubCategories.jsp"%>
	   			</div><!-- end of user defined categories --> 
	    	</div><!-- end of accordion -->
		</div > <!-- end of new user define subject -->
	 
	     		<h3 id="casePeriodOfPermissionHdr" >
					<a href="#section18" tabindex="151">
						<spring:message code="caseViewForm.periodOfPermission.title" text="caseViewForm.periodOfPermission.title" />
						<span class="openCloseSpan" >
							<img class="openAlltables" src="<%=request.getContextPath() %>/resources/radar/images/openall.png" tabindex="152"/>
							<img class="closeAlltables" src="<%=request.getContextPath() %>/resources/radar/images/closeall.png" tabindex="153"/>
						</span>
					</a>
				</h3>	
				<div id="casePeriodOfPermission">
	  	 	<%@include file="caseSearchForm_PeriodOfPermission.jsp"%>		    	
		</div > <!-- end of new period of Permission -->
	 
	  	<h3 id="contactPrimaryHdr" >
				<a href="#section14" tabindex="168">
					<spring:message code="caseViewForm.contact.title" text="caseViewForm.contact.title" />
					<span class="openCloseSpan" >
						<img class="openAlltables" src="<%=request.getContextPath() %>/resources/radar/images/openall.png" tabindex="169"/>
						<img class="closeAlltables" src="<%=request.getContextPath() %>/resources/radar/images/closeall.png" tabindex="170"/>
					</span>
				</a>
		</h3>
		<div id="contactPrimary">
	  		<%@include file="caseSearchForm_Contact.jsp"%>
		 	<div id="accordionContact">
		 		<h3 id="contactNotesHdr" >
					<a href="#section15" tabindex="185">
						<spring:message code="caseViewForm.contactNotes.title" text="caseViewForm.contactNotes.title" />
						<span class="openCloseSpan" >
							<img class="openAlltables" src="<%=request.getContextPath() %>/resources/radar/images/openall.png" tabindex="186"/>
							<img class="closeAlltables" src="<%=request.getContextPath() %>/resources/radar/images/closeall.png" tabindex="187"/>
						</span>
					</a>
				</h3>
				<div id="contactNotes">
				     <%@include file="caseSearchForm_ContactNote.jsp"%>   	
		    	</div><!-- end of contact notes -->   
		    </div><!-- end of contat accordion -->
		</div><!-- end of contact  -->   
	 
	    <h3 id="resourcesHdr" >
				<a href="#section16" tabindex="192">
					<spring:message code="caseForm.resource.title" text="caseForm.resource.title" />
					<span class="openCloseSpan" >
						<img class="openAlltables" src="<%=request.getContextPath() %>/resources/radar/images/openall.png" tabindex="193"/>
						<img class="closeAlltables" src="<%=request.getContextPath() %>/resources/radar/images/closeall.png" tabindex="194"/>
					</span>
				</a>
		</h3>
		<div id="resources">
			<%@include file="caseSearchForm_Resource.jsp"%>
		</div><!-- end of resources -->		   
			
		<h3 id="docsHdr" >
			<a href="#section17" tabindex="199">
				<spring:message code="caseViewForm.document.docs" text="caseViewForm.document.docs" />
				<span class="openCloseSpan" >
					<img class="openAlltables" src="<%=request.getContextPath() %>/resources/radar/images/openall.png" tabindex="200"/>
					<img class="closeAlltables" src="<%=request.getContextPath() %>/resources/radar/images/closeall.png" tabindex="201"/>
				</span>
			</a>
		</h3>
		<div id="docs">
		
          <div>
         	
         	<div class="caseSearchTipsText">
         		<span class="caseSearchTypePrompt">*<spring:message code="caseSearchForm.basicSearch.promptTips" text="caseSearchForm.basicSearch.promptTips"/></span>
         		
         	</div>
         	<div class="caseSearchTipsNumber left-div">
         		<span class="caseSearchTypePrompt"><spring:message code="caseSearchForm.basicSearch.promptOne" text="caseSearchForm.basicSearch.promptOne"/></span>
         		
         	</div>
         	<div class="caseSearchTips left-div">
         		<span class="caseSearchTypePrompt"><spring:message code="caseSearchForm.documentFileName.tip" text="caseSearchForm.documentFileName.tip"/></span>
         	</div>
         </div>
         <div>
         	<div class="caseSearchTips">
         		&nbsp;
         	</div>
         	<div class="caseSearchTipsNumber left-div">
         		<span class="caseSearchTypePrompt"><spring:message code="caseSearchForm.basicSearch.promptTwo" text="caseSearchForm.basicSearch.promptTwo"/></span>         		
         	</div>
         	<div class="caseSearchTips">
         		<span class="caseSearchTypePrompt"><spring:message code="caseSearchForm.documentContent.tip" text="caseSearchForm.documentContent.tip"/></span>
         	</div>
         </div>
			 <%@include file="caseSearchForm_Documents.jsp"%>
	  	</div><!-- end of exgternal docs -->  
</div> <!-- end of accordion --> 

    </div>
    </div>
    <div>
        <div>
            <div id ="submitButtons" class="button-container alignCenter">
                <input type="hidden" name="${CpirsUIConstants.ACTION}" value="${CpirsUIConstants.SEARCH_RESULT}"/>                
 				  <input id = "hiddenProgramId" type="hidden" name="hiddenProgramIdName"/> 			
 				   <input id = 'caseID' type='hidden' name='caseID'>
                 
                <div>
                    <div>
                        <input class ="searchButtonAdv" type="submit" name="search" value="<spring:message code="formButton.search" text="formButton.search"/>" title="<spring:message code="formButton.search"/>" tabindex="205"/>
                        <input type="submit" name="clear" value="<spring:message code="formButton.clear" text="formButton.clear"/>" title="<spring:message code="formButton.clear"/>" tabindex="206"/>
                  
                    </div>
                </div>  
            </div>
           
        </td>
    </tr>
</div>
</form:form>
</div>
<%@include file="includes/footer.jsp" %>



