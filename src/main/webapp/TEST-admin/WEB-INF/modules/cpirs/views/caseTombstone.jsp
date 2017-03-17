<%@ page import="java.util.Locale,org.springframework.web.servlet.support.RequestContextUtils" %>
<%@ page import="java.util.Enumeration" %>
<%@ page import="java.net.URLEncoder" %>
<%@ page import="hc.radar.app.controller.CpirsUIConstants" %>
<%@ page import="java.util.Map" %>
<%@ page import="hc.radar.app.controller.CpirsHelper" %>
<%@ page import="java.io.UnsupportedEncodingException" %>

<%@page contentType="text/html" pageEncoding="UTF-8" %>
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
<%
    Locale curLocale = RequestContextUtils.getLocale(request);
    String currentLocale = "en";
    boolean isLocaleFrench = false;
    if (curLocale != null) {
        currentLocale = curLocale.toString();
    }
    if (currentLocale.contains("fr")) {
        isLocaleFrench = true;
    }
    request.setAttribute("isLocaleFrench", new Boolean(isLocaleFrench));

    try {
        Map m = CpirsHelper.getContext();
        String email_to = (String) m.get(CpirsHelper.EMAIL_TO);
        request.getSession().setAttribute("EMAIL_TO", email_to);
    } catch (Exception e) {
    }

%>

<%@include file="tombstone.jsp" %>
