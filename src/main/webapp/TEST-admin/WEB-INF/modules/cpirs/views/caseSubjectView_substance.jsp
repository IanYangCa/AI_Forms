<div id="accordionSubject">
    <h3 id="substanceMetaHdr">
        <a href="#section100">
				<span class="caseSubject">
                    ${caseViewFormBean.subjectDefName}
                </span>
				<span class="openCloseSpan">
					<img onclick="openAll(event)"
                         src="<%=request.getContextPath() %>/resources/radar/images/openall.png"/>
					<img onclick="closeAll(event)"
                         src="<%=request.getContextPath() %>/resources/radar/images/closeall.png"/>
				</span>
        </a>
    </h3>

    <div id="substanceMeta">
        <%@include file="caseSubjectView_substanceMeta.jsp" %>
    </div>
    <h3 id="substanceCategoriesHdr">
        <a href="#section101">
			<span class="caseSubject">
				${caseViewFormBean.subjectDefName} &#8212;
				<spring:message code="subject.title.categories" text="subject.title.categories"/>
				</span>
				<span class="openCloseSpan">
					<img onclick="openAll(event)"
                         src="<%=request.getContextPath() %>/resources/radar/images/openall.png"/>
					<img onclick="closeAll(event)"
                         src="<%=request.getContextPath() %>/resources/radar/images/closeall.png"/>
				</span>
        </a>
    </h3>

    <div id="substanceCategories">
        <%@include file="caseSubjectView_subjectXCategories.jsp" %>
    </div>
    <jsp:include page="caseSubjectView_pop.jsp"/>
</div>
