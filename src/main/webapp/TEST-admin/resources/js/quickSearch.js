/**
 *
 */   

$(document).ready(function () {

    $('#caseQuickSearchActiveNotActive').focus();


    function setFocus() {
        var firstLink = $("#table_id").find("td:first a");

        if (firstLink.length > 0) {

            firstLink.focus();
        }
        else {
            $('#caseQuickSearchActiveNotActive').focus();
        }
    }

    $("#searchButton").on("click keydown", function (event) {
        var keyCode = event.keyCode || event.which;
        if (keyCode == 9 && !(keyCode == 9 && event.shiftKey)) {
            $("#table_id_first").focus();
            event.preventDefault();
            event.stopPropagation();
            return false;
        }
        else if (event.shiftKey) {
            if (keyCode == 9) {
                $("#quickText").focus();
                event.preventDefault();
                event.stopPropagation();
                return false;
            }
        }
    });

    $("#quickSearchResultsTable").on("click keydown", "div a:first", function (event) {
        var keyCode = event.keyCode || event.which;
        if (event.shiftKey) {
            if (keyCode == 9) {
                $("#searchButton").focus();
                event.preventDefault();
                event.stopPropagation();
                return false;
            }

        }
    });


    $("#quickSearchResultsTable").hide();


    var dateTimeValueRecent;

    var programmeIdQuick = $('#caseQuickSearchProgrammeId');
    var text = $("#quickText").val();

    populateQuickSearchResults(text);

    //Button
    var input = $(":button").click(function () {
        var text = $("#quickText").val();
        populateQuickSearchResults(text);
    });

    function callAjax(text, isCaseActive, programmeVal, dateTimeValue) {
        var selectedValue;
        var servletMethodName = "QuickSearchList";

        var servletUrl = getContextPath + '/QuickSearchList?language=' + slocale + '&parentId=' + selectedValue + '&value=' + encodeURIComponent(text) + '&isCaseActive=' + isCaseActive + '&programmeVal=' + programmeVal + '&dateTimeValue=' + dateTimeValue + '&fromSearch=' + fromSearch;
        $.ajax({
            url: servletUrl,
            async: true,
            dataType: 'json',
            success: ajaxSucceed,
            error: function (xhr, ajaxOptions, thrownError) {
                formatErrorMessage(xhr);
            }
        });
    }

    function ajaxSucceed(options) {
        var timeStampReturnedAjaxCall;
        $.each(options, function (i, obj) {
            timeStampReturnedAjaxCall = obj.col_timeStamp;
        });
        options.pop();
        return showDataTable(options);

    }

    function showDataTable(options) {
        var quickSearchTaBLE = $('#table_id').dataTable({

            bJQueryUI: true,
            bAutoWidth: false,
            "bStateSave": false,
            sPaginationType: "full_numbers",
            "fnDrawCallback": function () {
                $("#quickSearchResultsTable").show();
                setFocus();
            },
            "aLengthMenu": [[10, 25, 50, 100], [10, 25, 50, 100]],
            "sDom": '<i<"wrapperQuick"pl>t<"wrapperQuick"pl>>',
            "aoColumnDefs": [{"iDataSort": 5, "aTargets": [0]}, {"bVisible": false, "aTargets": [5]}],
            "aoColumns": [{
                "mDataProp": "col_case_id", "fnRender": function (oObj) {
                    var col_case_idValue = oObj.aData.col_case_id;
                    var col_case_noValue = oObj.aData.col_case_no;

                    return "<a href=caseview.htm?id=" + col_case_idValue + "&action=fromSearchQuick>" + col_case_noValue + "</a>";
                }

            },
                {"mDataProp": "col_product_name"},
                {"mDataProp": "col_primary_officer"},
                {"mDataProp": "col_business_name"},
                {"mDataProp": "col_received_date"},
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
                "sInfo": sInfo + " _START_ to _END_  of   _TOTAL_ " + sInfoEnd,
                "sLengthMenu": sLengthMenu + " _MENU_ " + sLengthMenuEnd,
                "sInfoEmpty": noInfo,
                "sEmptyTable": emptyTable,
                "oPaginate": {
                    "sFirst": firstButton,
                    "sPrevious": previousButton,
                    "sNext": nextButton,
                    "sLast": lastButton,
                }
            }
        });

        //Message that will be displayed in text box to indicate to the user that the search is complete

        $('#quickSearchProgressMsg').text(sSearchComplete);
        return quickSearchTaBLE;
    }

    function retrieveRadioButtonIsCaseActiveVal() {
        var isCaseActive = "";
        if ($("#caseQuickSearchActive").is(":checked")) {
            isCaseActive = $("#caseQuickSearchActive").val();
        }
        else if ($("#caseQuickSearchNotActive").is(":checked")) {
            isCaseActive = $("#caseQuickSearchNotActive").val();
        }
        else {
            isCaseActive = $("#caseQuickSearchActiveNotActive").val();
        }
        return isCaseActive;
    }

    function populateQuickSearchResults(text) {
        var selectedValue;
        var dateTimeValue = (new Date()).getTime();
        dateTimeValueRecent = dateTimeValue;
        var isCaseActive = retrieveRadioButtonIsCaseActiveVal();
        var programmeVal = $('#caseQuickSearchProgrammeId').val();

        if (text != "" && text.length <= 2) {
            $('#quickTextlenghError').text(sQuickTextlenghError);
        }
        else {
            //Empties the div tag that contains search criteria lengh validation messages
            $('#quickTextlenghError').text("");

            //Message that will be displayed in the text box to indicate that the search is in progress
            $('#quickSearchProgressMsg').text(sSearchInProgress);

            callAjax(text, isCaseActive, programmeVal, dateTimeValue);
        }
    }

//end of new


});

//end of new section	

