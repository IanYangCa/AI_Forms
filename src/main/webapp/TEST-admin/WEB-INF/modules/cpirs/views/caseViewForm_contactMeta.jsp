<%@ page import="hc.radar.app.controller.CpirsUIConstants"%>

<c:set var="contextPath">
		<%=request.getContextPath()%>
</c:set>

<table class="form-table">
	<tr>
		<td class="display-table-container width100"><display:table
				requestURI="caseview.htm" name="caseViewFormBean.contacts"
				pagesize="10000" id="contact" partialList="false" sort="list"
				defaultsort="1" defaultorder="ascending"
				decorator="hc.radar.app.util.TableDecoratorContact">
				<%@include file="includes/displayTagLanguageSelection.jsp"%>
				<display:setProperty name="paging.banner.page.selected">&nbsp;</display:setProperty>

				<display:column sortable="true" property="businessName"
					sortName="businessName" titleKey="caseViewForm.contact.businessName"
					class="column-width-contact-busName"
					href="${contextPath}/app/caseedit_casecontact.htm?action=view&caseId=${caseViewFormBean.id}"
					paramId="id" paramProperty="id">
				</display:column>

				<display:column property="name" sortable="true"
					titleKey="caseViewForm.contact.legalName"
					class="column-width-contact-name" />
				<display:column sortable="true"
					titleKey="caseViewForm.contact.contactId"
					class="column-width-contact-contactId">
					<a
						href="<%= request.getContextPath()%>/app/caseedit_casecontact.htm?caseId=${caseViewFormBean.id}&id=${contact.id}&action=view">
						${contact.id} </a>
				</display:column>
				<display:column property="primaryContactStr" sortable="true"
					titleKey="caseViewForm.contact.primaryContact"
					class="column-width-contact-primaryContact" />
				<display:column property="contactContextStr" sortable="true"
					titleKey="caseViewForm.contact.context"
					class="column-width-contact-context" />
				<display:column property="city" sortable="true"
					titleKey="caseViewForm.contact.city"
					class="column-width-contact-city" />
				<display:column property="provinceRegion" sortable="true"
					titleKey="caseViewForm.contact.region_co"
					class="column-width-contact-region" />
				<display:column property="referenceLinkString" sortable="false"
					titleKey="caseEditForm.contact.referenceLink"
					class="column-width-contact-refTableLnk" />
			</display:table></td>
	</tr>
	<tr>
		<td class="alignRight">
			<div class="button-container">
				<form
					action="<%=request.getContextPath()%>/app/caseedit_casecontact.htm"
					method="post">
					<input type="hidden" name="caseId" id="caseId"
						value="${caseViewFormBean.id}"> <input type="submit"
						name="addEdit" style="width: auto; overflow: visible;"
						value="<spring:message code="formButton.add" text="formButton.add" />"
						${disabled} />
				</form>
			</div>
		</td>
	</tr>
</table>