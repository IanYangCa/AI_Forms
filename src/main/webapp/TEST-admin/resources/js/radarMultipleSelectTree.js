var modal = angular.module('radarWeb', ['ui.bootstrap', 'angularTreeview']);

modal.factory('Scopes', function () {
    var mem = {};
 
    return {
        store: function (key, value) {
            mem[key] = value;
        },
        get: function (key) {
            return mem[key];
        }
    };
});


modal.controller('RadarMultiSelectCtrl', function ($scope, $attrs, $http, $log, $timeout, Scopes) {
	Scopes.store("left", $scope);
  
	buildTree($attrs.programme, $attrs.parent);
	
    $scope.selectedNode = "";
    $scope.results = [];
    $scope.parentPath = [];
    $scope.nameText = "";
    $scope.searchText = "";
    $scope.isSearch = false;
    
    if($attrs.radarlabel === 'false')
    	$scope.nameLabel = undefined;
    else
    	$scope.nameLabel = false;
	
    var getFlatTree = function(){
		
		 var tree = $scope.displayTreeTest;
		
		 var flatList = [];
	     var  depth = 0;
	     
	     for (var i = 0; i < tree.length; i++) {
	    	 visit(tree[i],flatList, depth);
	     }
	
	     return flatList;
	 };

	 function visit(node,flatList,depth) {
	     node['depth'] = depth;

	     if (flatList) {
	       flatList.push(node);
	     }
	
	    if (node.collapsed) {
	       return;
	     }
	
	     if (node.subItems) {
	       node.subItems.forEach(function(child) {
	         visit(child, flatList, depth + 1);
	       });
	     }
	 };
	 
	 var getSearchFlatTree = function(){
		 //first level filter
		 var searchResult = [];
		 if($attrs.radarlabel)
			 searchResult = $scope.search($scope.flatTree, $scope.searchText, $scope.nameLabel);
		 var searchFlatList = [];
	     var depth = 0;
	     for (var i = 0; i < searchResult.length; i++) {
	    	 visitSearch(searchResult[i],searchFlatList, depth);
	     }
	     $scope.firstSearchClick = false;
	     return searchFlatList;
	 };

	 function visitSearch(node,searchFlatList,depth) {
	     node['depth'] = depth;
	     if (searchFlatList) {
	    	 if($scope.firstSearchClick){
	    		 node.collapsed = false; 
	    	 }

	    	 searchFlatList.push(node);	    	
	     }
	
	    if (node.collapsed) {
	       return;
	     }
	     // Filter for each level
	     var searchResult = $scope.search(node.subItems, $scope.searchText, $scope.nameLabel);
	     if (searchResult) {
	    	 searchResult.forEach(function(child) {
	    		 visitSearch(child, searchFlatList, depth + 1);
	       });
	     }
	 };
    var TreeFlatModel = function() {
        this.flatTree = [];

        this.refresh = function() {
	        if(!$scope.isSearch){
	        	this.flatTree = getFlatTree();
	        }
	        else{
	        	this.flatTree = getSearchFlatTree();
	        }
        
        };

        this.getItemAtIndex = function(index) {
          return this.flatTree[index];
        };

        this.getLength = function() {
          return this.flatTree.length;
        };

        this.refresh();
	   
    };
  
	 
	 
    $scope.initialize = function(jsonData){
    	$scope.programmeId = jsonData.programmeId;
    	$scope.catParentId = jsonData.catParentId;
    	$scope.selectedIds = jsonData.selectedIds;
    	
    }
    
    $scope.findChecked = function(nodes, results) {
		if(! nodes){
			return results;
		}
		if(nodes.length == undefined){
			
	        if (nodes.checked === true ) {
	        	$scope.results.push(nodes);
	          }

	          angular.forEach(nodes.subItems, function(subItems) {
	        	  $scope.findChecked(subItems, $scope.results);
	          });
		} else {
			for(var i = 0; i < nodes.length; i++){
		        if (nodes[i].checked === true ) {
		        	$scope.results.push(nodes[i]);
		          }

		          angular.forEach(nodes[i].subItems, function(subItems) {
		        	  $scope.findChecked(subItems, $scope.results);
		          });
			}
		}
    };
      
	$scope.isSearch = false;
	$scope.firstSearchClick = false;
	
      $scope.clickSearch = function(){
    	  
    	  if($scope.cachedSearchText){
    		  $scope.searchText = $scope.cachedSearchText;  		  
    		  $scope.isSearch = true; 
    		  $scope.firstSearchClick = true;
    		  $scope.displayTree.refresh();
    		  $scope.expandNodes($scope.flatTree);
    		  
    	  }else{
    		  $scope.searchText = "";
    		  $scope.isSearch = false;
    		  $scope.displayTree.refresh();
    		  $scope.collapseNodes($scope.flatTree);
    		 
    	  }
    	  
      }
      
      $scope.clickClear = function(){
    	  $scope.isSearch = false;
    	  if($scope.cachedSearchText){
    		  $scope.cachedSearchText = "";
    		  $scope.searchText = $scope.cachedSearchText; 
    		  $scope.displayTree.refresh();
    		  $scope.collapseNodes($scope.flatTree);
    	  } else {
    		  $scope.displayTree.refresh();
    		  $scope.collapseNodes($scope.flatTree);
    	  }
    	  
    	  $("#searchText").focus();
      }
      
     
      //start filter section
      $scope.search = function(array, expression, comparator) { 
			 
		     if (!angular.isArray(array)) { 
		       if (array == null) { 
		         return array; 
		       } else { 
		         throw minErr('filter')('notarray', 'Expected array but received: {0}', array); 
		       } 
		     }
		     
		 
		     var expressionType = getTypeForFilter(expression); 
		     var predicateFn; 
		     var matchAgainstAnyProp; 
		     
		    // get nameEn or nameFr 
		     var nameLabel = 'nameFr';
		      
		     if(comparator === false){
		    	  nameLabel = 'nameEn';	
		      }
		     
		     switch (expressionType) { 
		       case 'function': 
		         predicateFn = expression; 
		         break; 
		       case 'boolean': 
		       case 'null': 
		       case 'number': 
		       case 'string': 
		         matchAgainstAnyProp = true; 
		         //jshint -W086 
		       case 'object': 
		         //jshint +W086 
		         predicateFn = createPredicateFn(expression, comparator, nameLabel, matchAgainstAnyProp); 
		         break; 
		       default: 
		         return array; 
		     } 
		 	     
		     return Array.prototype.filter.call(array, predicateFn); 
      }; 
   // Helper functions for `filterFilter` 
	    function createPredicateFn(expression, comparator, nameLabel, matchAgainstAnyProp) { 
	      var shouldMatchPrimitives = angular.isObject(expression) && ('$' in expression); 
	      var predicateFn; 
	      
	      if (comparator === true) { 
	        comparator = angular.equals; 
	     // } else if (!isFunction(comparator)) { 
	      } else if (!(comparator instanceof Function)) { 
	        comparator = function(actual, expected) { 
	        	if (actual == undefined) { 
	            // No substring matching against `undefined` 
	            return false; 
	          } 
	          if ((actual === null) || (expected === null)) { 
	            // No substring matching against `null`; only match against `null` 
	            return actual === expected; 
	          } 
	          //if (angular.isObject(expected) || (angular.isObject(actual) && !hasCustomToString(actual))) { 
	          if (angular.isObject(expected) || (angular.isObject(actual) )) { 
	            // Should not compare primitives against objects, unless they have custom `toString` method 
	            return false; 
	          } 
	    
	          actual = ('' + actual).toLowerCase(); 
	          expected = ('' + expected).toLowerCase(); 
	          return actual.indexOf(expected) !== -1; 
	        }; 
	      } 
	    
	    
	      predicateFn = function(item) { 
	        if (shouldMatchPrimitives && !angular.isObject(item)) { 
	          return deepCompare(item, expression.$, comparator, nameLabel, false); 
	        } 
	        return deepCompare(item, expression, comparator, nameLabel,  matchAgainstAnyProp); 
	      }; 
	    
	      return predicateFn; 
	    } 
	    
	    
	    function deepCompare(actual, expected, comparator, nameLabel, matchAgainstAnyProp, dontMatchWholeObject) { 
	      var actualType = getTypeForFilter(actual); 
	      var expectedType = getTypeForFilter(expected); 
	      
	      if ((expectedType === 'string') && (expected.charAt(0) === '!')) { 
	        return !deepCompare(actual, expected.substring(1), comparator, nameLabel, matchAgainstAnyProp); 
	      } else if (angular.isArray(actual)) { 
	        // In case `actual` is an array, consider it a match 
	        // if ANY of it's items matches `expected` 
	        return actual.some(function(item) { 
	          return deepCompare(item, expected, comparator, nameLabel, matchAgainstAnyProp); 
	        }); 
	      } 
	    
	    
	      switch (actualType) { 
	        case 'object': 
	          var key; 
	         
	          if (matchAgainstAnyProp) { 
	            for (key in actual) { 
	            	if(key === nameLabel || key === 'subItems'){
	            	   if ((key.charAt(0) !== '$') && deepCompare(actual[key], expected, comparator, nameLabel, true)) { 
	            		   return true; 
	            	   } 
	            	}
	            } 
	            return dontMatchWholeObject ? false : deepCompare(actual, expected, comparator, nameLabel, false); 
	          } else if (expectedType === 'object') { 
	            for (key in expected) { 
	            	
	              var expectedVal = expected[key]; 
	              //if (isFunction(expectedVal) || isUndefined(expectedVal)) { 
	              if ((expectedVal instanceof Function) || (expectedVal == undefined )) { 
	                continue; 
	              } 
	    
	    
	              var matchAnyProperty = key === '$'; 
	              var actualVal = matchAnyProperty ? actual : actual[key]; 
	              if (!deepCompare(actualVal, expectedVal, comparator, nameLabel, matchAnyProperty, matchAnyProperty)) { 
	                return false; 
	              } 
	            } 
	            return true; 
	          } else { 
	            return comparator(actual, expected); 
	          } 
	          break; 
	        case 'function': 
	          return false; 
	        default: 
	          return comparator(actual, expected); 
	      } 
	    } 
	    
	    
	    // Used for easily differentiating between `null` and actual `object` 
	    function getTypeForFilter(val) { 
	      return (val === null) ? 'null' : typeof val; 
	    } 
	   // end filter section
      
      $scope.expandNodes = function(nodes){
			if(nodes.length == undefined){
				nodes.collapsed = false;
		          angular.forEach(nodes.subItems, function(subItems) {
		        	  $scope.expandNodes(subItems);
		          });
			} else {
				for(var i = 0; i < nodes.length; i++){
					nodes[i].collapsed = false;
			          angular.forEach(nodes[i].subItems, function(subItems) {
			        	  $scope.expandNodes(subItems);
			          });
				}
			}
			
      }
      
    $scope.collapseNodes = function(nodes){
			if(nodes.length == undefined){
				nodes.collapsed = true;
				 $scope.displayTree.refresh();
		          angular.forEach(nodes.subItems, function(subItems) {
		        	  $scope.expandNodes(subItems);
		          });
			} else {
				for(var i = 0; i < nodes.length; i++){
					nodes[i].collapsed = true;
					 $scope.displayTree.refresh();
			          angular.forEach(nodes[i].subItems, function(subItems) {
			        	  $scope.expandNodes(subItems);
			          });
				}
			}
			
    }
   function buildTree(programmeId, parentId) {
    	  var req = {
    			  method: "post",
    			  url: 'getCategories.htm',
  				  headers: {'Content-Type': undefined},
  	    		  transformRequest: angular.identity,
    			  data: $.param({'programmeId' : programmeId, 'parentId' : parentId})
    			 }

      	$http(req).success(function(data){
      		
      		$scope.displayTreeTest = data;

      		$scope.displayTree = new TreeFlatModel();
      		$scope.flatTree = $scope.displayTree.flatTree;
      		}).error(function(data, status, headers, config){console.log('error status:' + status); $scope.displayTreeTest = undefined;});
    }; 
});

modal.controller('DialogSelectedCtrl', function ($scope
		, $log, Scopes) {
	
	$scope.checkNode = function(nodes, node) {		
		if(! nodes ){
			return;
		}
		
		if(nodes.length == undefined){
	        if (nodes.id === node.id ) {
	        	nodes.checked = true;
	        	nodes.selected = 'selected';	        	
	        	return ;
	          }
	          angular.forEach(nodes.subItems, function(subItems) {
	        	  $scope.checkNode(subItems, node);
	          });
		} else {
			for(var i = 0; i < nodes.length; i++){
		        if (nodes[i].id === node.id ) {	
		        	nodes[i].checked = true;
		        	nodes[i].selected = 'selected';

		        	return ;
		          }
		        
		          angular.forEach(nodes[i].subItems, function(subItems) {
		        	  $scope.checkNode(subItems, node);
		          });
			}
		}
	}; 
	//add original to right box when start for version 8.1
	var selectedNodesJsonString = document.getElementById('selectedNodesJson').value;
	$scope.$root.frm.selectedIds = [];
	if(frm.editMode.value == "true" && selectedNodesJsonString.length < 5){
		
		var checkedNodes = [];
		
		var item = {
				"id":frm.originalId.value,
				"parentPath":frm.originalFullName.value
				};
		checkedNodes.push(item);
		//using radar treeview json to keep selected nodes on right box
		selectedNodesJsonString = JSON.stringify({RadarWeb: checkedNodes});
		document.getElementById('selectedNodesJson').value = selectedNodesJsonString;	
		//for 8.1 when begin edit mode disable button until select
		//document.getElementById("ButtonYES").disabled = 'disabled';
		
	}
	// end for 8.1
	//add mode when refresh return back to original tree view including the selected item high light
	var selectedNodesJson = document.getElementById('selectedNodesJson').value;	
	//At least one node seleced
	$scope.$root.frm.selectedNodes = [];
	// for 8.1 when comes back synchronized with tree
	if(selectedNodesJson.length > 10){
		var jsonData = JSON.parse(selectedNodesJson);
	
		for (var i = 0; i < jsonData.RadarWeb.length; i++) {
		    $scope.$root.frm.selectedNodes[i] = jsonData.RadarWeb[i];
		}
		
		$scope.$root.frm.selectedIds = [];
        angular.forEach($scope.$root.frm.selectedNodes, function(selectedNode){
    		$scope.$root.frm.selectedIds[$scope.$root.frm.selectedIds.length] = selectedNode.id; 
        });
	}
		
	//loop until tree ready
	var scopeLeft = Scopes.get('left');
    var delay = 100; // 100 milliseconds
     
	if(scopeLeft.flatTree == undefined){
	     var iID = setInterval(function() {

            if (scopeLeft.flatTree != undefined){               	 
            	clearInterval(iID);
               //make selected nodes checked and high light
                   angular.forEach($scope.$root.frm.selectedNodes, function(selectedNode){	
           				$scope.checkNode(scopeLeft.flatTree, selectedNode);
           	    	});
            };                
         },
         delay);
     }
	
	$scope.findChecked = function(nodes, results) {
		if(! nodes){
			return results;
		}
		if(nodes.length == undefined){
			
	        if (nodes.checked === true ) {
	        	$scope.results.push(nodes);
	          }

	          angular.forEach(nodes.subItems, function(subItems) {
	        	  $scope.findChecked(subItems, $scope.results);
	          });
		} else {
			for(var i = 0; i < nodes.length; i++){
		        if (nodes[i].checked === true ) {
		        	$scope.results.push(nodes[i]);
		          }

		          angular.forEach(nodes[i].subItems, function(subItems) {
		        	  $scope.findChecked(subItems, $scope.results);
		          });
			}
		}
    };
	
	$scope.uncheckNode = function(nodes, node) {	
		if(! nodes ){
			return;
		}
		
		if(nodes.length == undefined){
	        if (nodes.id === node.id ) {
	        	nodes.checked = undefined;
	        	nodes.selected = undefined;
	        	return ;
	          }

	          angular.forEach(nodes.subItems, function(subItems) {
	        	  $scope.uncheckNode(subItems, node);
	          });
		} else {
			for(var i = 0; i < nodes.length; i++){
		        if (nodes[i].id === node.id ) {
		        	nodes[i].checked = undefined;
		        	nodes[i].selected = undefined
		        	return ;
		          }

		          angular.forEach(nodes[i].subItems, function(subItems) {
		        	  $scope.uncheckNode(subItems, node);
		          });
			}
		}
      }; 
      
	$scope.remove = function(index){
		
		if(index > -1){
			var scopeLeft = Scopes.get('left');
			var node = $scope.$root.frm.selectedNodes[index];
			$scope.uncheckNode(scopeLeft.flatTree, node);
			$scope.$root.frm.selectedNodes.splice(index,1);
			//need to be fix, id doesn't splice from selectedIds of formbean, that's not binding the result properly
			// from ng to form
			//fixed use following
            $scope.$root.frm.selectedIds = [];
            angular.forEach($scope.$root.frm.selectedNodes, function(selectedNode){
        		$scope.$root.frm.selectedIds[$scope.$root.frm.selectedIds.length] = selectedNode.id; 
            });
            
            //add for refresh
            $scope.checkedNodes = [];							
			//set currentNode
			$scope.results = [];
			$scope.findChecked(scopeLeft.flatTree, $scope.results);
			
            $scope.$root.frm.selectedNodes = $scope.results;
           
            angular.forEach($scope.$root.frm.selectedNodes, function(selectedNode){
        		var item = {
        				"id":selectedNode.id,
        				"parentPath":selectedNode.parentPath
        				};
        		$scope.checkedNodes.push(item);
            });
			
			//using radar treeview json
			$scope.selectedNodesJson = JSON.stringify({RadarWeb: $scope.checkedNodes});
			document.getElementById('selectedNodesJson').value = $scope.selectedNodesJson;
            
		}
	}

});


(function ( angular ) {
	'use strict';
	angular.module( 'angularTreeview', ['ngMaterial'] ).directive( 'treeModel', ['$compile', function($compile) {
		return {
			restrict: 'A',
			link: function ( scope, element, attrs ) {
				//tree id
				var treeId = attrs.treeId;
			
				//tree model
				var treeModel = attrs.treeModel;
				
				//node label
				var nodeLabel = attrs.nodeLabel || 'label';
				
				//children
				var nodeChildren = attrs.nodeChildren || 'children';

				var searchQuery = attrs.searchQuery;
				
				var nodeTabIndex = attrs.nodeTabindex || '0';
				
				//tree template
				var template= 
					'<ul>'+
					'<md-virtual-repeat-container id="vertical-container">' +
					'<li  md-virtual-repeat="node in '  + treeModel  + '" class="repeated-item" flex="" md-on-demand="" >' +
					'<span ng-class="{ \'d1\' : node.depth == 1, \'d2\' : node.depth == 2 , \'d3\' : node.depth == 3, \'d4\' : node.depth == 4}">' +
					//'<i class="icon-plus-sign" data-ng-show="node.' + nodeChildren + '.length && node.collapsed" data-ng-click="' + treeId + '.selectNodeHead(node)" data-ng-keypress="' + treeId + '.keypress($event, node, true)" tabindex="{{node.sequence + ' + nodeTabIndex + ' - 1}}"></i>' +
					//'<i class="icon-minus-sign" data-ng-show="node.' + nodeChildren + '.length && !node.collapsed" data-ng-click="' + treeId + '.selectNodeHead(node)" data-ng-keypress="' + treeId + '.keypress($event, node, true)" tabindex="{{node.sequence + ' + nodeTabIndex + ' - 1}}"></i>' +
					'<i class="icon expand-icon glyphicon glyphicon-chevron-up small btn btn-primary btn-xs" data-ng-show="node.' + nodeChildren + '.length && node.collapsed" data-ng-click="' + treeId + '.selectNodeHead(node)" data-ng-keypress="' + treeId + '.keypress($event, node, true)" tabindex="{{node.sequence + ' + nodeTabIndex + ' - 1}}"></i>' +
					'<i class="icon expand-icon glyphicon glyphicon-chevron-down small btn btn-primary btn-xs" data-ng-show="node.' + nodeChildren + '.length && !node.collapsed" data-ng-click="' + treeId + '.selectNodeHead(node)" data-ng-keypress="' + treeId + '.keypress($event, node, true)" tabindex="{{node.sequence + ' + nodeTabIndex + ' - 1}}"></i>' +
					//'<i class="icon expand-icon glyphicon glyphicon glyphicon-chevron-up" data-ng-show="node.' + nodeChildren + '.length && node.collapsed" data-ng-click="' + treeId + '.selectNodeHead(node)" data-ng-keypress="' + treeId + '.keypress($event, node, true)" tabindex="{{node.sequence + ' + nodeTabIndex + ' - 1}}"></i>' +
					//'<i class="icon expand-icon glyphicon glyphicon glyphicon-chevron-down" data-ng-show="node.' + nodeChildren + '.length && !node.collapsed" data-ng-click="' + treeId + '.selectNodeHead(node)" data-ng-keypress="' + treeId + '.keypress($event, node, true)" tabindex="{{node.sequence + ' + nodeTabIndex + ' - 1}}"></i>' +
					'<i class="icon-white-space" data-ng-hide="node.' + nodeChildren + '.length"></i></span>' +
					
					'<span style="font-size:110%; vertical-align: top;" data-ng-class="node.selected" data-ng-click="' + treeId 
					+ '.selectNodeLabel(node)" data-ng-keypress="' + treeId + 
					'.keypress($event, node, false)" tabindex="{{node.sequence + '
					+ nodeTabIndex + '}}" md-highlight-text="' + searchQuery + '" md-highlight-flags="i">{{node.' + nodeLabel + '}}</span>'
					+ '<span ng-if="node.subItems.length > 0"> ({{node.subItems.length}})</span>'
					+ '</li>'
					+ '</md-virtual-repeat-container>'
					+'</ul>';	
					if( treeId && treeModel ) {
						//root node
						if( attrs.angularTreeview ) {						
							//create tree object if not exists
							scope[treeId] = scope[treeId] || {};
							//if node head clicks,
							scope[treeId].selectNodeHead = scope[treeId].selectNodeHead || function( selectedNode ){
								//Collapse or Expand
								selectedNode.collapsed = !selectedNode.collapsed;
								scope.displayTree.refresh();
							};
							scope[treeId].keypress = function(event, selectedNode, header){
								if(event.which == 32){
									if(header){
										scope[treeId].selectNodeHead(selectedNode);
									}else{
										scope[treeId].selectNodeLabel(selectedNode);
									}
								}
							}
							//if node label clicks,
							scope[treeId].selectNodeLabel = function( selectedNode ){ //scope[treeId].selectNodeLabel || function( selectedNode ){
								//remove highlight from previous node
								//Edit mode
								if(frm.editMode.value == "true"){
									if( scope[treeId].currentNode && scope[treeId].currentNode.selected ) {
										scope[treeId].currentNode.selected = undefined;
										scope[treeId].currentNode.checked = undefined;
									}
								}
								selectedNode.checked = ! selectedNode.checked;

								//set highlight to selected node
								if(selectedNode.checked){
									selectedNode.selected = 'selected';
								} else {
									selectedNode.selected = undefined;
								}
								
								scope.checkedNodes = [];							
								//set currentNode
								scope.results = [];
					            scope.findChecked(scope.flatTree, scope.results);
					            scope.$root.frm.selectedNodes = scope.results;
					            scope.$root.frm.selectedIds = [];
					           
					            //push all selected nodes to right box
					            angular.forEach(scope.$root.frm.selectedNodes, function(selectedNode){
					        		scope.$root.frm.selectedIds[scope.$root.frm.selectedIds.length] = selectedNode.id; 
					        		//reform checkedNodes
					        		var item = {
					        				"id":selectedNode.id,
					        				"parentPath":selectedNode.parentPath
					        				};
					        		scope.checkedNodes.push(item);
					            });
								scope[treeId].currentNode = selectedNode;
								
								//using radar treeview json to keep selected nodes on right box
								scope.selectedNodesJson = JSON.stringify({RadarWeb: scope.checkedNodes});
								document.getElementById('selectedNodesJson').value = scope.selectedNodesJson;								
								//document.getElementById("ButtonYES").disabled="";
							};
						}
						//Rendering template.					
						element.html('').append( $compile( template )( scope ) );	
					}
					
				}
		};
		
	}]);
})( angular );