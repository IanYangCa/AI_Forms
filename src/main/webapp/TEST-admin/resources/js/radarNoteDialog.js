	modal = angular.module('radarWeb', ['ui.bootstrap', 'ngSanitize']);
    function launch(title, type, typeId, caseId, position){
    	angular.element(document.getElementById('caseMetaHdr')).scope().open(title, type, typeId, caseId, position);
    };
    function resetHtml(id, value){
  	  document.getElementById(id).innerHTML = value;
   }
    function setNewNoteNumbers(id, value){
    	document.getElementById(id).innerHTML = '' + value;
    }
    modal.directive('jqdatepicker', function () {
        return {
            restrict: 'A',
            require: 'ngModel',
	        onSelect: function(scope, element, attrs, dateText) {
	            var modelPath = $(this).attr('ng-model');
	            putObject(modelPath, scope, dateText);
	            scope.$apply();
	        }
        };
    });
    modal.controller('DialogNoteCtrl', function ($scope, $sce, $modal, $http, $log) {

		  $scope.notes = [];
		  $scope.init = function(isAuthorized, isEnglish, successNewNote, failNewNote, successUpdateNote, failUpdateNote, successDeleteNote, failDeleteNote){
		    	$scope.isAuthorized = isAuthorized;
		    	$scope.isEnglish = isEnglish;
				$scope.successNewNote = successNewNote;
				$scope.failNewNote = failNewNote;
				$scope.successUpdateNote = successUpdateNote;
				$scope.failUpdateNote = failUpdateNote;
				$scope.successDeleteNote = successDeleteNote;
				$scope.failDeleteNote = failDeleteNote;
		  }
		  $scope.open = function (title, noteType, typeId, caseId, position) {
			  $scope.noteType = noteType;
			  $scope.dialogTitle = title; 
			  $scope.typeId = typeId;
			  $scope.caseId = caseId;
			  $scope.position = position;
			  $scope.jsonParam = {"noteType" : noteType, "typeId" : typeId, "caseId": caseId, "position" : position};
			  buildData();
		    var modalInstance = $modal.open({
		      templateUrl: 'DialogModalContent.html',
		      controller: 'ModalInstanceCtrl',
		      windowClass: 'note-dialog',
		      scope: $scope,
		      backdrop: 'static',
		      resolve: {
		        noteType: function () {
		          return noteType;
		        },
		        typeId: function () {
		    		return typeId;
		    	},
		        position: function () {
		    		return position;
		    	},
		    	data: function () {
		    		return $scope.notes;
		    	}
		      }
		    });
	
		    modalInstance.result.then(function (typeId) {
		      $scope.typeId = typeId;
		      if($scope.jsonParam.typeId == -1){
		    	  var refId = '#' + $scope.noteType + $scope.position;
		    	  $(refId).attr("onclick", 
		    		  'launch(' + $scope.title + ',' + $scope.noteType + ',' + $scope.typeId + ',' + $scope.caseId + ',' + $scope.position + ')');
		      }
	    	  resetHtml($scope.noteType + 'Notes' + $scope.position, ''+$scope.notes.length);
		    }, function () {
		    	$log.info('Modal dismissed at: ' + new Date());
		    });

		  };

	      function buildData() {
	    	  var req = {
	    			  method: "post",
	    			  url: 'getNotes.htm',
	    			  data: JSON.stringify($scope.jsonParam)
	    			 }
			var res = $http(req);
			res.success(function(data){ 
					$scope.notes = data;
				});
			res.error(function(data, status, headers, config){
				console.log("error status: " + status);
				});
	    };
	});
	modal.controller('ModalInstanceCtrl', function ($scope, $modal, $modalInstance, $http, data) {
	    $scope.data = data;

	    $scope.confirmDelete = function(data, index) {
			if(data && data.noteId != null){
		    	var req = {
		    			  method: "post",
		    			  url: 'deleteNote.htm',
		    			  data: JSON.stringify(data)
		    			 }
				var res = $http(req);
				res.success(function(result){ 
					});
				res.error(function(result, status, headers, config){
					console.log("error status: " + status);
					alert($scope.failDelteNote); 
			    	data.editMode = false;
			    	index = -1;
					}); 
				
			}
	    	 if(index > -1){
				 alert($scope.successDeleteNote); 
	    		 $scope.notes.splice(index, 1); 
	    	 }

	   	};
	   	$scope.delete = function(data){
	   		$scope.data = data;
	   		data.deleteMode = true;
	   	}
	    $scope.add = function() {
	    	addOne = true;
	    	for(i=0; i < $scope.notes.length; i++){
	    		if($scope.notes[i].noteId == null){
	    			addOne = false;
	    		}
	    	}
	    	if(addOne){
		        var post = $scope.notes.length + 1;
		        $scope.notes.push({'caseId': $scope.caseId, 'typeId': $scope.typeId, 'position': $scope.position, 'noteType': $scope.noteType, 'content' : 'please enter comment here', 'editMode' : false});
	    	}
	    };
	    $scope.edit = function(data) {
	    	$scope.notes.forEach(function(item){
	    		item.editMode = false;
	    	});
	    	data.editMode = true;
	    	var i = 0;
	    	$scope.notes.forEach(function(item){
	    		if(item.editMode){
	    			$('#effectiveDate' + i).datepicker(pickerOpts);
	    		}
	    		i++;
	    	});
	    };
	    $scope.abort = function(data) {
	    	data.editMode = false;
	    	data.deleteMode = false;
	    };
	    $scope.save = function(data) {
	    	$scope.isNew = data == undefined || data.noteId == null;
	    	var req = {
	    			  method: "post",
	    			  url: 'saveNote.htm',
	    			  data: JSON.stringify(data)
	    			 }
			var res = $http(req);
			res.success(function(result){ 
				alert($scope.successUpdateNote); 
				data.modifiedDate = result.modifiedDate;
				data.modifiedUserId = result.modifiedUserId;
				data.modifiedUser = result.modifiedUser;
				data.creationDate = result.creationDate;
				data.typeId = result.typeId;
				data.noteId = result.noteId;
		    	data.editMode = false;
		    	if($scope.typeId == -1){
		    		$scope.typeId = result.typeId;
		    	}
				});
			res.error(function(result, status, headers, config){
				console.log("error status: " + status );
				if($scope.isNew ){
					alert($scope.failNewNote); 
				} else {
					alert($scope.failUpdateNote); 
				}
		    	data.editMode = true;
				}); 
	    };

	    $scope.ok = function () {
		    $modalInstance.close($scope.typeId);
		};

		$scope.cancel = function () {
			$modalInstance.close($scope.typeId);
		};
	});
