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
	var temp = $($("ul.prgs_steps>li")[current]).find("a>span");
	if(temp.length == 0){
		var tempChild = $($("ul.prgs_steps>li")[completeLi.length + activeLi.length - 1]).find("a");
		tempChild.html(tempChild.html() + '<span class="sr-only">completed</span>');
	} else {
		temp.html('<span class="sr-only">completed</span>')
	}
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
		tempChild.html(tempChild.html() + '<span class="sr-only">not completed</span>');
	} else {
		temp.html('<span class="sr-only">not completed</span>')
	}

 	$($("ul.prgs_steps>li")[current-1]).removeClass("complete");
	$($("ul.prgs_steps>li")[current-1]).addClass("active");
	$($("ul.prgs_steps>li")[current-1]).attr("aria-current","true");

 	currentGfgStep = $($("fieldset.steps")[current]);
	previousGfgStep = $($("fieldset.steps")[current-1]);;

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
	var current = -1; 
	var scope = null;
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
			scope = getScope('prodigyStep2Ctrl')
			break;
		case 2: 
			$('#hcformStep3').submit();
			break;
		case 3: 
			$('#hcformStep4').submit();
			break;
		}
		scope = getScope(current);
		setTimeout(function(){
			activeProgressIcon(current, which, scope);
			showHideStep(which,current,scope);
		}, 1000);
	}
}

function activeProgressIcon(current, next, scope){
	var step = scope['step' + (current + 1)];
	console.log("step:" + (current+1) + " value: " + step);
	if(step) {
 		$($("ul.prgs_steps>li")[current]).removeClass("active");
 		$($("ul.prgs_steps>li")[current]).removeAttr("aria-current");
 		$($("ul.prgs_steps>li")[current]).addClass("complete");
 		var temp = $($("ul.prgs_steps>li")[current]).find("a>span");
 		if(temp.length == 0){
 			var tempChild = $($("ul.prgs_steps>li")[0]).find("a");
 			tempChild.html(tempChild.html() + '<span class="sr-only">completed</span>');
 		} else {
 			temp.html('<span class="sr-only">completed</span>')
 		}
 	 	$($("ul.prgs_steps>li")[next]).removeClass("complete");
 		$($("ul.prgs_steps>li")[next]).addClass("active");
 		$($("ul.prgs_steps>li")[next]).attr("aria-current","true");
 	} 
}
function showHideStep(show, hide,scope){
	var step = scope['step' + (hide + 1)];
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
	}

}
