var TOMBSTONE_DATA_URL_SEGMENT = "/app/casetombstone.htm";

case_tombstone_static = function (caseId, contextPath, htmlElementRef) {
	
	var tombstoneUrl = contextPath.concat(TOMBSTONE_DATA_URL_SEGMENT).concat("?id=").concat(caseId);
	showTombstoneDetails(tombstoneUrl, htmlElementRef);
	
};

case_tombstone_toggle = function (caseId, contextPath, htmlElementRef, btnElementRef) {
	
	if(htmlElementRef == null) {
		htmlElementRef = $("#tombstone_data")
	}
	
	if(btnElementRef == null) {
		btnElementRef = $("#tombstone_btn");
	}
	
    $(btnElementRef).click(function () {
        $(htmlElementRef).toggle();
    });
    
    var tombstoneUrl = contextPath.concat(TOMBSTONE_DATA_URL_SEGMENT).concat("?id=").concat(caseId);
    showTombstoneDetails(tombstoneUrl, htmlElementRef);
    
    $(htmlElementRef).toggle();
};

case_tombstone_dynamic = function (caseNo, contextPath, htmlElementRef) {
	
	var tombstoneUrl = contextPath.concat(TOMBSTONE_DATA_URL_SEGMENT).concat("?caseno=").concat(caseNo); 
	showTombstoneDetails(tombstoneUrl, htmlElementRef);
	
}

function showTombstoneDetails(tombstoneUrl, htmlElementRef) {
	
	if(htmlElementRef == null) {
		htmlElementRef = $("#tombstone_data");
	}
	
	tombstoneAjaxCall(tombstoneUrl, htmlElementRef);
	
};

function tombstoneAjaxCall(tombstoneUrl, htmlElementRef) {
	
    $.ajax({
        url: tombstoneUrl,
        cache: false,
        success: function (data) {
            $(htmlElementRef).html(data);
        }
    });
	
}

$(document).ready(function() {
	$(".form-field").click(function(){
		$("option:contains(---Expired---)").css("color", "red");  
		$("option:contains(---Expiré---)").css("color", "red"); 			
	});
	$(".form-table").click(function(){
		$("option:contains(---Expired---)").css("color", "red");  
		$("option:contains(---Expiré---)").css("color", "red"); 			
	});	
});