function initialProgressBar() {
	var currentGfgStep, nextGfgStep, previousGfgStep;
	var opacity;
	var current = 1;
	var steps = $("fieldset.steps").length;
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
	completeLi = $("ul.prgs_steps>li.complete");
	activeLi = $("ul.prgs_steps>li.active");
	$($("ul.prgs_steps>li")[completeLi.length + activeLi.length - 1]).removeClass("active");
	$($("ul.prgs_steps>li")[completeLi.length + activeLi.length - 1]).removeAttr("aria-current");
	$($("ul.prgs_steps>li")[completeLi.length + activeLi.length - 1]).addClass("complete");
	var temp = $($("ul.prgs_steps>li")[completeLi.length + activeLi.length - 1]).find("a>span");
	if(temp.length == 0){
		var tempChild = $($("ul.prgs_steps>li")[completeLi.length + activeLi.length - 1]).find("a");
		tempChild.html(tempChild.html() + '<span class="sr-only">completed</span>');
	} else {
		temp.html('<span class="sr-only">completed</span>')
	}
	$($("ul.prgs_steps>li")[completeLi.length+1]).addClass("active");
	$($("ul.prgs_steps>li")[completeLi.length+1]).attr("aria-current","true");
	
	currentGfgStep = $($("fieldset.steps")[completeLi.length]);
	nextGfgStep = $($("fieldset.steps")[completeLi.length+1]);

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
			return;
		}
	});
	activeProgressIcon(current-1, current);
//	activeLi = $("#progressbar li.active");
//	$($("#progressbar li")[activeLi.length - 1]).removeClass("active");
//	currentGfgStep = $($(".steps")[activeLi.length - 1]);
//	previousGfgStep = $($(".steps")[activeLi.length - 2]);
//
//	previousGfgStep.show();
//
//	currentGfgStep.animate({ opacity: 0 }, {
//		step: function (now) {
//			opacity = 1 - now;
//
//			currentGfgStep.css({
//				'display': 'none',
//				'position': 'relative'
//			});
//			previousGfgStep.css({ 'opacity': opacity });
//		},
//		duration: 500
//	});
}

function validateForm(which){
	var current = -1; 
	$(".prgs_steps>li").each(function(index,element){
		var temp = $(element).attr("aria-current");
		if(temp !== undefined && temp !== false){
			current = index;
			return;
		}
	});
	if(current != -1 && current !== which){
		//submit current form
		switch(current){
		case 0: angular.element(document.getElementById("person")).scope().submitFormStep1();
				break;
		case 1: angular.element(document.getElementById("product_productBrandName")).scope().submitFormStep2();
		break;
		case 2: angular.element(document.getElementById("person")).scope().submitFormStep3();
		break;
		case 3: angular.element(document.getElementById("person")).scope().submitFormStep4();
		break;
		}
		activeProgressIcon(current, which);
		showHideStep(which,current);
	}
}

function activeProgressIcon(current, next){
	completeLi = $("ul.prgs_steps>li.complete");
	activeLi = $("ul.prgs_steps>li.active");
	$("#hcformStep" + (current + 1)).data("validator").settings.submitHandler = function () {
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
 	} 
 		$($("ul.prgs_steps>li")[current]).removeClass("active");
 		$($("ul.prgs_steps>li")[current]).removeAttr("aria-current");
 		var temp = $($("ul.prgs_steps>li")[current]).find("a>span");
 		if(temp.length == 0){
 			var tempChild = $($("ul.prgs_steps>li")[completeLi.length + activeLi.length - 1]).find("a");
 			tempChild.html(tempChild.html() + '<span class="sr-only">not completed</span>');
 		} else {
 			temp.html('<span class="sr-only">not completed</span>')
 		}
 	$($("ul.prgs_steps>li")[next]).removeClass("complete");
	$($("ul.prgs_steps>li")[next]).addClass("active");
	$($("ul.prgs_steps>li")[next]).attr("aria-current","true");
}
function showHideStep(show, hide){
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
