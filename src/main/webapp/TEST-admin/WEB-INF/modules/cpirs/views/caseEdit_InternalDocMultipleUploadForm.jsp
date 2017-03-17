<%@include file="includes/header.jsp"%>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt"%>

<%@ page import="hc.radar.app.util.MatchedFieldHighlight"%>
<link
	href="http://code.jquery.com/ui/1.10.4/themes/ui-lightness/jquery-ui.css"
	rel="stylesheet">

<style type="text/css">
.TFtable {
	width: 98%;
	border: 0;
	margin-top: 0 !important;
	vertical-align: top;
}

.TFtable td {
	padding: 7px;
	border: #F0F8FF 0px solid;
	background: #F0F8FF;
}

.TFtable td.empty {
	padding: 7px;
	width: 30%;
	text-align: right;
	vertical-align: top;
	white-space: nowrap;
	background: #ffffff;
	border: #ffffff 0px solid;
}

.TFtable td.whiteBG {
	background: #ffffff;
}

/* provide some minimal visual accomodation for IE8 and below */
.TFtable tr {
	background: #ffffff;
}

/*  Define the background color for all the ODD background rows  */
.TFtable tr:nth-child(odd) {
	background: #ffffff;
}

/*  Define the background color for all the EVEN background rows  */
.TFtable tr:nth-child(even) {
	background: #ffffff;
}

.hiddenTemplate {
	display: none;
}

.deleteButton {
	margin-left: 0px;
	margin-top: 2px;
}

.addItem {
	border: 1px dotted lightgray
}

.hiddenError {
	display: none;
}

.parentArea {
	display: none;
}

.uploadPanel {
	/* 	width: 70%; */
	border: 1px solid lightgray;
	vertical-align: top;
	background: #F0F8FF;
	margin: 2px;
}

.radardnd {
	overflow: hidden;
}

.radardnd, .radardnd *, .radardnd *:before, .radardnd *:after {
	box-sizing: border-box;
}

.radardnd-dropzone {
	border-radius: 0;
	color: #000000;
	cursor: pointer;
	font-size: 14px;
	margin: 0;
	padding: 25px;
	text-align: center;
	/* 	width: 30%; */
	height: 140px;
	border: 1px solid lightgray;
	margin-top: 0 !important;
	vertical-align: top;
	background: #F0F8FF;
}

.radardnd.dndInProgress .radardnd-dropzone, .no-touch .radardnd:hover .radardnd-dropzone
	{
	background: #eeeeee;
	border-color: #999999;
	color: #333333;
}

.radardnd-input {
	position: absolute;
	left: 100%;
	opacity: 0;
}

.no-opacity .radardnd-input {
	left: -999px;
}
</style>

<script type="text/javascript">
	
	function toggleMedium0(index)
	{
		mySelect = document.getElementById("internalDocList" + index + ".medium");
		mySelect.selectedIndex = 1;
	}
	
	function toggleMedium(index)
	{
		mySelect = document.getElementById("internalDocList" + index + ".medium");

		if (index === 0)
		{
			mySelect.selectedIndex = 1;
		}
		else
		{
			mySelect.selectedIndex = 2;
		}
	}
	
	var tabIndex = 7;
	function validate() 
	{
		//return true;
		
		refreshErrorMsgs();
		var MAX_FILE_SIZE = 70000000;

		var isRequiredFieldErr = 0;
		var isInvalidDate = 0;
		var isPhysicalLocErr = 0;
		var isDigitalFileRequired = 0;
		var isZeroFileSize = 0;
		var isFileTooBig = 0;
		var isHarmTypeFiled = 0;
		var isZipHarmTypeFiled = 0;
		
		$("#files").find("div.row").each(function( index ) 
		{	
			if(index ===0)
			{		
				var title = $("#title0").val();
				if($.trim(title).length===0)
				{
					isRequiredFieldErr = 1; 
					///alert("#title0");
				}
				
				var author = $("#author0").val();
				if($.trim(author).length===0)
				{
					isRequiredFieldErr = 1;
					///alert("#author0");
				}				
				
				var type = $("#internalDocList0\\.type").val();
				if($.trim(type).length===0)
				{
					isRequiredFieldErr = 1;
					///alert("#internalDocList0\\.type");
				}
				
				var effectiveDate = $("#effectiveDate0").val();
				if($.trim(effectiveDate).length===0)
				{
					isRequiredFieldErr = 1; 
					///alert("#effectiveDate0");
				}
				else
				{
					if(!validateDate(effectiveDate)) 
					{
						isInvalidDate = 1;
					}
				}			
				
				var medium = $("#internalDocList0\\.medium").val();

				var location = $("#location0").val();
				if(( medium === "1552" ) && ((!location) || ($.trim(location).length===0)))
				{
					isPhysicalLocErr = 1;
				}
				
				var obj = $("#fileData0")[0];
				var file = obj.files[0];
				
// 				if( medium === "1551" )
// 				{
// 						if(!file){
// 							isDigitalFileRequired = true;
// 						} 
// 				}
				
				if(file)
				{
					var fileSize = file.size;
					if( fileSize > MAX_FILE_SIZE )
					{
						isFileTooBig = 1;
					}
					if(file.size===0)
					{						
						isZeroFileSize = 1;
					}
					
					var ext = file.name.split('.').pop().toLowerCase();
					if ( ext == 'dll' || ext == 'exe' || ext == 'bat' || ext == 'cmd' || ext == 'msi')
					{
						isHarmTypeFiled = 1;
					}
					
					if (ext == 'zip')
					{
						isZipHarmTypeFiled = 1;
					}
				}
			}
			else
			{
				var title = $("#title" + index).val();
				if($.trim(title).length===0)
				{
					isRequiredFieldErr = 1; 
					///alert("#title");
				}
				
				var author = $("#author" + index).val();
				if($.trim(author).length===0)
				{
					isRequiredFieldErr = 1; 
					///alert("#author");
				}				
				
				var type = $("#internalDocList\\[" + index + "\\]\\.type").val();
				if($.trim(type).length===0)
				{
					///isRequiredFieldErr = 1; 
					///alert("#internalDocList\\[" + index + "\\]\\.type");
				}
				
				var effectiveDate = $("#effectiveDate" + index).val();
				if($.trim(effectiveDate).length===0)
				{
					isRequiredFieldErr = 1; 
					///alert("#effectiveDate" + index);
				}
				else
				{
					if(!validateDate(effectiveDate))
					{
						isInvalidDate = 1;
					}
				}	
				var medium = $("#internalDocList\\[" + index + "\\]\\.medium").val();

				var location = $("#location" + index).val();
				if(( medium === "1552" ) && ((!location) || ($.trim(location).length===0)))
				{
					isPhysicalLocErr = 1;	
				}
				
				var obj = $("#fileData" + index)[0];
				var file = obj.files[0];
				
// 				if( medium === "1551" )
// 				{
// 					if(!file){
// 						isDigitalFileRequired = true;
// 					} 
// 				}
			
				if(file) 
				{
					var fileSize = file.size;
					if( fileSize > MAX_FILE_SIZE )
					{
						isFileTooBig = 1;
					}
					if(file.size===0) {						
						isZeroFileSize = 1;
					}
					
					var ext = file.name.split('.').pop().toLowerCase();
					if ( ext == 'dll' || ext == 'exe' || ext == 'bat' || ext == 'cmd' || ext == 'msi')
					{
						isHarmTypeFiled = 1;
					}
					if (ext == 'zip')
					{
						isZipHarmTypeFiled = 1;
					}
				}
			}
		});			
		
		if(isRequiredFieldErr)
		{
			$("#mandatoryFileds").removeClass( "hiddenError" ).addClass( "formError" );
		}
		if(isInvalidDate)
		{
			$("#invalidDateFileds").removeClass( "hiddenError" ).addClass( "formError" );
		}		
		if(isPhysicalLocErr)
		{
			$("#pLocationFileds").removeClass( "hiddenError" ).addClass( "formError" );
		}
		if(isDigitalFileRequired)
		{
			$("#noDigitalFile").removeClass( "hiddenError" ).addClass( "formError" );
		}
		if(isZeroFileSize)
		{
			$("#zeroSizeFile").removeClass( "hiddenError" ).addClass( "formError" );
		}
		if(isFileTooBig)
		{
			$("#overSizeFile").removeClass( "hiddenError" ).addClass( "formError" );
		}		
		if(isHarmTypeFiled)
		{
			$("#harmTypeFileds").removeClass( "hiddenError" ).addClass( "formError" );
		}
		if(isZipHarmTypeFiled)
		{
			$("#zipHarmTypeFileds").removeClass( "hiddenError" ).addClass( "formError" );
		}
		
		if( isRequiredFieldErr || isInvalidDate || isPhysicalLocErr || isDigitalFileRequired || isZeroFileSize || isFileTooBig || isHarmTypeFiled || isZipHarmTypeFiled ) 
		{
			$("#errroMsgs").attr("tabindex",-1).focus();
			return false;
		}
		
		return true;
	}
	function validateDate(dtValue)
	{
	
		var dtRegex = new RegExp(/\b\d{4}[\-]\d{2}[\-]\d{2}\b/);
// 		/^\d{4}-((0\d)|(1[012]))-(([012]\d)|3[01])$/
		return dtRegex.test(dtValue);
	}
	
	function refreshErrorMsgs() {
		$("#mandatoryFileds").removeClass( "formError" ).addClass(  "hiddenError" );

		$("#invalidDateFileds").removeClass( "formError" ).addClass( "hiddenError" );

		$("#pLocationFileds").removeClass( "formError" ).addClass( "hiddenError" );
		
		$("#noDigitalFile").removeClass( "formError" ).addClass( "hiddenError" );

		$("#zeroSizeFile").removeClass( "formError" ).addClass( "hiddenError" );

		$("#overSizeFile").removeClass( "formError" ).addClass( "hiddenError" );

		$("#pLocationFileds").removeClass( "formError" ).addClass( "hiddenError" );

		$("#harmTypeFileds").removeClass( "formError" ).addClass( "hiddenError" );

		$("#zipHarmTypeFileds").removeClass( "formError" ).addClass( "hiddenError" );		
	}

	function setFocus()
	{
		$("#title0").focus();
	}

	$(document).ready(function() 
	{
		var src = "${caseEdit_InternalDocUploadFormBean.caseId}";
		case_tombstone_toggle(src, "${contextPath}");
		
	});

	// When the DOM has loaded, init the form link.
	$(function() 
	{
		// Get the add new upload link.
		var jAddNewUpload = $("#add-file-upload");

		// Hook up the click event.
		jAddNewUpload.attr("href", "javascript:void( 0 )").click(
				function(objEvent)
				{
					AddNewUpload();

					// Prevent the default action.
					objEvent.preventDefault();
					return (false);
				});

	});

	// This adds a new file upload to the form.
	function AddNewUpload()
	{
		// Get a reference to the upload container.
		var jFilesContainer = $("#files");

		// Get the file upload template.
		var jUploadTemplate = $("#element-templates div.row");

		// Duplicate the upload template. This will give us a copy
		// of the templated element, not attached to any DOM.
		var jUpload = jUploadTemplate.clone(true, true);

		// At this point, we have an exact copy. This gives us two
		// problems; on one hand, the values are not correct. On
		// the other hand, some browsers cannot dynamically rename
		// form inputs. To get around the FORM input name issue, we
		// have to strip out the inner HTML and dynamically generate
		// it with the new values.
		var strNewHTML = jUpload.html();

		// Now, we have the HTML as a string. Let's replace the
		// template values with the correct ones. To do this, we need
		// to see how many upload elements we have so far.
		var intNewFileCount = (jFilesContainer.find("div.row").length);

		// Set the proper ID.
		jUpload.attr("id", ("file" + intNewFileCount));
		var titleId = "title" + intNewFileCount;
		
		// Replace the values.
		strNewHTML = strNewHTML.replace(new RegExp("::fileData1::", "i"),
				("internalDocList[" + intNewFileCount + "].fileData"))

		.replace(new RegExp("::fileData2::", "i"),
				("fileData" + intNewFileCount))
				
		.replace(new RegExp("::fileData3::", "i"),
				(intNewFileCount))

		.replace(new RegExp("::author1::", "i"),
				("internalDocList[" + intNewFileCount + "].author"))
				
		.replace(new RegExp("::author2::", "i"), ("author" + intNewFileCount))

		.replace(new RegExp("::location1::", "i"),
				("internalDocList[" + intNewFileCount + "].location"))
		.replace(new RegExp("::location2::", "i"), ("location" + intNewFileCount))	
		
		.replace(new RegExp("::filename1::", "i"),
				("internalDocList[" + intNewFileCount + "].filename"))
		.replace(new RegExp("::filename2::", "i"), ("filename" + intNewFileCount))	
		
		.replace(new RegExp("::effectiveDate1::", "i"),
				("internalDocList[" + intNewFileCount + "].effectiveDate"))

		.replace(new RegExp("::effectiveDate2::", "i"),
				("effectiveDate" + intNewFileCount))

		.replace(new RegExp("::title1::", "i"),
				("internalDocList[" + intNewFileCount + "].title"))

		.replace(new RegExp("::title2::", "i"), titleId)

		.replace(new RegExp("internalDocList[0].type", "i"),
				("internalDocList[" + intNewFileCount + "].type"))

		.replace(new RegExp("internalDocList0.medium", "i"),
				("internalDocList" + intNewFileCount + ".medium"))
				
		.replace(new RegExp("internalDocList[0].medium", "i"),
				("internalDocList[" + intNewFileCount + "].medium"));
		
		

		// Now that we have the new HTML, we can replace the
		// HTML of our new upload element.
		///alert(strNewHTML);

		jUpload.html(strNewHTML);
		var ti= 7*intNewFileCount + 1;
		jUpload.find("#" + titleId).attr("tabindex", ti);
		jUpload.find("#internalDocList\\[" + intNewFileCount + "\\]\\.type").attr("tabindex", ti + 1);
		jUpload.find("#author" + intNewFileCount).attr("tabindex", ti + 2);
		jUpload.find("#effectiveDate" + intNewFileCount).attr("tabindex", ti + 3);
		jUpload.find("#internalDocList\\[" + intNewFileCount + "\\]\\.medium").attr("tabindex", ti + 4);
		jUpload.find("#location" + intNewFileCount).attr("tabindex", ti + 5);
		jUpload.find("#fileData" + intNewFileCount).attr("tabindex", ti + 6);
		
		// At this point, we have a totally intialized file upload
		// node. Let's attach it to the DOM.
		jFilesContainer.append(jUpload);
	}

	$("#remove-file-upload").live("click", function()
	{
		$(this).parents(".uploadPanel").remove();
	});
	
	var $filequeue, $filelist;
	var MAX_FILE_SIZE = 70000000;
	var dndErrorFound = false;
	
	$(document).ready(
			function() 
			{
				$filequeue = $(".dropArea .filelist.queue");
				$filelist = $(".dropArea .filelist.complete");
				var caseId = $("input#caseId").val();
				var externalDocumentFlag = $("input#externalDocumentFlag").val();
				
				$(".dropArea .dropped").radardnd(
				{
					action : "",
					autoUpload: true,
					label: "<%=request.getAttribute("dragAndDropLabel")%>",
					postData: {caseId: caseId, externalDocumentFlag: externalDocumentFlag},
					maxQueue: 100,
					multiple: true,
					maxSize : MAX_FILE_SIZE,
					postKey: "file"
				}).on("start.radardnd", onStart).on("complete.radardnd",
						onComplete).on("fileStart.radardnd", onFileStart)
						.on("fileProgress.radardnd", onFileProgress).on(
								"fileComplete.radardnd", onFileComplete).on(
								"fileError.radardnd", onFileError);

				
			});

	function onStart(e, files) 
	{
		console.log("Start");

		dndErrorFound = false;
		
		var html = '';

		for (var i = 0; i < files.length; i++) {
			html += '<li data-index="' + files[i].index + '"><span class="file">'
					+ files[i].name
					+ '</span><span class="progress">Queued</span></li>';
		}

		$filequeue.append(html);
	}

	function onComplete(e)
	{
		console.log("Complete");
		var caseId=$("#caseId").val();
		
		if ( !dndErrorFound )
		{
			$("#dndform").submit();
		}
	}

	function onFileStart(e, file) 
	{
		console.log("File Start");

		$filequeue.find("li[data-index=" + file.index + "]").find(
				".progress").text("0%");
	}

	function onFileProgress(e, file, percent) 
	{
		console.log("File Progress");

		$filequeue.find("li[data-index=" + file.index + "]").find(
				".progress").text(percent + "%");
	}

	function onFileComplete(e, file, response) 
	{
		console.log("File Complete");

		if (response.toLowerCase().indexOf("error") > -1)
		{
			$filequeue.find("li[data-index=" + file.index + "]").addClass(
					"error").find(".progress").text(response.trim());
		}
		else
		{
			var $target = $filequeue.find("li[data-index=" + file.index
					+ "]");

			$target.find(".file").text(file.name);
			$target.find(".progress").remove();
			$target.appendTo($filelist);
		}
	}

	function onFileError(e, file, error)
	{
		console.log("File Error");
		
		dndErrorFound = true;

		$filequeue.find("li[data-index=" + file.index + "]").addClass(
				"error").find(".progress").text(" --- Error: " + error);
	}
	
	//====
		
		
;(function ($, window) 
{
"use strict";

var supported = (window.File && window.FileReader && window.FileList);

/**
 * @options
 * @param action [string] "Where to submit uploads"
 * @param label [string] <'Drag and drop files or click to select'> 
 * @param maxQueue [int] <2> "Number of files to simultaneously upload"
 * @param maxSize [int] <5242880> "Max file size allowed"
 * @param postData [object] "Extra data to post with upload"
 * @param postKey [string] <'file'> "Key to upload file as"
 */

var options = 
{
	action: "",
	label: "<%=request.getAttribute("dragAndDropLabel")%>",
	maxQueue: 100,
	multiple: true,
	maxSize: 5242880, // 5 mb
	postData: {},
	postKey: "file"
};

/**
 * @events
 * @event start.radardnd ""
 * @event complete.radardnd ""
 * @event fileStart.radardnd ""
 * @event fileProgress.radardnd ""
 * @event fileComplete.radardnd ""
 * @event fileError.radardnd ""
 */

var pub =
{

	/**
	 * @method
	 * @name defaults
	 * @description Sets default plugin options
	 * @param opts [object] <{}> "Options object"
	 * @example $.radardnd("defaults", opts);
	 */
	defaults: function(opts)
	{
		options = $.extend(options, opts || {});

		return (typeof this === 'object') ? $(this) : true;
	}
};

/**
 * @method private
 * @name _init
 * @description Initializes plugin
 * @param opts [object] "Initialization options"
 */
function _init(opts) 
{
	var $items = $(this);

	if (supported)
	{
		// Settings
		opts = $.extend({}, options, opts);

		// Apply to each element
		for (var i = 0, count = $items.length; i < count; i++) 
		{
			_build($items.eq(i), opts);
		}
	}

	return $items;
}

/**
 * @method private
 * @name _build
 * @description Builds each instance
 * @param $nav [jQuery object] "Target jQuery object"
 * @param opts [object] <{}> "Options object"
 */
function _build($radardnd, opts)
{
	opts = $.extend({}, opts, $radardnd.data("radardnd-options"));

	var html = "";

	html += '<div class="radardnd-dropzone">';
	html += opts.label;
	html += '</div>';
	html += '<input class="radardnd-input" type="file"';
	if (opts.maxQueue > 1) {
		html += ' multiple';
	}
	html += '>';

	$radardnd.addClass("radardnd")
			.append(html);

	var data =  $.extend({
		$radardnd: $radardnd,
		$input: $radardnd.find(".radardnd-input"),
		queue: [],
		total: 0,
		uploading: false
	}, opts);

	$radardnd.on("click.radardnd", ".radardnd-dropzone", data, _onClick)
			.on("dragenter.radardnd", data, _onDragEnter)
			.on("dragover.radardnd", data, _onDragOver)
			.on("dragleave.radardnd", data, _onDragOut)
			.on("drop.radardnd", ".radardnd-dropzone", data, _onDrop)
			.data("radardnd", data);

	data.$input.on("change.radardnd", data, _onChange);
}

/**
 * @method private
 * @name _onClick
 * @description Handles click to dropzone
 * @param e [object] "Event data"
 */
function _onClick(e)
{
	e.stopPropagation();
	e.preventDefault();

	var data = e.data;

	data.$input.trigger("click");
}

/**
 * @method private
 * @name _onChange
 * @description Handles change to hidden input
 * @param e [object] "Event data"
 */
function _onChange(e) 
{
	e.stopPropagation();
	e.preventDefault();

	var data = e.data,
		files = data.$input[0].files;

	if (files.length) {
		_handleUpload(data, files);
	}
}

/**
 * @method private
 * @name _onDragEnter
 * @description Handles dragenter to dropzone
 * @param e [object] "Event data"
 */
function _onDragEnter(e) 
{
	e.stopPropagation();
	e.preventDefault();

	var data = e.data;

	data.$radardnd.addClass("dndInProgress");
}

/**
 * @method private
 * @name _onDragOver
 * @description Handles dragover to dropzone
 * @param e [object] "Event data"
 */
function _onDragOver(e) 
{
	e.stopPropagation();
	e.preventDefault();

	var data = e.data;

	data.$radardnd.addClass("dndInProgress");
}

/**
 * @method private
 * @name _onDragOut
 * @description Handles dragout to dropzone
 * @param e [object] "Event data"
 */
function _onDragOut(e)
{
	e.stopPropagation();
	e.preventDefault();

	var data = e.data;

	data.$radardnd.removeClass("dndInProgress");
}

/**
 * @method private
 * @name _onDrop
 * @description Handles drop to dropzone
 * @param e [object] "Event data"
 */
function _onDrop(e)
{
	e.preventDefault();

	var data = e.data,
		files = e.originalEvent.dataTransfer.files;

	data.$radardnd.removeClass("dndInProgress");

	_handleUpload(data, files);
}

/**
 * @method private
 * @name _handleUpload
 * @description Handles new files
 * @param data [object] "Instance data"
 * @param files [object] "File list"
 */
function _handleUpload(data, files) 
{
	var newFiles = [];

	for (var i = 0; i < files.length; i++)
	{
		var file =
		{
			index: data.total++,
			file: files[i],
			name: files[i].name,
			size: files[i].size,
			started: false,
			complete: false,
			error: false,
			transfer: null
		};

		newFiles.push(file);
		data.queue.push(file);
   }

   if (!data.uploading) 
   {
	   $(window).on("beforeunload.radardnd", function()
		{
			return 'You have uploads pending, are you sure you want to leave this page?';
		});

		data.uploading = true;
	}

	data.$radardnd.trigger("start.radardnd", [ newFiles ]);

	_checkQueue(data);
}

/**
 * @method private
 * @name _checkQueue
 * @description Checks and updates file queue
 * @param data [object] "Instance data"
 */
function _checkQueue(data) 
{
	var transfering = 0,
		newQueue = [];

	// remove lingering items from queue
	for (var i in data.queue)
	{
		if (data.queue.hasOwnProperty(i) && !data.queue[i].complete && !data.queue[i].error) 
		{
			newQueue.push(data.queue[i]);
		}
	}

	data.queue = newQueue;

	for (var j in data.queue) 
	{
		if (data.queue.hasOwnProperty(j)) 
		{
			if (!data.queue[j].started) 
			{
				var formData = new FormData();

				formData.append(data.postKey, data.queue[j].file);

				for (var k in data.postData) 
				{
					if (data.postData.hasOwnProperty(k)) 
					{
						formData.append(k, data.postData[k]);
					}
				}

				
				_uploadFile(data, data.queue[j], formData);
			}

			transfering++;

			if (transfering >= data.maxQueue)
			{
				return;
			}
			else
			{
				i++;
			}
		}
	}

	if (transfering === 0)
	{
		$(window).off("beforeunload.radardnd");

		data.uploading = false;

		data.$radardnd.trigger("complete.radardnd");
	}
}

/**
 * @method private
 * @name _uploadFile
 * @description Uploads file
 * @param data [object] "Instance data"
 * @param file [object] "Target file"
 * @param formData [object] "Target form"
 */
function _uploadFile(data, file, formData) 
{
	var ext = file.name.split('.').pop().toLowerCase();
	
	if (file.size >= data.maxSize)
	{
		file.error = true;
		data.$radardnd.trigger("fileError.radardnd", [ file, "File too large, exceeding " + MAX_FILE_SIZE + " bytes" ]);

		_checkQueue(data);
	}
	else if (ext == 'zip' || ext == 'dll' || ext == 'exe' || ext == 'bat' || ext == 'cmd' || ext == 'msi')
	{
		file.error = true;
		data.$radardnd.trigger("fileError.radardnd", [ file, "Invalid file type: " + ext ]);

		_checkQueue(data);
	}
	else
	{
		file.started = true;
		file.transfer = $.ajax({
			url: data.action,
			data: formData,
			type: "PUT",
			contentType:false,
			processData: false,
			cache: false,
			xhr: function() 
			{
				var $xhr = $.ajaxSettings.xhr();

				if ($xhr.upload) 
				{
					$xhr.upload.addEventListener("progress", function(e) 
					{
						var percent = 0,
							position = e.loaded || e.position,
							total = e.total;

						if (e.lengthComputable) 
						{
							percent = Math.ceil(position / total * 100);
						}

						data.$radardnd.trigger("fileProgress.radardnd", [ file, percent ]);
					}, false);
				}

				return $xhr;
			},
			beforeSend: function(e)
			{
				data.$radardnd.trigger("fileStart.radardnd", [ file ]);
			},
			success: function(response, status, jqXHR) 
			{
				file.complete = true;
				data.$radardnd.trigger("fileComplete.radardnd", [ file, response ]);

				_checkQueue(data);
			},
			error: function(jqXHR, status, error) 
			{
				file.error = true;
				data.$radardnd.trigger("fileError.radardnd", [ file, error ]);

				_checkQueue(data);
			}
		});
	}
}

$.fn.radardnd = function(method) 
{
	if (pub[method]) 
	{
		return pub[method].apply(this, Array.prototype.slice.call(arguments, 1));
	}
	else if (typeof method === 'object' || !method) 
	{
		return _init.apply(this, arguments);
	}
	
	return this;
};

$.radardnd = function(method) 
{
	if (method === "defaults") 
	{
		pub.defaults.apply(this, Array.prototype.slice.call(arguments, 1));
	}
};
})(jQuery, window);	
</script>

<div class="content">

	<c:set var="contextPath">
		<%=request.getContextPath()%>
	</c:set>

	<div id="caseEdit_InternalDocUploadForm">
		<h1>
			<spring:message code="caseDocUpload.formHeader.upload"
				text="caseDocUpload.formHeader.upload" />
		</h1>
		<%-- 		<form:form action="${contextPath}/app/caseedit_doc.htm" --%>
		<%-- 			modelAttribute="caseEdit_InternalDocUploadFormBean" name="frm" --%>
		<%-- 			method="post" enctype="multipart/form-data" --%>
		<%-- 			commandName="caseEdit_InternalDocUploadFormBean" --%>
		<%-- 			onsubmit="return validate();"> --%>

		<span><spring:message code="general.form.mandatory.field"
				text="general.form.mandatory.field" /></span> <br /> <span><spring:message
				code="general.form.date.format" text="general.form.date.format" /></span>
		<br /> <span><spring:message
				code="caseDocUpload.form.upload.maxFileSize"
				text="caseDocUpload.form.upload.maxFileSize" /></span> <br />
		<div id=errroMsgs>
			<span id="mandatoryFileds" class="hiddenError"><spring:message
					code="caseDocUpload.form.error.required"
					text="caseDocUpload.form.error.required" /></span> <span
				id="invalidDateFileds" class="hiddenError"><spring:message
					code="caseEdit.form.error.invalidDate"
					text="caseEdit.form.error.invalidDate" /></span> <span id="noDigitalFile"
				class="hiddenError"><spring:message
					code="caseDocUpload.form.error.digitalFile.required"
					text="caseDocUpload.form.error.digitalFile.required" /></span> <span
				id="pLocationFileds" class="hiddenError"><spring:message
					code="caseDocUpload.form.error.physicalLocation.empty"
					text="caseDocUpload.form.error.physicalLocation.empty" /></span> <span
				id="harmTypeFileds" class="hiddenError"><spring:message
					code="caseDocUpload.form.error.harmType"
					text="caseDocUpload.form.error.harmType" /></span> <span
				id="zipHarmTypeFileds" class="hiddenError"><spring:message
					code="caseDocUpload.form.error.zipHarmType"
					text="caseDocUpload.form.error.zipHarmType" /></span> <span
				id="zeroSizeFile" class="hiddenError"><spring:message
					code="caseDocUpload.form.error.zeroSize"
					text="caseDocUpload.form.error.zeroSize" /></span> <span
				id="overSizeFile" class="hiddenError"><spring:message
					code="caseDocUpload.form.error.fileTooBig"
					text="caseDocUpload.form.error.fileTooBig" /></span>
		</div>
		<br />
		

		<table class="form-table" border="0">
			<tr>
				<td class="frm-lbl"><spring:message
						code="caseSearchForm.caseNo" text="caseSearchForm.caseNo" /></td>
				<td class="frm-fld"><strong>${caseEdit_InternalDocUploadFormBean.caseNo}</strong>
					<span class="button-container"> <input type="button"
						value='<spring:message code="formButton.detail" text="formButton.detail"/>'
						id="tombstone_btn" />
				</span></td>
			</tr>
			<tr>
				<td class="frm-lbl"></td>
				<td class="frm-fld"><div id="tombstone_data"></div></td>
			</tr>

			<tr>
				<td class="frm-lbl"><span class="required"><spring:message
							code="caseDocUpload.form.document"
							text="caseDocUpload.form.document" /></span></td>
				<td class="frm-fld"></td>
			</tr>
			<tr>
				<td class="frm-lbl">
					<div class="dropArea">
						<form action="${contextPath}/app/caseedit_doc.htm"
							class="dropAreForm" method="post" enctype="multipart/form-data">
							<div class="dropped"></div>

							<div class="filelists">
								<ol class="filelist complete">
								</ol>
								<ol class="filelist queue">
								</ol>
							</div>

						</form>
					</div>
				</td>
				<td class="frm-fld"><form:form
						action="${contextPath}/app/caseedit_doc.htm"
						modelAttribute="internalDocFormListContainer" name="frm"
						method="post" enctype="multipart/form-data"
						commandName="internalDocFormListContainer">

						<form:input path="caseId" id="caseId" type="hidden" />
						<form:input path="externalDocumentFlag" id="externalDocumentFlag"
							type="hidden" />
						<table class="TFtable" id="uploadTable" border="0">
							<tbody>
								<tr>
									<td class="whiteBG">
										<div id="files">

											<c:forEach var="doc"
												items="${internalDocFormListContainer.internalDocList}"
												varStatus="i" begin="0">
												<div id="file1" class="row">
													<form:input
														path="internalDocList[${i.index}].externalDocumentFlag"
														id="externalDocumentFlag${i.index}" type="hidden" />
													<div class="uploadPanel">
														<table class="form-table">
															<tr>
																<td class="frm-lbl"><span class="required"></span>
																	<spring:message code="caseDocUpload.form.title"
																		text="caseDocUpload.form.title" /></td>
																<td class="frm-fld"><form:input
																		path="internalDocList[${i.index}].title"
																		id="title${i.index}" type="text" size="45"
																		maxlength="255" tabindex="1" /></td>
															</tr>
															<tr>
																<td class="frm-lbl"><span class="required"></span>
																	<spring:message code="caseDocUpload.form.type"
																		text="caseDocUpload.form.type" /></td>
																<td class="frm-fld"><form:select
																		path="internalDocList[${i.index}].type" tabindex="2"
																		style="width: 30em;">
																		<option value=""></option>
																		<form:options items="${caseDocType}" />
																	</form:select></td>
															</tr>
															<tr>
																<td class="frm-lbl"><span class="required"></span>
																	<spring:message code="caseDocUpload.form.authority"
																		text="caseDocUpload.form.authority" /></td>
																<td class="frm-fld"><form:input
																		path="internalDocList[${i.index}].author"
																		id="author${i.index}" type="text" size="45"
																		maxlength="128" tabindex="3" /></td>
															</tr>
															<tr>
																<td class="frm-lbl"><span class="required"><spring:message
																			code="caseDocUpload.form.effectiveDate"
																			text="caseDocUpload.form.effectiveDate" /></span></td>
																<td class="frm-fld"><form:input
																		path="internalDocList[${i.index}].effectiveDate"
																		id="effectiveDate${i.index}" type="text"
																		cssClass="datePickerPlaceholderClass" tabindex="4" /></td>
															</tr>
															<tr>
																<td class="frm-lbl"><spring:message
																		code="caseDocUpload.form.medium"
																		text="caseDocUpload.form.medium" /></td>
																<td class="frm-fld"><form:select
																		path="internalDocList[${i.index}].medium" tabindex="5"
																		style="width: 30em;">
																		<form:options items="${infoResourceMedium}" />
																	</form:select></td>
															</tr>
															<tr>
																<td class="frm-lbl"><spring:message
																		code="caseDocUpload.form.location"
																		text="caseDocUpload.form.location" /></td>
																<td class="frm-fld"><form:input
																		path="internalDocList[${i.index}].location"
																		id="location${i.index}" type="text" size="70"
																		maxlength="1400" tabindex="6" /></td>
															</tr>

															<tr>
																<td class="frm-lbl"><spring:message
																		code="caseDocUpload.form.fileName"
																		text="caseDocUpload.form.fileName" /></td>
																<td class="frm-fld"><form:input
																		path="internalDocList[${i.index}].filename"
																		id="filename${i.index}" type="text" size="70"
																		maxlength="1400" disabled="true" class='active'
																		tabindex="6" /></td>
															</tr>

															<tr>
																<td class="frm-lbl"><spring:message
																		code="caseDocUpload.form.fileName"
																		text="caseDocUpload.form.fileName" /></td>
																<td class="frm-fld"><form:input type="file"
																		path="internalDocList[${i.index}].fileData"
																		id="fileData${i.index}" tabindex="7"
																		onchange="toggleMedium0(${i.index})" /></td>
															</tr>

															<tr>
																<td class="frm-lbl">
																	<div class="button-container alignLeft">
																		<c:choose>
																			<c:when test="${i.index == 0}">
																				<a class="active" disabled='disabled' class='active'><spring:message
																						code="caseInternalDoc.form.remove"
																						text="caseInternalDoc.form.remove" /></a>
																			</c:when>
																			<c:otherwise>
																				<a class="active" id="remove-file-upload"><spring:message
																						code="caseInternalDoc.form.remove"
																						text="caseInternalDoc.form.remove" /></a>
																			</c:otherwise>
																		</c:choose>
																	</div>
																</td>
																<td class="frm-fld"></td>
															</tr>

														</table>

													</div>

												</div>
											</c:forEach>
										</div>

										<div id="element-templates" class="hiddenTemplate">
											&nbsp;
											<div id="::FIELDa1::" class="row">
												<div class="uploadPanel">
													<table class="form-table">
														<tr>
															<td class="frm-lbl"><span class="required"></span> <spring:message
																	code="caseDocUpload.form.title"
																	text="caseDocUpload.form.title" /></td>
															<td class="frm-fld"><input name="::title1::"
																id="::title2::" type="text" size="45" maxlength="255"
																value="" /> <%-- 																value="${internalDocFormListContainer.internalDocList[0].title}" /> --%>
															</td>
														</tr>
														<tr>
															<td class="frm-lbl"><span class="required"></span> <spring:message
																	code="caseDocUpload.form.type"
																	text="caseDocUpload.form.type" /></td>
															<td class="frm-fld"><form:select
																	path="internalDocList[0].type" style="width: 30em;">
																	<option value="0"></option>
																	<form:options items="${caseDocType}" />
																</form:select></td>
														</tr>
														<tr>

															<td class="frm-lbl"><span class="required"></span> <spring:message
																	code="caseDocUpload.form.authority"
																	text="caseDocUpload.form.authority" /></td>
															<td class="frm-fld"><input name="::author1::"
																id="::author2::" type="text" size="45"
																value="${internalDocFormListContainer.internalDocList[0].author}" />
																<%-- 																value="${internalDocFormListContainer.internalDocList[0].author}" /> --%>
															</td>
														</tr>
														<tr>
															<td class="frm-lbl"><span class="required"><spring:message
																		code="caseDocUpload.form.effectiveDate"
																		text="caseDocUpload.form.effectiveDate" /></span></td>
															<td class="frm-fld"><input id="::effectiveDate2::"
																type="text"
																class="datePickerPlaceholderClass hasDatepicker"
																name="::effectiveDate1::"
																value="${internalDocFormListContainer.internalDocList[0].effectiveDate}" />
															</td>
														</tr>
														<tr>
															<td class="frm-lbl"><spring:message
																	code="caseDocUpload.form.medium"
																	text="caseDocUpload.form.medium" /></td>
															<td class="frm-fld"><form:select
																	path="internalDocList[0].medium" style="width: 30em;">
																	<option value="1551"></option>
																	<form:options items="${infoResourceMedium}" />
																</form:select></td>
														</tr>
														<tr>
															<td class="frm-lbl"><spring:message
																	code="caseDocUpload.form.location"
																	text="caseDocUpload.form.location" /></td>
															<td class="frm-fld"><input name="::location1::"
																id="::location2::" type="text" size="70"
																maxlength="1400" value="" /> <%-- 																value="${internalDocFormListContainer.internalDocList[0].location}" /> --%>
															</td>
														</tr>

														<tr>
															<td class="frm-lbl"><spring:message
																	code="caseDocUpload.form.fileName"
																	text="caseDocUpload.form.fileName" /></td>
															<td class="frm-fld"><input name="::filename1::"
																id="::filename2::" type="text" size="70"
																maxlength="1400" value="" disabled='disabled'
																class='active' /> <%-- 																value="${internalDocFormListContainer.internalDocList[0].filename}" disabled='disabled' class='active'/> --%>
															</td>
														</tr>

														<tr>
															<td class="frm-lbl">File:</td>
															<td class="frm-fld"><input type="file"
																name="::fileData1::" id="::fileData2::"
																onchange="toggleMedium(::fileData3::)" /></td>
														</tr>

														<tr>
															<td class="frm-lbl">
																<div class="button-container alignLeft">
																	<a class="active" id="remove-file-upload"><spring:message
																			code="caseInternalDoc.form.remove"
																			text="caseInternalDoc.form.remove" /></a>
																</div>
															</td>
															<td class="frm-fld"></td>
														</tr>

													</table>

												</div>

											</div>
										</div>

									</td>
								</tr>
							</tbody>

							<tfoot>
								<tr>
									<td class="whiteBG">
										<div class="button-container alignLeft">
											<a class="active" id="add-file-upload"><spring:message
													code="caseDocUpload.form.addFile"
													text="caseDocUpload.form.addFile" /></a>
										</div>
									</td>
								</tr>
							</tfoot>

						</table>


						<br />
						<div class="button-container alignLeft">
							<table>
								<tr>
									<td align="alignLeft"><span class="caseEditPrompt"><spring:message
												code="caseInternalDocUpload.form.prompt.upload"
												text="caseInternalDocUpload.form.prompt.upload" /></span> <br />
										<br /></td>
								</tr>
								<tr>
									<td><input type="submit" name="cancel"
										value='<spring:message code="caseDocUpload.form.cancel" text="caseDocUpload.form.cancel"/>' />
										<input type="submit" name="uploadMulti"
										onClick="return validate();"
										value='<spring:message code="caseDocUpload.form.upload" text="caseDocUpload.form.upload"/>' />

									</td>
								</tr>
							</table>
						</div>

					</form:form></td>
			</tr>

			<tr>

				<td><form:form id="dndform" name="dndform" method="post"
						action="${contextPath}/app/caseedit_doc.htm?dndLoad=0"
						modelAttribute="internalDocFormListContainer"
						enctype="multipart/form-data"
						commandName="internalDocFormListContainer">
					</form:form></td>
			</tr>

		</table>

	</div>
</div>



<%@include file="includes/footer.jsp"%>
