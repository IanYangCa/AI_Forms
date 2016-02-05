angular.module('commonCtrlText', []);

//This directive is used to replace text in the document, import/export and submit sections
//for those that are not common and are specific to a form
angular.module('commonCtrlText').directive('setTextIND', function (commonCtrlMessages) {
  return {
  	restrict: 'A',
  	link: function (scope, element, attr) {
  		var language = $("html").attr("lang");
  		if(language=="en")
  		{
  			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertIND_en;
  		}
  		else if(language=="fr")
  		{
  			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertIND_fr;
  		}
  		scope.submitTitleInsert={'value':submitTitleInsertVal};
  	}
  }
});

//This directive is used to replace text in the document, import/export and submit sections
//for those that are not common and are specific to a form
angular.module('commonCtrlText').directive('setTextCONSUM', function (commonCtrlMessages) {
return {
	restrict: 'A',
	link: function (scope, element, attr) {
		var language = $("html").attr("lang");
		if(language=="en")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertCONSUM_en;
		}
		else if(language=="fr")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertCONSUM_fr;
		}
		scope.submitTitleInsert={'value':submitTitleInsertVal};
	}
}
});

//This directive is used to replace text in the document, import/export and submit sections
//for those that are not common and are specific to a form
angular.module('commonCtrlText').directive('setTextTRANS', function (commonCtrlMessages) {
return {
	restrict: 'A',
	link: function (scope, element, attr) {
		var language = $("html").attr("lang");
		if(language=="en")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertTRANS_en;
		}
		else if(language=="fr")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertTRANS_fr;
		}
		scope.submitTitleInsert={'value':submitTitleInsertVal};
	}
}
});

//This directive is used to replace text in the document, import/export and submit sections
//for those that are not common and are specific to a form
angular.module('commonCtrlText').directive('setTextCOS', function (commonCtrlMessages) {
return {
	restrict: 'A',
	link: function (scope, element, attr) {
		var language = $("html").attr("lang");
		if(language=="en")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertCOS_en;
		}
		else if(language=="fr")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertCOS_fr;
		}
		scope.submitTitleInsert={'value':submitTitleInsertVal};
	}
}
});

//This directive is used to replace text in the document, import/export and submit sections
//for those that are not common and are specific to a form
angular.module('commonCtrlText').directive('setTextFOOD', function (commonCtrlMessages) {
return {
	restrict: 'A',
	link: function (scope, element, attr) {
		var language = $("html").attr("lang");
		if(language=="en")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertFOOD_en;
		}
		else if(language=="fr")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertFOOD_fr;
		}
		scope.submitTitleInsert={'value':submitTitleInsertVal};
	}
}
});

//This directive is used to replace text in the document, import/export and submit sections
//for those that are not common and are specific to a form
angular.module('commonCtrlText').directive('setTextMAN', function (commonCtrlMessages) {
return {
	restrict: 'A',
	link: function (scope, element, attr) {
		var language = $("html").attr("lang");
		if(language=="en")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertMAN_en;
		}
		else if(language=="fr")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertMAN_fr;
		}
		scope.submitTitleInsert={'value':submitTitleInsertVal};
	}
}
});

//This directive is used to replace text in the document, import/export and submit sections
//for those that are not common and are specific to a form
angular.module('commonCtrlText').directive('setTextRECALL', function (commonCtrlMessages) {
return {
	restrict: 'A',
	link: function (scope, element, attr) {
		var language = $("html").attr("lang");
		if(language=="en")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertRECALL_en;
		}
		else if(language=="fr")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertRECALL_fr;
		}
		scope.submitTitleInsert={'value':submitTitleInsertVal};
	}
}
});

//This directive is used to replace text in the document, import/export and submit sections
//for those that are not common and are specific to a form
angular.module('commonCtrlText').directive('setTextVOL', function (commonCtrlMessages) {
return {
	restrict: 'A',
	link: function (scope, element, attr) {
		var language = $("html").attr("lang");
		if(language=="en")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertVOL_en;
		}
		else if(language=="fr")
		{
			submitTitleInsertVal=commonCtrlMessages.submitTitleInsertVOL_fr;
		}
		scope.submitTitleInsert={'value':submitTitleInsertVal};
	}
}
});
