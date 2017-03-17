<%@page contentType="text/html" pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="spring" uri="http://www.springframework.org/tags" %>
<%@ taglib prefix="sec" uri="http://www.springframework.org/security/tags" %>
<%@ taglib prefix="fn" uri="http://java.sun.com/jsp/jstl/functions" %>
<%@ page import="java.util.Map" %>
<%@ page import="java.util.LinkedHashMap" %>
<%@ page import="java.util.Collection" %>
<%@ page import="java.util.ArrayList" %>
<%@ page import="hc.radar.app.controller.CpirsUIConstants" %>
<%@ page import="hc.radar.app.service.CpirsServiceConstants" %>
<%@ page import="hc.radar.domain.online.users.User" %>
<%@ page import="hc.radar.app.controller.CpirsHelper" %>
<%@ page import="hc.radar.domain.online.categories.Category" %>
<%@ page import="org.springframework.context.MessageSource"%>
<%@ page import="hc.radar.app.util.AppContext" %>
<%@ page import="org.springframework.web.servlet.support.RequestContextUtils" %>
<%@ page import="java.util.Date" %>

<%
            pageContext.setAttribute("contextPath", request.getContextPath());
			Date currentDate=new Date();
			session.setAttribute("CURRENT_DATE", currentDate);
            User loggedInUser = CpirsHelper.getLoggedInUser();
            if(loggedInUser!=null ) {
            	session.setAttribute("CURRENT_USER", loggedInUser.getUserName());
            } 
            pageContext.setAttribute("loggedInUser", loggedInUser);
            pageContext.setAttribute("userStatusMenuKey", CpirsUIConstants.URL_LOGIN);
            if (loggedInUser != null) {
                pageContext.setAttribute("isUserLoggedIn", new Boolean(true));
                pageContext.setAttribute("userStatusMenuLabel", "menu.logout");
                pageContext.setAttribute("userStatusMenuUrl", CpirsUIConstants.URL_LOGOUT);
            } else {
                pageContext.setAttribute("isUserLoggedIn", new Boolean(false));
                pageContext.setAttribute("userStatusMenuLabel", "menu.login");
                pageContext.setAttribute("userStatusMenuUrl", CpirsUIConstants.URL_LOGIN);
            }
%>

<c:set var="requestURL" value='${requestScope["javax.servlet.forward.request_uri"] }'/>
<div class="cpirs-menu-container left">
        <h1 class="navaid"><a name="il" id="il">Institutional links</a></h1>
<ul class="nav">
      <li>
      	<div class="menucontent">
	   	<% 
	   	String archiveModeValue = (String)request.getSession().getAttribute("archiveModeValue");
	   	
	   	if(archiveModeValue!=null && archiveModeValue==CpirsUIConstants.NO)
	   	{
	   		if (isLocaleFrench) {
				out.print("<a  class='menulink' href='" + request.getContextPath() + "/?lang=en' title='English'>"
						+ "English" + "</a>");
			} else {
			
				out.print("<a  class='menulink' href='" + request.getContextPath() + "/?lang=fr' title='Français'>"
						+ "Français" + "</a>");
			}
		}
		else if(archiveModeValue!=null && archiveModeValue==CpirsUIConstants.YES)
		{
			String propertiesFileEValue = "menu.languageSwitchButtonE.titletag.ro";
			String propertiesFileFValue = "menu.languageSwitchButtonF.titletag.ro";
			
			MessageSource msgSrc = (MessageSource) AppContext.getApplicationContext().getBean("messageSource");
		 	String [] pvsE = propertiesFileEValue.split(",");		 
		 	String promptEnglish = msgSrc.getMessage(propertiesFileEValue, pvsE, RequestContextUtils.getLocale(request));
		 	
		 	String [] pvsF = propertiesFileFValue.split(",");		 
		 	String promptFrench = msgSrc.getMessage(propertiesFileFValue, pvsF, RequestContextUtils.getLocale(request));
			 			 			       
			if (isLocaleFrench) {
				out.print("  <ul class='nav'> <li class='menucontent_readonly' ><a class='menulink_readonly' href='#' title='" + promptEnglish + "'>"  
						+ "English"  + "</a></li></ul>");
			} else {
				out.print("  <ul class='nav'> <li class='menucontent_readonly' ><a class='menulink_readonly' href='#' title='" + promptFrench + "'>"  
						+ "Français" +  "</a></li></ul>");
			}
		}
		else
		{
			if (isLocaleFrench) {
				out.print("<a  class='menulink' href='?lang=en' title='English'>"
						+ "English" + "</a>");
			} else {
				out.print("<a  class='menulink' href='?lang=fr'  title='Français'>"
						+ "Français" + "</a>");
			}
		
			}
		%>
		
		</div>
	</li>
	<c:if test="${isUserLoggedIn == true}">
		<h2 class="nav" title="<spring:message code="${CURRENT_USER}"/>">${CURRENT_USER}</h2>
	</c:if>	
	<ul class="nav">	
		<li>
		   	<a class="menulink" href="${contextPath}${userStatusMenuUrl}" title="<spring:message code="${userStatusMenuLabel}"/>"><spring:message code="${userStatusMenuLabel}"/></a>
		</li>	
		<c:if test="${isUserLoggedIn == true}">
			<li>
		    	<a class="menulink" href="${contextPath}${CpirsUIConstants.URL_USER_PROFILE}"  title="<spring:message code="menu.myProfile"/>"><spring:message code="menu.myProfile"/></a>
			</li>
		    <li class="menucontent" > 
	       		<a class="menulink" href="${contextPath}${CpirsUIConstants.URL_MYTIMER}" title="<spring:message code="menu.myAlerts"/>"><spring:message code="menu.myAlerts"/></a>
			</li>
		</c:if>		  	
	</ul>
	
	<c:if test="${isUserLoggedIn == true}">

	       <c:set var="isMaster" value="true"></c:set>
	       <c:set var="liClass" value="menucontent" />
	       <c:set var="menuClass" value="menulink" />
	       <c:set var="submenuClass" value="submenu" />
	        <c:set var="submenuSearchClass" value="submenuSearch" />
	           <c:set var="url" value="#" />
	
	
	<li>
		<h2 class="nav" title="<spring:message code="menu.cases"/>"><spring:message code="menu.cases"/></h2>
        <ul class="nav">
        
	        <li class="menucontent" >
	        	<a class="menulink" href="${contextPath}${CpirsUIConstants.URL_MYCASE}" title="<spring:message code="menu.myCase"/>"><spring:message code="menu.myCase"/></a>
	        </li>
	        
	    	  <c:set var="roles"><%= CpirsServiceConstants.ROLE_ID_RR %></c:set>
			  <sec:authorize ifAnyGranted="${roles }">
		        <li class="menucontent_readonly" >
		        	<a class="menulink_readonly" href="#" title="<spring:message code="menu.case"/>"><spring:message code="menu.case"/></a>
		        </li>
	          </sec:authorize>
			  <sec:authorize ifNotGranted="${roles }">
		        <li class="menucontent" >
		        	<a class="menulink" href="${contextPath}${CpirsUIConstants.URL_CREATE_CASE_EDIT}" title="<spring:message code="menu.case"/>"><spring:message code="menu.case"/></a>
		        </li>
	          </sec:authorize>
			<li class="${submenuSearchClass}">
		        		<span class="searchMenu" title='<spring:message code="menu.Search" text="Case Search" />'>
		        			<spring:message code="menu.Search" text="Case Search" />
		        		</span>
		        		<ul>
		        			<li style="width:95%;">
					        	<a class="menulink" href="${contextPath}${CpirsUIConstants. URL_CASE_SEARCH_FORM_ADVANCED}" title="<spring:message code="menu.searchCaseAdvanced"/>"><spring:message code="menu.searchCaseAdvanced"/></a>
		        			</li>
		        			<li style="width:95%;">
					        	<a class="menulink" href="${contextPath}${CpirsUIConstants.URL_CASE_SEARCH_FORM_QUICK}" title="<spring:message code="menu.searchCaseQuick"/>"><spring:message code="menu.searchCaseQuick"/></a>
		        			</li>
		        		</ul>
		        	</li>
       </ul>
       </li>
       </c:if>
       	<c:if test="${isUserLoggedIn == true}">

	       <c:set var="isMaster" value="true"></c:set>
	       <c:set var="liClass" value="menucontent" />
	       <c:set var="menuClass" value="menulink" />
	       <c:set var="submenuClass" value="submenu" />
	           <c:set var="url" value="#" />
	<li>
		<h2 class="nav" title="<spring:message code="menu.launchPad"/>"><spring:message code="menu.launchPad"/></h2>
        <ul class="nav">	        
			<li class="${submenuClass }">
		        		<span id="navLaunch" class="submenuTitle" title='<spring:message code="menu.GotoSystem" text="Goto System" />'>
		        			<a href="#"><spring:message code="menu.GotoSystem" text="Goto System" /></a>
		        		</span>
		        		<c:set var="showHide" value="submenuItem"/>
		        		<c:if test='${fn:contains(requestURL, "/app/casesearch_advanced.htm") || fn:contains(requestURL, "/app/casesearch_quick.htm")}'>
		        			<c:set var="showHide" value=""/>
		        		</c:if>
		        		<ul id="crossWalk" class="${showHide}">

		        		</ul>
		        	</li>
       </ul>
       </li>
       </c:if>
       
       <c:if test="${isUserLoggedIn == true}">
       <c:set var="url" value="#" />
       <c:set var="liClass" value="menucontent" />
       <c:set var="menuClass" value="menulink" />
       <c:set var="submenuClass" value="submenu" />
       <li>
	        <h2 class="nav" title='<spring:message code="menu.submission"/>'><spring:message code="menu.submission"/></h2>
	        <ul class="nav">
		        <li class="${liClass }" >
		        	<c:set var="url" value="${contextPath}${CpirsUIConstants.URL_NEW_TRACKING_SEARCH}"/>
		        	<a class="${menuClass }" href="${url}" title="<spring:message code="menu.trackSubmissions"/>"><spring:message code="menu.trackSubmissions"/></a>
		        </li>
	        </ul>
       </li>
       
       <c:set var="isSuperUser" value="false"></c:set>
       <c:set var="liClass" value="menucontent_readonly" />
       <c:set var="menuClass" value="menulink_readonly" />
       <c:set var="submenuClass" value="submenu_readonly" />
       <c:set var="url" value="#" />
       <sec:authorize ifAnyGranted="<%=CpirsServiceConstants.ROLE_ID_SU%>">
	       <c:set var="isSuperUser" value="true"></c:set>
	       <c:set var="liClass" value="menucontent" />
	       <c:set var="menuClass" value="menulink" />
	       <c:set var="submenuClass" value="submenu" />
	   </sec:authorize>
	        <li>                                        
		        <h2 class="nav" title='<spring:message code="menu.administration"/>'><spring:message code="menu.administration"/></h2>
		        <ul class="nav">
		        	<li class="${submenuClass }">
		        		<span class="submenuTitle" title='<spring:message code="menu.manageAccounts" text="Manage Accounts" />'>
		        			<a href="#"><spring:message code="menu.manageAccounts" text="Manage Accounts" /></a>
		        		</span>
		        		<c:set var="showHide" value="submenuItem"/>
		        		<c:if test='${fn:contains(requestURL, "/app/user.htm")}'>
		        			<c:set var="showHide" value=""/>
		        		</c:if>
		        		<ul class="${showHide}">
		        			<li style="width:95%;">
			        			<c:if test="${ isSuperUser }"><c:set var="url" value="${contextPath}${CpirsUIConstants.URL_USER_NEW}"/></c:if>
			        			<a class="${menuClass }"   href="${url}" title="<spring:message code="menu.newUser"/>"><spring:message code="menu.newUser"/></a>
		        			</li>
		        			<li style="width:95%;">
			        			<c:if test="${ isSuperUser }"><c:set var="url" value="${contextPath}${CpirsUIConstants.URL_USER_SEARCH}"/></c:if>
			        			<a class="${menuClass }"   href="${url}" title="<spring:message code="menu.searchUser"/>"><spring:message code="menu.searchUser"/></a>
		        			</li>
		        		</ul>
		        	</li>		        	
		        	<li class="${submenuClass }">
		        		<span class="submenuTitle" title='<spring:message code="menu.monitorSystem" text="Monitor System" />'>
		        			<a href="#"><spring:message code="menu.monitorSystem" text="Monitor System" /></a>
		        		</span>
		        		<c:set var="showHide" value="submenuItem"/>
		        		<c:if test='${fn:contains(requestURL, "/app/canary.htm") || fn:contains(requestURL, "/app/submission_meta.htm")}'>
		        			<c:set var="showHide" value=""/>
		        		</c:if>
		        		<ul class="${showHide}">
		        			<li style="width:95%;">
		        				<c:choose>
		        					<c:when test="${ isSuperUser }">
		        						<c:set var="url" value="${contextPath}${CpirsUIConstants.URL_MONITOR_SYSTEM}"/>
		        						<a class="${menuClass }"   href="${url}" target="_blank" title="<spring:message code="menu.scanSystem"/>"><spring:message code="menu.scanSystem"/></a>
		        					</c:when>
		        					<c:otherwise>
		        						<a class="${menuClass }"   href="${url}" title="<spring:message code="menu.scanSystem"/>"><spring:message code="menu.scanSystem"/></a>
		        					</c:otherwise>
		        				</c:choose>
		        			</li>
		        	 	</ul>
		        	</li>
		        	<li class="${liClass }" >
			        	<c:if test="${ isSuperUser }"><c:set var="url" value="${contextPath}${CpirsUIConstants.URL_BROADCAST_MESSAGE_FORM}"/></c:if>
			        	<a class="${menuClass }" href="${url}" title="<spring:message code="menu.sendBroadcastMessage"/>"><spring:message code="menu.sendBroadcastMessage"/></a>
			        </li>
		        	<li class="${submenuClass }">
		        		<span class="submenuTitle" title='<spring:message code="menu.setConfiguration" text="Set Configuration" />'>
		        			<a href="#" class="${submenuClass }"><spring:message code="menu.setConfiguration" text="Set Configuration" /></a>
		        		</span>
		        		<c:set var="showHide" value="submenuItem"/>
		        		<c:if test='${fn:contains(requestURL, "/app/subjectdefinition.htm") || fn:contains(requestURL, "/app/caseedit_casenumberlaunchpad.htm") ||
		        		             fn:contains(requestURL, "/app/templatemanager.htm") || fn:contains(requestURL, "/app/rulePackageUpload.htm")}'>		        		           
		        			<c:set var="showHide" value=""/>
		        		</c:if>
		        		<ul class="${showHide}">
		        		
		        			<li style="width:95%;">
			        			<c:if test="${ isSuperUser }"><c:set var="url" value="${contextPath}${CpirsUIConstants.URL_CASE_NUMBER_LAUNCH_PAD}"/></c:if>
			        			<a class="${menuClass }" href="${url}" title="<spring:message code="menu.caseNumberLaunchpad"/>"><spring:message code="menu.caseNumberLaunchpad"/></a>
		        			</li>
		        			<li style="width:95%;">
			        			<c:if test="${ isSuperUser }"><c:set var="url" value="${contextPath}/app/category2.htm"/></c:if>
			        			<a class="${menuClass }" href="${url}" title="<spring:message code="menu.listCategories"/>"><spring:message code="menu.listCategories"/></a>
		        			</li>
		        			<li style="width:95%;">
			        			<c:if test="${ isSuperUser }"><c:set var="url" value="${contextPath}${CpirsUIConstants.URL_SUBJECT_DEFINITION}"/></c:if>
			        			<a class="${menuClass }" href="${url}" title="<spring:message code="menu.manageSubject"/>"><spring:message code="menu.manageSubject"/></a>
		        			</li>
		        			<li style="width:95%;">
			        			<c:if test="${ isSuperUser }"><c:set var="url" value="${contextPath}${CpirsUIConstants.URL_TEMPLATE_MANAGER}"/></c:if>
			        			<a class="${menuClass }" href="${url}" title="<spring:message code="menu.manageTemplates"/>"><spring:message code="menu.manageTemplates"/></a>
		        			</li>
		        			<li style="width:95%;">
			        			<c:if test="${ isSuperUser }"><c:set var="url" value="${contextPath}${CpirsUIConstants.URL_RULE_PACKAGE_UPLOAD}"/></c:if>
			        			<a class="${menuClass }" href="${url}" title="<spring:message code="menu.uploadRulePackage"/>"><spring:message code="menu.uploadRulePackage"/></a>
		        			</li>
		        		</ul>
		        	</li>     
			      		        
		        </ul>
		     </li>
	</c:if>
</ul>

    <c:if test="${!empty loggedInUser}">
        <ul class="menuset logged-in-user-area fontSize70">
            <li class="heading" ><spring:message code="menu.currentUserInfo"/></li>
            <li class="user" ><spring:message code="menu.user"/> ${loggedInUser.firstName} ${loggedInUser.lastName}</li>
            <li class="user" ><spring:message code="menu.role.access"/>
	            <c:forEach items="${loggedInUser.roles}" var="selectedRole">
	                <c:choose>
	                    <c:when test="${isLocaleFrench}">
	                        ${selectedRole.nameFr}
	                    </c:when>
	                    <c:otherwise>
	                        ${selectedRole.nameEn}
	                    </c:otherwise>
	                </c:choose>
	             </c:forEach>
             </li>
             <li class="user"><spring:message code="menu.program"/>
             	<c:set var="size" scope="request" value="${fn:length(loggedInUser.programs)}"/>
             	<c:set var="count" value="0"/>
	            <c:forEach items="${loggedInUser.programs}" var="program">
	            	<c:set var="count" value="${count + 1}"/>
	                <c:choose>
	                    <c:when test="${isLocaleFrench}">
	                        ${program.name_fr}<c:if test="${(size - count) gt 0}">,&nbsp;</c:if>  
	                    </c:when>
	                    <c:otherwise>
	                        ${program.name_en}<c:if test="${(size - count) gt 0}">,&nbsp;</c:if> 
	                    </c:otherwise>
	                </c:choose>
	                
	             </c:forEach>             
             </li>
        </ul>
    </c:if>

 <c:choose>
	                    <c:when test="${!empty caseViewFormBean.caseNo}">
	                    <div class="scrollingCaseNumber">
	                       <spring:message code="caseViewForm.caseNo"	text="caseViewForm.caseNo" /><br>
						${caseViewFormBean.caseNo}
						</div>
	                    </c:when>
	                </c:choose>
		
	
</div>

<script type="text/javascript">

$(".submenuTitle").on('click', function(e) {
    $(this).parent().find('ul').toggle();
});

$('#navLaunch').on('click', function(e) {
	callAjax();
});
//callAjax();
	function callAjax()
  		{
  		var selectedValue ="<spring:message code='caseViewForm.caseNumberCrossWalk.crossWalkDefaultParentID' text='caseViewForm.caseNumberCrossWalk.crossWalkDefaultParentID' javaScriptEscape='true' />";
  		var isExpiredValue=0;
  		var servletMethodName = "CrossWalkServlet";
          var servletUrl ='<%= request.getContextPath()%>/' + servletMethodName + '?language=<%= RequestContextUtils.getLocale(request).toString()%>&parentId=' + selectedValue + '&isExpired=' + isExpiredValue;	
          $.ajax({
	      			url: servletUrl,
	      			async: true,
	      			cache: false,
	      			dataType: 'json', 
	      			success: function (options) 
	      			{
	      				var $crossWalk = $('#crossWalk');
	      				$('#crossWalk').empty();
	      	  			$.each(options, function(index, value) 
	      	  			{
		      	  			$('<li style="width:95%;"><a class="menulink" href="'+ value + '"target="_blank">' + index + '</a></li>')
		      	  			    .appendTo($crossWalk);
	      	  			});
	      			}
  			});        
  		}
</script>
