<%@include file="includes/header.jsp" %>

<%
    String slocale = RequestContextUtils.getLocale(request).toString();
%>
<script type="text/javascript">

    //Setup array of select controls
    var selectControls = new Array();

    function validate() {
        return true;
    }

    function setFocus() {
        setup();
    }

    function setup() {
        selectControls.push(document.getElementById("cat0"));
        selectControls.push(document.getElementById("cat1"));
        selectControls.push(document.getElementById("cat2"));
        selectControls.push(document.getElementById("cat3"));
        selectControls.push(document.getElementById("cat4"));
        selectControls.push(document.getElementById("cat5"));
        selectControls.push(document.getElementById("cat6"));
        selectControls.push(document.getElementById("cat7"));
        //changeList(selectControls[0], 158);
        changeList(selectControls[0], ${formBean.categoryRoot});

        document.getElementById("jsenabled").style.display = '';
        document.getElementById("jsdisabled").style.display = 'none';

        var pickerOptsEn = {
            closeText: 'Done', // Display text for close link
            prevText: 'Prev', // Display text for previous month link
            nextText: 'Next', // Display text for next month link
            currentText: 'Today', // Display text for current month link
            monthNames: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], // Names of months for drop-down and formatting
            monthNamesShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], // For formatting
            dayNames: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], // For formatting
            dayNamesShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], // For formatting
            dayNamesMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'], // Column headings for days starting at Sunday
            weekHeader: 'Wk', // Column header for week of the year
            dateFormat: 'yy-mm-dd', // See format options on parseDate
            firstDay: 0, // The first day of the week, Sun = 0, Mon = 1, ...
            isRTL: false, // True if right-to-left language, false if left-to-right
            showMonthAfterYear: false, // True if the year select precedes month, false for month then year
            yearSuffix: '' // Additional text to append to the year in the month headers
        };
        var pickerOptsFr = {
            closeText: 'Fermer',
            prevText: 'Précédent',
            nextText: 'Suivant',
            currentText: 'Aujourd\'hui',
            monthNames: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'],
            monthNamesShort: ['Janv.', 'Févr.', 'Mars', 'Avril', 'Mai', 'Juin', 'Juil.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.'],
            dayNames: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
            dayNamesShort: ['Dim.', 'Lun.', 'Mar.', 'Mer.', 'Jeu.', 'Ven.', 'Sam.'],
            dayNamesMin: ['D', 'L', 'M', 'M', 'J', 'V', 'S'],
            weekHeader: 'Sem.',
            dateFormat: 'yy-mm-dd',
            firstDay: 1,
            isRTL: false,
            showMonthAfterYear: false,
            yearSuffix: ''
        };

        var pickerOpts = <%= isLocaleFrench?"pickerOptsFr":"pickerOptsEn"%>;

        $("#updateDate").datepicker(pickerOpts);

        <c:choose>
        <c:when test="${!empty formBean.idChainFormatted}">
        var categoryIds = new Array(${formBean.idChainFormatted}, 0);
        </c:when>
        <c:otherwise>
        var categoryIds = new Array();
        </c:otherwise>
        </c:choose>

        var controlId = 0;

        for (var i = 0; i < categoryIds.length - 1; i++) {
            var dropDown = selectControls[i];
            var nextDropDown = selectControls[i + 1];
            dropDown.value = categoryIds[i];
            changeList(nextDropDown, categoryIds[i]);
        }
        $("#cat0").focus();
    }

    function changeList(dropDown, parent) {
        document.getElementById("categoryBaseList").value = parent;
        var servletUrl = '<%= request.getContextPath()%>/CategoryList?language=<%= slocale%>&parentId=' + parent + '&programId=' + "${formBean.programId}";
        $.ajax({
            url: servletUrl,
            async: false,
            dataType: 'json',
            success: function (options) {
                //$.getJSON(servletUrl, function(options) {
                dropDown.length = 0;
                if (options) {
                    var option = document.createElement("option");
                    option.value = null;
                    option.text = "";
                    dropDown.add(option, null);
                    $.each(options, function (key, value) {
                        var option = document.createElement("option");
                        option.value = key;
                        option.text = value;
                        dropDown.add(option, null);
                    });
                    dropDown.style.display = '';
                } else {
                    dropDown.style.display = 'none';
                    dropDown.length = 0;
                }
                enableList(dropDown);
            }
        });
    }

    function enableList(dropDown) {
        var flip = false;
        $.each(selectControls, function (index, control) {
            if (control == dropDown) {
                flip = true;
                if (control.options.length == 1) {
                    clearControl(index);
                }
            } else {
                if (flip) {
                    clearControl(index);
                }
            }
        });
    }

    function clearControl(index) {
        var dropDown = selectControls[index];
        dropDown.length = 0;
        dropDown.style.display = 'none';

    }
    $(document).ready(function () {

        var src = "${formBean.caseId}";
        case_tombstone_toggle(src, "${contextPath}");

    });

</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseSubjectEdit_category">

        <h1>
            <spring:message code="caseForm.edit" text="caseForm.edit"/>&nbsp;
            ${formBean.subjectDefName }&nbsp;
            <spring:message code="subject.title.category" text="subject.title.category"/></h1>
        <form:form action="${contextPath}/app/caseSubjectCategory.htm"
                   modelAttribute="formBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">

            <span><spring:message code="general.form.mandatory.field" text="general.form.mandatory.field"/></span>
            </br>
            <span><spring:message code="general.form.date.format" text="general.form.date.format"/></span>
            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <form:input path="caseId" id="caseId" type="hidden"/>
            <form:input path="position" id="position" type="hidden"/>
            <form:input path="originalId" id="originalId" type="hidden"/>

            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${formBean.prompt }</strong></form:label>
            </p>

            <p class="lightgreyBG"><spring:message code="subject.category.edit.guidance"
                                                   text="subject.category.edit.guidance"/></p>
            <table id="jsenabled" class="form-table" style="display: none;">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseViewForm.caseNo" text="caseViewForm.caseNo"/></td>
                    <td class="frm-fld">
                        <strong>${formBean.caseNo }</strong>
					<span class="button-container">
						<input type="button" value="<spring:message code="formButton.detail" text="formButton.detail"/>"
                               id="tombstone_btn"/>
					</span>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld">
                        <div id="tombstone_data"></div>
                    </td>
                </tr>

                <c:if test="${!empty formBean.original}">
                    <tr id="orig">
                        <td class="frm-lbl"><spring:message code="caseEdit_ProductCategoryForm.original"
                                                            text="caseEdit_ProductCategoryForm.original"/></td>
                        <td class="frm-fld"><category:display category="${formBean.original}" full="true"/></td>
                    </tr>
                </c:if>
                <tr>
                    <td class="frm-lbl">
                        <span class="formError">*</span>
                        <spring:message code="caseEdit_ProductCategoryForm.selected"
                                        text="caseEdit_ProductCategoryForm.selected"/>
                    </td>
                    <td class="frm-fld">
                        <select id="cat0" style="width: 30em;"
                                onchange="changeList(cat1, this.options[this.selectedIndex].value)">
                            <option value=""></option>
                        </select>

                    </td>

                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld">
                        <select id="cat1" style="width: 30em;"
                                onchange="changeList(cat2, this.options[this.selectedIndex].value)">
                            <option value=""></option>
                        </select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld">
                        <select id="cat2" style="width: 30em;"
                                onchange="changeList(cat3, this.options[this.selectedIndex].value)">
                            <option value=""></option>
                        </select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld">
                        <select id="cat3" style="width: 30em;"
                                onchange="changeList(cat4, this.options[this.selectedIndex].value)">
                            <option value=""></option>
                        </select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld">
                        <select id="cat4" style="width: 30em;"
                                onchange="changeList(null, this.options[this.selectedIndex].value)">
                            <option value=""></option>
                        </select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld">
                        <select id="cat5" style="width: 30em;"
                                onchange="changeList(null, this.options[this.selectedIndex].value)">
                            <option value=""></option>
                        </select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld">
                        <select id="cat6" style="width: 30em;"
                                onchange="changeList(null, this.options[this.selectedIndex].value)">
                            <option value=""></option>
                        </select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld">
                        <select id="cat7" style="width: 30em;"
                                onchange="changeList(null, this.options[this.selectedIndex].value)">
                            <option value=""></option>
                        </select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_ProductCategory_EditForm.updateDate"
                                        text="caseEdit_ProductCategoryEditForm.updateDate"/>
                    </td>
                    <td class="frm-fld">
                        <input type="text" id="updateDate" name="updateDate" maxlength="1000"
                               value="${formBean.updateDate}" readonly="true" style="background: white;"/>
                    </td>
                </tr>
            </table>
            <table id="jsdisabled" class="form-table">
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld">
                        <form:select id="categoryBaseList" path="id" style="width: 30em;">
                            <form:options items="${formBean.baseList}"/>
                        </form:select>
                    </td>
                </tr>
            </table>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td align="center">
                            <span class="caseEditPrompt"><spring:message code="caseEdit.form.prompt.edit"
                                                                         text="caseEdit.form.prompt.edit"/></span>
                            <br/><br/>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <c:set var="disableBtn" value="class='active' disabled='disabled'"/>
                            <c:if test="${isAuthorized}">
                                <c:set var="disableBtn" value=""/>
                            </c:if>
                            <input type="submit" name="cancel" id="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="save" id="save"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>" ${disableBtn }/>
                        </td>
                    </tr>
                </table>
            </div>
        </form:form>

    </div>
</div>
<%@include file="includes/footer.jsp" %>