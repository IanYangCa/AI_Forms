<%-- 
    Document   : trackingSearchResult
    Author     : C. Ly
--%>
<%@page import="hc.radar.app.controller.CpirsHelper"%>
<%
    String searchKey = this.buildGetStr(request);
			CpirsHelper helper = new CpirsHelper();

			request.setAttribute("selectedMenu",
					CpirsUIConstants.URL_TRACKING_SEARCH);
%>
<%@include file="includes/header.jsp"%>

<%
    request.removeAttribute("selectedMenu");
%>
<c:set var="submissionCode">
	<spring:message code="trackingForm.submissionCode" />
</c:set>
<c:set var="trackingCode">
	<spring:message code="trackingForm.trackingCode" />
</c:set>
<c:set var="nodeNameS">
	<spring:message code="trackingForm.nodeNameS" />
</c:set>
<c:set var="nodeTimestampS">
	<spring:message code="trackingForm.nodeTimestampS" />
</c:set>
<c:set var="nodeNameE">
	<spring:message code="trackingForm.nodeNameE" />
</c:set>
<c:set var="nodeTimestampE">
	<spring:message code="trackingForm.nodeTimestampE" />
</c:set>
<c:set var="statusName">
	<spring:message code="trackingForm.statusName" />
</c:set>
<c:set var="programName">
	<spring:message code="trackingForm.list.programName" />
</c:set>

<div class="content">

	<util:message />
	<h1>
		<spring:message code="trackingForm.formHeader.searchResult" />
	</h1>

	<div class="button-container alignLeft">
		<br /> <a name="goback"
			href="<%=request.getContextPath() + "/"
					+ CpirsUIConstants.URL_TRACKING_SEARCH + "?" + searchKey%>"
			id="searchAgain"
			title="<spring:message text="formButton.searchAgain"/>"><spring:message
				code="formButton.searchAgain" /></a>
	</div>
	<div class="display-table-container">
		<display:table requestURI="tracking.htm" name="partialList.list"
			id="trackingStatus" partialList="true"
			size="partialList.totalSizeIntegerValue" sort="external"
			defaultsort="1" defaultorder="descending" pagesize="10">

			<%@include file="includes/displayTagLanguageSelection.jsp"%>
			<c:if test="${partialList.totalSizeIntegerValue>=10}">
				<display:setProperty name="paging.banner.placement" value="both" />
			</c:if>

			<display:setProperty name="basic.msg.empty_list">
				<div class="empty-list">
					<spring:message code="help.trackingSearch.empty" />
				</div>
			</display:setProperty>
			<display:setProperty name="paging.banner.item_name">
				<spring:message code="item.tracking" />
			</display:setProperty>
			<display:setProperty name="paging.banner.items_name">
				<spring:message code="item.trackings" />
			</display:setProperty>
			<c:if test="${partialList.totalSizeIntegerValue < 11}">
				<display:setProperty name="paging.banner.page.selected">&nbsp;</display:setProperty>
			</c:if>

			<display:column sortable="true" sortName="submissionCode"
				title="${submissionCode}">
				<a
					href="tracking.htm?${CpirsUIConstants.ID}=${trackingStatus.id}&${CpirsUIConstants.ACTION}=${CpirsUIConstants.VIEW}&${CpirsUIConstants.SEARCH_KEY}=${searchKey}">${trackingStatus.submissionCode}</a>
			</display:column>

			<display:column property="programName" sortable="true"
				sortName="programName" title="${programName}"></display:column>
			<display:column property="nodeNameS" sortable="true"
				sortName="nodeNameS" title="${nodeNameS}"></display:column>
			<display:column property="nodeTimestampS" sortable="true"
				sortName="nodeTimestampS" title="${nodeTimestampS}"
				decorator="hc.radar.app.util.LongDateWrapper"></display:column>
			<display:column property="nodeNameE" sortable="true"
				sortName="nodeNameE" title="${nodeNameE}"></display:column>
			<display:column property="nodeTimestampE" sortable="true"
				sortName="nodeTimestampE" title="${nodeTimestampE}"
				decorator="hc.radar.app.util.LongDateWrapper"></display:column>
			<display:column property="statusName" sortable="true"
				sortName="statusName" title="${statusName}"></display:column>
		</display:table>
	</div>
	<c:if test="${partialList.totalSizeIntegerValue >= 10}">
		<div class="button-container alignLeft">
			<br /> <a name="goback"
				href="<%=request.getContextPath() + "/"
						+ CpirsUIConstants.URL_TRACKING_SEARCH + "?"
						+ searchKey%>"
				title="<spring:message text="formButton.searchAgain"/>"><spring:message
					code="formButton.searchAgain" /></a>
		</div>
	</c:if>
</div>
<%@include file="includes/footer.jsp"%>

<%!private String buildGetStr(HttpServletRequest request)
{
		String encoding = "UTF-8";
		StringBuffer sb = new StringBuffer();

		try 
		{
			sb.append("programId="
					+ (request.getParameter("programId") != null
							? URLEncoder.encode(
									request.getParameter("programId"),
									encoding) : ""));
		} 
		catch (Exception e)
		{
		}
		
		try 
		{
			sb.append("&caseNoToSearch="
					+ (request.getParameter("caseNoToSearch") != null
							? URLEncoder.encode(
									request.getParameter("caseNoToSearch"),
									encoding) : ""));
		} 
		catch (Exception e)
		{
		}
		
		try
		{
			sb.append("&submissionCode="
					+ (request.getParameter("submissionCode") != null
							? URLEncoder.encode(
									request.getParameter("submissionCode"),
									encoding) : ""));
		}
		catch (Exception e)
		{
		}
		
		try
		{
			sb.append("&statusCode="
					+ (request.getParameter("statusCode") != null ? URLEncoder
							.encode(request.getParameter("statusCode"),
									encoding) : ""));
		}
		catch (Exception e)
		{
		}
		
		try
		{
			sb.append("&startDate="
					+ (request.getParameter("startDate") != null
							? URLEncoder.encode(
									request.getParameter("startDate"), encoding)
							: ""));
		}
		catch (Exception e)
		{
		}
		
		try
		{
			sb.append("&endDate="
					+ (request.getParameter("endDate") != null
							? URLEncoder.encode(
									request.getParameter("endDate"), encoding)
							: ""));
		}
		catch (Exception e)
		{
		}

		return sb.toString();
	}%>

<script type="text/javascript">
	$(document).ready(function() {

		var firstLink = $("#trackingStatus").find("td:first a");
		if (firstLink.length > 0) {
			firstLink.focus();
		} else {
			$("#searchAgain").focus();
		}
	});
	function setFocus() {
	}
</script>
