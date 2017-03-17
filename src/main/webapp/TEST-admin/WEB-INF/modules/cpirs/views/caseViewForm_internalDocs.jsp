<%@ page import="hc.radar.domain.online.users.User"%>
<%@ page import="hc.radar.app.controller.CpirsHelper"%>
<%@ page import="java.util.List"%>
<%@ page import="hc.radar.app.controller.CaseViewInternalDocument"%>

<style type="text/css">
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
	width: 30%;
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
		var $filequeue, $filelist;
		var MAX_FILE_SIZE = 73400320;
		
		$(document).ready(
				function() 
				{
					$filequeue = $(".dropArea .filelist.queue");
					$filelist = $(".dropArea .filelist.complete");
					var caseId = $("input#caseId").val(); 
					
					$(".dropArea .dropped").radardnd(
					{
						action : "<%=request.getContextPath()%>/app/caseedit_doc.htm",
						label: "Drop files here for internal upload",
						postData: {caseId: caseId},
						maxQueue: 10,
						maxSize : MAX_FILE_SIZE
					}).on("start.radardnd", onStart).on("complete.radardnd",
							onComplete).on("fileStart.radardnd", onFileStart)
							.on("fileProgress.radardnd", onFileProgress).on(
									"fileComplete.radardnd", onFileComplete).on(
									"fileError.radardnd", onFileError);

					
				});

		function onStart(e, files) 
		{
			console.log("Start");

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

			if (response.trim() === ""
					|| response.toLowerCase().indexOf("error") > -1)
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
		action: "http://localhost:8082/server/app/caseedit_doc.htm",
		label: "Drop files here for internal upload",
		maxQueue: 2,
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
					
					window.location.reload();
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




<table class="form-table">
	<tr>
		<td class="display-table-container width100"><display:table
				requestURI="caseview.htm" name="caseViewFormBean.internalDocuments"
				pagesize="10000" id="internalDocument" partialList="false"
				sort="list" defaultsort="1" defaultorder="descending"
				decorator="hc.radar.app.util.TableDecoratorDocsInternal">

				<%@include file="includes/displayTagLanguageSelection.jsp"%>
				<display:setProperty name="paging.banner.page.selected">&nbsp;</display:setProperty>

				<display:column property="effectiveDate" sortable="true"
					titleKey="caseViewForm.document.effective.date"
					decorator="hc.radar.app.util.ShortDateWrapper" />

				<display:column property="caseDocFileType" sortable="true"
					titleKey="caseViewForm.document.type"
					decorator="hc.radar.app.util.ShortTextWrapper" />

				<display:column sortable="true" sortProperty="caseDocFileTitle"
					titleKey="caseViewForm.document.title">
					<c:choose>
						<c:when test="${(empty internalDocument.caseDocUuid)}">${internalDocument.caseDocFileTitle}
                        </c:when>
						<c:otherwise>
							<a
								href="<%= request.getContextPath()%>/CaseSearchDocRetrieval?uuid=${internalDocument.caseDocUuid}&filename=${internalDocument.caseDocFileName}">${internalDocument.caseDocFileTitle}</a>
						</c:otherwise>
					</c:choose>
				</display:column>

				<display:column property="caseDocAuthor" sortable="true"
					titleKey="caseViewForm.document.author"
					decorator="hc.radar.app.util.ShortTextWrapper" />

				<display:column sortable="true" 
					titleKey="displayTable.action.title">
					<c:choose>
						<c:when test="${(empty internalDocument.caseDocUuid)}">
							<a
								href="<%= request.getContextPath()%>/app/caseedit_doc.htm?caseId=${caseViewFormBean.id}&infoResourceId=${internalDocument.id}&action=view">
								<spring:message code="formButton.view" text="formButton.view" />
							</a>
						</c:when>
						<c:otherwise>
							<a
								href="<%= request.getContextPath()%>/app/caseedit_doc.htm?caseId=${caseViewFormBean.id}&documentUuid=${internalDocument.caseDocUuid}&action=view">
								<spring:message code="formButton.view" text="formButton.view" />
							</a>
						</c:otherwise>
					</c:choose>
				</display:column>
			</display:table></td>
	</tr>
	<tr>
		<td>
			<div class="button-container alignRight">
				<form
					action="<%=request.getContextPath()%>/app/caseedit_doc.htm"
					method="post">
					<input type="hidden" name="caseId" id="caseId"
						value="${caseViewFormBean.id}">
					<input type="hidden" name="externalDocumentFlag" id="externalDocumentFlag" value="0">
					<c:set var="disableBtn" value=" disabled='disabled'" />
					<c:choose>
						<c:when
							test="${(sessionScope.isAuthorized || isSuperUser) && empty caseEdit_CaseNoteFormBean.locker }">
							<c:set var="disableBtn" value="" />

							<input type="submit" name="useAutofillTemplate"
								style="width: auto; overflow: visible;"
								value="<spring:message code="templateManager.form.button.useAutofillTemplate" text="templateManager.form.button.useAutofillTemplate" />"
								class="active" ${disableBtn} />
					
							<input type="submit" name="add"
								style="width: auto; overflow: visible;"
								value="<spring:message code="formButton.add" text="formButton.add" />"
								class="active" ${disableBtn} />
						</c:when>
						<c:otherwise>
						
							<input type="submit" name="useAutofillTemplate"
								style="width: auto; overflow: visible;"
								value="<spring:message code="templateManager.form.button.useAutofillTemplate" text="templateManager.form.button.useAutofillTemplate" />"
								class="active" ${disableBtn} />
						
							<input type="button" name="add"
								style="width: auto; overflow: visible;"
								value="<spring:message code="formButton.add" text="formButton.add" />"
								class="active" ${disableBtn} />
						</c:otherwise>
					</c:choose>
				</form>
			</div>
		</td>
	</tr>
</table>

