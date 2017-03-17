<%@ page  import="java.util.Locale,org.springframework.web.servlet.support.RequestContextUtils" %>

<%@ page  import="java.util.Enumeration" %>
<%@ page  import="java.net.URLEncoder" %>
<%@ page  import="hc.radar.app.controller.CpirsUIConstants" %>
<%@ page import="java.util.Map" %>
<%@ page import="hc.radar.app.controller.CpirsHelper" %>

<%@ page contentType="text/html" pageEncoding="UTF-8"%>
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN"
    "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">
<%@ taglib prefix="spring" uri="http://www.springframework.org/tags" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="form" uri="http://www.springframework.org/tags/form" %>
<%@ taglib prefix="display" uri="http://displaytag.sf.net" %>
<%@ taglib prefix="util" uri="http://www.cpirs.gc.ca/taglib/util" %>
<%@ taglib prefix="category" uri="http://radar.hc.gc.ca/taglib/category" %>
<%@ taglib prefix="fn" uri="http://java.sun.com/jsp/jstl/functions" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<%@ taglib prefix="jndi" uri="http://radar.hc.gc.ca/taglib/jndi" %>

<jsp:useBean scope="application" id="CpirsUIConstants" class="hc.radar.app.controller.CpirsUIConstants"/>
<c:set var="contextPath" value="${pageContext.request.contextPath}"/>
<%
    Locale curLocale = RequestContextUtils.getLocale(request);
    String currentLocale = "en";
    boolean isLocaleFrench = false;
    if(curLocale != null){
        currentLocale = curLocale.toString();
    }
    if(currentLocale.contains("fr")){
        isLocaleFrench = true;
    }
    request.setAttribute("isLocaleFrench",new Boolean(isLocaleFrench));

	try {
	    Map m = CpirsHelper.getContext();
	    String email_to = (String)m.get(CpirsHelper.EMAIL_TO);
	    request.getSession().setAttribute("EMAIL_TO", email_to);
	} catch (Exception e) {
	}

%>

<html xmlns="http://www.w3.org/1999/xhtml" lang="<%
                if (isLocaleFrench) {
                        out.print("fr");
                }else{
                        out.print("en");
                }
            %>" xml:lang="<%
                if (isLocaleFrench) {
                        out.print("fr");
                }else{
                        out.print("en");
                }
               %>">
    <head>
  	
  	<link href="${pageContext.request.contextPath}/resources/radar/css/bootstrap.min.css" media="screen, print" rel="stylesheet" type="text/css" />
  	
  	
  	
	<link type="text/css" href="${contextPath}/resources/third-party-packages/jqueryui-redmond/jquery-ui-1.8.7.custom.css" rel="stylesheet" />

    <script type="text/javascript" src="${contextPath}/resources/js/jquery-1.10.2.min.js"></script>
    <script type="text/javascript" src="${contextPath}/resources/js/jquery-ui-1.10.3.custom.min.js"></script>
    <script type="text/javascript" src="${contextPath}/resources/js/jquery.multi-open-accordion-1.0.1.js"></script>
	<script type="text/javascript" src="${contextPath}/resources/js/jquery-migrate-1.2.1.min.js"></script>
	<script type="text/javascript" src="${contextPath}/resources/js/radar_case_tombstone.js"></script>
    <link rel="schema.dc" href="http://purl.org/dc/elements/1.1/" />
    <link rel="schema.dctcpirss" href="http://purl.org/dc/tcpirss/" />
    
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8; pageEncoding=UTF-8" />
    
    <meta name="dc.language" scheme="ISO639-2/T" content="<%
                if (isLocaleFrench) {
                        out.print("fra");
                }else{
                        out.print("eng");
                }
               %>" />

         <%@include file="metaData.jsp" %>
    	<jndi:setvalue path="application_environment" variable="appEnvironment"/>
		
        	<c:choose>
	    	 <c:when test="${appEnvironment == 'TRAINING'}">
	        	<title><spring:message code="info.bannerBigText.Training"/></title>
			</c:when>
			<c:otherwise>
				<title><spring:message code="info.bannerBigText"/></title>
			</c:otherwise>
		</c:choose>
    <link href="${contextPath}/resources/radar/css/base.css" media="screen, print" rel="stylesheet" type="text/css" />
    <link href="${contextPath}/resources/radar/css/2col.css" media="screen, print" rel="stylesheet" type="text/css" />
    <style type="text/css" media="all">@import url(${contextPath}/resources/radar/css/base2.css);</style>
    <link href="${contextPath}/resources/radar/css/base-institution.css" media="screen, print" rel="stylesheet" type="text/css" />
    <link href="${contextPath}/resources/radar/css/institution.css" media="screen, print" rel="stylesheet" type="text/css" />
	
    <c:choose>
    <c:when test="${appEnvironment == 'TRAINING'}">
        <link href="${contextPath}/resources/radar/css/training-ahc-asc.css" media="screen, print" rel="stylesheet" type="text/css" />
    </c:when>
    <c:otherwise>
        <link href="${contextPath}/resources/radar/css/ahc-asc.css" media="screen, print" rel="stylesheet" type="text/css" />
    </c:otherwise>
    </c:choose>
    <link href="${contextPath}/resources/radar/css/pf-if.css" rel="stylesheet" type="text/css" />
    <link rel="stylesheet" type="text/css" href="${contextPath}/resources/radar/css/displaytag.css"/>
    <link rel="stylesheet" type="text/css" href="${contextPath}/resources/radar/css/cpirs.css"/>
	<script type="text/javascript">
	var pickerOpts = "";
  	$(document).ready(function() {
  		
		var pickerOptsEn = {
			closeText: 'Done', // Display text for close link
			prevText: 'Prev', // Display text for previous month link
			nextText: 'Next', // Display text for next month link
			currentText: 'Today', // Display text for current month link
			monthNames: ['January','February','March','April','May','June','July','August','September','October','November','December'], // Names of months for drop-down and formatting
			monthNamesShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul','Aug', 'Sep', 'Oct', 'Nov', 'Dec'], // For formatting
			dayNames: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], // For formatting
			dayNamesShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], // For formatting
			dayNamesMin: ['Su','Mo','Tu','We','Th','Fr','Sa'], // Column headings for days starting at Sunday
			weekHeader: 'Wk', // Column header for week of the year
			dateFormat: 'yy-mm-dd', // See format options on parseDate
			firstDay: 0, // The first day of the week, Sun = 0, Mon = 1, ...
			isRTL: false, // True if right-to-left language, false if left-to-right
			showMonthAfterYear: false, // True if the year select precedes month, false for month then year
			yearSuffix: '' // Additional text to append to the year in the month headers
			};	
		var pickerOptsFr = {
			closeText: 'Fermer',
			prevText: 'Précédent',
			nextText: 'Suivant',
			currentText: 'Aujourd\'hui',
			monthNames: ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'],
			monthNamesShort: ['Janv.','Févr.','Mars','Avril','Mai','Juin','Juil.','Août','Sept.','Oct.','Nov.','Déc.'],
			dayNames: ['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'],
			dayNamesShort: ['Dim.','Lun.','Mar.','Mer.','Jeu.','Ven.','Sam.'],
			dayNamesMin: ['D','L','M','M','J','V','S'],
			weekHeader: 'Sem.',
			dateFormat: 'yy-mm-dd',
			firstDay: 1,
			isRTL: false,
			showMonthAfterYear: false,
			yearSuffix: ''
			};	
		
		pickerOpts = <%= isLocaleFrench?"pickerOptsFr":"pickerOptsEn"%>;
		
		$(".datePickerPlaceholderClass").datepicker(pickerOpts);
		
		$("input[type='text']").keypress(function(e)
				{
				if(e.keyCode == 13){
				        e.preventDefault();
				        e.stopPropagation();
				        return false;

				    }
				});
  	});
  	
  	function unloadDelegate() {
  		if(window.pageCleanup) {
  			pageCleanup();
  		}
  	}
  	</script>
</head>

<body onload="javascript:setFocus();" onunload="javascript:unloadDelegate();">
<jndi:setvalue path="application_environment" variable="appEnvironment"/>
<div class="page">
<div class="core">
    <div class="row">
        <div class="head1">
            <a name="tphp" id="tphp"><img src="${contextPath}/resources/radar/images/<spring:message code='img.header.canada'/>"  width="150" height="20" alt="<spring:message code="header.healthcanada"/>" /></a>
        </div>
         <c:choose>
	    	 <c:when test="${appEnvironment == 'TRAINING'}">
	        	<div class="head2 bannerBigText">
             		<spring:message code="info.bannerBigText.Training"/>
         		</div>
			</c:when>
			<c:otherwise>
				<div class="head2 bannerBigText">
             	<spring:message code="info.bannerBigText"/>
         		</div>
			</c:otherwise>
		</c:choose>
         
        <div class="head3 alighRight">
            <img src="${contextPath}/resources/radar/images/wmms.gif" width="83" height="20" alt="<spring:message code="header.canadatext"/>" />
        </div>
    </div>
    <div class="alignCenter strong" ><spring:message code="header.protected"/></div>
    
	<div class="headerline"></div>
    <p class="breadcrumb">
    	<c:choose>
	    	 <c:when test="${appEnvironment == 'TRAINING'}">
	        	 <a href="${contextPath}" id="radarTop"><spring:message code="info.bannerBigText.Training"/></a>
			</c:when>
			<c:otherwise>
				 <a href="${contextPath}" id="radarTop"><spring:message code="info.bannerBigText"/></a>
			</c:otherwise>
		</c:choose>
   </p>
   <div class="colLayout">
     <%@include file="leftNav.jsp" %>
    <div class="center">
        <a name="cont" id="cont"></a>