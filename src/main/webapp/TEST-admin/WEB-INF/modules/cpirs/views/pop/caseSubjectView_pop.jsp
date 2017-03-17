<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd">
<%@ taglib prefix="display" uri="http://displaytag.sf.net" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="spring" uri="http://www.springframework.org/tags" %>

<c:set var="contextPath" value="${pageContext.request.contextPath }"/>
<c:choose>
	<c:when test="${(caseViewFormBean.caseAuthorized == true)  && (
						caseViewFormBean.productId != null 
						|| caseViewFormBean.substanceSubject != null
						|| caseViewFormBean.contactSubject != null
						|| caseViewFormBean.subjectX != null
						) }">
		<c:set var="popDisabled" value="" />
	</c:when>
	<c:otherwise>
		<c:set var="popDisabled" value="disabled='disabled' class='active'" />
	</c:otherwise>
</c:choose>

<table class="form-table">
	<tr>
		<td class="display-table-container width100">
			<display:table
				requestURI="caseview.htm"
				name="caseViewFormBean.popListBean"
				pagesize="10000" id="pop" 
				partialList="false" sort="list" defaultsort="1" defaultorder="ascending"
				decorator="hc.radar.app.util.TableDecoratorPeriodOfPermission">
				
				<%@include file="../includes/displayTagLanguageSelection.jsp"%>
				<display:setProperty name="paging.banner.page.selected">&nbsp;</display:setProperty>
				
			    <display:column sortable="true" titleKey="pop.label.popType">
			    	<a href="${contextPath}/app/pop_view.htm?caseId=${pop.caseId}&popId=${pop.popId }&caseProgramId=${pop.programId }">
			    		${pop.popType}
			    	</a>
			    </display:column>
				<display:column sortable="true" titleKey="pop.label.startDate"
			    	decorator="hc.radar.app.util.ShortDateWrapper"
			    	property="startDate" >
			    </display:column>
				<display:column sortable="true" titleKey="pop.label.endDate"
			    	decorator="hc.radar.app.util.ShortDateWrapper"
			    	property="endDate" >
			    </display:column>
			</display:table>
		</td>
	</tr>
	<tr>
		<td class="alignRight">
		<div class="button-container">
			<form action="${pageContext.request.contextPath}/app/pop_addEdit.htm" method="post">
					<input type="hidden" name="caseId" value="${caseViewFormBean.id}" />
					<input type="hidden" name="caseProgramId" value="${caseViewFormBean.caseProgramId}" />
					<input type="hidden" name="caseNo" value="${caseViewFormBean.caseNo}" />
					<input type="submit" name="add" style="width: auto; overflow: visible;" value='<spring:message code="formButton.add" />' ${popDisabled} />
			</form>
		</div>
		</td>
	</tr>
</table>