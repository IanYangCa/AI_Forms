<div id="accordionSubject">
    <h3 id="productMetaHdr">
        <a href="#section100">
				<span class="caseSubject">
				<spring:message code="caseViewForm.product.title" text="caseViewForm.product.title"/>
				</span>
				<span class="openCloseSpan">
					<img onclick="openAll(event)" src="${contextPath}/resources/radar/images/openall.png"/>
					<img onclick="closeAll(event)" src="${contextPath}/resources/radar/images/closeall.png"/>
				</span>
        </a>
    </h3>

    <div id="productMeta">
        <%@include file="caseViewForm_productMeta.jsp" %>
    </div>
    <h3 id="productSpecificationHdr">
        <a href="#section101">
				<span class="caseSubject">
				<spring:message code="caseViewForm.productSpecification.title"
                                text="caseViewForm.productSpecification.title"/>
				</span>
				<span class="openCloseSpan">
					<img onclick="openAll(event)" src="${contextPath}/resources/radar/images/openall.png"/>
					<img onclick="closeAll(event)" src="${contextPath}/resources/radar/images/closeall.png"/>
				</span>
        </a>
    </h3>

    <div id="productSpecification ">
        <%@include file="caseViewForm_programSpecification.jsp" %>
    </div>
    <h3 id="productNotesHdr">
        <a href="#section102">
				<span class="caseSubject">
				<spring:message code="caseViewForm.productNotes.title" text="caseViewForm.productNotes.title"/>
				</span>
				<span class="openCloseSpan">
					<img onclick="openAll(event)" src="${contextPath}/resources/radar/images/openall.png"/>
					<img onclick="closeAll(event)" src="${contextPath}/resources/radar/images/closeall.png"/>
				</span>
        </a>
    </h3>

    <div id="productNotes">
        <%@include file="caseViewForm_productNotes.jsp" %>
    </div>
    <h3 id="productCategoriesHdr">
        <a href="#section103">
			<span class="caseSubject">
				<spring:message code="caseViewForm.productCategories.title"
                                text="caseViewForm.productCategories.title"/>
				</span>
				<span class="openCloseSpan">
					<img onclick="openAll(event)" src="${contextPath}/resources/radar/images/openall.png"/>
					<img onclick="closeAll(event)" src="${contextPath}/resources/radar/images/closeall.png"/>
				</span>
        </a>
    </h3>

    <div id="productCategories">
        <%@include file="caseViewForm_productCategories.jsp" %>
    </div>
    <h3 id="productOtherNamesHdr">
        <a href="#section104">
				<span class="caseSubject">
				<spring:message code="caseViewForm.productOtherNames.title"
                                text="caseViewForm.productOtherNames.title"/>
				</span>
				<span class="openCloseSpan">
					<img onclick="openAll(event)" src="${contextPath}/resources/radar/images/openall.png"/>
					<img onclick="closeAll(event)" src="${contextPath}/resources/radar/images/closeall.png"/>
				</span>
        </a>
    </h3>

    <div id="productOtherNames">
        <%@include file="caseViewForm_productOtherNames.jsp" %>
    </div>
    <jsp:include page="caseSubjectView_pop.jsp"/>
</div>
