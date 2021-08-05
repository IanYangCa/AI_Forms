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
	$($("ul.prgs_steps>li")[completeLi.length + activeLi.length - 1]).addClass("complete");
	$($("ul.prgs_steps>li")[completeLi.length+1]).addClass("active");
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
	activeLi = $("#progressbar li.active");
	$($("#progressbar li")[activeLi.length - 1]).removeClass("active");
	currentGfgStep = $($(".steps")[activeLi.length - 1]);
	previousGfgStep = $($(".steps")[activeLi.length - 2]);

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

