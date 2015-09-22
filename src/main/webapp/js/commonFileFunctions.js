angular.module('commonFileFunctions', []);

angular.module('commonFileFunctions').factory('commonFileFunctionMethods', function () {
    formDataImport: function(scope,checkBoxArrays) {

        var fileControl = document.getElementById("loadfile");
        var file = fileControl.files[0];
        var thisTemp = this;

        if(!!file) {
            var reader = new FileReader();
            reader.onload = function() {
                scope.$apply(function () {
                    var content = reader.result;
                    var x2js = new X2JS();
                    var jsonDoc = x2js.xml_str2json(content);
                    reverseArrays(jsonDoc);
                    for (var name in jsonDoc.package) {
                        //alert(name + ':' + JSON.stringify(jsonDoc.package[name]));
                        scope[name] = jsonDoc.package[name];
                    }
                })
                thisTemp.updateCheckBoxValue(scope, checkBoxArrays);
                scope.$apply();
                alert("Form data loaded from file");
            }
            reader.onerror = function() {
                alert("Unable to read data file");
            }
            reader.readAsText(file);
        } else {
            alert("No data file selected!");
        }
    },
    exportAngularModel: function(sections, exclusions, nameSpace, scope) {
        var formData = {};
        var arrayLength;
        if (!!sections) {
            arrayLength = sections.length;
            for (var i = 0; i < arrayLength; i++) {
                formData[sections[i]] = angular.copy(scope[sections[i]]);
            }
        }
        //working remove excluded tags
        if (!!exclusions) {
            arrayLength = exclusions.length;
            for (var i = 0; i < arrayLength; i++) {
                var fields = exclusions[i].fields;
                var sectionLst = exclusions[i].section;
                var sectionsArr = sectionLst.split('.');
                var section= formData[sectionsArr[0]];
                var subSection;
                var counter=0;
                //Retrieve reference to last secton in section string
                sectionsArr[0]="";
                section =this.retrieveLastSectionInSectionList(sectionsArr,section,null, null);
                //Retrieve list of fields to remove
                this.removeFieldsFromSection(section,fields);
            }
        }


        var x2js = new X2JS();
        var formDataCopy = angular.copy(formData);
        reverseArrays(formDataCopy);
        var xmlDoc = x2js.json2xml_str(formDataCopy);
        xmlDoc = "<?xml version=\"1.0\" encoding=\"UTF-8\"?><package xmlns=\"" + nameSpace + "\">" + xmlDoc + "</package>";
        return xmlDoc;

    }
}
});

}
