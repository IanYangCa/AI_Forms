<%@include file="includes/header.jsp"%>

<style type="text/css">
.hiddenColumn {
	display: none;
}
</style>

<script type="text/javascript">
	function setFocus() {
		$("#search").focus();
	}
</script>
<c:set var="locale" value="${pageContext.response.locale}" />

<div class="content">

	<c:set var="contextPath">
		<%=request.getContextPath()%>
	</c:set>

	<h1>
		<spring:message code="templateManager.manageTemplates.title"
			text="templateManager.manageTemplates.title" />
	</h1>

	<div class="display-table-container">

		<display:table requestURI="templatemanager.htm"
			name="templateListBean.templateList" size="templateListBean.size"
			sort="list" defaultsort="1" defaultorder="ascending" pagesize="10"
			id="templateRecordRow">
			<%@include file="includes/displayTagLanguageSelection.jsp"%>

			<display:setProperty name="basic.msg.empty_list">
				<div class="empty-list">No template record found.</div>
			</display:setProperty>

			<display:column sortable="true" property="description"
				sortName="description" titleKey="templateManager.list.description"
				href="${contextPath}/app/templatemanager.htm?action=view" paramId="id" paramProperty="id">
			</display:column>
			
			<display:column property="formTypeName" sortName="formTypeName"
				sortable="true" titleKey="templateManager.list.formTypeName" />
			<display:column property="languageName" sortName="languageName"
				sortable="true" titleKey="templateManager.list.languageName" />
			<display:column property="stateName" sortName="stateName"
				sortable="true" titleKey="templateManager.list.formState" />
			<display:column property="statusName" sortName="statusName"
				sortable="true" titleKey="templateManager.list.formStatus" />
			<display:column property="programName" sortName="programName"
				sortable="true" titleKey="templateManager.list.programName" />
			<display:column property="formIdentifier" sortName="formIdentifier"
				sortable="true" titleKey="templateManager.list.formIdentifier" />
		</display:table>
	</div>

	<div class="button-container alignCenter">
		<table>
			<tr>
				<td><a
					href="templatemanager.htm?${CpirsUIConstants.ACTION}=${CpirsUIConstants.SEARCH}"
					id="search" title="<spring:message code="formButton.search"/>"><spring:message
							code="formButton.search" /></a></td>
				<td><a
					href="templatemanager.htm?${CpirsUIConstants.ACTION}=${CpirsUIConstants.ADD}"
					title="<spring:message code="formButton.add"/>"><spring:message
							code="formButton.add" /></a></td>
				<td><a href="<%=request.getContextPath()%>/"
					title="<spring:message code="formButton.close"/>"><spring:message
							code="formButton.close" /></a></td>
			</tr>
		</table>
	</div>

</div>

<%@include file="includes/footer.jsp"%>