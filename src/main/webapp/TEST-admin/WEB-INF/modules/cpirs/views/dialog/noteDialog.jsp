<style>
.note-dialog .modal-dialog {
    width :60%;
    min-width: 480px;
    margin: 3px;
    padding: 3px;
    position: absolute;
    top: 10%;
    left:30%;
}
.confirm-dialog {
    width :20%;
    min-width: 120px;
    margin: 3px;
    padding: 3px;
    position: absolute;
    top: 20px;
    left:30px;
}
.dialogClose {
  padding: 3px;
  position: absolute;
  right: 5px;
  top: 3px;
}

</style>
<div class="ng-scope">
	<script type="text/ng-template" id="DialogNote.html">
		 <div>
				<span>
					<span  ng-show="data.noteId">
						<spring:message code="caseViewForm.view.notes.creationUser"/>: {{ data.modifiedUser }} &nbsp;&nbsp;&nbsp;
						<spring:message code="dialog.note.update.date"/>: {{data.modifiedDate}} &nbsp;&nbsp;&nbsp;
					</span>
					<span  ng-show="! data.editMode || data.editMode == false">
						<spring:message code="caseViewForm.view.notes.effectiveDate"/>: {{data.effectiveDate}}
					</span>
					<span  ng-show="! data.noteId">
						<spring:message code="dialog.note.new.note"/>
					</span>
					<span  ng-show="data.editMode != true && data.deleteMode != true">
						&nbsp;&nbsp;&nbsp;
		    			<button ng-click="edit(data)" ng-disabled="{{isAuthorized}}">Edit</button>
   						<button ng-click="delete(data)" ng-disabled="{{isAuthorized}}">Delete</button>
					</span>
				</span>

				<p  ng-show="data.editMode && data.editMode == true">
					<br>
					<span class="formError">*</span><spring:message code="caseViewForm.view.notes.effectiveDate"/>: 
					<input type="text" ng-model="data.effectiveDate" jqdatepicker  ng-required="true" id="effectiveDate{{$index}}" required />
				</p>
				<p ng-show="! data.editMode || data.editMode == false">
					{{data.content}}
				</p>
				<p ng-show="data.deleteMode && data.deleteMode == true">
					<span><spring:message code="dialog.note.delete.confirm"/>
        		    	<input type="submit" ng-click="abort(data)" value='<spring:message code="formButton.no"/>' class="button-container">
            			<input type="submit" ng-click="confirmDelete(data, $index)" value='<spring:message code="formButton.yes"/>' class="button-container">
					</span>
				</p>
				<p ng-show="data.editMode && data.editMode == true">
					<textarea ng-model="data.content" rows="3" cols="80" />
				</p>

				<div class="widthFull floatRight"
		            <div class="button-container" ng-show="data.editMode && data.editMode == true">
        		    	<input type="submit" ng-click="abort(data)" value='<spring:message code="formButton.cancel"/>' >
            			<input type="submit" ng-click="save(data)" value='<spring:message code="formButton.save"/>' >
					</div>
				</div>
				<br>
		 </div>
	</script>
    <script type="text/ng-template" id="DialogModalContent.html">
        <div class="modal-header">
            <h4 class="modal-title"><spring:message code="{{dialogTitle}}"/> </h4>
			<div class="dialogClose" ng-click="ok()">X</div>
        </div>
        <div class="modal-body">
	   	    <div ng-repeat="data in notes" ng-include="'DialogNote.html'"></div>
		</div>
        <div class="modal-footer">
            <div class="button-container">
            	<input type="submit" ng-click="ok()" value='<spring:message code="formButton.no"/>' >
            	<input type="submit" ng-click="add()" value='<spring:message code="formButton.add"/>' ng-disabled="{{isAuthorized}}">
			</div>
        </div>
   	</script>
</div>


