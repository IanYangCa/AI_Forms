function initialProgressBar() {
	var currentGfgStep, nextGfgStep, previousGfgStep;
	var opacity;
	var current = 1;
	var steps = $(".steps").length;
	var stepsWidth = parseFloat(100 / steps);
	$("#progressbar>li").each(function(index, element){
		$(element).css("width", stepsWidth + "%");
	});


//	setProgressBar(current);

	$(".next-step").click(function () {

		currentGfgStep = $(this).parent();
		nextGfgStep = $(this).parent().next();

		$("#progressbar li").eq($(".steps")
			.index(nextGfgStep)).addClass("active");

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
//		setProgressBar(++current);
	});
	$(".previous-step").click(function () {

		currentGfgStep = $(this).parent();
		previousGfgStep = $(this).parent().prev();

		$("#progressbar li").eq($(".steps")
			.index(currentGfgStep)).removeClass("active");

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
//		setProgressBar(--current);
	});

	function setProgressBar(currentStep) {
		var percent = parseFloat(100 / steps) * current;
		percent = percent.toFixed();
		$(".progress-bar") .css("width", percent + "%");
	}

	$(".submit").click(function () {
		return false;
	})
};
function gotoNext() {
	activeLi = $("#progressbar li.active");
	$($("#progressbar li")[activeLi.length]).addClass("active");
	currentGfgStep = $($(".steps")[activeLi.length - 1]);
	nextGfgStep = $($(".steps")[activeLi.length]);

//	$("#progressbar li").eq($(".steps")
//		.index(nextGfgStep)).addClass("active");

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

