<div id="accordionSubject">
    <h3 id="subjectXMetaHdr">
        <a href="#section200">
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

    <div id="subjectXMeta">
        <%@include file="caseSubjectView_subjectXMeta.jsp" %>
    </div>
    <h3 id="subjectXCategoriesHdr">
        <a href="#section201">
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

    <div id="subjectXCategories">
        <%@include file="caseSubjectView_subjectXCategories.jsp" %>
    </div>
    <jsp:include page="caseSubjectView_pop.jsp"/>
</div>
