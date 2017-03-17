<%@include file="includes/header.jsp" %>

<%
    String slocale = RequestContextUtils.getLocale(request).toString();
%>
<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {
        $("#noOfClones").focus();
    }
    $(document).ready(function () {
    	$("#synchToSource1").click(function () {
            var thisCheck = $(this);
            if (thisCheck.is(':checked')) {
                $("#linkToSource1").attr('checked', true);
            }
        });
    	$("#linkToSource1").click(function () {
            var thisCheck = $(this);
            if (!thisCheck.is(':checked')) {
                $("#synchToSource1").attr('checked', false);
            }
        });    	
        $(".all_sel").click(function () {
            var thisCheck = $(this);
            if (thisCheck.is(':checked')) {
                $(".mod_sel").attr('checked', true);
            }
        });

        $(".mod_sel").click(function () {
            $(".all_sel").attr('checked', false);
        });

        $("#cloneContactNote1").click(function () {
            var thisCheck = $(this);
            if (thisCheck.is(':checked')) {
                $("#cloneContact1").attr('checked', true);
            }
        });
        $("#cloneContact1").click(function () {
            var thisCheck = $(this);
            if (!thisCheck.is(':checked')) {
                $("#cloneContactNote1").attr('checked', false);
            }
        });
        
        //case note, case category note and case governance note relaions
        $("#cloneCaseNote1").click(function () {
        	var src = "${caseCloneFormBean.caseCategoryNote}";
        	var src1 = "${caseCloneFormBean.caseGovernanceNote}";
            var thisCheck = $(this);
            if (thisCheck.is(':checked')) {
                if(src == 'true')
                	$("#cloneCaseCategory1").attr('checked', true);
                if(src1 == 'true')
                	$("#cloneCaseGovernance1").attr('checked', true);
            }
        });
        
        $("#cloneCaseCategory1").click(function () {
        	var src = "${caseCloneFormBean.caseCategoryNote}";
        	var src1 = "${caseCloneFormBean.caseGovernanceNote}";
            var thisCheck = $(this);
            if (thisCheck.is(':checked')) {               
                if(src == 'true'){
                	$("#cloneCaseNote1").attr('checked', true);
                	if(src1 == 'true')
                		$("#cloneCaseGovernance1").attr('checked', true);
                }
            }
        });
        
        $("#cloneCaseGovernance1").click(function () {
        	var src = "${caseCloneFormBean.caseGovernanceNote}";
        	var src1 = "${caseCloneFormBean.caseCategoryNote}";
            var thisCheck = $(this);
            if (thisCheck.is(':checked')) {               
                if(src == 'true') {
                	$("#cloneCaseNote1").attr('checked', true);
                	if(src1 == 'true')
                		$("#cloneCaseCategory1").attr('checked', true);
                }
            }
        });
        
        $("#cloneCaseNote1").click(function () {
        	var src = "${caseCloneFormBean.caseCategoryNote}";
        	var src1 = "${caseCloneFormBean.caseGovernanceNote}";
            var thisCheck = $(this);
            if (!thisCheck.is(':checked')) {
            	if(src == 'true')
                	$("#cloneCaseCategory1").attr('checked', false);
            	if(src1 == 'true')
                	$("#cloneCaseGovernance1").attr('checked', false);
            }
        });
        
        $("#cloneCaseCategory1").click(function () {
        	var src = "${caseCloneFormBean.caseCategoryNote}";
        	var src1 = "${caseCloneFormBean.caseGovernanceNote}";
            var thisCheck = $(this);
            if (!thisCheck.is(':checked')) {
            	if(src == 'true')
                	$("#cloneCaseNote1").attr('checked', false);
            	if(src1 == 'true')
                	$("#cloneCaseGovernance1").attr('checked', false);
            }
        });
        
        $("#cloneCaseGovernance1").click(function () {
        	var src = "${caseCloneFormBean.caseGovernanceNote}";
        	var src1 = "${caseCloneFormBean.caseCategoryNote}";
            var thisCheck = $(this);
            if (!thisCheck.is(':checked')) {
            	if(src == 'true')
                	$("#cloneCaseNote1").attr('checked', false);
            	if(src1 == 'true')
                	$("#cloneCaseCategory1").attr('checked', false);
            }
        });
		//product note and product category note relation
        $("#cloneProductNote1").click(function () {
        	var src = "${caseCloneFormBean.productCategoryNote}";
            var thisCheck = $(this);
            if (thisCheck.is(':checked')) {
                $("#cloneProduct1").attr('checked', true);
                if(src == 'true')
                	$("#cloneProductCategory1").attr('checked', true);

            }
        });
        
        $("#cloneProductCategory1").click(function () {
        	var src = "${caseCloneFormBean.productCategoryNote}";
            var thisCheck = $(this);
            if (thisCheck.is(':checked')) {
                $("#cloneProduct1").attr('checked', true);
                if(src == 'true')
                	$("#cloneProductNote1").attr('checked', true);

            }
        });
        
        $("#cloneProductNote1").click(function () {
        	var src = "${caseCloneFormBean.productCategoryNote}";
            var thisCheck = $(this);
            if (!thisCheck.is(':checked')) {
            	if(src == 'true')
                	$("#cloneProductCategory1").attr('checked', false);
            }
        });
        
        $("#cloneProductCategory1").click(function () {
        	var src = "${caseCloneFormBean.productCategoryNote}";
            var thisCheck = $(this);
            if (!thisCheck.is(':checked')) {
            	if(src == 'true')
                	$("#cloneProductNote1").attr('checked', false);

            }
        });
        
        $("#cloneProductSpecification1").click(function () {
            var thisCheck = $(this);
            if (thisCheck.is(':checked')) {
                $("#cloneProduct1").attr('checked', true);
            }
        });
        $("#cloneProductOtherName1").click(function () {
            var thisCheck = $(this);
            if (thisCheck.is(':checked')) {
                $("#cloneProduct1").attr('checked', true);
            }
        });
        $("#cloneProduct1").click(function () {
            var thisCheck = $(this);
            if (!thisCheck.is(':checked')) {
                $("#cloneProductNote1").attr('checked', false);
                $("#cloneProductCategory1").attr('checked', false);
                $("#cloneProductSpecification1").attr('checked', false);
                $("#cloneProductOtherName1").attr('checked', false);
                $("#clonePeriodsOfPermission1").attr('checked', false);
            }
        });
        $("#cloneSubjectXMeta1").click(function () {
            var thisCheck = $(this);
            if (!thisCheck.is(':checked')) {
                $("#cloneSubjectXCategory1").attr('checked', false);
                $("#clonePeriodsOfPermission1").attr('checked', false);

            }
        });
        $("#clonePeriodsOfPermission1").click(function () {
            var thisCheck = $(this);
            if (thisCheck.is(':checked')) {
                $("#cloneProduct1").attr('checked', true);
                $("#cloneSubjectXMeta1").attr('checked', true);
            }
        });
        $("#cloneSubjectXCategory1").click(function () {
            var thisCheck = $(this);
            if (thisCheck.is(':checked')) {
                $("#cloneSubjectXMeta1").attr('checked', true);
            }
        });
        $('#subject_sel').change(function () {
            if ($(this).attr('value') == "1") {
                $('#subject_product').removeClass('input_hidden');
                $('#subject_x').addClass('input_hidden');
            }
            else if ($(this).attr('value') == "3") {
                $('#subject_product').addClass('input_hidden');
                $('#subject_x').addClass('input_hidden');
                $("#cloneContact1").attr('checked', true);
            }
            else {
                var lbl = "<div id='subjectX_meta_label'>" + $(this).find('option:selected').text() + "</div>";
                $('#subjectX_meta_label').replaceWith(lbl);
                var subjName = $(this).find('option:selected').text();
                var subjCatLbl = subjName + " Categories";
                if ('Produit' == "<spring:message code="caseEdit_CaseCloneForm.product" text="caseEdit_CaseCloneForm.product"/>") {
                    subjCatLbl = "Catégories de " + subjName.toLowerCase();
                }
                var cat_lbl = "<div id='subjectX_category_label'>" + subjCatLbl + "</div>";
                $('#subjectX_category_label').replaceWith(cat_lbl);
                $('#subject_product').addClass('input_hidden');
                $('#subject_x').removeClass('input_hidden');
                $("#cloneSubjectXMeta1").attr('checked', true);
            }
        });
        setSubject();
    });

    function setSubject() {
        if ($('#subject_sel').attr('value') == "1") {
            $('#subject_product').removeClass('input_hidden');
            $('#subject_x').addClass('input_hidden');
        }
        else if ($('#subject_sel').attr('value') == "3") {
            $('#subject_product').addClass('input_hidden');
            $('#subject_x').addClass('input_hidden');
            $("#cloneContact1").attr('checked', true);
        }
        else {
            var lbl = "<div id='subjectX_meta_label'>" + $('#subject_sel').find('option:selected').text() + "</div>";
            $('#subjectX_meta_label').replaceWith(lbl);
            var subjName = $('#subject_sel').find('option:selected').text();
            var subjCatLbl = subjName + " Categories";
            if ('Produit' == "<spring:message code="caseEdit_CaseCloneForm.product" text="caseEdit_CaseCloneForm.product"/>") {
                subjCatLbl = "Catégories de " + subjName.toLowerCase();
            }
            var cat_lbl = "<div id='subjectX_category_label'>" + subjCatLbl + "</div>";
            $('#subjectX_category_label').replaceWith(cat_lbl);
            $('#subject_product').addClass('input_hidden');
            $('#subject_x').removeClass('input_hidden');
            $("#cloneSubjectXMeta1").attr('checked', true);
        }
    }
    ;
</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="caseEdit_CaseMetaForm">

        <h1><spring:message code="caseEdit_CaseCloneForm.title" text="caseEdit_CaseCloneForm.title"/></h1>
        <form:form action="${contextPath}/app/caseedit_caseclone.htm"
                   modelAttribute="caseCloneFormBean"
                   name="frm"
                   method="post"
                   onsubmit="return validate();">

            <span><spring:message code="caseEdit.form.error.legend" text="caseEdit.form.error.legend"/></span>
            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <form:input path="id" id="id" type="hidden"/>
            <form:input path="caseNo" id="caseNo" type="hidden"/>
            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${caseCloneFormBean.prompt }</strong></form:label>
            </p>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><spring:message code="caseEdit_CaseCloneForm.sourceCaseNo"
                                                        text="caseEdit_CaseCloneForm.sourceCaseNo"/></td>
                    <td class="frm-fld"><strong>${caseCloneFormBean.caseNo}</strong></td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld">
                        <div id="src_tombstone_data">
                            <%@include file="tombstone.jsp" %>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"></td>
                    <td class="frm-fld"><br/></td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <span class="required"> </span>
                        <spring:message code="caseEdit_CaseCloneForm.noOfClone"
                                        text="caseEdit_CaseCloneForm.noOfClone"/>
                    </td>
                    <td class="frm-fld">
                        <form:input path="noOfClones" id="noOfClones" tabindex="1" maxlength="10" size="10"/>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseCloneForm.linkToSource"
                                        text="caseEdit_CaseCloneForm.linkToSource"/>
                    </td>
                    <td class="frm-fld">
                        <c:choose>
                            <c:when test="${caseCloneFormBean.enableLinkToSource}">
                                <form:checkbox path="linkToSource" tabindex="2"/>
                            </c:when>
                            <c:otherwise>
                                <form:checkbox path="linkToSource" tabindex="2" disabled="true"/>
                            </c:otherwise>
                        </c:choose>
                    </td>
                </tr>
                
                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseCloneForm.synchToSource"
                                        text="caseEdit_CaseCloneForm.synchToSource"/>
                    </td>
                    <td class="frm-fld">
                        <c:choose>
                            <c:when test="${caseCloneFormBean.enableSynchToSource}">
                                <form:checkbox path="synchToSource" tabindex="3"/>
                            </c:when>
                            <c:otherwise>
                                <form:checkbox path="synchToSource" tabindex="3" disabled="true"/>
                            </c:otherwise>
                        </c:choose>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseCloneForm.caseSubject"
                                        text="caseEdit_CaseCloneForm.caseSubject"/>
                    </td>
                    <td class="frm-fld">
                        <form:select path="subjectDefinitionId" tabindex="4" id="subject_sel">
                            <form:options items="${caseCloneFormBean.subjectDefinitionMap}"/>
                        </form:select>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl"><br/>
                    </td>
                    <td class="frm-fld">
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl">
                        <spring:message code="caseEdit_CaseCloneForm.prompt.sectionSelection"
                                        text="caseEdit_CaseCloneForm.prompt.sectionSelection"/>
                    </td>
                    <td class="frm-fld">

                        <!-- selection panel start -->
                        <div class="one_column">
                            <div class="input_item">
                                <div class="input_lbl">
                                    <spring:message code="caseEdit_CaseCloneForm.all"
                                                    text="caseEdit_CaseCloneForm.all"/>
                                </div>
                                <div class="input_fld">
                                    <form:checkbox path="cloneAll" tabindex="5" cssClass="all_sel"/>
                                </div>
                            </div>
                        </div>
                        <div class="two_column">
                            <div class="column_1">
                                <div class="input_item">
                                    <div class="input_lbl">
                                        <spring:message code="caseEdit_CaseCloneForm.crosswalk"
                                                        text="caseEdit_CaseCloneForm.crosswalk"/>
                                    </div>
                                    <div class="input_fld">
                                        <form:checkbox path="cloneCrosswalk" tabindex="6" cssClass="mod_sel"/>
                                    </div>
                                </div>
                                <div class="input_item">
                                    <div class="input_lbl">
                                        <spring:message code="caseEdit_CaseCloneForm.caseNote"
                                                        text="caseEdit_CaseCloneForm.caseNote"/>
                                    </div>
                                    <div class="input_fld">
                                        <form:checkbox path="cloneCaseNote" tabindex="7" cssClass="mod_sel"/>
                                    </div>
                                </div>
                                <div class="input_item">
                                    <div class="input_lbl">
                                        <spring:message code="caseEdit_CaseCloneForm.caseCategory"
                                                        text="caseEdit_CaseCloneForm.caseCategory"/>
                                    </div>
                                    <div class="input_fld">
                                        <form:checkbox path="cloneCaseCategory" tabindex="8" cssClass="mod_sel"/>
                                    </div>
                                </div>
                                <div class="input_item">
                                    <div class="input_lbl">
                                        <spring:message code="caseEdit_CaseCloneForm.caseGovernance"
                                                        text="caseEdit_CaseCloneForm.caseGovernance"/>
                                    </div>
                                    <div class="input_fld">
                                        <form:checkbox path="cloneCaseGovernance" tabindex="9" cssClass="mod_sel"/>
                                    </div>
                                </div>
                                <div id="subject_product">
                                    <div class="input_item">
                                        <div class="input_lbl">
                                            <spring:message code="caseEdit_CaseCloneForm.product"
                                                            text="caseEdit_CaseCloneForm.product"/>
                                        </div>
                                        <div class="input_fld">
                                            <form:checkbox path="cloneProduct" tabindex="10" cssClass="mod_sel"/>
                                        </div>
                                    </div>
                                    <div class="input_item">
                                        <div class="input_lbl">
                                            <spring:message code="caseEdit_CaseCloneForm.productSpecification"
                                                            text="caseEdit_CaseCloneForm.productSpecification"/>
                                        </div>
                                        <div class="input_fld">
                                            <form:checkbox path="cloneProductSpecification" tabindex="11"
                                                           cssClass="mod_sel"/>
                                        </div>
                                    </div>
                                    <div class="input_item">
                                        <div class="input_lbl">
                                            <spring:message code="caseEdit_CaseCloneForm.productNote"
                                                            text="caseEdit_CaseCloneForm.productNote"/>
                                        </div>
                                        <div class="input_fld">
                                            <form:checkbox path="cloneProductNote" tabindex="12" cssClass="mod_sel"/>
                                        </div>
                                    </div>
                                    <div class="input_item">
                                        <div class="input_lbl">
                                            <spring:message code="caseEdit_CaseCloneForm.productCategory"
                                                            text="caseEdit_CaseCloneForm.productCategory"/>
                                        </div>
                                        <div class="input_fld">
                                            <form:checkbox path="cloneProductCategory" tabindex="13"
                                                           cssClass="mod_sel"/>
                                        </div>
                                    </div>
                                    <div class="input_item">
                                        <div class="input_lbl">
                                            <spring:message code="caseEdit_CaseCloneForm.productOtherName"
                                                            text="caseEdit_CaseCloneForm.productOtherName"/>
                                        </div>
                                        <div class="input_fld">
                                            <form:checkbox path="cloneProductOtherName" tabindex="14"
                                                           cssClass="mod_sel"/>
                                        </div>
                                    </div>
                                </div>
                                <div id="subject_x" class="input_hidden">
                                    <div class="input_item">
                                        <div class="input_lbl">
                                            <div id="subjectX_meta_label">
                                                qqq
                                            </div>
                                        </div>
                                        <div class="input_fld">
                                            <form:checkbox path="cloneSubjectXMeta" tabindex="15" cssClass="mod_sel"/>
                                        </div>
                                    </div>
                                    <div class="input_item">
                                        <div class="input_lbl">
                                            <div id="subjectX_category_label">
                                                www
                                            </div>
                                        </div>
                                        <div class="input_fld">
                                            <form:checkbox path="cloneSubjectXCategory" tabindex="16"
                                                           cssClass="mod_sel"/>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="column_2">
                                <div class="input_item">
                                    <div class="input_lbl">
                                        <spring:message code="caseEdit_CaseCloneForm.periodsOfPermission"
                                                        text="caseEdit_CaseCloneForm.periodsOfPermission"/>
                                    </div>
                                    <div class="input_fld">
                                        <form:checkbox path="clonePeriodsOfPermission" tabindex="17"
                                                       cssClass="mod_sel"/>
                                    </div>
                                </div>
                                <div class="input_item">
                                    <div class="input_lbl">
                                        <spring:message code="caseEdit_CaseCloneForm.contact"
                                                        text="caseEdit_CaseCloneForm.contact"/>
                                    </div>
                                    <div class="input_fld">
                                        <form:checkbox path="cloneContact" tabindex="18" cssClass="mod_sel"/>
                                    </div>
                                </div>
                                <div class="input_item">
                                    <div class="input_lbl">
                                        <spring:message code="caseEdit_CaseCloneForm.contactNote"
                                                        text="caseEdit_CaseCloneForm.contactNote"/>
                                    </div>
                                    <div class="input_fld">
                                        <form:checkbox path="cloneContactNote" tabindex="19" cssClass="mod_sel"/>
                                    </div>
                                </div>
                                <div class="input_item">
                                    <div class="input_lbl">
                                        <spring:message code="caseEdit_CaseCloneForm.resource"
                                                        text="caseEdit_CaseCloneForm.resource"/>
                                    </div>
                                    <div class="input_fld">
                                        <form:checkbox path="cloneResource" tabindex="20" cssClass="mod_sel"/>
                                    </div>
                                </div>
                                <div class="input_item">
                                    <div class="input_lbl">
                                        <spring:message code="caseEdit_CaseCloneForm.internalDocument"
                                                        text="caseEdit_CaseCloneForm.internalDocument"/>
                                    </div>
                                    <div class="input_fld">
                                        <form:checkbox path="cloneInternalDocument" tabindex="21" disabled="true"/>
                                    </div>
                                </div>
                                <div class="input_item">
                                    <div class="input_lbl">
                                        <spring:message code="caseEdit_CaseCloneForm.externalDocument"
                                                        text="caseEdit_CaseCloneForm.externalDocument"/>
                                    </div>
                                    <div class="input_fld">
                                        <form:checkbox path="cloneExternalDocument" tabindex="22" disabled="true"/>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- selection panel end -->

                    </td>
                </tr>
            </table>
            </td>
            </tr>
            </table>

            <br/>

            <div class="button-container alignCenter">
                <table width="100%">
                    <tr>
                        <td align="center">
                 	<span class="caseEditPrompt">
                 	<spring:message code="caseEdit_CaseCloneForm.prompt.save"
                                    text="caseEdit_CaseCloneForm.prompt.save"/>
                 	</span>
                            <br/><br/>
                        </td>
                    </tr>
                    <tr>
                        <td align="center">
                            <input type="submit" name="cancel" tabindex="23"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="save" tabindex="24"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>
                        </td>
                    </tr>
                </table>
            </div>
        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>
