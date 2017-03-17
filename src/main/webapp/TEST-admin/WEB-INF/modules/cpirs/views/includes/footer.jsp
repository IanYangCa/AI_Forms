<%@ taglib prefix="spring" uri="http://www.springframework.org/tags" %>
</div>
<div class="footer">
<div class="footerline"></div>

<div class="alignCenter">
	<a href="#tphp" title='<spring:message code="footer.top" />'><img
	class="uparrow" src="<%=request.getContextPath() %>/resources/radar/images/tphp.gif"
	width="19" height="12"
	alt='<spring:message code="footer.up.arrow" />' /><br />
<spring:message code="footer.top" /></a>
<br>
<%=hc.radar.version.WARVersion.getFullVersion(application) %>
<%=hc.radar.web.Cluster.getNodeName() %>
</div>
</div>
</div>
</div>
</div>
</body>
</html>
<script type="text/javascript">
$(document).dblclick(function(e){
	e.preventDefault();
});
</script>