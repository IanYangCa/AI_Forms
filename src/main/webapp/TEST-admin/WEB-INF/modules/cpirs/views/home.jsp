<%@page contentType="text/html" pageEncoding="UTF-8" %>
<%@taglib prefix="sec"
          uri="http://www.springframework.org/security/tags" %>
<%@include file="includes/header.jsp" %>
<script type="text/javascript">
    function setFocus() {
        //nothing to focus;
        $("#radarTop").focus();
    }
</script>
<util:message/>
<h1>
    <spring:message code="info.welcome"/>
</h1>

<div class="error-text">${msg}</div>
<div class="home-page-body-area"></div>

<%@include file="includes/footer.jsp" %>
