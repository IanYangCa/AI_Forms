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

<div class="content">
    <div>
        <spring:message code="login.overload"/>
    </div>
</div>

<%@include file="includes/footer.jsp" %>
