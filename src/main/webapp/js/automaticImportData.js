angular.module('commonFileFunctions', []);

angular.module('commonFileFunctions').directive('ngElementReady', function () {
	  return {
      priority: -1000, // a low number so this directive loads after all other directives have loaded. 
      restrict: "A", // attribute only
      link: function($scope, $element, $attributes) {
          console.log(" -- Element ready1111!");
          var caseNo = "2015-88888";
			var submissionNo = "2015-999999-ddddee";
			var form = {'assignCaseNo': caseNo, 'submissionNo': submissionNo};
			$scope.form = form;
          // do what you want here.
			angular.element("#hcFormCtrl").removeAttribute("ngElementReady", false);
      }
     
  };
});


