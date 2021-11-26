function initialProgressBar() {
	var currentGfgStep, nextGfgStep, previousGfgStep;
	var opacity;
	var current = 1;
	var steps = $(".prgs_steps>li").length;
	var stepsWidth = parseFloat(100 / steps);
	$("ul.prgs_steps>li").each(function(index, element){
		$(element).css("width", stepsWidth + "%");
	});
	$("#pdgform>fieldset.steps").each(function(index,element){
		if(index > 0)
			$(element).css("display", "none");
	});

	function setProgressBar(currentStep) {
		var percent = parseFloat(100 / steps) * current;
		percent = percent.toFixed();
		$(".progress-bar") .css("width", percent + "%");
	}

};
function gotoNext() {
	var lang = $("html").attr("lang");
	var COMPLETED = lang == 'fr'? 'complété' : 'completed'
	var current = -1; 
	$(".prgs_steps>li").each(function(index,element){
		var temp = $(element).attr("aria-current");
		if(temp !== undefined && temp !== false){
			current = index;
		}
	});
//	completeLi = $("ul.prgs_steps>li.complete");
//	activeLi = $("ul.prgs_steps>li.active");
	$($("ul.prgs_steps>li")[current]).removeClass("active");
	$($("ul.prgs_steps>li")[current]).removeAttr("aria-current");
	$($("ul.prgs_steps>li")[current]).addClass("complete");
	var temp = $($("ul.prgs_steps>li")[current]).find("span.sr-only");
	if(temp.length == 0){
		var tempChild = $($("ul.prgs_steps>li")[current]);
		tempChild.html(tempChild.html() + '<span class="sr-only">' + COMPLETED + '</span>');
	} else {
		temp.html('<span class="sr-only">' + COMPLETED + '</span>')
	}
	$($("ul.prgs_steps>li")[current+1]).removeClass("complete");
	$($("ul.prgs_steps>li")[current+1]).addClass("active");
	$($("ul.prgs_steps>li")[current+1]).attr("aria-current","true");
	
	currentGfgStep = $($("fieldset.steps")[current]);
	nextGfgStep = $($("fieldset.steps")[current+1]);

	nextGfgStep.show();
	currentGfgStep.animate({ opacity: 0 }, {
		step: function (now) {
			opacity = 1 - now;

			currentGfgStep.css({
				'display': 'none',
				'position': 'relative'
			});
			nextGfgStep.css({ 'opacity': opacity });
		},
		duration: 500
	});
}
function gotoPrevious(){
	var lang = $("html").attr("lang");
	var NOT_COMPLETED = lang == 'fr'? 'non complété' : 'not completed'
	var current = -1; 
	$(".prgs_steps>li").each(function(index,element){
		var temp = $(element).attr("aria-current");
		if(temp !== undefined && temp !== false){
			current = index;
		}
	});
	$($("ul.prgs_steps>li")[current]).removeClass("active");
	$($("ul.prgs_steps>li")[current]).removeAttr("aria-current");
	var temp = $($("ul.prgs_steps>li")[current]).find("a>span");
	if(temp.length == 0){
		var tempChild = $($("ul.prgs_steps>li")[0]).find("a");
		tempChild.html(tempChild.html() + '<span class="sr-only">' + NOT_COMPLETED +'</span>');
	} else {
		temp.html('<span class="sr-only">' + NOT_COMPLETED +'</span>');
	}

 	$($("ul.prgs_steps>li")[current-1]).removeClass("complete");
	$($("ul.prgs_steps>li")[current-1]).addClass("active");
	$($("ul.prgs_steps>li")[current-1]).attr("aria-current","true");
	var temp = $($("ul.prgs_steps>li")[current-1]).find("a>span");
	if(temp.length == 0){
		var tempChild = $($("ul.prgs_steps>li")[0]).find("a");
		tempChild.html(tempChild.html() + '<span class="sr-only">' + NOT_COMPLETED +'</span>');
	} else {
		temp.html('<span class="sr-only">' + NOT_COMPLETED +'</span>');
	}

 	currentGfgStep = $($("fieldset.steps")[current]);
	previousGfgStep = $($("fieldset.steps")[current-1]);

	previousGfgStep.show();

	currentGfgStep.animate({ opacity: 0 }, {
		step: function (now) {
			opacity = 1 - now;

			currentGfgStep.css({
				'display': 'none',
				'position': 'relative'
			});
			previousGfgStep.css({ 'opacity': opacity });
		},
		duration: 500
	});
}

function validateForm(which){
	var scope = getScope(which);
	var step = scope.$parent['step' + (which + 1)];
	if(step){
		var current = -1; 
		$(".prgs_steps>li").each(function(index,element){
			var temp = $(element).attr("aria-current");
			if(temp !== undefined && temp !== false){
				current = index;
				return;
			}
		});
		$('.wb-frmvld').trigger('wb-init.wb-frmvld');

		if(current != -1 && current !== which){
			//submit current form
			switch(current){
			case 0:
				$('#hcformStep1').submit();
				break;
			case 1:
				$('#hcformStep2').submit();
				break;
			case 2: 
				$('#hcformStep3').submit();
				break;
			case 3: 
				$('#hcformStep4').submit();
				break;
			}
			scope = getScope(current);
			step = scope.$parent['step' + (current + 1)];
			if(step) {
				setTimeout(function(){
					activeProgressIcon(current, which, scope);
					showHideStep(which,current,scope);
				}, 1000);
			}
		}
	}

}

function activeProgressIcon(current, next, scope){
	var lang = $("html").attr("lang");
	var COMPLETED = lang == 'fr'? 'complété' : 'completed'
	var NOT_COMPLETED = lang == 'fr'? 'non complété' : 'not completed'
 		$($("ul.prgs_steps>li")[current]).removeClass("active");
 		$($("ul.prgs_steps>li")[current]).removeAttr("aria-current");
 		$($("ul.prgs_steps>li")[current]).addClass("complete");
 		var temp = $($("ul.prgs_steps>li")[current]).find("a>span");
 		if(temp.length == 0){
 			var tempChild = $($("ul.prgs_steps>li")[0]).find("a");
 			tempChild.html(tempChild.html() + '<span class="sr-only">' + COMPLETED + '</span>');
 		} else {
 			temp.html('<span class="sr-only">' + COMPLETED + '</span>')
 		}
 	 	$($("ul.prgs_steps>li")[next]).removeClass("complete");
 		$($("ul.prgs_steps>li")[next]).addClass("active");
 		$($("ul.prgs_steps>li")[next]).attr("aria-current","true");
 		var temp = $($("ul.prgs_steps>li")[next]).find("a>span");
 		if(temp.length == 0){
 			var tempChild = $($("ul.prgs_steps>li")[0]).find("a");
 			tempChild.html(tempChild.html() + '<span class="sr-only">' + NOT_COMPLETED + '</span>');
 		} else {
 			temp.html('<span class="sr-only">' + NOT_COMPLETED + '</span>')
 		}
}
function activePrgrsBarIcon(active){
	var lang = $("html").attr("lang");
	var COMPLETED = lang == 'fr'? 'complété' : 'completed'
	var NOT_COMPLETED = lang == 'fr'? 'non complété' : 'not completed'
 	$($("ul.prgs_steps>li")[active]).removeClass("complete");
	$($("ul.prgs_steps>li")[active]).addClass("active");
	$($("ul.prgs_steps>li")[active]).attr("aria-current","true");
	var temp = $($("ul.prgs_steps>li")[active]).find("a>span");
	if(temp.length == 0){
		var tempChild = $($("ul.prgs_steps>li")[0]).find("a");
		tempChild.html(tempChild.html() + '<span class="sr-only">' + NOT_COMPLETED + '</span>');
	} else {
		temp.html('<span class="sr-only">' + NOT_COMPLETED + '</span>')
	}
}

function showHideStep(show, hide,scope){
	var lang = $("html").attr("lang");
	var COMPLETED = lang == 'fr'? 'complété' : 'completed'
	var NOT_COMPLETED = lang == 'fr'? 'non complété' : 'not completed'
	var step = scope.$parent['step' + (hide + 1)];
	if(step == undefined){
		step = scope['step' + (hide + 1)];
	}
	
	var stepTrigger = scope.$parent['stepTrigger' + (hide + 1)];
	if(step){
		currentGfgStep = $($("fieldset.steps")[hide]);
		nextGfgStep = $($("fieldset.steps")[show]);
		nextGfgStep.show();
		currentGfgStep.animate({ opacity: 0 }, {
			step: function (now) {
				opacity = 1 - now;

				currentGfgStep.css({
					'display': 'none',
					'position': 'relative'
				});
				nextGfgStep.css({ 'opacity': opacity });
			},
			duration: 500
		});
		if(show > (hide+1)){
	 		$($("ul.prgs_steps>li")[hide+1]).removeClass("active");
	 		$($("ul.prgs_steps>li")[hide+1]).removeAttr("aria-current");
	 		$($("ul.prgs_steps>li")[hide+1]).addClass("complete");
	 		var temp = $($("ul.prgs_steps>li")[current]).find("a>span");
	 		if(temp.length == 0){
	 			var tempChild = $($("ul.prgs_steps>li")[0]).find("a");
	 			tempChild.html(tempChild.html() + '<span class="sr-only">' + COMPLETED + '</span>');
	 		} else {
	 			temp.html('<span class="sr-only">' + COMPLETED + '</span>')
	 		}
			currentGfgStep = $($("fieldset.steps")[hide+1]);
			currentGfgStep.animate({ opacity: 0 }, {
				step: function (now) {
					opacity = 1 - now;

					currentGfgStep.css({
						'display': 'none',
						'position': 'relative'
					});
					nextGfgStep.css({ 'opacity': opacity });
				},
				duration: 100
			});
		}
		scope = getScope(show);
		switch(show){
		case 0: pageTitle = scope.$parent.stepTitle1; break;
		case 1: pageTitle = scope.$parent.stepTitle2; break;
		case 2: pageTitle = scope.$parent.stepTitle3; break;
		case 3: pageTitle = scope.$parent.stepTitle4; break;
		}
		pageTitle += scope.$parent.formTitle;
		$('#wb-cont').html(pageTitle);
		$(document).prop('title', pageTitle);
	}

}
