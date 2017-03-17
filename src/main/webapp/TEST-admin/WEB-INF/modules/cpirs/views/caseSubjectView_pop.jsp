<%@ taglib prefix="spring" uri="http://www.springframework.org/tags" %>

<h3 id="subjectXPopHdr">
    <a href="#section202">
			<span class="caseSubject" title="Period of Permission">
				<spring:message code="popForm.title"/> 
				</span>
				<span class="openCloseSpan">
					<img onclick="openAll(event)"
                         src="${pageContext.request.contextPath }/resources/radar/images/openall.png"/>
					<img onclick="closeAll(event)"
                         src="${pageContext.request.contextPath }/resources/radar/images/closeall.png"/>
				</span>
    </a>
</h3>

<div id="subjectPop">
    <jsp:include page="pop/caseSubjectView_pop.jsp"/>
</div>
