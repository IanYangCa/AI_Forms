function limitAreaFieldText(targetField, maxSize) {
    if (targetField.value.length > maxSize) {
        targetField.value = targetField.value.substring(0, maxSize);
    }
}
function limitTextUtf8(targetField, maxSize) {
    var utf8Length = 0;
    var string = targetField.value;
    var overLimit = false;
    for (var n = 0; n < string.length; n++) {
        var c = string.charCodeAt(n);
        if (c < 128) {
        	utf8Length++;
        }
        else if((c > 127) && (c < 2048)) {
        	utf8Length = utf8Length+2;
        }
        else {
        	utf8Length = utf8Length+3;
        }
        if(utf8Length > maxSize){
        	utf8Length = n -1 ;
        	overLimit = true;
        	break;
        }
    }
    if(overLimit){
        targetField.value = string.substring(0, utf8Length);
    }
 }