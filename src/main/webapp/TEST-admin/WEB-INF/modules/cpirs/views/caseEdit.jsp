<%@ page import="hc.radar.app.controller.CpirsHelper" %>
<%@ page import="hc.radar.app.util.NotesHelper" %>
<%@ taglib prefix="sec" uri="http://www.springframework.org/security/tags" %>
<%
    request.setAttribute("selectedMenu", "caseedit.htm");
%>
<%@include file="includes/header.jsp" %>
<script type="text/javascript">
    function setFocus() {
        if (document.getElementById("type").enabled == true) {
            document.getElementById("type").focus();
        }
        <c:forEach items="${command.openDivs}" var="divName">
        document.getElementById("${divName}Header").onmousedown();
        </c:forEach>
    }

    function limitAreaFieldText(targetField, maxSize) {
        if (targetField.value.length > maxSize) {
            targetField.value = targetField.value.substring(0, maxSize);
        }
    }
    function resetStatus() {
        //if Task is changed set the status back to In Queue.
        var objStatus = document.getElementById('resourceStatus');
        objStatus.value = "51";
    }


</script>

<c:choose>
    <c:when test="${appEnvironment == 'TRAINING'}">
        <c:set var="arrowUp" value="/resources/radar/images/training-ahc-asc/up.png"/>
        <c:set var="arrowDown"
               value="/resources/radar/images/training-ahc-asc/down.png"/>
    </c:when>
    <c:otherwise>
        <c:set var="arrowUp" value="/resources/radar/images/ahc-asc/up.png"/>
        <c:set var="arrowDown" value="/resources/radar/images/ahc-asc/down.png"/>
    </c:otherwise>
</c:choose>
<c:set var="state">
    <spring:message code="caseForm.resource.state"
                    text="caseForm.resource.state"/>
</c:set>
<c:set var="function">
    <spring:message code="caseForm.resource.function"
                    text="caseForm.resource.function"/>
</c:set>
<c:set var="status">
    <spring:message code="caseForm.resource.status"
                    text="caseForm.resource.status"/>
</c:set>
<c:set var="resourceLabel">
    <spring:message code="caseForm.resource.user"
                    text="caseForm.resource.user"/>
</c:set>
<c:set var="flgAction">
    <spring:message code="caseForm.resource.action"
                    text="caseForm.resource.action"/>
</c:set>


<%
    request.removeAttribute("selectedMenu");
%>
<c:set var="modifiedDate">
    <spring:message code="caseEditForm.notes.modified"
                    text="caseEditForm.notes.modified"/>
</c:set>
<c:set var="creationUser">
    <spring:message code="caseEditForm.notes.author"
                    text="caseEditForm.notes.author"/>
</c:set>
<c:set var="content">
    <spring:message code="caseEditForm.notes.content"
                    text="caseEditForm.notes.content"/>
</c:set>
<c:set var="receivedDate">
    <spring:message code="caseViewForm.submissions.receivedDate"
                    text="caseViewForm.submissions.receivedDate"/>
</c:set>
<c:set var="title">
    <spring:message code="caseViewForm.submissions.title"
                    text="caseViewForm.submissions.title"/>
</c:set>
<c:set var="attachments">
    <spring:message code="caseViewForm.submissions.attachments"
                    text="caseViewForm.submissions.attachments"/>
</c:set>
<c:set var="isDisabled" value="${1 == 1}"/>

<c:set var="noteProductSelect">noteProductSelect</c:set>
<c:set var="noteSelect">noteSelect</c:set>
<c:set var="code1">code1</c:set>
<c:set var="code2">code2</c:set>
<c:set var="code3">code3</c:set>
<c:set var="code4">code4</c:set>
<c:set var="code5">code5</c:set>
<c:set var="code6">code6</c:set>
<c:set var="code7">code7</c:set>
<c:set var="code8">code8</c:set>
<c:set var="code9">code9</c:set>
<c:set var="code10">code10</c:set>
<c:set var="productCode1">productCode1</c:set>
<c:set var="productCode2">productCode2</c:set>
<c:set var="productCode3">productCode3</c:set>
<c:set var="productCode4">productCode4</c:set>
<c:set var="productCode5">productCode5</c:set>
<c:set var="productCode6">productCode6</c:set>
<c:set var="productCode7">productCode7</c:set>
<c:set var="productCode8">productCode8</c:set>
<c:set var="productCode9">productCcode9</c:set>
<c:set var="productCode10">productCode10</c:set>
<c:set var="assignUser">assignUser</c:set>
<c:set var="resourceSelected">resourceSelected</c:set>
<c:set var="userName">userName</c:set>
<c:set var="resourceFunction">resourceFunction</c:set>
<c:set var="caseNo">caseNo</c:set>

<c:set var="docUploadedDate">
    <spring:message code="caseViewForm.document.received.date"
                    text="caseViewForm.document.received.date"/>
</c:set>
<c:set var="docFilename">
    <spring:message code="caseViewForm.document.filename"
                    text="caseViewForm.document.filename"/>
</c:set>
<c:set var="docTitle">
    <spring:message code="caseViewForm.document.title"
                    text="caseViewForm.document.title"/>
</c:set>
<c:set var="docAuthor">
    <spring:message code="caseViewForm.document.author"
                    text="caseViewForm.document.author"/>
</c:set>
<c:set var="docType">
    <spring:message code="caseViewForm.document.type"
                    text="caseViewForm.document.type"/>
</c:set>


<c:if test="${primaryOfficer == 1}">
    <c:set var="isDisabled" value="${1 == 0}"/>
</c:if>
<sec:authorize ifAnyGranted="<%=CpirsServiceConstants.ROLE_ID_SU%>">
    <c:set var="isDisabled" value="${1 == 0}"/>
</sec:authorize>
<c:if test="${action == CpirsUIConstants.NEW}">
    <c:set var="isDisabled" value="${1 == 0}"/>
</c:if>
<div class="content">
    <div id="caseForm">
        <form:form title="Case Edit Form" action="caseedit.htm">
            <spring:hasBindErrors name="command">
                <div class="errorLinkFontColor"><spring:message
                        code="caseEditFormBean.general.error"
                        text="caseEditFormBean.general.error"/></div>
                <c:forEach items="${errors.fieldErrors}" var="error">
                    <c:choose>
                        <c:when test="${error.field==noteProductSelect}">
                            <div class="errorLinkFontColor"><a
                                    href="caseedit.htm#product"><spring:message
                                    code="${error.code}" text="${error.defaultMessage}"/></a></div>
                            <br>
                        </c:when>
                        <c:when test="${error.field==noteSelect}">
                            <a href="caseedit.htm#case" class="errorLinkFontColor"><spring:message
                                    code="${error.code}" text="${error.defaultMessage}"/></a>
                            <br>
                        </c:when>
                        <c:when
                                test="${error.field==code1 || error.field==code2 || error.field==code3 || error.field==code4 || error.field==code5
						|| error.field==code6 || error.field==code7 || error.field==code8 || error.field==code9 || error.field==code10}">
                            <a href="caseedit.htm#categories" class="errorLinkFontColor"><spring:message
                                    code="${error.code}" text="${error.defaultMessage}"/></a>
                            <br>
                        </c:when>
                        <c:when
                                test="${error.field==productCode1 || error.field==productCode2 || error.field==productCode3 || error.field==productCode4
						|| error.field==productCode5 || error.field==productCode6 || error.field==productCode7 || error.field==productCode8 
						|| error.field==productCode9 || error.field==productCode10}">
                            <a href="caseedit.htm#productCategories" class="errorLinkFontColor"><spring:message
                                    code="${error.code}" text="${error.defaultMessage}"/></a>
                            <br>
                        </c:when>
                        <c:when
                                test="${error.field==resourceSelected || error.field==userName || error.field==resourceFunction }">
                            <a href="caseedit.htm#resource" class="errorLinkFontColor"><spring:message
                                    code="${error.code}" text="${error.defaultMessage}"/></a>
                            <br>

                        </c:when>
                        <c:when
                                test="${error.field==caseNo}">
                            <spring:message code="${error.code}" text="${error.defaultMessage}"/>
                            <br>

                        </c:when>
                        <c:otherwise>
                            <a href="caseedit.htm#assign" class="errorLinkFontColor"><spring:message
                                    code="${error.code}" text="${error.defaultMessage}"/></a>
                            <br>
                        </c:otherwise>

                    </c:choose>
                </c:forEach>

                <c:set var="formHasError" value="true"/>

            </spring:hasBindErrors>
            <util:message/>
            <form:hidden path="id"/>
            <form:hidden path="primaryUserId"/>
            <form:hidden path="primaryGroupId"/>

            <c:choose>
                <c:when test="${action == CpirsUIConstants.NEW}">
                    <h1><spring:message code="caseForm.formHeader.new"/></h1>
                </c:when>
                <c:otherwise>
                    <h1><spring:message code="caseForm.formHeader.edit"/></h1>
                    <table class="form-table">
                        <tr>
                            <td colspan="2" class="alignCenter">
                                <div class="button-container"><input type="hidden"
                                                                     name="${CpirsUIConstants.ACTION}"
                                                                     value="${action}"/> <input
                                        type="hidden" name="${CpirsUIConstants.SEARCH_PARAMS}"
                                        value="${searchParams}"/>
                                    <table>
                                        <tr>
                                            <td>
                                                <div><input type="submit" name="save" tabindex="65"
                                                            value="<spring:message code="formButton.case.save"/>"
                                                            title="<spring:message code="formButton.case.save"/>"/>
                                                </div>
                                            </td>
                                            <c:choose>
                                                <c:when test="${action == CpirsUIConstants.EDIT && command.caseNo!=null}">
                                                    <td><input type="button"
                                                               onclick="window.location='caseview.htm?${CpirsUIConstants.ID}=${command.id}&${CpirsUIConstants.ACTION}=${CpirsUIConstants.VIEW}${CpirsUIConstants.CANCEL}';"
                                                               tabindex="66"
                                                               value="<spring:message code="formButton.cancel"/>"
                                                               title="<spring:message code="formButton.cancel"/>"/></td>
                                                </c:when>
                                                <c:when test="${command.caseNo==null && action != CpirsUIConstants.NEW}">
                                                    <td><input type="button" disabled="enabled"
                                                               onClick="window.location='caseview.htm?${CpirsUIConstants.ID}=${command.id}&${CpirsUIConstants.ACTION}=${CpirsUIConstants.VIEW}${CpirsUIConstants.CANCEL}';"
                                                               tabindex="66"
                                                               value="<spring:message code="formButton.cancel"/>"
                                                               title="<spring:message code="formButton.cancel"/>"/></td>
                                                </c:when>
                                                <c:otherwise>
                                                    <td><input type="button"
                                                               onclick="javascript:history.go(-1)"
                                                               value="<spring:message code="formButton.cancel"/>"
                                                               title="<spring:message code="formButton.cancel"/>"/></td>
                                                </c:otherwise>
                                            </c:choose>
                                        </tr>
                                    </table>
                                </div>
                            </td>
                        </tr>
                    </table>
                </c:otherwise>
            </c:choose>

            <%-- restrict Case Details Edit Access START --%>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEditForm.caseNo"
                                                        text="caseEditForm.caseNo"/>:
                    </td>
                    <td class="frm-fld">${command.caseNo}</td>
                    <td class="frm-lbl"><spring:message code="caseEditForm.caseType"
                                                        text="caseEditForm.caseType"/>:
                    </td>
                    <td class="frm-fld"><form:select path="type" tabindex="1"
                                                     disabled="${isDisabled}">
                        <form:options items="${caseTypeList}"/>
                    </form:select></td>
                </tr>
                <c:if test="${action != CpirsUIConstants.NEW}">
                    <tr>
                        <td class="frm-lbl"><spring:message
                                code="caseEditForm.casePrimary" text="caseEditForm.casePrimary"/>:
                        </td>
                        <td class="frm-fld">${command.primary}</td>
                        <td></td>
                        <td></td>
                    </tr>
                </c:if>
            </table>

            <c:if test="${isDisabled == false}">
                <h2 id="assignHeader"
                    onmousedown="flipDiv('assign','assign_arrow','<%=request.getContextPath()%>', '${arrowUp}', '${arrowDown}')">
                    <img
                            id="assign_arrow" src="<%=request.getContextPath()%>${arrowUp}"
                            alt=""/>&nbsp;<spring:message code="caseEditForm.assign.title"
                                                          text="caseEditForm.assign.title"/></h2>

                <div id="assign" class="pane-div" style="display: none;">
                    <table class="form-table">
                        <tr>

                            <td><a name="assign"></a>
                                <table class="form-table">
                                    <tr>
                                        <td class="frm-lbl"><spring:message
                                                code="caseEditForm.assign.assigntogroup"
                                                text="caseEditForm.assign.assigntogroup"/>:
                                        </td>
                                        <td class="frm-fld"><form:select path="assignGroup"
                                                                         tabindex="2">
                                            <form:options items="${groupList}"/>
                                        </form:select></td>
                                    </tr>
                                    <tr>
                                        <td></td>
                                        <td class="frm-fld" style="font-size: x-large;"><spring:message
                                                code="caseEditForm.assign.or" text="caseEditForm.assign.or"/></td>
                                    </tr>
                                    <tr>
                                        <td class="frm-lbl" colspan="2"><spring:message
                                                code="caseEditForm.assign.assigntouser"
                                                text="caseEditForm.assign.assigntouser"/></td>
                                    </tr>
                                    <tr>
                                        <td class="frm-lbl"><spring:message
                                                code="caseEditForm.assign.lastname"
                                                text="caseEditForm.assign.lastname"/></td>
                                        <td class="frm-fld"><form:input path="searchUserLastName"
                                                                        tabindex="4"/></td>
                                    </tr>
                                    <tr>
                                        <td class="frm-lbl"><spring:message
                                                code="caseEditForm.assign.firstname"
                                                text="caseEditForm.assign.firstname"/></td>
                                        <td class="frm-fld"><form:input path="searchUserFirstName"
                                                                        tabindex="4"/></td>
                                    </tr>
                                    <tr>
                                        <td class="frm-lbl"></td>
                                        <td class="frm-fld">
                                            <div class="button-container"><input type="submit"
                                                                                 name="usersearch"
                                                                                 value="<spring:message code="formButton.search"/>"
                                                                                 title="<spring:message code="formButton.search"/>"/>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td class="frm-lbl"></td>
                                        <td class="frm-fld"><spring:message
                                                code="caseEditForm.assign.select.user"
                                                text="caseEditForm.assign.select.user"/></td>
                                    </tr>
                                    <tr>
                                        <td class="frm-lbl"></td>
                                        <td class="frm-fld"><form:select path="assignUser"
                                                                         tabindex="3">
                                            <form:options items="${userList}"/>
                                        </form:select></td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <div class="error"><form:errors path="assignUser"/></div>
                                        </td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                    </table>
                </div>
            </c:if>

            <h2 id="detailsHeader"
                onmousedown="flipDiv('details','details_arrow','<%=request.getContextPath()%>', '${arrowUp}', '${arrowDown}')">
                <img
                        id="details_arrow" src="<%=request.getContextPath()%>${arrowUp}"
                        alt=""/>&nbsp;<spring:message code="caseEditForm.details.title"
                                                      text="caseEditForm.details.title"/></h2>

            <div id="details" class="pane-div" style="display: none;">
                <table class="form-table">
                    <tr>
                        <td class="width65">
                            <table class="form-table">
                                <tr>

                                    <td class="frm-lbl"><spring:message
                                            code="caseEditForm.details.caseActivity"
                                            text="caseEditForm.details.caseActivity"/>:
                                    </td>
                                    <td class="frm-fld"><form:select path="state" tabindex="7"
                                                                     disabled="${isDisabled}">
                                        <form:options items="${caseStateList}"/>
                                    </form:select></td>
                                </tr>
                                <tr>
                                    <td class="frm-lbl"><spring:message
                                            code="caseEditForm.details.caseStatus"
                                            text="caseEditForm.details.caseStatus"/>:
                                    </td>
                                    <td class="frm-fld"><form:select path="status" tabindex="8"
                                                                     disabled="${isDisabled}">
                                        <form:options items="${caseStatusList}"/>
                                    </form:select></td>
                                </tr>
                                <tr>
                                    <td class="frm-lbl"><spring:message
                                            code="caseEditForm.details.caseOutcome"
                                            text="caseEditForm.details.caseOutcome"/>:
                                    </td>
                                    <td class="frm-fld"><form:select path="outcome" tabindex="9"
                                                                     disabled="${isDisabled}">
                                        <form:options items="${caseOutcomeList}"/>
                                    </form:select></td>
                                </tr>
                                <tr>
                                    <td class="frm-lbl"><spring:message
                                            code="caseEditForm.details.casePriority"
                                            text="caseEditForm.details.casePriority"/>:
                                    </td>
                                    <td class="frm-fld"><form:select path="priority" tabindex="10"
                                                                     disabled="${isDisabled}">
                                        <form:options items="${casePriorityList}"/>
                                    </form:select></td>
                                </tr>
                            </table>
                        </td>
                        <td class="width35"><c:if
                                test="${action == CpirsUIConstants.EDIT}">
                            <table class="form-table">
                                <tr>
                                    <td class="frm-lbl"><spring:message
                                            code="caseEditForm.details.dateReceived"
                                            text="caseEditForm.details.dateReceived"/>:
                                    </td>
                                    <td class="frm-fld"><fmt:formatDate
                                            value="${command.dateReceived}"
                                            pattern="${CpirsUIConstants.DATE_FORMAT}"/></td>
                                </tr>
                                <tr>
                                    <td class="frm-lbl"><spring:message
                                            code="caseEditForm.details.dateUpdated"
                                            text="caseEditForm.details.dateUpdated"/>:
                                    </td>
                                    <td class="frm-fld"><fmt:formatDate
                                            value="${command.dateUpdated}"
                                            pattern="${CpirsUIConstants.DATE_FORMAT}"/></td>
                                </tr>
                                <tr>
                                    <td class="frm-lbl"><spring:message
                                            code="caseEditForm.details.dateClosed"
                                            text="caseEditForm.details.dateClosed"/>:
                                    </td>
                                    <td class="frm-fld"><fmt:formatDate
                                            value="${command.dateClosed}"
                                            pattern="${CpirsUIConstants.DATE_FORMAT}"/></td>
                                </tr>
                            </table>
                        </c:if></td>
                    </tr>
                </table>
            </div>

            <%-- restrict Case Details Edit Access END --%>

            <h2 id="notesHeader"
                onmousedown="flipDiv('notes','notes_arrow','<%=request.getContextPath()%>', '${arrowUp}', '${arrowDown}')">
                <img
                        id="notes_arrow" src="<%=request.getContextPath()%>${arrowUp}" alt=""/>&nbsp;<spring:message
                    code="caseEditForm.notes.title" text="caseEditForm.notes.title"/></h2>

            <div id="notes" class="pane-div" style="display: none;"><a
                    name="case"></a> <c:choose>

                <c:when test="${action != CpirsUIConstants.NEW}">

                    <table class="form-table">
                        <tr>
                            <td class="display-table-container width100" colspan="4"><display:table
                                    requestURI="caseedit.htm" name="command.notes" sort="external"
                                    defaultsort="1" pagesize="10000" id="note"
                                    decorator="hc.radar.app.util.NoteTableDecorator">

                                <%@include file="includes/displayTagLanguageSelection.jsp" %>

                                <display:column sortable="false" title="">
                                    <form:radiobutton path="noteSelect" value="${note.id}"/>
                                </display:column>
                                <display:column property="modifiedDate" sortable="false"
                                                title="${modifiedDate}"
                                                decorator="hc.radar.app.util.ShortDateWrapper"/>
                                <display:column property="creationUser" sortable="false"
                                                title="${creationUser}"/>
                                <display:column property="content" sortable="false"
                                                title="${content}"
                                                decorator="hc.radar.app.util.ShortTextWrapper"/>
                                <display:column property="noteAction" sortable="false"
                                                title="${flgAction}"
                                                decorator="hc.radar.app.util.NoteActionWrapper"/>


                            </display:table></td>
                        </tr>
                        <tr>
                            <td></td>
                            <td>
                                <div class="error"><form:errors path="noteSelect"/></div>
                            </td>
                        </tr>
                        <tr>

                            <td colspan="4" class="alignCenter"><c:if
                                    test="${command.notesSize!=0}">

                                <table class="form-table">
                                    <tr>
                                        <td class="alignRight">
                                            <div class="button-container"><input type="submit"
                                                                                 name="shownotebtn"
                                                                                 value="<spring:message code="caseEditForm.show.selected"/>"
                                                                                 title="<spring:message code="caseEditForm.show.selected"/>"/>
                                            </div>
                                        </td>
                                        <td class="alignLeft">
                                            <div class="button-container"><input type="submit"
                                                                                 name="blanknotebtn"
                                                                                 value="<spring:message code="caseEditForm.notes.blank" text="caseEditForm.notes.blank"/>"/>
                                            </div>
                                        </td>

                                    </tr>
                                </table>
                            </c:if> <c:if test="${command.notesSize==0}">

                                <table class="form-table">
                                    <tr>
                                        <td class="alignRight">
                                            <div class="button-container"><input type="submit"
                                                                                 name="shownotebtn" disabled="disabled"
                                                                                 value="<spring:message code="caseEditForm.show.selected"/>"
                                                                                 title="<spring:message code="caseEditForm.show.selected"/>"/>
                                            </div>
                                        </td>
                                        <td class="alignLeft">
                                            <div class="button-container"><input type="submit"
                                                                                 name="blanknotebtn" disabled="disabled"
                                                                                 value="<spring:message code="caseEditForm.notes.blank" text="caseEditForm.notes.blank"/>"/>
                                            </div>
                                        </td>
                                    </tr>
                                </table>

                            </c:if></td>
                        </tr>
                        <tr>
                            <td colspan="2"><form:hidden path="noteId"/></td>
                        </tr>

                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.notes.author" text="caseEditForm.notes.author"/>:
                            </td>
                            <td class="frm-fld">${command.noteAuthor}</td>
                            <td class="frm-lbl">&nbsp;</td>
                            <td class="frm-fld">&nbsp;</td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.notes.modified"
                                    text="caseEditForm.notes.modified"/>:
                            </td>
                            <td class="frm-fld">${command.noteModified}</td>
                            <td class="frm-lbl">&nbsp;</td>
                            <td class="frm-fld">&nbsp;</td>
                        </tr>

                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.notes.content"
                                    text="caseEditForm.notes.content"/>:
                            </td>
                            <td class="frm-fld" colspan="3"><form:textarea
                                    path="noteContent" cols="70" rows="20" disabled="false"
                                    onkeyup="limitAreaFieldText(this,3800);"/></td>
                        </tr>

                        <tr>
                            <td colspan="4">
                                <table class="form-table">
                                    <tr>
                                        <td class="alignRight">
                                            <div class="button-container"><input type="submit"
                                                                                 name="savenotebtn" style="width: 215px"
                                                                                 value="<spring:message code="caseEditForm.notes.save"  text="caseEditForm.notes.save"/>"/>
                                            </div>
                                        </td>
                                        <td class="alignLeft">
                                            <div class="button-container"><input type="submit"
                                                                                 name="resetnotebtn"
                                                                                 style="width: 215px"
                                                                                 value="<spring:message code="caseEditForm.notes.reset" text="caseEditForm.notes.reset"/>"/>


                                            </div>
                                        </td>


                                    </tr>
                                </table>
                            </td>
                        </tr>


                    </table>
                    <c:if test="command.noteText!=null&&command.noteText!=''">
                        <form:textarea path="noteText" rows="10" cols="100"/>
                    </c:if>
                </c:when>
                <c:otherwise>
                    <div><spring:message code="caseEditForm.newCase.caseNote"
                                         text="caseEditForm.newCase.caseNote"/></div>
                </c:otherwise>
            </c:choose></div>
            <h2 id="categoriesHeader"
                onmousedown="flipDiv('categories','categories_arrow','<%=request.getContextPath()%>', '${arrowUp}', '${arrowDown}')">
                <img
                        id="categories_arrow" src="<%=request.getContextPath()%>${arrowUp}"
                        alt=""/>&nbsp;<spring:message code="caseEditForm.categories.title"
                                                      text="caseEditForm.categories.title"/></h2>

            <div id="categories" class="pane-div" style="display: none;"><a
                    name="categories"></a>
                <table class="form-table">
                    <tr>
                        <td class="frm-lbl"><spring:message
                                code="caseEditForm.categories.cat1"
                                text="caseEditForm.categories.cat1"/>:
                        </td>
                        <td class="frm-fld"><form:select path="category1" tabindex="11"
                                                         cssClass="category-select">
                            <form:options items="${categoryList}"/>
                        </form:select></td>
                        <td><form:input maxlength="6" size="6" path="code1"
                                        tabindex="12"/></td>
                    </tr>
                    <tr>
                        <td></td>
                        <td colspan="2">
                            <div class="error"><form:errors path="code1"/></div>
                        </td>
                    </tr>
                    <tr>
                        <td class="frm-lbl"><spring:message
                                code="caseEditForm.categories.cat2"
                                text="caseEditForm.categories.cat2"/>:
                        </td>
                        <td class="frm-fld"><form:select path="category2" tabindex="13"
                                                         cssClass="category-select">
                            <form:options items="${categoryList}"/>
                        </form:select></td>
                        <td><form:input maxlength="6" size="6" path="code2"
                                        tabindex="14"/></td>
                    </tr>
                    <tr>
                        <td></td>
                        <td colspan="2">
                            <div class="error"><form:errors path="code2"/></div>
                        </td>
                    </tr>
                    <tr>
                        <td class="frm-lbl"><spring:message
                                code="caseEditForm.categories.cat3"
                                text="caseEditForm.categories.cat3"/>:
                        </td>
                        <td class="frm-fld"><form:select path="category3" tabindex="15"
                                                         cssClass="category-select">
                            <form:options items="${categoryList}"/>
                        </form:select></td>
                        <td><form:input maxlength="6" size="6" path="code3"
                                        tabindex="16"/></td>
                    </tr>
                    <tr>
                        <td></td>
                        <td colspan="2">
                            <div class="error"><form:errors path="code3"/></div>
                        </td>
                    </tr>
                    <tr>
                        <td class="frm-lbl"><spring:message
                                code="caseEditForm.categories.cat4"
                                text="caseEditForm.categories.cat4"/>:
                        </td>
                        <td class="frm-fld"><form:select path="category4" tabindex="17"
                                                         cssClass="category-select">
                            <form:options items="${categoryList}"/>
                        </form:select></td>
                        <td><form:input maxlength="6" size="6" path="code4"
                                        tabindex="18"/></td>
                    </tr>
                    <tr>
                        <td></td>
                        <td colspan="2">
                            <div class="error"><form:errors path="code4"/></div>
                        </td>
                    </tr>
                    <tr>
                        <td class="frm-lbl"><spring:message
                                code="caseEditForm.categories.cat5"
                                text="caseEditForm.categories.cat5"/>:
                        </td>
                        <td class="frm-fld"><form:select path="category5" tabindex="19"
                                                         cssClass="category-select">
                            <form:options items="${categoryList}"/>
                        </form:select></td>
                        <td><form:input maxlength="6" size="6" path="code5"
                                        tabindex="20"/></td>
                    </tr>
                    <tr>
                        <td></td>
                        <td colspan="2">
                            <div class="error"><form:errors path="code5"/></div>
                        </td>
                    </tr>
                    <tr>
                        <td class="frm-lbl"><spring:message
                                code="caseEditForm.categories.cat6"
                                text="caseEditForm.categories.cat6"/>:
                        </td>
                        <td class="frm-fld"><form:select path="category6" tabindex="21"
                                                         cssClass="category-select">
                            <form:options items="${categoryList}"/>
                        </form:select></td>
                        <td><form:input maxlength="6" size="6" path="code6"
                                        tabindex="22"/></td>
                    </tr>
                    <tr>
                        <td></td>
                        <td colspan="2">
                            <div class="error"><form:errors path="code6"/></div>
                        </td>
                    </tr>
                    <tr>
                        <td class="frm-lbl"><spring:message
                                code="caseEditForm.categories.cat7"
                                text="caseEditForm.categories.cat7"/>:
                        </td>
                        <td class="frm-fld"><form:select path="category7" tabindex="23"
                                                         cssClass="category-select">
                            <form:options items="${categoryList}"/>
                        </form:select></td>
                        <td><form:input maxlength="6" size="6" path="code7"
                                        tabindex="24"/></td>
                    </tr>
                    <tr>
                        <td></td>
                        <td colspan="2">
                            <div class="error"><form:errors path="code7"/></div>
                        </td>
                    </tr>
                    <tr>
                        <td class="frm-lbl"><spring:message
                                code="caseEditForm.categories.cat8"
                                text="caseEditForm.categories.cat8"/>:
                        </td>
                        <td class="frm-fld"><form:select path="category8" tabindex="25"
                                                         cssClass="category-select">
                            <form:options items="${categoryList}"/>
                        </form:select></td>
                        <td><form:input maxlength="6" size="6" path="code8"
                                        tabindex="26"/></td>
                    </tr>
                    <tr>
                        <td></td>
                        <td colspan="2">
                            <div class="error"><form:errors path="code8"/></div>
                        </td>
                    </tr>
                    <tr>
                        <td class="frm-lbl"><spring:message
                                code="caseEditForm.categories.cat9"
                                text="caseEditForm.categories.cat9"/>:
                        </td>
                        <td class="frm-fld"><form:select path="category9" tabindex="27"
                                                         cssClass="category-select">
                            <form:options items="${categoryList}"/>
                        </form:select></td>
                        <td><form:input maxlength="6" size="6" path="code9"
                                        tabindex="28"/></td>
                    </tr>
                    <tr>
                        <td></td>
                        <td colspan="2">
                            <div class="error"><form:errors path="code9"/></div>
                        </td>
                    </tr>
                    <tr>
                        <td class="frm-lbl"><spring:message
                                code="caseEditForm.categories.cat10"
                                text="caseEditForm.categories.cat10"/>:
                        </td>
                        <td class="frm-fld"><form:select path="category10" tabindex="29"
                                                         cssClass="category-select">
                            <form:options items="${categoryList}"/>
                        </form:select></td>
                        <td><form:input maxlength="6" size="6" path="code10"
                                        tabindex="30"/></td>
                    </tr>
                    <tr>
                        <td></td>
                        <td colspan="2">
                            <div class="error"><form:errors path="code10"/></div>
                        </td>
                    </tr>
                </table>
            </div>

            <h2 id="productHeader"
                onmousedown="flipDiv('product','product_arrow','<%=request.getContextPath()%>', '${arrowUp}', '${arrowDown}')">
                <img
                        id="product_arrow" src="<%=request.getContextPath()%>${arrowUp}"
                        alt=""/>&nbsp;<spring:message code="caseEditForm.product.title"
                                                      text="caseEditForm.product.title"/></h2>

            <div id="product" class="pane-div" style="display: none;"><c:choose>

                <c:when test="${action != CpirsUIConstants.NEW}">
                    <table class="form-table">
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.product.brandName"
                                    text="caseEditForm.product.brandName"/>:
                            </td>
                            <td class="frm-fld"><form:input path="productBrandName"
                                                            maxlength="255" tabindex="31"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.product.productPrimaryName"
                                    text="caseEditForm.product.productPrimaryName"/>:
                            </td>
                            <td class="frm-fld"><form:input path="productPrimaryName"
                                                            maxlength="255" tabindex="31"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.product.productAlias"
                                    text="caseEditForm.product.productAlias"/>:
                            </td>
                            <td class="frm-fld"><form:input path="productAlias"
                                                            maxlength="255" tabindex="31"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.product.productRegulatoryIdType"
                                    text="caseEditForm.product.productRegulatoryIdType"/>:
                            </td>
                            <td class="frm-fld"><form:select
                                    path="productRegulatoryIdType" tabindex="2">
                                <form:options items="${productRegulatoryIdTypeLst}"/>
                            </form:select></td>

                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.product.productRegulatoryId"
                                    text="caseEditForm.product.productRegulatoryId"/>:
                            </td>
                            <td class="frm-fld"><form:input path="productRegulatoryId"
                                                            maxlength="255" tabindex="31"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.product.productStatusId"
                                    text="caseEditForm.product.productStatusId"/>:
                            </td>
                            <td class="frm-fld"><form:select path="productStatusId"
                                                             tabindex="2">
                                <form:options items="${productStatusIdLst}"/>
                            </form:select></td>

                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.product.modelNumber"
                                    text="caseEditForm.product.modelNumber"/>:
                            </td>
                            <td class="frm-fld"><form:input path="productModelNumber"
                                                            maxlength="1000" tabindex="32"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.product.serialNumber"
                                    text="caseEditForm.product.serialNumber"/>:
                            </td>
                            <td class="frm-fld"><form:input path="productSerialNumber"
                                                            maxlength="1000" tabindex="33"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.product.dateCode"
                                    text="caseEditForm.product.dateCode"/>:
                            </td>
                            <td class="frm-fld"><form:input path="productDateCode"
                                                            maxlength="1000" tabindex="34"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.product.upc" text="caseEditForm.product.upc"/>:
                            </td>
                            <td class="frm-fld"><form:input path="productUPC"
                                                            maxlength="1000" tabindex="35"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.product.certification"
                                    text="caseEditForm.product.certification"/>:
                            </td>
                            <td class="frm-fld"><form:input path="productCertification"
                                                            maxlength="1000" tabindex="36"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.product.originCountry"
                                    text="caseEditForm.product.originCountry"/>:
                            </td>
                            <td class="frm-fld"><form:input path="productOriginCountry"
                                                            maxlength="1000" tabindex="37"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.product.containerSize"
                                    text="caseEditForm.product.containerSize"/>:
                            </td>
                            <td class="frm-fld"><form:input path="productContainerSize"
                                                            maxlength="1000" tabindex="37"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.product.description"
                                    text="caseEditForm.product.description"/>:
                            </td>
                            <td class="frm-fld" colspan="3"><form:textarea
                                    path="productDescription" tabindex="38" cols="70" rows="20"
                                    onkeyup="limitAreaFieldText(this,980);"/></td>
                        </tr>


                    </table>
                </c:when>
                <c:otherwise>
                    <div><spring:message code="caseEditForm.newCase.productInfo"
                                         text="caseEditForm.newCase.productInfo"/></div>
                </c:otherwise>
            </c:choose>

                <h2 id="productNotesHeader" class="subtab"
                    onmousedown="flipDiv('productNotes','productNotes_arrow','<%=request.getContextPath()%>', '${arrowUp}', '${arrowDown}')">
                    <img
                            id="productNotes_arrow" src="<%=request.getContextPath()%>${arrowUp}"
                            alt=""/>&nbsp;<spring:message code="caseEditForm.productNotes.title"
                                                          text="caseEditForm.productNotes.title"/></h2>

                <div id="productNotes" class="subtab" style="display: none;"><a
                        name="product"/></a> <c:choose>

                    <c:when test="${action != CpirsUIConstants.NEW}">
                        <table class="form-table">
                            <tr>
                                <td class="display-table-container width100" colspan="4"><display:table
                                        requestURI="caseedit.htm" name="command.productNotes"
                                        sort="external" defaultsort="1" pagesize="10000" id="noteproduct"
                                        decorator="hc.radar.app.util.NoteTableDecorator">
                                    <%@include file="includes/displayTagLanguageSelection.jsp" %>

                                    <display:column sortable="false" title="">
                                        <form:radiobutton path="noteProductSelect"
                                                          value="${noteproduct.id}"/>
                                    </display:column>
                                    <display:column property="modifiedDate" sortable="false"
                                                    title="${modifiedDate}"
                                                    decorator="hc.radar.app.util.ShortDateWrapper"/>
                                    <display:column property="creationUser" sortable="false"
                                                    title="${creationUser}"/>
                                    <display:column property="content" sortable="false"
                                                    title="${content}"
                                                    decorator="hc.radar.app.util.ShortTextWrapper"/>
                                    <display:column property="noteAction" sortable="false"
                                                    title="${flgAction}"
                                                    decorator="hc.radar.app.util.NoteActionWrapper"/>

                                </display:table></td>
                            </tr>

                            <tr>
                                <td></td>
                                <td colspan="3">
                                    <div class="error"><form:errors path="noteProductSelect"/></div>
                                </td>
                            </tr>

                            <tr>

                                <td colspan="4" class="alignLeft"><c:if
                                        test="${command.productNotesSize!=0}">


                                    <table class="form-table">
                                        <tr>
                                            <td class="alignRight">
                                                <div class="button-container"><input type="submit"
                                                                                     name="showproductnotebtn" class=""
                                                                                     value="<spring:message code="caseEditForm.showProductNote.selected"/>"
                                                                                     title="<spring:message code="caseEditForm.showProductNote.selected"/>"/>
                                                </div>
                                            </td>


                                            <td class="alignLeft">
                                                <div class="button-container"><input type="submit"
                                                                                     name="blankproductnotebtn"
                                                    " value="<spring:message code="caseEditForm.productNotes.blank"
                                                                             text="caseEditForm.productNotes.blank"/>"
                                                    />

                                                </div>
                                            </td>

                                        </tr>
                                    </table>

                                </c:if> <c:if test="${command.productNotesSize==0}">


                                    <table class="form-table">
                                        <tr>
                                            <td class="alignRight">
                                                <div class="button-container"><input type="submit"
                                                                                     name="showproductnotebtn"
                                                                                     disabled="disabled"
                                                                                     value="<spring:message code="caseEditForm.showProductNote.selected"/>"
                                                                                     title="<spring:message code="caseEditForm.showProductNote.selected"/>"/>

                                                </div>
                                            </td>

                                            <td class="alignLeft">
                                                <div class="button-container"><input type="submit"
                                                                                     name="blankproductnotebtn" "
                                                    disabled="disabled"
                                                    value="<spring:message code="caseEditForm.productNotes.blank"
                                                                           text="caseEditForm.productNotes.blank"/>" />
                                                </div>
                                            </td>
                                        </tr>
                                    </table>

                                </c:if></td>
                            </tr>
                            <tr>
                                <td colspan="4"><form:hidden path="noteProductId"/></td>
                            </tr>

                            <tr>
                                <td class="frm-lbl"><spring:message
                                        code="caseEditForm.productNotes.author"
                                        text="caseEditForm.productNotes.author"/>:
                                </td>
                                <td class="frm-fld">${command.noteProductAuthor}</td>
                                <td class="frm-lbl">&nbsp;</td>
                                <td class="frm-fld">&nbsp;</td>
                            </tr>
                            <tr>
                                <td class="frm-lbl"><spring:message
                                        code="caseEditForm.productNotes.modified"
                                        text="caseEditForm.productNotes.modified"/>:
                                </td>
                                <td class="frm-fld">${command.noteProductModified}</td>
                                <td class="frm-lbl">&nbsp;</td>
                                <td class="frm-fld">&nbsp;</td>
                            </tr>

                            <tr>
                                <td class="frm-lbl"><spring:message
                                        code="caseEditForm.productNotes.content"
                                        text="caseEditForm.productNotes.content"/>:
                                </td>
                                <td class="frm-fld" colspan="3"><form:textarea
                                        path="noteProductContent" cols="80" rows="20" disabled="false"
                                        onkeyup="limitAreaFieldText(this,3800);"/></td>
                            </tr>


                            <tr>
                                <td colspan="4" class="alignLeft">


                                    <table class="form-table">
                                        <tr>
                                            <td class="alignRight">
                                                <div class="button-container"><input type="submit"
                                                                                     name="saveproductnotebtn"
                                                                                     value="<spring:message code="caseEditForm.productNotes.save"  text="caseEditForm.productNotes.save"/>"
                                                                                     style="width: 215px"/></div>
                                            </td>

                                            <td class="alignLeft">
                                                <div class="button-container"><input type="submit"
                                                                                     name="resetproductnotebtn"
                                                                                     value="<spring:message code="caseEditForm.productNotes.reset"  text="caseEditForm.productNotes.reset"/>"
                                                                                     style="width: 215px"/></div>
                                            </td>


                                        </tr>
                                    </table>
                                </td>

                            </tr>


                        </table>
                        <c:if
                                test="command.noteProductText!=null&&command.noteProductText!=''">
                            <form:textarea path="noteProductText" rows="10" cols="100"/>
                        </c:if>
                    </c:when>
                    <c:otherwise>
                        <div><spring:message code="caseEditForm.newCase.productNote"
                                             text="caseEditForm.newCase.productNote"/></div>
                    </c:otherwise>
                </c:choose></div>


                <h2 id="productCategoriesHeader" class="subtab"
                    onmousedown="flipDiv('productCategories','productCategories_arrow','<%=request.getContextPath()%>', '${arrowUp}', '${arrowDown}')">
                    <img id="productCategories_arrow"
                         src="<%=request.getContextPath()%>${arrowUp}" alt=""/>&nbsp;<spring:message
                        code="caseEditForm.product.categories.title"
                        text="caseEditForm.product.categories.title"/></h2>

                <div id="productCategories" class="subtab" style="display: none;">
                    <a name="productCategories"></a> <c:choose>

                    <c:when test="${action != CpirsUIConstants.NEW}">
                        <table class="form-table">
                            <tr>
                                <td class="frm-lbl"><spring:message
                                        code="caseEditForm.product.categories.cat1"
                                        text="caseEditForm.product.categories.cat1"/>:
                                </td>
                                <td class="frm-fld"><form:select path="productCategory1"
                                                                 tabindex="11" cssClass="category-select">
                                    <form:options items="${productCategoryList}"/>
                                </form:select></td>
                                <td><form:input maxlength="6" size="6" path="productCode1"
                                                tabindex="12"/></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td colspan="2">
                                    <div class="error"><form:errors path="productCode1"/></div>
                                </td>
                            </tr>
                            <tr>
                                <td class="frm-lbl"><spring:message
                                        code="caseEditForm.product.categories.cat2"
                                        text="caseEditForm.product.categories.cat2"/>:
                                </td>
                                <td class="frm-fld"><form:select path="productCategory2"
                                                                 tabindex="13" cssClass="category-select">
                                    <form:options items="${productCategoryList}"/>
                                </form:select></td>
                                <td><form:input maxlength="6" size="6" path="productCode2"
                                                tabindex="14"/></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td colspan="2">
                                    <div class="error"><form:errors path="productCode2"/></div>
                                </td>
                            </tr>
                            <tr>
                                <td class="frm-lbl"><spring:message
                                        code="caseEditForm.product.categories.cat3"
                                        text="caseEditForm.product.categories.cat3"/>:
                                </td>
                                <td class="frm-fld"><form:select path="productCategory3"
                                                                 tabindex="15" cssClass="category-select">
                                    <form:options items="${productCategoryList}"/>
                                </form:select></td>
                                <td><form:input maxlength="6" size="6" path="productCode3"
                                                tabindex="16"/></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td colspan="2">
                                    <div class="error"><form:errors path="productCode3"/></div>
                                </td>
                            </tr>
                            <tr>
                                <td class="frm-lbl"><spring:message
                                        code="caseEditForm.product.categories.cat4"
                                        text="caseEditForm.product.categories.cat4"/>:
                                </td>
                                <td class="frm-fld"><form:select path="productCategory4"
                                                                 tabindex="17" cssClass="category-select">
                                    <form:options items="${productCategoryList}"/>
                                </form:select></td>
                                <td><form:input maxlength="6" size="6" path="productCode4"
                                                tabindex="18"/></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td colspan="2">
                                    <div class="error"><form:errors path="productCode4"/></div>
                                </td>
                            </tr>
                            <tr>
                                <td class="frm-lbl"><spring:message
                                        code="caseEditForm.product.categories.cat5"
                                        text="caseEditForm.product.categories.cat5"/>:
                                </td>
                                <td class="frm-fld"><form:select path="productCategory5"
                                                                 tabindex="19" cssClass="category-select">
                                    <form:options items="${productCategoryList}"/>
                                </form:select></td>
                                <td><form:input maxlength="6" size="6" path="productCode5"
                                                tabindex="20"/></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td colspan="2">
                                    <div class="error"><form:errors path="productCode5"/></div>
                                </td>
                            </tr>
                            <tr>
                                <td class="frm-lbl"><spring:message
                                        code="caseEditForm.product.categories.cat6"
                                        text="caseEditForm.product.categories.cat6"/>:
                                </td>
                                <td class="frm-fld"><form:select path="productCategory6"
                                                                 tabindex="21" cssClass="category-select">
                                    <form:options items="${productCategoryList}"/>
                                </form:select></td>
                                <td><form:input maxlength="6" size="6" path="productCode6"
                                                tabindex="22"/></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td colspan="2">
                                    <div class="error"><form:errors path="productCode6"/></div>
                                </td>
                            </tr>
                            <tr>
                                <td class="frm-lbl"><spring:message
                                        code="caseEditForm.product.categories.cat7"
                                        text="caseEditForm.product.categories.cat7"/>:
                                </td>
                                <td class="frm-fld"><form:select path="productCategory7"
                                                                 tabindex="23" cssClass="category-select">
                                    <form:options items="${productCategoryList}"/>
                                </form:select></td>
                                <td><form:input maxlength="6" size="6" path="productCode7"
                                                tabindex="24"/></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td colspan="2">
                                    <div class="error"><form:errors path="productCode7"/></div>
                                </td>
                            </tr>
                            <tr>
                                <td class="frm-lbl"><spring:message
                                        code="caseEditForm.product.categories.cat8"
                                        text="caseEditForm.product.categories.cat8"/>:
                                </td>
                                <td class="frm-fld"><form:select path="productCategory8"
                                                                 tabindex="25" cssClass="category-select">
                                    <form:options items="${productCategoryList}"/>
                                </form:select></td>
                                <td><form:input maxlength="6" size="6" path="productCode8"
                                                tabindex="26"/></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td colspan="2">
                                    <div class="error"><form:errors path="productCode8"/></div>
                                </td>
                            </tr>
                            <tr>
                                <td class="frm-lbl"><spring:message
                                        code="caseEditForm.product.categories.cat9"
                                        text="caseEditForm.product.categories.cat9"/>:
                                </td>
                                <td class="frm-fld"><form:select path="productCategory9"
                                                                 tabindex="27" cssClass="category-select">
                                    <form:options items="${productCategoryList}"/>
                                </form:select></td>
                                <td><form:input maxlength="6" size="6" path="productCode9"
                                                tabindex="28"/></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td colspan="2">
                                    <div class="error"><form:errors path="productCode9"/></div>
                                </td>
                            </tr>
                            <tr>
                                <td class="frm-lbl"><spring:message
                                        code="caseEditForm.product.categories.cat10"
                                        text="caseEditForm.product.categories.cat10"/>:
                                </td>
                                <td class="frm-fld"><form:select path="productCategory10"
                                                                 tabindex="29" cssClass="category-select">
                                    <form:options items="${productCategoryList}"/>
                                </form:select></td>
                                <td><form:input maxlength="6" size="6" path="productCode10"
                                                tabindex="30"/></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td colspan="2">
                                    <div class="error"><form:errors path="productCode10"/></div>
                                </td>
                            </tr>
                        </table>
                    </c:when>
                    <c:otherwise>
                        <div><spring:message
                                code="caseEditForm.newCase.productCategory"
                                text="caseEditForm.newCase.productCategory"/></div>
                    </c:otherwise>
                </c:choose></div>

            </div>
            <h2 id="contactHeader"
                onmousedown="flipDiv('contact','contact_arrow','<%=request.getContextPath()%>', '${arrowUp}', '${arrowDown}')">
                <img
                        id="contact_arrow" src="<%=request.getContextPath()%>${arrowUp}"
                        alt=""/>&nbsp;<spring:message code="caseEditForm.contact.title"
                                                      text="caseEditForm.contact.title"/></h2>

            <div id="contact" class="pane-div" style="display: none;"><c:choose>

                <c:when test="${action != CpirsUIConstants.NEW}">
                    <table class="form-table">
                        <tr>
                            <td colspan="2">
                                <h3><spring:message code="caseEditForm.contact.subtitle"
                                                    text="caseEditForm.contact.subtitle"/></h3>
                            </td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.contact.legalName"
                                    text="caseEditForm.contact.legalName"/>:
                            </td>
                            <td class="frm-fld"><form:input path="contactLegalName"
                                                            tabindex="49" maxlength="1000"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.contact.businessName"
                                    text="caseEditForm.contact.businessName"/>:
                            </td>
                            <td class="frm-fld"><form:input path="contactBusinessName"
                                                            maxlength="1000" tabindex="52"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.contact.context"
                                    text="caseEditForm.contact.context"/>:
                            </td>
                            <td class="frm-fld"><form:select path="contactContext"
                                                             tabindex="50">
                                <form:options items="${contactContextList}"/>
                            </form:select></td>
                        </tr>
                        <tr>
                            <td colspan="2">&nbsp;</td>
                        </tr>


                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.contact.address"
                                    text="caseEditForm.contact.address"/>:
                            </td>
                            <td class="frm-fld"><form:input path="contactAddress"
                                                            maxlength="1000" tabindex="53"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.contact.region"
                                    text="caseEditForm.contact.region"/>:
                            </td>
                            <td class="frm-fld"><form:input path="contactRegion"
                                                            maxlength="1000" tabindex="51"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.contact.city" text="caseEditForm.contact.city"/>:
                            </td>
                            <td class="frm-fld"><form:input path="contactCity"
                                                            maxlength="1000" tabindex="54"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.contact.country"
                                    text="caseEditForm.contact.country"/>:
                            </td>
                            <td class="frm-fld"><form:input path="contactCountry"
                                                            maxlength="1000" tabindex="56"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.contact.postal"
                                    text="caseEditForm.contact.postal"/>:
                            </td>
                            <td class="frm-fld"><form:input path="contactPostalCode"
                                                            maxlength="1000" tabindex="57"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.contact.organizationIdentifier"
                                    text="caseEditForm.contact.organizationIdentifier"/>:
                            </td>
                            <td class="frm-fld"><form:input path="contactOrganizationIdentifier"
                                                            maxlength="1000" tabindex="57"/></td>
                        </tr>
                        <tr>
                            <td colspan="2">&nbsp;</td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.contact.name" text="caseEditForm.contact.name"/>:
                            </td>
                            <td class="frm-fld"><form:input path="contactName"
                                                            maxlength="1000" tabindex="58"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.contact.contactTitle"
                                    text="caseEditForm.contact.contactTitle"/>:
                            </td>
                            <td class="frm-fld"><form:input path="contactTitle"
                                                            maxlength="1000" tabindex="59"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.contact.website"
                                    text="caseEditForm.contact.website"/>:
                            </td>
                            <td class="frm-fld"><form:input path="contactWebSite"
                                                            maxlength="1000" tabindex="60"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.contact.email"
                                    text="caseEditForm.contact.email"/>:
                            </td>
                            <td class="frm-fld"><form:input path="contactEmail"
                                                            maxlength="1000" tabindex="61"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.contact.tel" text="caseEditForm.contact.tel"/>:
                            </td>
                            <td class="frm-fld"><form:input path="contactTelNo"
                                                            maxlength="1000" tabindex="62"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.contact.fax" text="caseEditForm.contact.fax"/>:
                            </td>
                            <td class="frm-fld"><form:input path="contactFaxNo"
                                                            maxlength="1000" tabindex="63"/></td>
                        </tr>

                        <tr>
                            <td></td>
                            <td></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.contact.comment"
                                    text="caseEditForm.contact.comment"/>:
                            </td>
                            <td class="frm-fld" colspan="3"><form:textarea
                                    path="contactComment" tabindex="64" cols="80" rows="20"
                                    onkeyup="limitAreaFieldText(this,3800);"/></td>
                        </tr>
                        <tr>
                            <td colspan="2">
                                <h3><spring:message code="caseEditForm.contact.subtitle.label"
                                                    text="caseEditForm.contact.subtitle.label"/></h3>
                            </td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.product.label.businessName"
                                    text="caseEditForm.product.label.businessName"/>:
                            </td>
                            <td class="frm-fld"><form:input
                                    path="productLabelBusinessName" maxlength="1000" tabindex="38"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.product.label.businessAddress"
                                    text="caseEditForm.product.label.businessAddress"/>:
                            </td>
                            <td class="frm-fld"><form:input
                                    path="productLabelBusinessAddress" maxlength="1000" tabindex="39"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.product.label.businessCity"
                                    text="caseEditForm.product.label.businessCity"/>:
                            </td>
                            <td class="frm-fld"><form:input
                                    path="productLabelBusinessCity" maxlength="1000" tabindex="40"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.product.label.businessProvince"
                                    text="caseEditForm.product.label.businessProvince"/>:
                            </td>
                            <td class="frm-fld"><form:input
                                    path="productLabelBusinessProvince" maxlength="1000" tabindex="41"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.product.label.businessCountry"
                                    text="caseEditForm.product.label.businessCountry"/>:
                            </td>
                            <td class="frm-fld"><form:input
                                    path="productLabelBusinessCountry" maxlength="1000" tabindex="42"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.product.label.businessPostal"
                                    text="caseEditForm.product.label.businessPostal"/>:
                            </td>
                            <td class="frm-fld"><form:input
                                    path="productLabelBusinessPostalCode" maxlength="1000"
                                    tabindex="43"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.product.label.businessWebsite"
                                    text="caseEditForm.product.label.businessWebsite"/>:
                            </td>
                            <td class="frm-fld"><form:input
                                    path="productLabelBusinessWebSite" maxlength="1000" tabindex="44"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.product.label.businessEmail"
                                    text="caseEditForm.product.label.businessEmail"/>:
                            </td>
                            <td class="frm-fld"><form:input
                                    path="productLabelBusinessEmail" maxlength="1000" tabindex="45"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.product.label.businessPhone"
                                    text="caseEditForm.product.label.businessPhone"/>:
                            </td>
                            <td class="frm-fld"><form:input
                                    path="productLabelBusinessTelNo" maxlength="1000" tabindex="46"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message
                                    code="caseEditForm.product.label.businessFax"
                                    text="caseEditForm.product.label.businessFax"/>:
                            </td>
                            <td class="frm-fld"><form:input
                                    path="productLabelBusinessFaxNo" maxlength="1000" tabindex="47"/></td>
                        </tr>

                    </table>
                </c:when>
                <c:otherwise>
                    <div><spring:message code="caseEditForm.newCase.ContactInfo"
                                         text="caseEditForm.newCase.ContactInfo"/></div>
                </c:otherwise>
            </c:choose></div>

            <h2 id="resourcesHeader"
                onmousedown="flipDiv('resources','resources_arrow','<%=request.getContextPath()%>', '${arrowUp}', '${arrowDown}')">
                <img
                        id="resources_arrow" src="<%=request.getContextPath()%>${arrowUp}"
                        alt=""/>&nbsp;<spring:message code="caseViewForm.resources.title"
                                                      text="caseViewForm.resources.title"/></h2>

            <div id="resources" class="pane-div" style="display: none;"><a
                    name="resource"></a> <c:set var="rowSelected"
                                                value="selected-row-color"/> <c:if
                    test="${command.resourceSize > 0}">
                <table class="form-table">
                    <tr>
                        <td class="display-table-container width100"><display:table
                                class="display-table-container width100" requestURI="caseview.htm"
                                name="${command.resources}" sort="external" defaultsort="1"
                                id="resource"
                                decorator="hc.radar.app.util.ResourceTableDecorator">
                            <%@include file="includes/displayTagLanguageSelection.jsp" %>
                            <display:column sortable="false" title="">
                                <form:radiobutton path="resourceSelected"
                                                  value="${resource.index}"/>
                            </display:column>
                            <display:column property="userName" title="${resourceLabel}"></display:column>
                            <display:column property="resourceFunctionId" sortable="false"
                                            title="${function}"
                                            decorator="hc.radar.app.util.CategoryWrapper"/>
                            <display:column property="resourceTaskId" sortable="false"
                                            title="${state}"
                                            decorator="hc.radar.app.util.CategoryWrapper"/>
                            <display:column property="resourceStatusId" sortable="false"
                                            title="${status}"
                                            decorator="hc.radar.app.util.CategoryWrapper"/>
                            <display:column property="rowAction" title="${flgAction}"></display:column>
                        </display:table></td>
                    </tr>
                </table>
            </c:if> <c:if test="${action != CpirsUIConstants.NEW}">
                <div class="error alignCenter"><form:errors
                        path="resourceSelected"/><br/>
                    <br/>
                </div>
                <!-- if there is at lest one resource display all the buttons -->
                <c:if test="${command.resourceSize > 0}">
                    <table class="form-table">
                        <tr>
                            <td class="alignRight">
                                <div class="button-container"><input type="submit"
                                                                     name="editresource"
                                                                     value="<spring:message code="formButton.show"/>"
                                                                     title="<spring:message code="formButton.show"/>"
                                                                     style="width: 215px"/></div>
                            </td>

                            <td class="alignCenter">
                                <div class="button-container"><input type="submit"
                                                                     name="deleteresource"
                                                                     value="<spring:message code="formButton.remove.item"/>"
                                                                     title="<spring:message code="formButton.remove.item"/>"
                                                                     style="width: 215px"/></div>
                            </td>
                            <td class="alignLeft">
                                <div class="button-container"><input type="submit"
                                                                     name="resetresourcesitem" tabindex="14"
                                                                     title="<spring:message code="formButton.reset.item"/>"
                                                                     value="<spring:message code="formButton.reset.item"/>"/>
                                </div>
                            </td>

                        </tr>
                    </table>
                </c:if>
                <!-- if there is no resource only display the create new button -->

                <c:if test="${command.resourceSize == 0}">
                    <table class="form-table">
                        <tr>
                            <td class="alignRight">
                                <div class="button-container"><input type="button"
                                                                     disabled="disabled" name=""
                                                                     value="<spring:message code="formButton.show"/>"
                                                                     title="<spring:message code="formButton.show"/>"
                                                                     style="width: 215px"/></div>
                            </td>

                            <td class="alignCenter">
                                <div class="button-container"><input type="button"
                                                                     disabled="disabled" name=""
                                                                     value="<spring:message code="formButton.remove.item"/>"
                                                                     title="<spring:message code="formButton.remove.item"/>"
                                                                     style="width: 215px"/></div>
                            </td>
                            <td class="alignLeft">
                                <div class="button-container"><input type="button"
                                                                     disabled="disabled" name="" tabindex="14"
                                                                     title="<spring:message code="formButton.reset.resource.item"/>"
                                                                     value="<spring:message code="formButton.reset.resource.item"/>"/>
                                </div>
                            </td>

                        </tr>
                    </table>
                </c:if>
            </c:if>
                <table class="form-table">
                    <c:if test="${action != CpirsUIConstants.NEW}">
                        <tr>
                            <td><form:hidden path="resourceId"/></td>
                        </tr>
                        <tr>
                            <td colspan="2">
                                <div class="form-required-msg"><spring:message
                                        code="label.fields.mandatory"/></div>
                            </td>
                        </tr>
                        <tr>
                            <td class="width65">
                                <table class="form-table">
                                    <tr>
                                        <td class="frm-lbl"><span class="required"/><spring:message
                                                code="caseEditForm.resources.user"
                                                text="caseEditForm.resources.user"/></td>
                                        <td class="frm-fld"><form:select path="userName" tabindex="7">
                                            <option value=""></option>
                                            <form:options items="${activeEditorUserList}"/>
                                        </form:select></td>
                                    </tr>
                                    <tr>
                                        <td></td>
                                        <td>
                                            <div class="error"><form:errors path="userName"/></div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td class="frm-lbl"><span class="required"/><spring:message
                                                code="caseEditForm.resources.function"
                                                text="caseEditForm.resources.function"/></td>
                                        <td class="frm-fld">
                                            <form:select path="resourceFunction" tabindex="7">
                                                <option value=""></option>
                                                <form:options items="${resourceFunctionList}"/>
                                            </form:select>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td></td>
                                        <td>
                                            <div class="error"><form:errors path="resourceFunction"/></div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td class="frm-lbl"><spring:message
                                                code="caseEditForm.resources.activity"
                                                text="caseEditForm.resources.activity"/></td>
                                        <td class="frm-fld"><form:select path="resourceTask"
                                                                         tabindex="7"
                                                                         onchange="javascript:resetStatus()">
                                            <option value=""></option>
                                            <form:options items="${resourceTaskList}"/>
                                        </form:select></td>
                                    </tr>

                                    <tr>
                                        <td class="frm-lbl"><spring:message
                                                code="caseEditForm.resources.status"
                                                text="caseEditForm.resources.status"/></td>
                                        <td class="frm-fld"><form:select path="resourceStatus"
                                                                         tabindex="8">
                                            <form:options items="${caseStatusList}"/>
                                        </form:select> <input type="hidden" name="resourceAction"
                                                              value="${command.resourceAction}"/></td>
                                    </tr>
                                    <tr>

                                        <td colspan="2" class="alignCenter">
                                            <div class="button-container">
                                                <table>
                                                    <tr>
                                                        <td>
                                                            <div><input type="submit" name="addresource" tabindex="65"
                                                                        value="<spring:message code="formButton.add.item"/>"
                                                                        title="<spring:message code="formButton.add.item"/>"/>
                                                            </div>
                                                        </td>
                                                        <td>
                                                            <div><input type="submit" name="resetresource"
                                                                " tabindex="14"
                                                                title="<spring:message
                                                                        code="formButton.reset.resource"/>"
                                                                value="<spring:message
                                                                        code="formButton.reset.resource"/>" />
                                                            </div>
                                                        </td>
                                                    </tr>
                                                </table>
                                            </div>
                                        </td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                    </c:if>
                    <c:if test="${action == CpirsUIConstants.NEW}">
                        <tr>
                            <td><spring:message code='message.resource'/></td>
                        </tr>
                    </c:if>
                </table>
            </div>

            <h2 id="intDocumentHeader"
                onmousedown="flipDiv('intDocuments','intDocuments_arrow','<%=request.getContextPath()%>', '${arrowUp}', '${arrowDown}')">
                <img
                        id="intDocuments_arrow" src="<%=request.getContextPath()%>${arrowUp}"
                        alt=""/>&nbsp;<spring:message
                    code="caseViewForm.internal.document.title"
                    text="caseViewForm.internal.document.title"/></h2>

            <div id="intDocuments" class="pane-div" style="display: none;">

                <table class="form-table">
                    <c:if test="${action != CpirsUIConstants.NEW}">
                        <tr>
                            <td class="display-table-container width100"><display:table
                                    requestURI="caseview.htm" name="command.internalDocuments"
                                    sort="external" defaultsort="1" pagesize="1000" id="intDocument"
                                    partialList="true" size="command.internalDocumentsSize">
                                <%@include file="includes/displayTagLanguageSelection.jsp" %>
                                <c:if test="${command.internalDocumentsSize>=10}">
                                    <display:setProperty name="paging.banner.placement" value="both"/>
                                </c:if>

                                <display:setProperty name="basic.msg.empty_list">
                                    <div class="empty-list"><spring:message
                                            code="help.documentList.empty"/></div>
                                </display:setProperty>
                                <display:setProperty name="paging.banner.item_name">
                                    <spring:message code="item.document"/>
                                </display:setProperty>
                                <display:setProperty name="paging.banner.items_name">
                                    <spring:message code="item.documents"/>
                                </display:setProperty>
                                <c:if test="${command.internalDocumentsSize < 11}">
                                    <display:setProperty name="paging.banner.page.selected">&nbsp;</display:setProperty>
                                </c:if>

                                <display:column property="uploadedDate" sortable="false"
                                                title="${docUploadedDate}"
                                                decorator="hc.radar.app.util.ShortDateWrapper"/>
                                <display:column property="caseDocAuthor" sortable="false"
                                                title="${docAuthor}"
                                                decorator="hc.radar.app.util.ShortTextWrapper"/>
                                <display:column property="caseDocFileType" sortable="false"
                                                title="${docType}"
                                                decorator="hc.radar.app.util.ShortTextWrapper"/>
                                <display:column property="caseDocFileTitle" sortable="false"
                                                title="${docTitle}"
                                                decorator="hc.radar.app.util.ShortTextWrapper"/>
                                <display:column sortable="false" title="${docFilename}">
                                    <a
                                            href="<%=request.getContextPath()%>/CaseSearchDocRetrieval?uuid=${intDocument.caseDocUuid}&filename=${intDocument.caseDocFileName}">${intDocument.caseDocFileName}</a>
                                </display:column>

                            </display:table></td>
                        </tr>
                    </c:if>
                    <c:if test="${action == CpirsUIConstants.NEW}">
                        <tr>
                            <td><spring:message code='message.internal.document'/></td>
                        </tr>
                    </c:if>
                    <c:if test="${action != CpirsUIConstants.NEW}">

                        <tr>
                            <td>
                                <div class="button-container alignCenter"><input type="submit"
                                                                                 name="addDocument"
                                                                                 value="<spring:message code='formButton.add.document'/>"
                                                                                 title="<spring:message code='formButton.add.document'/>"/>
                                </div>
                            </td>

                        </tr>

                    </c:if>
                </table>
            </div>
            <h2 id="extDocumentHeader"
                onmousedown="flipDiv('externalDocuments','externalDocuments_arrow','<%=request.getContextPath()%>', '${arrowUp}', '${arrowDown}')">
                <img
                        id="externalDocuments_arrow"
                        src="<%=request.getContextPath()%>${arrowUp}" alt=""/>&nbsp;<spring:message
                    code="caseViewForm.external.document.title"
                    text="caseViewForm.external.document.title"/></h2>

            <div id="externalDocuments" class="pane-div" style="display: none;">
                <table class="form-table">
                    <c:if test="${action != CpirsUIConstants.NEW}">
                        <tr>
                            <td class="display-table-container width100"><display:table
                                    requestURI="caseview.htm" name="command.externalDocuments"
                                    sort="external" defaultsort="1" pagesize="10" id="incident"
                                    partialList="true" size="command.externalDocumentsSize">
                                <%@include file="includes/displayTagLanguageSelection.jsp" %>
                                <c:if test="${command.externalDocumentsSize>=10}">
                                    <display:setProperty name="paging.banner.placement" value="both"/>
                                </c:if>

                                <display:setProperty name="basic.msg.empty_list">
                                    <div class="empty-list"><spring:message
                                            code="help.submissionList.empty"/></div>
                                </display:setProperty>
                                <display:setProperty name="paging.banner.item_name">
                                    <spring:message code="item.submission"/>
                                </display:setProperty>
                                <display:setProperty name="paging.banner.items_name">
                                    <spring:message code="item.submissions"/>
                                </display:setProperty>
                                <c:if test="${command.externalDocumentsSize < 11}">
                                    <display:setProperty name="paging.banner.page.selected">&nbsp;</display:setProperty>
                                </c:if>

                                <display:column property="orderKey" sortable="false" title=""
                                                class="hidden" headerClass="hidden"/>
                                <display:column property="dateSubmitted" sortable="false"
                                                title="${docUploadedDate}"
                                                decorator="hc.radar.app.util.ShortDateWrapper"/>
                                <display:column property="title" sortable="false"
                                                title="${docTitle}"
                                                decorator="hc.radar.app.util.ShortTextWrapper"/>
                                <display:column sortable="false" title="${docFilename}">
                                    <c:forEach items="${incident.files}" var="file">
                                        <a
                                                href="<%=request.getContextPath()%>/CaseSearchDocRetrieval?uuid=${file.fileUUID}&filename=${file.fileName}">${file.fileName}</a>
                                        <c:if test="${! empty file.fileType}">
                                            &nbsp;(${file.fileType})
                                        </c:if>
                                        <br/>
                                        <br/>
                                    </c:forEach>
                                </display:column>
                            </display:table></td>
                        </tr>
                    </c:if>
                    <c:if test="${action == CpirsUIConstants.NEW}">
                        <tr>
                            <td><spring:message code='message.external.document'/></td>
                        </tr>
                    </c:if>
                </table>
            </div>

            <table class="form-table">
                <tr>
                    <td colspan="2" class="alignCenter">
                        <div class="button-container"><input type="hidden"
                                                             name="${CpirsUIConstants.ACTION}" value="${action}"/>
                            <input
                                    type="hidden" name="${CpirsUIConstants.SEARCH_PARAMS}"
                                    value="${searchParams}"/>
                            <table>
                                <tr>

                                    <td><input type="submit" name="save" tabindex="65"
                                               value="<spring:message code="formButton.case.save"/>"
                                               title="<spring:message code="formButton.case.save"/>"/></td>
                                    <c:choose>
                                        <c:when test="${action != CpirsUIConstants.NEW && command.caseNo!=null}">
                                            <td><input type="button"
                                                       onClick="window.location='caseview.htm?${CpirsUIConstants.ID}=${command.id}&${CpirsUIConstants.ACTION}=${CpirsUIConstants.VIEW}${CpirsUIConstants.CANCEL}';"
                                                       tabindex="66" value="<spring:message code="formButton.cancel"/>"
                                                       title="<spring:message code="formButton.cancel"/>"/></td>
                                        </c:when>
                                        <c:when test="${command.caseNo==null && action != CpirsUIConstants.NEW}">
                                            <td><input type="button" disabled="enabled"
                                                       onClick="window.location='caseview.htm?${CpirsUIConstants.ID}=${command.id}&${CpirsUIConstants.ACTION}=${CpirsUIConstants.VIEW}${CpirsUIConstants.CANCEL}';"
                                                       tabindex="66" value="<spring:message code="formButton.cancel"/>"
                                                       title="<spring:message code="formButton.cancel"/>"/></td>
                                        </c:when>
                                        <c:otherwise>
                                            <td><input type="button" onClick="javascript:history.go(-1)"
                                                       value="<spring:message code="formButton.cancel"/>"
                                                       title="<spring:message code="formButton.cancel"/>"/></td>
                                        </c:otherwise>
                                    </c:choose>
                                </tr>
                            </table>
                        </div>
                    </td>
                </tr>
            </table>

        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>
