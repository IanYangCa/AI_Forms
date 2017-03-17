<%@ page import="hc.radar.app.controller.CpirsHelper" %>
<%@ page import="hc.radar.app.controller.CaseViewFormBean" %>
<%@ page import="hc.radar.app.service.CpirsServiceConstants" %>

<%@ taglib prefix="sec"
           uri="http://www.springframework.org/security/tags" %>
<%@ taglib prefix="category" uri="http://radar.hc.gc.ca/taglib/category" %>
<%@ page import="hc.radar.app.util.MatchedFieldHighlight" %>
<%@ page import="hc.radar.app.util.CaseSearchUIConstants" %>

<%
    request.setAttribute("selectedMenu", "mycase.htm");
%>
<%@include file="includes/header.jsp" %>
<script type="text/javascript">

    $(document).ready(function () {
        $('#accordion').multiAccordion({
            active: [0]
        });
        $('#accordionSubject').multiAccordion({
            active: [0]
        });

        pageSetupPostAccordion();
        $(".scrollingCaseNumber").show();

    });

    function pageSetupPostAccordion() {
        var accordion = document.getElementById("accordion");
        var cookies = document.cookie.split(';');
        var cookieName = '';
        var cookieValue = '';
        var regex = new RegExp('\\bui-state-active\\b');

        for (var cookieId in cookies) {
            var cookie = cookies[cookieId].split('=');
            cookieName = cookie[0].replace(/^\s+|\s+$/g, '');
            cookieValue = cookie[1].replace(/^\s+|\s+$/g, '');
            if (cookieName == "RADAR_TABPOS_${caseViewFormBean.caseNo}") {
                var tabIds = cookieValue.split(':');
                for (var tabId in tabIds) {
                    var tab = document.getElementById(tabIds[tabId]);
                    if (!regex.test(tab.className)) {
                        tab.click();
                    }
                }
            }
        }
    }
    function pageCleanup() {
        var accordion = document.getElementById("accordion");
        var cookieValue = "";
        var accordionList = accordion.getElementsByTagName('h3');
        var regex = new RegExp('\\bui-state-active\\b');
        for (var controlIndex in accordionList) {
            if (regex.test(accordionList[controlIndex].className)) {
                cookieValue += accordionList[controlIndex].id + ":";
            }
        }
        if (cookieValue.length > 0) {
            cookieValue = cookieValue.substring(0, cookieValue.length - 1);
            var cookieName = "RADAR_TABPOS_${caseViewFormBean.caseNo}";
            var expireDate = new Date();
            expireDate.setDate(expireDate.getDate() + 1);
            document.cookie = cookieName + "=" + cookieValue + "; expires="
            + expireDate.toUTCString();
        }
    }
    function openAll(event) {
        event.cancelBubble = true;
        var accordionList = document.getElementById("accordion")
                .getElementsByTagName('h3');
        var regex = new RegExp('\\bui-state-active\\b');
        for (var controlIndex in accordionList) {
            if (!regex.test(accordionList[controlIndex].className)) {
                var accordionHeader = accordionList[controlIndex];
                if (accordionHeader.click)
                    accordionHeader.click();
            }
        }
    }
    function closeAll(event) {
        event.cancelBubble = true;
        var accordionList = document.getElementById("accordion")
                .getElementsByTagName('h3');
        var regex = new RegExp('\\bui-state-active\\b');
        for (var controlIndex in accordionList) {
            if (regex.test(accordionList[controlIndex].className)) {
                var accordionHeader = accordionList[controlIndex];
                if (accordionHeader.click
                        && !(controlIndex == 0 || controlIndex == "caseMetaHdr"))
                    accordionHeader.click();
            }
        }
    }
</script>

<c:choose>
    <c:when test="${appEnvironment == 'TRAINING'}">
        <c:set var="arrowUp"
               value="/resources/radar/images/training-ahc-asc/up.png"/>
        <c:set var="arrowDown"
               value="/resources/radar/images/training-ahc-asc/down.png"/>
    </c:when>
    <c:otherwise>
        <c:set var="arrowUp" value="/resources/radar/images/ahc-asc/up.png"/>
        <c:set var="arrowDown"
               value="/resources/radar/images/ahc-asc/down.png"/>
    </c:otherwise>
</c:choose>

<c:choose>
    <c:when test="${caseViewFormBean.caseAuthorized == true}">
        <c:set var="disabled" value=""/>
        <c:set var="disabledLink" value=""/>
    </c:when>
    <c:otherwise>
        <c:set var="disabled" value="disabled='disabled' class='active'"/>
        <c:set var="disabledLink" value="1"/>
    </c:otherwise>
</c:choose>
<sec:authorize ifAnyGranted="<%=CpirsServiceConstants.ROLE_ID_SU%>">
    <c:set var="superUser" value="1"/>
</sec:authorize>
<% request.removeAttribute("selectedMenu"); %>

<c:set var="authorized" value="0" scope="session"/>
<c:if test="${!empty caseViewFormBean.productLockedBy || (caseViewFormBean.caseAuthorized == false)}">
    <c:set var="productdisabled"
           value="disabled='disabled' class='active'"/>
    <c:set var="productdisabledLink" value="1"/>
</c:if>
<c:if test="${empty caseViewFormBean.productLockedBy &&  (caseViewFormBean.caseAuthorized == true)}">
    <c:set var="productdisabled" value=""/>
    <c:set var="productdisabledLink" value=""/>
</c:if>
<%-- Initial Dialog note parameters --%>
<c:set var="successNewNote">
	<spring:message code="dialog.note.new.success" />
</c:set>
<c:set var="failNewNote">
	<spring:message code="dialog.note.new.failed" />
</c:set>
<c:set var="successUpdateNote">
	<spring:message code="dialog.note.update.success" />
</c:set>
<c:set var="failUpdateNote">
	<spring:message code="dialog.note.update.failed" />
</c:set>
<c:set var="successDeleteNote">
	<spring:message code="dialog.note.delete.success" />
</c:set>
<c:set var="failDeleteNote">
	<spring:message code="dialog.note.delete.failed" />
</c:set>

<c:set var="isEnglish">
	${! requestScope.isLocaleFrench }
</c:set>
<c:set var="isAuthorized">
	${! caseViewFormBean.caseAuthorized }
</c:set>
<%--End Initialization --%>

<div class="content">
    <h1>
        <spring:message code="caseViewForm.view" text="caseViewForm.view"/>
    </h1>

    <c:if test="${caseViewFormBean.leadCase}">
        <div class="deepyellowBG">
            <spring:message code="caseViewForm.leadCase" text="caseViewForm.leadCase"/>
        </div>
    </c:if>
    
    <c:if test="${caseViewFormBean.followerCase}">
        <div class="deepyellowBG">
            <spring:message code="caseViewForm.followerCase" text="caseViewForm.followerCase"/>
        </div>
    </c:if>    

    <span class="error">${caseViewFormBean.prompt}</span>
    <% String className = "";
        Map<String, Object> matchedFieldHighlight = (Map<String, Object>) pageContext.getRequest().getAttribute(CpirsUIConstants.SEARCH_HIGHLIGHT);
        MatchedFieldHighlight matchedField = new MatchedFieldHighlight();
        boolean isFromTableDecorator = false; %>

    <table class="form-table">
        <c:if test="${empty caseViewFormBean.caseLockedBy}">

            <tr>

                <td colspan="2">&nbsp;</td>
                <td>
                    <table class="form-table">
                        <tr>

                            <td class="alignLeft">
                                <div class="button-container">
                                
                                    <a
										href="<%= request.getContextPath()%>/app/caseedit_casemeta.htm?action=casesummary&id=${caseViewFormBean.id}&caseNo=${caseViewFormBean.caseNo}"
											target="_blank" id="casesummary" title="<spring:message code="formButton.caseSummary"/>"><spring:message
											code="formButton.caseSummary" />
									</a>
                                    
                                </div>
                            </td>

                            <td class="alignLeft">
                                <div class="button-container">
                                
                                	<!-- 
                                    <form
                                            action="<%= request.getContextPath()%>/app/caseedit_casemeta.htm"
                                            method="post">
                                        <input type="hidden" name="id" id="id"
                                               value="${caseViewFormBean.id}"> <input type="hidden"
                                                                                      name="caseNo" id="caseNo"
                                                                                      value="${caseViewFormBean.caseNo}">
                                        <input type="submit" name="auditlog"
                                               style="width: auto; overflow: visible;"
                                               value="<spring:message code='formButton.auditLog' text='formButton.auditLog' />"/>
                                    </form>
                                    -->
                                    
                                    <a
										href="<%= request.getContextPath()%>/app/caseedit_casemeta.htm?action=auditlog&id=${caseViewFormBean.id}&caseNo=${caseViewFormBean.caseNo}"
											target="_blank" id="auditlog" title="<spring:message code="formButton.auditLog"/>"><spring:message
											code="formButton.auditLog" />
									</a>
                                    
                                </div>
                            </td>


                            <td class="alignLeft">
                                <div class="button-container">
                                    <form
                                            action="<%= request.getContextPath()%>/app/caseedit_caseclone.htm"
                                            method="post">
                                        <input type="hidden" name="id" id="id"
                                               value="${caseViewFormBean.id}"> <input type="hidden"
                                                                                      name="caseNo" id="caseNo"
                                                                                      value="${caseViewFormBean.caseNo}">
                                        <input type="submit" name="clone" id="clone"
                                               style="width: auto; overflow: visible;"
                                               value="<spring:message code="formButton.case.clone" text="formButton.case.clone" />"
                                               class="active"
                                                <%
                                                    boolean isPrivilegedUser = CpirsHelper.checkIfLoggedInUserHasRole(new String[]{CpirsServiceConstants.ROLE_ID_SU,
                                                            CpirsServiceConstants.ROLE_ID_ME, CpirsServiceConstants.ROLE_ID_ED});
                                                    if (!isPrivilegedUser) {
                                                %>
                                               disabled="disabled""
                                        <%}%>
                                        />
                                    </form>
                                </div>
                            </td>
                        </tr>
                    </table>
                </td>
                <td>
                    <table class="form-table">
                        <tr>
                            <td class="alignRight">
                                <div class="button-container">
                                    <form
                                            action="<%= request.getContextPath()%>/app/caseedit_casedelete.htm"
                                            method="post">
                                        <input type="hidden" name="id" id="id" value="${caseViewFormBean.id}">
                                        <input type="hidden" name="caseNo" id="caseNo" value="${caseViewFormBean.caseNo}">
                                        <c:choose>
                                            <c:when test="${((superUser == '1') && (disabled == ''))}">
                                                <input type="submit" name="delete"
                                                       style="width: auto; overflow: visible;"
                                                       value="<spring:message code='formButton.delete' text='formButton.delete' />"/>
                                            </c:when>
                                            <c:otherwise>
                                                <input type="submit" name="delete"
                                                       style="width: auto; overflow: visible;"
                                                       value="<spring:message code='formButton.delete' text='formButton.delete' />"
                                                       class="active" disabled="disabled"/>
                                            </c:otherwise>
                                        </c:choose>
                                    </form>
                                </div>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </c:if>

        <c:if test="${!empty caseViewFormBean.caseLockedBy}">
            <tr>

                <td colspan="2">&nbsp;</td>
                <td>
                    <table class="form-table">
                        <tr>
                            <td class="alignLeft">
                                <div class="button-container">
                                
                                    <a
										href="<%= request.getContextPath()%>/app/caseedit_casemeta.htm?action=casesummary&id=${caseViewFormBean.id}&caseNo=${caseViewFormBean.caseNo}"
											target="_blank" id="casesummary" title="<spring:message code="formButton.caseSummary"/>"><spring:message
											code="formButton.caseSummary" />
									</a>
									
                                </div>
                            </td>

                            <td class="alignLeft">
                                <div class="button-container">
                                
                                    <a
										href="<%= request.getContextPath()%>/app/caseedit_casemeta.htm?action=auditlog&id=${caseViewFormBean.id}&caseNo=${caseViewFormBean.caseNo}"
											target="_blank" id="auditlog" title="<spring:message code="formButton.auditLog"/>"><spring:message
											code="formButton.auditLog" />
									</a>
                                           
                                </div>
                            </td>

                            <td class="alignLeft">
                                <div class="button-container">
                                    <input type="submit" name="clone"
                                           style="width: auto; overflow: visible;"
                                           value="<spring:message code='formButton.case.clone' text='formButton.case.clone' />"
                                           class="active" disabled="disabled"/>
                                </div>
                            </td>
                        </tr>
                    </table>
                </td>
                <td>
                    <table class="form-table">
                        <tr>
                            <td class="alignRight">
                                <div class="button-container">
                                    <input type="submit" name="delete"
                                           style="width: auto; overflow: visible;"
                                           value="<spring:message code='formButton.delete' text='formButton.delete' />"
                                           class="active" disabled="disabled"/>
                                </div>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>

        </c:if>
    </table>

    <div id="accordion"  ng-controller='DialogNoteCtrl'>
        <h3 id="caseMetaHdr">
            <a href="#section1"> <spring:message
                    code="caseViewForm.details.title" text="caseViewForm.details.title"/>
				<span class="openCloseSpan"> <img onclick="openAll(event)"
                                                  src="<%=request.getContextPath() %>/resources/radar/images/openall.png"/>
					<img onclick="closeAll(event)"
                         src="<%=request.getContextPath() %>/resources/radar/images/closeall.png"/>
			</span>
            </a>
        </h3>

        <div id="caseMeta">
            <%@include file="caseViewForm_caseMeta.jsp" %>
        </div>
        <h3 id="caseNumberCrossWalkHdr">
            <a href="#section2"> <spring:message
                    code="caseViewForm.caseNumberCrossWalk.title"
                    text="caseViewForm.caseNumberCrossWalk.title"/> <span
                    class="openCloseSpan"> <img onclick="openAll(event)"
                                                src="<%=request.getContextPath() %>/resources/radar/images/openall.png"/>
					<img onclick="closeAll(event)"
                         src="<%=request.getContextPath() %>/resources/radar/images/closeall.png"/>
			</span>
            </a>
        </h3>

        <div id="caseNumberCrossWalk">
            <%@include file="caseViewForm_caseNumberCrossWalk.jsp" %>
        </div>
        <h3 id="caseNotesHdr">
            <a href="#section3"> <spring:message
                    code="caseViewForm.notes.title" text="caseViewForm.notes.title"/>
				<span class="openCloseSpan"> <img onclick="openAll(event)"
                                                  src="<%=request.getContextPath() %>/resources/radar/images/openall.png"/>
					<img onclick="closeAll(event)"
                         src="<%=request.getContextPath() %>/resources/radar/images/closeall.png"/>
			</span>
            </a>
        </h3>

        <div id="caseNotes">
            <%@include file="caseViewForm_caseNotes.jsp" %>
        </div>
        <h3 id="relatedCasesHdr">
            <a href="#section4"> <spring:message
                    code="caseViewForm.relatedCases.title"
                    text="caseViewForm.relatedCases.title"/> <span
                    class="openCloseSpan"> <img onclick="openAll(event)"
                                                src="<%=request.getContextPath() %>/resources/radar/images/openall.png"/>
					<img onclick="closeAll(event)"
                         src="<%=request.getContextPath() %>/resources/radar/images/closeall.png"/>
			</span>
            </a>
        </h3>

        <div id="relatedCases">
            <%@include file="caseViewForm_relatedCases.jsp" %>
        </div>

        <h3 id="caseTimersHdr">
            <a href="#section5"> <spring:message
                    code="caseViewForm.timers.title" text="caseViewForm.timers.title"/>
				<span class="openCloseSpan"> <img onclick="openAll(event)"
                                                  src="<%=request.getContextPath() %>/resources/radar/images/openall.png"/>
					<img onclick="closeAll(event)"
                         src="<%=request.getContextPath() %>/resources/radar/images/closeall.png"/>
			</span>
            </a>
        </h3>

        <div id="caseTimers">
            <%@include file="caseViewForm_caseTimers.jsp" %>
        </div>

        <h3 id="caseCategoriesHdr">
            <a href="#section6"> <spring:message
                    code="caseViewForm.categories.title"
                    text="caseViewForm.categories.title"/> <span
                    class="openCloseSpan"> <img onclick="openAll(event)"
                                                src="<%=request.getContextPath() %>/resources/radar/images/openall.png"/>
					<img onclick="closeAll(event)"
                         src="<%=request.getContextPath() %>/resources/radar/images/closeall.png"/>
			</span>
            </a>
        </h3>

        <div id="caseCategories">
            <%@include file="caseViewForm_caseCategories.jsp" %>
        </div>
        <h3 id="caseGovernanceHdr">
            <a href="#section7"> <spring:message
                    code="caseViewForm.governance.title"
                    text="caseViewForm.governance.title"/> <span
                    class="openCloseSpan"> <img onclick="openAll(event)"
                                                src="<%=request.getContextPath() %>/resources/radar/images/openall.png"/>
					<img onclick="closeAll(event)"
                         src="<%=request.getContextPath() %>/resources/radar/images/closeall.png"/>
			</span>
            </a>
        </h3>

        <div id="caseGovernance">
            <%@include file="caseViewForm_caseGovernance.jsp" %>
        </div>

        <h3 id="subjectHdr">
            <a href="#section8"> <spring:message
                    code="caseViewForm.subject.title" text="caseViewForm.subject.title"/>
                ${caseViewFormBean.subjectDefName} <span class="openCloseSpan">
					<img onclick="openAll(event)"
                         src="<%=request.getContextPath() %>/resources/radar/images/openall.png"/>
					<img onclick="closeAll(event)"
                         src="<%=request.getContextPath() %>/resources/radar/images/closeall.png"/>
			</span>
            </a>
        </h3>

        <div id="subjectContent" class="content">
            <c:choose>
                <c:when test="${caseViewFormBean.subjectDefId == '1'}">
                    <%@include file="caseSubjectView_product.jsp" %>
                </c:when>
                <c:when test="${caseViewFormBean.subjectDefId == '2'}">
                    <%@include file="caseSubjectView_substance.jsp" %>
                </c:when>
                <c:when test="${caseViewFormBean.subjectDefId == '3'}">
                    <%@include file="caseSubjectView_contact.jsp" %>
                </c:when>

                <c:otherwise>
                    <%@include file="caseSubjectView_subjectX.jsp" %>
                </c:otherwise>
            </c:choose>
        </div>

        <h3 id="contactPrimaryHdr">
            <a href="#section9"> <spring:message
                    code="caseViewForm.contact.title" text="caseViewForm.contact.title"/>
				<span class="openCloseSpan"> <img onclick="openAll(event)"
                                                  src="<%=request.getContextPath() %>/resources/radar/images/openall.png"/>
					<img onclick="closeAll(event)"
                         src="<%=request.getContextPath() %>/resources/radar/images/closeall.png"/>
			</span>
            </a>
        </h3>

        <div id="contactPrimary">
            <%@include file="caseViewForm_contactMeta.jsp" %>
        </div>
        <h3 id="contactNotesHdr">
            <a href="#section10"> <spring:message
                    code="caseViewForm.contactNotes.title"
                    text="caseViewForm.contactNotes.title"/> <span
                    class="openCloseSpan"> <img onclick="openAll(event)"
                                                src="<%=request.getContextPath() %>/resources/radar/images/openall.png"/>
					<img onclick="closeAll(event)"
                         src="<%=request.getContextPath() %>/resources/radar/images/closeall.png"/>
			</span>
            </a>
        </h3>

        <div id="contactNotes">
            <%@include file="caseViewForm_contactNotes.jsp" %>
        </div>
        <h3 id="resourcesHdr">
            <a href="#section11"> <spring:message
                    code="caseForm.resource.title" text="caseForm.resource.title"/> <span
                    class="openCloseSpan"> <img onclick="openAll(event)"
                                                src="<%=request.getContextPath() %>/resources/radar/images/openall.png"/>
					<img onclick="closeAll(event)"
                         src="<%=request.getContextPath() %>/resources/radar/images/closeall.png"/>
			</span>
            </a>
        </h3>

        <div id="resources">
            <%@include file="caseViewForm_resources.jsp" %>
        </div>
        <h3 id="internalDocsHdr">
            <a href="#section12"> <spring:message
                    code="caseViewForm.internal.document.title"
                    text="caseViewForm.internal.document.title"/> <span
                    class="openCloseSpan"> <img onclick="openAll(event)"
                                                src="<%=request.getContextPath() %>/resources/radar/images/openall.png"/>
					<img onclick="closeAll(event)"
                         src="<%=request.getContextPath() %>/resources/radar/images/closeall.png"/>
			</span>
            </a>
        </h3>

        <div id="internalDocs">
            <%@include file="caseViewForm_internalDocs.jsp" %>
        </div>
        <h3 id="externalDocsHdr">
            <a href="#section13"> <spring:message
                    code="caseViewForm.external.document.title"
                    text="caseViewForm.external.document.title"/> <span
                    class="openCloseSpan"> <img onclick="openAll(event)"
                                                src="<%=request.getContextPath() %>/resources/radar/images/openall.png"/>
					<img onclick="closeAll(event)"
                         src="<%=request.getContextPath() %>/resources/radar/images/closeall.png"/>
			</span>
            </a>
        </h3>

        <div id="externalDocs">
            <%@include file="caseViewForm_externalDocs.jsp" %>
        </div>
        
        <h3 id="dispositionHdr">
            <a href="#section13"> <spring:message
                    code="caseViewForm.disposition.title"
                    text="caseViewForm.disposition.title"/> <span
                    class="openCloseSpan"> <img onclick="openAll(event)"
                                                src="<%=request.getContextPath() %>/resources/radar/images/openall.png"/>
					<img onclick="closeAll(event)"
                         src="<%=request.getContextPath() %>/resources/radar/images/closeall.png"/>
			</span>
            </a>
        </h3>

        <div id="disposition">
            <%@include file="caseViewForm_dispositionMeta.jsp" %>
        </div>
    </div>
    <br/>
    <c:if test="${caseViewFormBean.actionSearch=='fromSearch'}">
        <%--added may 24 --%>
        <div class="button-container">

            <table>
                <tr>

                    <td>
                        <div>
                            <a href="<%= request.getContextPath()%>/app/casesearchresult.htm"
                               title="<spring:message code="caseSearchResult.caseViewToSearch"/>"><spring:message
                                    code="caseSearchResult.caseViewToSearch"
                                    text="caseSearchResult.caseViewToSearch"/></a>
                        </div>
                    </td>
                </tr>
            </table>
        </div>
        <%-- end of added --%>
    </c:if>
    <c:if test="${caseViewFormBean.actionSearch=='fromSearchQuick'}">
        <%--added may 24 --%>
        <div class="button-container">

            <table>
                <tr>
                    <td>
                        <div>
                            <div>
                                <a
                                        href="<%= request.getContextPath()%>/app/casesearch_quick.htm?action=searchagainQuick"
                                        title="<spring:message code="caseSearchResult.caseViewToSearch"/>"><spring:message
                                        code="caseSearchResult.caseViewToSearch"
                                        text="caseSearchResult.caseViewToSearch"/></a>
                            </div>
                    </td>
                    </td>
                </tr>
            </table>
        </div>
    </c:if>
    <c:if test="${caseViewFormBean.actionSearch=='fromSearchAdvanced'}">
        <%--added may 24 --%>
        <div class="button-container">

            <table>
                <tr>
                    <td>
                        <div>
                            <div>
                                <a
                                        href="<%= request.getContextPath()%>/app/casesearchresult.htm"
                                        title="<spring:message code="caseSearchResult.caseViewToSearch"/>"><spring:message
                                        code="caseSearchResult.caseViewToSearch"
                                        text="caseSearchResult.caseViewToSearch"/></a>
                            </div>
                    </td>
                    </td>
                </tr>
            </table>
        </div>
    </c:if>
    <%@include file="dialog/noteDialog.jsp" %>
    
</div>

<jsp:include page="includes/footer.jsp"/>

<script type="text/javascript">
    function setFocus() {
        $("#casesummary").focus();
    }
</script>
