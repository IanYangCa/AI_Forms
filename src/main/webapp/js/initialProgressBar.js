function initialProgressBar() {
	var currentGfgStep, nextGfgStep, previousGfgStep;
	var opacity;
	var current = 1;
	var steps = $(".steps").length;
	var stepsWidth = parseFloat(100 / steps);
	$("#progressbar>li").each(function(index, element){
		$(element).css("width", stepsWidth + "%");
	});

	function setProgressBar(currentStep) {
		var percent = parseFloat(100 / steps) * current;
		percent = percent.toFixed();
		$(".progress-bar") .css("width", percent + "%");
	}

};
function gotoNext() {
	activeLi = $("#progressbar li.active");
	$($("#progressbar li")[activeLi.length]).addClass("active");
	currentGfgStep = $($(".steps")[activeLi.length - 1]);
	nextGfgStep = $($(".steps")[activeLi.length]);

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

