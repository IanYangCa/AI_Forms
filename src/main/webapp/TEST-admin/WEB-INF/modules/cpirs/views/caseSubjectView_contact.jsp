<div id="accordionSubject">
    <h3 id="contactMetaHdr">
        <a href="#section100">
			<span class="caseSubject">
                ${caseViewFormBean.subjectDefName}
            </span>
			<span class="openCloseSpan">
				<img onclick="openAll(event)" src="<%=request.getContextPath() %>/resources/radar/images/openall.png"/>
				<img onclick="closeAll(event)"
                     src="<%=request.getContextPath() %>/resources/radar/images/closeall.png"/>
			</span>
        </a>
    </h3>

    <div id="contactMeta">
        <%@include file="caseSubjectView_contactMeta.jsp" %>
    </div>
    <jsp:include page="caseSubjectView_pop.jsp"/>
</div>
