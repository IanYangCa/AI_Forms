<%@include file="includes/header.jsp" %>
<%@ page import="hc.radar.app.controller.CaseEdit_CaseMetaFormBean" %>

<%@page import="org.apache.commons.lang.StringUtils" %>
<%@page import="hc.radar.domain.online.lookup.Role" %>
<%@page import="hc.radar.domain.online.users.User" %>
<%@page import="java.util.List" %>
<%@page import="hc.radar.app.util.MatchedFieldHighlight" %>
<%@page import="hc.radar.app.controller.CpirsUIConstants" %>
<%
    String slocale = RequestContextUtils.getLocale(request).toString();
%>

<%--  <script type="text/javascript" src="<%=request.getContextPath() %>/resources/js/jquery-1.10.2.min.js"></script> --%>

<script type="text/javascript">
    function setFocus() {
        setup();
        var closeDateConfirmed = '${caseMetaFormBean.closeDateConfirmedOrCancelled}';
        var closeDateExists = '${caseMetaFormBean.closeDateExists}';
        var caseActivityId = '${caseMetaFormBean.caseActivityId}';
        var closeStateIdconstant =
        <%= CpirsUIConstants.CASE_STATE_CLOSED_ID %>
        if (caseActivityId == closeStateIdconstant) {
            if (closeDateConfirmed == 'false') {
                if (closeDateExists == 'false') {
                    document.getElementById("closedDate").focus();
                }
            }
        }

        var subjDef = document.getElementById("caseSubjectDefinitionId");
        if (subjDef != null) {
            if ($("#caseSubjectDefinitionId").is(":visible") == true) {
                $("#caseSubjectDefinitionId").focus();
            }
            else {
                $("#caseAssignGroupId").focus();
            }
        }
        else {
            $("#caseAssignGroupId").focus();
        }
    }

    function setup() {
        var caseId = $('#id').val();
        var caseTypeIdDropdown = document.getElementById('caseTypeId');
        var caseSubTypeIdDropdown = document.getElementById('caseSubTypeId');
        var caseTypeId = caseTypeIdDropdown.value;
        var defaultTypeValue = ${caseMetaFormBean.caseTypeId};
        var defaultSubTypeValue = '${caseMetaFormBean.caseSubTypeId}';
        if (caseId != null && caseId != '') {
            if (caseTypeId == defaultTypeValue) {

            }
            else {
                caseTypeIdDropdown.value = defaultTypeValue;
                caseSubTypeIdDropdown.value = defaultSubTypeValue;
            }
        }
    }

    $(document).ready(function () {
        $('#confirmButton, #cancelConfirmButton').click(function () {
            enableFields();
        });
        
        var val = $('#caseStatusId').find('option:selected').text();
        //var mySelect = document.getElementById('caseStatusId');
        if (val == 'Complete') {
            
            $('#caseStatusId').prop('disabled', true);
        }
        //else
        	//$('#caseStatusId').removeAttr('disabled');
        // todo Turn this on in R6
//		$('#caseProgrammeId').change(changeProgramId);
        $('#caseProgrammeId').change(programIdChanged);
        $('#caseTypeId').change(function () {
            var programmeId = $('#caseProgrammeId').val();
            var selectedValue = $(this).val();
            var servletUrl = '<%= request.getContextPath()%>/CategoryList?language=<%= slocale%>&parentId=' + selectedValue + '&programId=' + programmeId;

            $.getJSON(servletUrl, function (options) {
                var caseSubTypeId = $('#caseSubTypeId');
                $('>option', caseSubTypeId).remove();
                if (options) {
                    caseSubTypeId.append($('<option/>').text(" "));
                    $.each(options, function (key, value) {
                        caseSubTypeId.append($('<option/>').val(key).text(value));
                    });
                }
                ;
            });
        });

        $('#caseAssignGroupId').change(function () {
            var val = $(this).find('option:selected').text();
            if (val != '') {
                var mySelect = document.getElementById('caseAssignUserId');
                mySelect.options[0].selected = "true";

            }
        });

        $('#caseAssignUserId').change(function () {
            var val = $(this).find('option:selected').text();
            if (val != '') {
                var mySelect = document.getElementById('caseAssignGroupId');
                mySelect.options[0].selected = "true";
            }
        });
        
        $('#caseActivityId').change(function () {
            var val = $(this).find('option:selected').text();
            if (val == 'Complete') {
                var mySelect = document.getElementById('caseStatusId');
                var myStatus = document.getElementById('caseStatusIdOriginal');
                var myStatusSelected = document.getElementById('caseStatusIdSelected');
                //'Complete' list when original is or not 'Complete
                if(myStatus.value == '52366') {
                	mySelect.options[1].selected = "true";
                }
                else {
                	mySelect.options[2].selected = "true";
                }
                
                myStatusSelected.value = '52366';
                
                $('#caseStatusId').prop('disabled', true);
            }
            else
            	$('#caseStatusId').removeAttr('disabled');
            
        });
        
		
    });

    function programIdChanged() {
        var formValidation = "${isValidationActive}";
        if (formValidation != '1') {
            $(function () {
                changeMetaDefaults($('#caseTypeId'), 'caseTypeId', true);
            });//690
            $(function () {
                changeMetaDefaults($('#caseSubTypeId'), 'caseSubTypeId', true);
            });//caseTypeId
            $(function () {
                changeMetaDefaults($('#caseActivityId'), 'caseActivityId', true);
            });//16
            $(function () {
                changeMetaDefaults($('#caseStatusId'), 'caseStatusId', true);
            });//50
            $(function () {
                changeMetaDefaults($('#casePriorityId'), 'casePriorityId', true);
            });//864
            $(function () {
                changeMetaDefaults($('#caseOutcomeId'), 'caseOutcomeId', false);
            });//56
            $(function () {
                changeList($('#caseAssignGroupId'), 1, -1, 'no', true);
            });//1 category_parent_id
            $(function () {
                changeUserList($('#caseAssignUserId'), true);
            });

            if ($('#caseProgrammeId').val() == 1) {
                $('#caseSubjectDefinitionId option:selected').removeAttr("selected");
                $('#caseSubjectDefinitionId option[value="1"]').attr('selected', 'selected');
            }
            else if ($('#caseProgrammeId').val() == 2) {
                $('#caseSubjectDefinitionId option:selected').removeAttr("selected");
                $('#caseSubjectDefinitionId option[value="2"]').attr('selected', 'selected');
            } else if ($('#caseProgrammeId').val() == 3) {
                $('#caseSubjectDefinitionId option:selected').removeAttr("selected");
                $('#caseSubjectDefinitionId option[value="3"]').attr('selected', 'selected');
            } else {
                $('#caseSubjectDefinitionId option:selected').removeAttr("selected");
                $('#caseSubjectDefinitionId option:eq(3)').attr('selected', 'selected');
            }
            ;
        }
        ;
    }
    ;

    function changeMetaDefaults(dropDownX, property, required) {
        var programmeId = $('#caseProgrammeId').val();
        var dropDown = dropDownX.get(0);
        $(dropDown).empty();
        var servletUrl = '<%= request.getContextPath()%>/CaseDefaultsServlet?language=<%= slocale%>&programId=' + programmeId + '&property=' + property;

        $.ajax({
            url: servletUrl,
            async: false,
            dataType: 'json',
            success: function (options) {
                dropDown.length = 0;
                if (required == false) {
                    // if it's not a required field, enter a blank option in the dropdown
                    //     var option = document.createElement("option");
                    //     option.value = null;
                    //     option.text = "";
                    //      dropDown.add(option, null);
                    $.each(options, function (key, value) {
                        var option = document.createElement("option");
                        option.value = key;
                        option.text = value;
                        dropDown.add(option, null);
                    });
                }
            }
        });
    }

    function changeSubjectList(dropDownX, defaultName, defaultValue, optional, isExpired) {
        var programmeId = $('#caseProgrammeId').val();
        var dropDown = dropDownX.get(0);

        var servletUrl = '<%= request.getContextPath()%>/UserDefinedSubjectListServlet?language=<%= slocale%>&isExpired=' + isExpired;

        $.ajax({
            url: servletUrl,
            async: false,
            dataType: 'json',
            success: function (options) {
                dropDown.length = 0;
                if (optional) {

                    if (defaultName != 'no') {
                        var optionDefault = document.createElement("option");
                        optionDefault.value = defaultValue;
                        optionDefault.text = defaultName;
                        dropDown.add(optionDefault, null);
                    }
                    var option = document.createElement("option");
                    option.value = null;
                    option.text = "";
                    dropDown.add(option, null);
                }
                $.each(options, function (key, value) {
                    var option = document.createElement("option");
                    option.value = key;
                    option.text = value;
                    dropDown.add(option, null);
                });
            }
        });
    }

    function changeList(dropDownX, parent, defaultValue, defaultName, optional) {
        var programmeId = $('#caseProgrammeId').val();
        var dropDown = dropDownX.get(0);
        var servletUrl = '<%= request.getContextPath()%>/CategoryList?language=<%= slocale%>&parentId=' + parent + '&defaultValue=' + defaultValue + '&programId=' + programmeId;

        $.ajax({
            url: servletUrl,
            async: false,
            dataType: 'json',
            success: function (options) {
                dropDown.length = 0;
                if (optional) {
                    if (defaultName != 'no') {
                        var optionDefault = document.createElement("option");
                        optionDefault.value = defaultValue;
                        optionDefault.text = defaultName;
                        dropDown.add(optionDefault, null);
                    }
                    var option = document.createElement("option");
                    option.value = null;
                    option.text = "";
                    dropDown.add(option, null);
                }
                $.each(options, function (key, value) {
                    var option = document.createElement("option");
                    option.value = key;
                    option.text = value;
                    dropDown.add(option, null);
                });
            }
        });
    }


    function changeUserList(dropDownX, optional) {
        var programmeId = $('#caseProgrammeId').val();
        var dropDown = dropDownX.get(0);
        var servletUrl = '<%= request.getContextPath()%>/UserList?programId=' + programmeId;
        $.ajax({
            url: servletUrl,
            async: false,
            dataType: 'json',
            success: function (options) {
                dropDown.length = 0;
                if (optional) {
                    var option = document.createElement("option");
                    option.value = null;
                    option.text = "";
                    dropDown.add(option, null);
                }
                $.each(options, function (key, value) {
                    var option = document.createElement("option");
                    option.value = key;
                    option.text = value;
                    if (key == ${loggedInUser.id}) {
                        option.selected = true;
                    }
                    dropDown.add(option, null);
                });

            }
        });
    }

    function disableFields() {
        $('#caseProgrammeId').prop('disabled', true);
        $('#caseSubjectDefinitionId').prop('disabled', true);
        $('#caseTypeId').prop('disabled', true);
        $('#caseSubTypeId').prop('disabled', true);
        $('#caseAssignGroupId').prop('disabled', true);
        $('#caseAssignUserId').prop('disabled', true);
        $('#receivedDate').prop('disabled', true);
        $('#caseActivityId').prop('disabled', true);
        $('#caseStatusId').prop('disabled', true);
        $('#casePriorityId').prop('disabled', true);
        $('#caseOutcomeId').prop('disabled', true);
        $('#assignToMe').prop('disabled', true);
    }

    function enableFields() {
        $('#caseProgrammeId').removeAttr('disabled');
        $('#caseSubjectDefinitionId').removeAttr('disabled');
        $('#caseTypeId').removeAttr('disabled');
        $('#caseSubTypeId').removeAttr('disabled');
        $('#caseAssignGroupId').removeAttr('disabled');
        $('#caseAssignUserId').removeAttr('disabled');
        $('#receivedDate').removeAttr('disabled');
        $('#caseActivityId').removeAttr('disabled');
        $('#caseStatusId').removeAttr('disabled');
        $('#casePriorityId').removeAttr('disabled');
        $('#caseOutcomeId').removeAttr('disabled');
        $('#assignToMe').removeAttr('disabled');
    }
    
    function submitForm() {
        $('#caseStatusId').removeAttr('disabled');
    }



</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>
    <c:set var="closedState">
        <%= CpirsUIConstants.CASE_STATE_CLOSED_ID%>
    </c:set>

    <div id="caseEdit_CaseMetaForm">

        <c:choose>
            <c:when test="${!empty caseMetaFormBean.id}">
                <h1><spring:message code="caseEdit_CaseMetaForm.title.edit"
                                    text="caseEdit_CaseMetaForm.title.edit"/></h1>
            </c:when>
            <c:otherwise>
                <h1><spring:message code="caseEdit_CaseMetaForm.title.add" text="caseEdit_CaseMetaForm.title.add"/></h1>
            </c:otherwise>
        </c:choose>

        <form:form action="${contextPath}/app/caseedit_casemeta.htm"
                   modelAttribute="caseMetaFormBean"
                   name="frm"
                   method="post"
                   onsubmit="submitForm()"
                   >

            <span><spring:message code="general.form.mandatory.field" text="general.form.mandatory.field"/></span>
            </br>
            <span><spring:message code="general.form.date.format" text="general.form.date.format"/></span>
            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <form:input path="id" id="id" type="hidden"/>
            <form:input path="caseNo" id="caseNo" type="hidden"/>
            <form:input path="dispositionActivity" id="dispositionActivity" value="${caseMetaFormBean.dispositionActivity}" type="hidden"/>
            <form:input path="dispositionAction" id="dispositionAction" value="${caseMetaFormBean.dispositionAction}" type="hidden"/>
            <form:input path="dispositionAuthority" id="dispositionAuthority" value="${caseMetaFormBean.dispositionAuthority}" type="hidden"/>
            <form:input path="retentionPeriod" id="retentionPeriod" value="${caseMetaFormBean.retentionPeriod}" type="hidden"/>
            <form:input path="dispositionFunction" id="dispositionFunction" value="${caseMetaFormBean.dispositionFunction}" type="hidden"/>
            <form:input path="caseStatusIdOriginal" id="caseStatusIdOriginal" value="${caseMetaFormBean.caseStatusIdOriginal}" type="hidden"/>
            <form:input path="caseStatusIdSelected" id="caseStatusIdSelected" value="${caseMetaFormBean.caseStatusIdSelected}" type="hidden"/>
             
            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${caseMetaFormBean.prompt }</strong></form:label>
            </p>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseMetaForm.caseNo"
                                                        text="caseEdit_CaseMetaForm.caseNo"/></td>
                    <td class="frm-fld">${caseMetaFormBean.caseNo}</td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.caseSubjectName"
                                                        text="caseViewForm.caseSubjectName"/></td>
                    <td class="frm-fld2"> <span  style="display:block;width:480px;word-wrap:break-word;" >${fn:escapeXml(caseMetaFormBean.subjectName)}</span></td>
                </tr>

                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseMetaForm.caseSubject"
                                        text="caseEdit_CaseMetaForm.caseSubject"/></td>
                    <td class="frm-fld">
                        <c:choose>
                            <c:when test="${(caseMetaFormBean.subjectDefName != null) }">
                                ${caseMetaFormBean.subjectDefName}
                                <form:input path="caseSubjectDefinitionId" id="caseSubjectDefinitionId" type="hidden"/>
                            </c:when>
                            <c:otherwise>
                                <form:select path="caseSubjectDefinitionId">
                                    <form:options items="${caseMetaFormBean.subjectDefinitionMap}"/>
                                </form:select>
                            </c:otherwise>
                        </c:choose>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseMetaForm.primaryOfficer"
                                        text="caseEdit_CaseMetaForm.primaryOfficer"/>
                    </td>
                    <td class="frm-fld">&nbsp;</td>
                </tr>
                <tr>
                    <td class="frm-lbl"><span class="required"> </span>
                        <spring:message code="caseEdit_CaseMetaForm.assignToGroup"
                                        text="caseEdit_CaseMetaForm.assignToGroup"/></td>
                    <td class="frm-fld">
                        <form:select path="caseAssignGroupId" style="width: 30em;"
                                     disabled="${!caseMetaFormBean.leadCase}">
                            <option value=""></option>
                            <form:options items="${caseMetaFormBean.caseAssignGroupMap}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseMetaForm.assignToUser"
                                                        text="caseEdit_CaseMetaForm.assignToUser"/></td>
                    <td class="frm-fld">
                        <form:select path="caseAssignUserId" style="width: 30em;"
                                     disabled="${!caseMetaFormBean.leadCase}">
                            <option value=""></option>
                            <form:options items="${caseMetaFormBean.caseAssignUserMap}"/>
                        </form:select>
                        <%
                            CaseEdit_CaseMetaFormBean caseMetaFormBean = (CaseEdit_CaseMetaFormBean) request.getAttribute("caseMetaFormBean");
                            if (caseMetaFormBean.isLeadCase()) {
                        %>
                        <input class="searchButton" type="submit" name="assignToMe" id="assignToMe"
                               value="<spring:message code="formButton.assignToMe" text="formButton.assignToMe"/>">
                        <%}%>
                        <br/><br/>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl"><span class="required"> </span>
                        <spring:message code="caseEdit_CaseMetaForm.caseType" text="caseEdit_CaseMetaForm.caseType"/>
                    </td>
                    <td class="frm-fld">
                        <form:select path="caseTypeId" id="caseTypeId" style="width: 30em;">
                            <form:options items="${caseMetaFormBean.caseTypeMap}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"><span class="required"> </span>
                        <spring:message code="caseEdit_CaseMetaForm.caseSubType"
                                        text="caseEdit_CaseMetaForm.caseSubType"/>
                    </td>
                    <td class="frm-fld">
                        <form:select path="caseSubTypeId" style="width: 30em;">
                            <form:options items="${caseMetaFormBean.caseSubTypeMap}"/>
                        </form:select>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseMetaForm.caseProgramme"
                                        text="caseEdit_CaseMetaForm.caseProgramme"/></td>
                    <td class="frm-fld">
                        <c:choose>
                            <c:when test="${caseMetaFormBean.editCase}">
                                <form:input path="caseProgrammeId" value="${caseMetaFormBean.caseProgrammeId}"
                                            type="hidden"/>
                                <strong>${caseMetaFormBean.caseProgrammeName} </strong>
                            </c:when>
                            <c:otherwise>
                                <form:select path="caseProgrammeId">
                                    <form:options items="${caseMetaFormBean.caseProgrammeMap}"/>
                                </form:select>
                            </c:otherwise>
                        </c:choose>

                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl"><span class="required"> </span>
                        <spring:message code="caseEdit_CaseMetaForm.casePriority"
                                        text="caseEdit_CaseMetaForm.casePriority"/></td>
                    <td class="frm-fld">
                        <form:select path="casePriorityId">
                            <option value=""></option>
                            <form:options items="${caseMetaFormBean.casePriorityMap}"/>
                        </form:select>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl"><span class="required"> </span>
                        <spring:message code="caseEdit_CaseMetaForm.caseActivity" text="caseEdit_CaseMetaForm.caseActivity"/>
                    </td>
                    <td class="frm-fld">
                        <form:select path="caseActivityId">
                            <option value=""></option>
                            <form:options items="${caseMetaFormBean.caseActivityMap}"/>
                        </form:select>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl"><span class="required"> </span>
                        <spring:message code="caseEdit_CaseMetaForm.caseStatus"
                                        text="caseEdit_CaseMetaForm.caseStatus"/></td>
                    <td class="frm-fld">
                        <form:select path="caseStatusId">
                            <option value=""></option>
                            <form:options items="${caseMetaFormBean.caseStatusMap}"/>
                        </form:select>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseMetaForm.caseOutcome"
                                                        text="caseEdit_CaseMetaForm.caseOutcome"/></td>
                    <td class="frm-fld">
                        <form:select path="caseOutcomeId">
                            <option value=""></option>
                            <form:options items="${caseMetaFormBean.caseOutcomeMap}"/>
                        </form:select>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl"><span class="required"/>
                        <spring:message code="caseViewForm.dateReceived" text="caseViewForm.dateReceived"/></td>
                    <td class="frm-fld"><form:input id="receivedDate" path="receivedDate" maxlength="1000" cssClass="datePickerPlaceholderClass"/></td>
                </tr>

                <sec:authorize ifAnyGranted="<%=CpirsServiceConstants.ROLE_ID_SU%>">
                    <c:if test="${(caseMetaFormBean.caseActivityId == closedState) && (caseMetaFormBean.closeDateExists)}">
                        <tr>
                            <td class="frm-lbl"><span class="required"/>
                                <spring:message code="caseViewForm.dateClosed" text="caseViewForm.dateClosed"/></td>
                            <td class="frm-fld"><form:input id="closedDate" path="closedDate" maxlength="10" cssClass="datePickerPlaceholderClass"/></td>
                        </tr>
                    </c:if>
                </sec:authorize>
            </table>
            <br/>

            <div class="button-container alignCenter">
                <c:choose>
                    <c:when test="${(caseMetaFormBean.closeDateExists == false) && (caseMetaFormBean.caseActivityId == closedState)}">
                        <script type="text/javascript">
                            disableFields();
                        </script>
                        <table width="100%">
                            <tr>
                                <td colspan="2"><span class="caseEditPrompt"><spring:message
                                        code="caseEditForm.dateClosed.prompt"
                                        text="caseEditForm.dateClosed.prompt"/></span></td>
                            </tr>
                            <tr>
                                <td class="frm-lbl"><span class="required"> </span><spring:message
                                        code="caseViewForm.dateClosed" text="caseViewForm.dateClosed"/></td>
                                <td class="frm-fld"><form:input id="closedDate" path="closedDate" maxlength="10" cssClass="datePickerPlaceholderClass"/></td>
                            </tr>
                            <tr>
                                <td colspan="2">
                                    <input type="submit" name="cancelConfirm"
                                           value="<spring:message code="formButton.cancel" text="formButton.cancel"/>"
                                           id="cancelConfirmButton"/>
                                    <input type="submit" name="save"
                                           value="<spring:message code="formButton.confirm" text="formButton.confirm"/>"
                                           id="confirmButton"/>
                                </td>
                            </tr>
                        </table>
                        <br/>
                    </c:when>
                    <c:otherwise>
                        <table width="100%">
                            <tr>
                                <td align="center">
                                    <c:choose>
                                        <c:when test="${!empty caseMetaFormBean.id}">
                                            <span class="caseEditPrompt"><spring:message
                                                    code="caseEdit.form.prompt.edit"
                                                    text="caseEdit.form.prompt.edit"/></span>
                                        </c:when>
                                        <c:otherwise>
                                            <span class="caseEditPrompt"><spring:message
                                                    code="caseEdit.form.prompt.add.case"
                                                    text="caseEdit.form.prompt.add.case"/></span>
                                        </c:otherwise>
                                    </c:choose>

                                    <br/><br/>
                                </td>
                            </tr>
                            <tr>
                                <td align="center">
                                    <input type="submit" name="cancel"
                                           value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                                    <input type="submit" name="save"
                                           value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>
                                </td>
                            </tr>
                            <tr></tr>
                            <tr>
                            
                                <td align="center">
                                 <span class="active" disabled="disabled"
                                                  class="caseEditPrompt"><spring:message
                                                    code="caseEdit.form.prompt.archive"
                                                    text="caseEdit.form.prompt.archive"/> </span>
                                            <br/><br/>
                            
                                 <input type="submit" name="cancel"
                                               value="<spring:message code="formButton.no" text="formButton.no"/>"
                                               class="active" disabled="disabled"/>
                                        <input type="submit" name="archive"
                                               value="<spring:message code="formButton.yes" text="formButton.yes"/>"
                                               class="active" disabled="disabled"/>
                                 </td>
                            </tr>
                            
                             <%-- Begin: Disable Archive Wizard in R8.0.0
                            <tr>
                               <td align="center">
                                    <c:choose>
                                        <c:when test="${(caseMetaFormBean.caseActivityId == closedState) && (caseMetaFormBean.id != null)
			    	 					&& (! empty caseMetaFormBean.closedDate)}">
                                            <span class="caseEditPrompt"><spring:message
                                                    code="caseEdit.form.prompt.archive"
                                                    text="caseEdit.form.prompt.archive"/></span>
                                            <br/><br/>
                                        </c:when>
                                        <c:otherwise>
                                            <span class="active" disabled="disabled"
                                                  class="caseEditPrompt"><spring:message
                                                    code="caseEdit.form.prompt.archive"
                                                    text="caseEdit.form.prompt.archive"/> </span>
                                            <br/><br/>
                                        </c:otherwise>
                                    </c:choose>
                                </td>
                            </tr>
                            <td align="center">
                                <c:choose>
                                    <c:when test="${(caseMetaFormBean.caseActivityId == closedState) && (caseMetaFormBean.id != null)
				    	 					&& (!empty caseMetaFormBean.closedDate)}">
                                        <input type="submit" name="cancel"
                                               value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                                        <input type="submit" name="archive"
                                               value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>
                                    </c:when>
                                    <c:otherwise>
                                        <input type="submit" name="cancel"
                                               value="<spring:message code="formButton.no" text="formButton.no"/>"
                                               class="active" disabled="disabled"/>
                                        <input type="submit" name="archive"
                                               value="<spring:message code="formButton.yes" text="formButton.yes"/>"
                                               class="active" disabled="disabled"/>
                                    </c:otherwise>
                                </c:choose>
                            </td>
                            End: Disable Archive Wizard in R8.0.0--%>
                        </table>
                    </c:otherwise>
                </c:choose>
            </div>
        </form:form>

    </div>
</div>
<%@include file="includes/footer.jsp" %>
