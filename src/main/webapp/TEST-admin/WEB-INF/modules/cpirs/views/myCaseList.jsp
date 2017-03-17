<%  
    request.setAttribute("selectedMenu", CpirsUIConstants.URL_MYCASE);
%>
<%@page import="org.apache.commons.lang.StringUtils" %>
<%@page import="hc.radar.domain.online.lookup.Role" %>
<%@page import="hc.radar.domain.online.users.User" %>  
<%@page import="java.util.List" %>
<%@page import="hc.radar.app.util.MatchedFieldHighlight" %>
 
<% 

    String slocale = RequestContextUtils.getLocale(request).toString();

    request.setAttribute("selectedMenu", "caseSearchQuick.htm");

%>

<%@include file="includes/header.jsp" %>
<script type="text/javascript" src="<%=request.getContextPath() %>/resources/js/jquery.dataTables.min.js"></script>
<script type="text/javascript" src="<%=request.getContextPath() %>/resources/js/errorReturnToLoginPage.js"></script>
<link type="text/css" href="<%=request.getContextPath() %>/resources/radar/css/cpirs.css" rel="stylesheet"/>
<script type="text/javascript">
    function noBack() {
        window.history.forward()
    }
    noBack();
    window.onload = noBack;
    window.onpageshow = function (evt) {
        if (evt.persisted)noBack()
    };
    window.onunload = function () {
        void(0)
    };
</script>

<script type="text/javascript">

    var TABLE_COLUMN_CASE_NO_INDEX          = 0;
    var TABLE_COLUMN_TYPE_INDEX             = 1;
    var TABLE_COLUMN_SUBTYPE_INDEX          = 2;
    var TABLE_COLUMN_SUBJECT_INDEX          = 3;
    var TABLE_COLUMN_BUSINESS_NAME_INDEX    = 4;
    var TABLE_COLUMN_RECEIVED_DATE_INDEX    = 5;
    var TABLE_COLUMN_PRIMARY_OFFICER_INDEX  = 6;
    var TABLE_COLUMN_PRIORITY_INDEX         = 7;
    var TABLE_COLUMN_CASE_ID_INDEX          = 8;

    $(document).ready(function () {

        $("#userIdResultTable").hide();
        $("#groupIdResultTable").hide();
        var dataStoragdataStorage;
        var sProcesssingEn = "a";
        var sProcesssingFr = "ha";
        var sProcessing = "<spring:message code='caseSearchForm.quickSearch.sProcessing' text='caseSearchForm.quickSearch.sProcessing' javaScriptEscape='true' />";
        var sInfo = "<spring:message code='caseSearchForm.quickSearch.sInfo' text='caseSearchForm.quickSearch.sInfo' javaScriptEscape='true' />";
        var noInfo = "<spring:message code='caseSearchForm.quickSearch.noInfo' text='caseSearchForm.quickSearch.noInfo' javaScriptEscape='true' />";
        var firstButton = "<spring:message code='caseSearchForm.quickSearch.firstButton' text='caseSearchForm.quickSearch.firstButton' javaScriptEscape='true' />";
        var lastButton = "<spring:message code='caseSearchForm.quickSearch.lastButton' text='caseSearchForm.quickSearch.lastButton' javaScriptEscape='true' />";
        var nextButton = "<spring:message code='caseSearchForm.quickSearch.nextButton' text='caseSearchForm.quickSearch.nextButton' javaScriptEscape='true' />";
        var previousButton = "<spring:message code='caseSearchForm.quickSearch.previousButton' text='caseSearchForm.quickSearch.previousButton' javaScriptEscape='true' />";
        var searchField = "<spring:message code='caseSearchForm.quickSearch.searchField' text='caseSearchForm.quickSearch.searchField' javaScriptEscape='true' />";
        var emptyTable = "<spring:message code='caseSearchForm.quickSearch.emptyTable' text='caseSearchForm.quickSearch.emptyTable' javaScriptEscape='true' />";
        var lengthDisplay = "<spring:message code='myCase.lengthDisplay' text='myCase.lengthDisplay' javaScriptEscape='true' />";
        var lengthRecords = "<spring:message code='myCase.lengthRecords' text='myCase.lengthRecords' javaScriptEscape='true' />";


        var dateTimeValueRecent;

        var text = $("#quickText").val();

        populateQuickSearchResults(text);

        //Button
        var input = $(":button").click(function () {
            var text = $("#quickText").val();
            populateQuickSearchResults(text);
        });

        function callUserAjax() {
            var servletUrl = '<%= request.getContextPath()%>/MyCaseList?action=userList&language=<%= slocale%>';
            $.ajax({
                url: servletUrl,
                async: true,
                dataType: 'json',
                success: showUserDataTable,
                error: function (xhr, ajaxOptions, thrownError) {
                    formatErrorMessage(xhr);
                }
            });
        }

        function callGroupAjax() {
            var servletUrl = '<%= request.getContextPath()%>/MyCaseList?action=groupList&language=<%= slocale%>';
            $.ajax({
                url: servletUrl,
                async: true,
                dataType: 'json',
                success: showGroupDataTable,
                error: function (xhr, ajaxOptions, thrownError) {
                    formatErrorMessage(xhr);
                }
            });
        }

        function showGroupDataTable(options) {
            var searchValue = "<spring:message code='caseSearchForm.quickSearch.searchValue' text='caseSearchForm.quickSearch.searchValue' javaScriptEscape='true' />";
            var searchTitle = "<spring:message code='caseSearchForm.quickSearch.searchTitle' text='caseSearchForm.quickSearch.searchTitle' javaScriptEscape='true' />";
            var searchName = "<spring:message code='caseSearchForm.quickSearch.searchName' text='caseSearchForm.quickSearch.searchName' javaScriptEscape='true' />";
            var sSearchComplete = "<spring:message code='caseSearchForm.quickSearch.sSearchComplete' text='caseSearchForm.quickSearch.sSearchComplete' javaScriptEscape='true' />";
            var timeStampKeyValue = "col_timeStamp";
            var quickSearchTaBLE = $('#group_table_id').dataTable({

                bJQueryUI: true,
                bAutoWidth: false,
                "bStateSave": false,
                sPaginationType: "full_numbers",
                "fnDrawCallback": function () {
                    $("#groupIdResultTable").show();

                },
                "sDom": '<"wrapper"iptpl>',
                "aoColumnDefs": [{"iDataSort": TABLE_COLUMN_CASE_ID_INDEX, "aTargets": [TABLE_COLUMN_CASE_NO_INDEX]}, 
                                 {"bVisible": false, "aTargets": [TABLE_COLUMN_CASE_ID_INDEX]}],
                "aoColumns": [{
                    "mDataProp": "col_case_id", "fnRender": function (oObj) {
                        var col_case_idValue = oObj.aData.col_case_id;
                        var col_case_noValue = oObj.aData.col_case_no;

                        return "<a href=caseview.htm?id=" + col_case_idValue + ">" + col_case_noValue + "</a>";
                    }

                },
                    {"mDataProp": "col_type"},
                    {"mDataProp": "col_subtype"},
                    {"mDataProp": "col_subject"},
                    {"mDataProp": "col_business_name"},
                    {"mDataProp": "col_received_date"},
                    {"mDataProp": "col_primary_officer"},
                    {"mDataProp": "col_priority"},
                    {"mDataProp": "col_case_no"}
                ],

                "aaData": options,
                "bDeferRender": true,
                "bRetrieve": false,
                "bDestroy": true,
                iDisplayLength: 10,
                "oLanguage": {
                    "sProcessing": sProcessing,
                    "sSearch": searchField,
                    "sInfo": sInfo + " _START_ to _END_  of   _TOTAL_  entries ",
                    "sInfoEmpty": noInfo,
                    "sEmptyTable": emptyTable,
                    "oPaginate": {
                        "sFirst": firstButton,
                        "sPrevious": previousButton,
                        "sNext": nextButton,
                        "sLast": lastButton,
                    },
                    "sLengthMenu": lengthDisplay + " _MENU_ " + lengthRecords
                }
            }).fnSort( [ [ TABLE_COLUMN_CASE_NO_INDEX, "desc" ] ] );

            return quickSearchTaBLE;
        }


        function showUserDataTable(options) {
            var searchValue = "<spring:message code='caseSearchForm.quickSearch.searchValue' text='caseSearchForm.quickSearch.searchValue' javaScriptEscape='true' />";
            var searchTitle = "<spring:message code='caseSearchForm.quickSearch.searchTitle' text='caseSearchForm.quickSearch.searchTitle' javaScriptEscape='true' />";
            var searchName = "<spring:message code='caseSearchForm.quickSearch.searchName' text='caseSearchForm.quickSearch.searchName' javaScriptEscape='true' />";
            var sSearchComplete = "<spring:message code='caseSearchForm.quickSearch.sSearchComplete' text='caseSearchForm.quickSearch.sSearchComplete' javaScriptEscape='true' />";
            var timeStampKeyValue = "col_timeStamp";
            var quickSearchTaBLE = $('#user_table_id').dataTable({

                bJQueryUI: true,
                bAutoWidth: false,
                "bStateSave": false,
                sPaginationType: "full_numbers",
                "fnDrawCallback": function () {
                    $("#userIdResultTable").show();
                    setFocus();
                },
                "sDom": '<"wrapper"iptpl>',
                "aoColumnDefs": [{"iDataSort": TABLE_COLUMN_CASE_ID_INDEX, "aTargets": [TABLE_COLUMN_CASE_NO_INDEX]}, 
                                 {"bVisible": false, "aTargets": [TABLE_COLUMN_CASE_ID_INDEX]}],
                "aoColumns": [{
                    "mDataProp": "col_case_id", "fnRender": function (oObj) {
                        var col_case_idValue = oObj.aData.col_case_id;
                        var col_case_noValue = oObj.aData.col_case_no;

                        return "<a href=caseview.htm?id=" + col_case_idValue + ">" + col_case_noValue + "</a>";
                    }

                },
                    {"mDataProp": "col_type"},
                    {"mDataProp": "col_subtype"},
                    {"mDataProp": "col_subject"},
                    {"mDataProp": "col_business_name"},
                    {"mDataProp": "col_received_date"},
                    {"mDataProp": "col_primary_officer"},
                    {"mDataProp": "col_priority"},
                    {"mDataProp": "col_case_no"}
                ],

                "aaData": options,
                "bDeferRender": true,
                "bRetrieve": false,
                "bDestroy": true,
                iDisplayLength: 10,
                "oLanguage": {
                    "sProcessing": sProcessing,
                    "sSearch": searchField,
                    "sInfo": sInfo + " _START_ to _END_  of   _TOTAL_  entries ",
                    "sInfoEmpty": noInfo,
                    "sEmptyTable": emptyTable,
                    "oPaginate": {
                        "sFirst": firstButton,
                        "sPrevious": previousButton,
                        "sNext": nextButton,
                        "sLast": lastButton,
                    },
                    "sLengthMenu": lengthDisplay + " _MENU_ " + lengthRecords
                }
            }).fnSort( [ [ TABLE_COLUMN_CASE_NO_INDEX, "desc" ] ] );


            return quickSearchTaBLE;
        }

        function populateQuickSearchResults() {
            var selectedValue;
            var searchValue = "<spring:message code='caseSearchForm.quickSearch.searchValue' text='caseSearchForm.quickSearch.searchValue' javaScriptEscape='true' />";
            var searchTitle = "<spring:message code='caseSearchForm.quickSearch.searchTitle' text='caseSearchForm.quickSearch.searchTitle' javaScriptEscape='true' />";
            var searchName = "<spring:message code='caseSearchForm.quickSearch.searchName' text='caseSearchForm.quickSearch.searchName' javaScriptEscape='true' />";
            var dateTimeValue = (new Date()).getTime();
            var sSearchInProgress = "<spring:message code='caseSearchForm.quickSearch.sSearchInProgress' text='caseSearchForm.quickSearch.sSearchInProgress' javaScriptEscape='true' />";
            var sQuickTextlenghError = "<spring:message code='caseSearchForm.quickSearch.sQuickTextlenghError' text='caseSearchForm.quickSearch.sQuickTextlenghError' javaScriptEscape='true' />";
            dateTimeValueRecent = dateTimeValue;

            callUserAjax();
            callGroupAjax();
        }

        function setFocus() {
            var firstLink = $("#user_table_id").find("td:first a");

            if (firstLink.length > 0) {
                firstLink.focus();

            }
            else {
                $("#user_table_id_first").focus();
            }
        }

    });

</script>
<% request.removeAttribute("selectedMenu"); %>

<div id="userTable">
    <h1><spring:message code="myCase.formHeader.directList" text="myCase.formHeader.directList"/></h1>

    <div id="userIdResultTable" style="height:auto">

        <table id="user_table_id">
            <thead>
            <tr>
                <th id=caseNo><spring:message code="myCase.caseNo" text="myCase.caseNo"/></th>
                <th id=caseType><spring:message code="myCase.type" text="myCase.caseSubject"/></th>
                <th id=caseSubType><spring:message code="myCase.subType" text="myCase.caseSubject"/></th>
                <th id=caseSubject><spring:message code="myCase.caseSubject" text="myCase.caseSubject"/></th>
                <th id=contactBusinessName><spring:message code="myCase.contactBusinessName"
                                                           text="myCase.contactBusinessName"/></th>
                <th id=receivedDate><spring:message code="myCase.receivedDate" text="myCase.createdDate"/></th>
                <th id=primaryOfficer><spring:message code="myCase.primaryOfficer" text="myCase.primaryOfficer"/></th>
                <th id=casePriority><spring:message code="myCase.casePriority" text="myCase.casePriority"/></th>
                <th class="quickSearchDataTableCol6"><spring:message code="caseSearchResult.caseNo"
                                                                     text="caseSearchResult.caseNo"/></th>
                <th class="quickSearchDataTableCol6"><spring:message code="caseSearchResult.caseId"
                                                                     text="caseSearchResult.caseId"/></th>
            </tr>
            </thead>
            <tbody>
            </tbody>
        </table>
    </div>
</div>
<br/>

<div id="groupTable">

    <h1><spring:message code="myCase.formHeader.groupList" text="myCase.formHeader.groupList"/></h1>

    <div id="groupIdResultTable" style="height:auto">
        <table id="group_table_id">
            <thead>
            <tr>
                <th id=caseNo><spring:message code="myCase.caseNo" text="myCase.caseNo"/></th>
                <th id=caseType><spring:message code="myCase.type" text="myCase.caseSubject"/></th>
                <th id=caseSubType><spring:message code="myCase.subType" text="myCase.caseSubject"/></th>
                <th id=caseSubject><spring:message code="myCase.caseSubject" text="myCase.caseSubject"/></th>
                <th id=contactBusinessName><spring:message code="myCase.contactBusinessName"
                                                           text="myCase.contactBusinessName"/></th>
                <th id=receivedDate><spring:message code="myCase.receivedDate" text="myCase.createdDate"/></th>
                <th id=primaryOfficer><spring:message code="myCase.primaryOfficer" text="myCase.primaryOfficer"/></th>
                <th id=casePriority><spring:message code="myCase.casePriority" text="myCase.casePriority"/></th>
                <th class="quickSearchDataTableCol6"><spring:message code="caseSearchResult.caseNo"
                                                                     text="caseSearchResult.caseNo"/></th>
                <th class="quickSearchDataTableCol6"><spring:message code="caseSearchResult.caseId"
                                                                     text="caseSearchResult.caseId"/></th>
            </tr>
            </thead>
            <tbody>
            </tbody>
        </table>
    </div>
</div>
<%@include file="includes/footer.jsp" %>
