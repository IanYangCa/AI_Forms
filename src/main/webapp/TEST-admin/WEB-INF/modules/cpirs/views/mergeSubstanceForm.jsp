<%@include file="includes/header.jsp" %>
<%@include file="archiveWizard_SubstanceIndexDisplay.jsp" %>

<%
    String slocale = RequestContextUtils.getLocale(request).toString();
%>


<script type="text/javascript">
    var modeControls = new Array();

    function validate() {
        return true;
    }
    function setFocus() {
        modeControls.push(document.getElementById("mode1"));
        modeControls.push(document.getElementById("mode2"));
        modeControls.push(document.getElementById("mode3"));
        modeControls.push(document.getElementById("mode4"));
        //modeControls.push(document.getElementById("mode5"));
        //modeControls.push(document.getElementById("mode6"));
        //modeControls.push(document.getElementById("mode7"));
        //modeControls.push(document.getElementById("mode8"));
        //modeControls.push(document.getElementById("mode9"));
        //modeControls.push(document.getElementById("mode10"));
        //modeControls.push(document.getElementById("mode11"));
        $("#mode1").focus();
    }

    function flipMode(dropDown) {
        var key = dropDown.options[dropDown.selectedIndex].value;
        var index = dropDown.id.substring(4);
        var tdCase = document.getElementById("fldcase" + index);
        var tdRef = document.getElementById("fldref" + index);
        switch (key) {
            case "0": //SAME
                tdCase.setAttribute("class", "frm-fld-mrg");
                tdRef.setAttribute("class", "frm-fld-mrg");
                break;
            case "1": //LEFT
                tdCase.setAttribute("class", "frm-fld-mrg-active ");
                tdRef.setAttribute("class", "frm-fld-mrg-inactive");
                break;
            case "2": //RIGHT
                tdCase.setAttribute("class", "frm-fld-mrg-inactive");
                tdRef.setAttribute("class", "frm-fld-mrg-active");
                break;
        }
    }

    function flipMaster(dropDown) {
        var key = dropDown.options[dropDown.selectedIndex].value;
        $.each(modeControls, function (index, control) {
            control.value = key;
            flipMode(control);
        });
    }

</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="mergesubstanceForm">

        <form:form action="${contextPath}/app/merge_substance.htm"
                   modelAttribute="mergeSubstanceFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">

            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <form:input path="caseId" id="caseId" type="hidden"/>
            <form:input path="caseNo" id="caseNo" type="hidden"/>
            <form:input path="subjectId" id="subjectId" type="hidden"/>
            <form:input path="referenceId" id="referenceId" type="hidden"/>
            <form:input path="navMode" id="navMode" type="hidden"/>

            <form:input path="substanceRegulatoryType" id="substanceRegulatoryType" type="hidden"/>
            <form:input path="substanceRegulatoryId" id="substanceRegulatoryId" type="hidden"/>
            <form:input path="substanceName" id="substanceName" type="hidden"/>
            <form:input path="substanceStatus" id="substanceStatus" type="hidden"/>
            <!-- <form:input path="substanceIuclidId" id="substanceIuclidId" type="hidden"/>
            <form:input path="substanceConditionIdEn" id="substanceConditionIdEn" type="hidden"/>
            <form:input path="substanceConditionIdFr" id="substanceConditionIdFr" type="hidden"/>
            <form:input path="substanceConditionsEn" id="substanceConditionsEn" type="hidden"/>
            <form:input path="substanceConditionsFr" id="substanceConditionsFr" type="hidden"/>
            <form:input path="substanceSearchStatusEn" id="substanceSearchStatusEn" type="hidden"/>
            <form:input path="substanceSearchStatusFr" id="substanceSearchStatusFr" type="hidden"/>
            -->
            <form:input path="referenceRegulatoryType" id="referenceRegulatoryType" type="hidden"/>
            <form:input path="referenceRegulatoryId" id="referenceRegulatoryId" type="hidden"/>
            <form:input path="referenceName" id="referenceName" type="hidden"/>
            <form:input path="referenceStatus" id="referenceStatus" type="hidden"/>
            <!-- <form:input path="referenceIuclidId" id="referenceIuclidId" type="hidden"/>
            <form:input path="referenceConditionIdEn" id="referenceConditionIdEn" type="hidden"/>
            <form:input path="referenceConditionIdFr" id="referenceConditionIdFr" type="hidden"/>
            <form:input path="referenceConditionsEn" id="referenceConditionsEn" type="hidden"/>
            <form:input path="referenceConditionsFr" id="referenceConditionsFr" type="hidden"/>
            <form:input path="referenceSearchStatusEn" id="referenceSearchStatusEn" type="hidden"/>
            <form:input path="referenceSearchStatusFr" id="referenceSearchStatusFr" type="hidden"/>
            -->


            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${mergeSubstanceFormBean.prompt}</strong></form:label>
            </p>

            <%
                if ("ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
            %>
            <h1><spring:message code="mergeSubstanceForm.archiveWizard.pageTitle"
                                text="mergeSubstanceForm.archiveWizard.pageTitle"/></h1>
            <%
            } else {
            %>
            <h1><spring:message code="mergeSubstanceForm.pageTitle" text="mergeSubstanceForm.pageTitle"/></h1>
            <%
                }
            %>

            <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
            %>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseSubstanceForm.prompt.archivingText"
                                                         text="archiveWizard_CaseProductForm.prompt.archivingText"/></span>
            <span class="caseEditPrompt"><%=substanceIndex%> </span>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseSubstanceForm.prompt.of"
                                                         text="archiveWizard_CaseSubstanceForm.prompt.of"/></span>
            <span class="caseEditPrompt"><%=substanceListSize%> </span>
            <%} %>

            <table class="form-table">

                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeSubstanceForm.caseNo"
                                                         text="mergeSubstanceForm.caseNo"/></td>
                    <td class="frm-fld-mrg">
                            ${mergeSubstanceFormBean.caseNo}
                    </td>
                    <td class="frm-fld-mrgctl">
                    </td>
                    <td class="frm-fld-mrg">
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeSubstanceForm.programName"/>:</td>
                    <td class="frm-fld-mrg">${mergeSubstanceFormBean.programName}</td>

                    <td class="frm-fld-mrgctl">
                    </td>
                    <td class="frm-fld-mrg">
                    </td>

                </tr>
                <tr>
                    <td class="frm-lbl2">&nbsp;
                    </td>
                    <td class="frm-fld-mrg">
                    </td>
                    <td class="frm-fld-mrgctl">
                    </td>
                    <td class="frm-fld-mrg">
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl2"></td>
                    <td class="frm-fld-mrg">
                        <spring:message code="mergeSubstanceForm.substanceColumn"
                                        text="mergeSubstanceForm.substanceColumn"/>
                    </td>
                    <td class="frm-fld-mrgctl">
                    </td>
                    <td class="frm-fld-mrg">
                        <spring:message code="mergeSubstanceForm.referenceColumn"
                                        text="mergeSubstanceForm.referenceColumn"/>
                    </td>
                </tr>

                <tr>
                    <td colspan="4">
                        <hr/>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeSubstanceForm.regulatoryType"
                                                         text="mergeSubstanceForm.regulatoryType"/></td>
                    <td id="fldcase1" class="frm-fld-mrg">
                        <category:display categoryId="${mergeSubstanceFormBean.substanceRegulatoryType}"/>
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode1" path="modeRegulatoryType" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeSubstanceFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref1" class="frm-fld-mrg">
                        <category:display categoryId="${mergeSubstanceFormBean.referenceRegulatoryType}"/>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeSubstanceForm.regulatoryId"
                                                         text="mergeSubstanceForm.regulatoryId"/></td>
                    <td id="fldcase2" class="frm-fld-mrg">
                            ${mergeSubstanceFormBean.substanceRegulatoryId}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode2" path="modeRegulatoryId" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeSubstanceFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref2" class="frm-fld-mrg">
                            ${mergeSubstanceFormBean.referenceRegulatoryId}
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeSubstanceForm.name"
                                                         text="mergeSubstanceForm.name"/></td>
                    <td id="fldcase3" class="frm-fld-mrg">
                            ${mergeSubstanceFormBean.substanceName}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode3" path="modeName" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeSubstanceFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref3" class="frm-fld-mrg">
                            ${mergeSubstanceFormBean.referenceName}
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeSubstanceForm.status"
                                                         text="mergeSubstanceForm.status"/></td>
                    <td id="fldcase4" class="frm-fld-mrg">
                        <category:display categoryId="${mergeSubstanceFormBean.substanceStatus}"/>
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode4" path="modeStatus" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeSubstanceFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref4" class="frm-fld-mrg">
                        <category:display categoryId="${mergeSubstanceFormBean.referenceStatus}"/>
                    </td>
                </tr>
                <!--
	        <tr>
	            <td class="frm-lbl2"><spring:message code="mergeSubstanceForm.iuclidId" text="mergeSubstanceForm.iuclidId"/></td>
	            <td id="fldcase5" class="frm-fld-mrg">
					${mergeSubstanceFormBean.substanceIuclidId}
				</td>
	            <td class="frm-fld-mrgctl">
					<form:select id="mode5" path="modeIuclidId" style="width: 4em;" onchange="flipMode(this)">
						<form:options items="${mergeSubstanceFormBean.modeMap}"/>
					</form:select>
	            </td>
	            <td id="fldref5" class="frm-fld-mrg">
					${mergeSubstanceFormBean.referenceIuclidId}
				</td>
	        </tr>
	        <tr>
	            <td class="frm-lbl2"><spring:message code="mergeSubstanceForm.conditionIdEn" text="mergeSubstanceForm.conditionIdEn"/></td>
	            <td id="fldcase6" class="frm-fld-mrg">
					${mergeSubstanceFormBean.substanceConditionIdEn}
				</td>
	            <td class="frm-fld-mrgctl">
					<form:select id="mode6" path="modeConditionIdEn" style="width: 4em;" onchange="flipMode(this)">
						<form:options items="${mergeSubstanceFormBean.modeMap}"/>
					</form:select>
	            </td>
	            <td id="fldref6" class="frm-fld-mrg">
					${mergeSubstanceFormBean.referenceConditionIdEn}
				</td>
	        </tr>
	        <tr>
	            <td class="frm-lbl2"><spring:message code="mergeSubstanceForm.conditionIdFr" text="mergeSubstanceForm.conditionIdFr"/></td>
	            <td id="fldcase7" class="frm-fld-mrg">
					${mergeSubstanceFormBean.substanceConditionIdFr}
				</td>
	            <td class="frm-fld-mrgctl">
					<form:select id="mode7" path="modeConditionIdFr" style="width: 4em;" onchange="flipMode(this)">
						<form:options items="${mergeSubstanceFormBean.modeMap}"/>
					</form:select>
	            </td>
	            <td id="fldref7" class="frm-fld-mrg">
					${mergeSubstanceFormBean.referenceConditionIdFr}
				</td>
	        </tr>
	        <tr>
	            <td class="frm-lbl2"><spring:message code="mergeSubstanceForm.conditionsEn" text="mergeSubstanceForm.conditionsEn"/></td>
	            <td id="fldcase8" class="frm-fld-mrg">
					${mergeSubstanceFormBean.substanceConditionsEn}
				</td>
	            <td class="frm-fld-mrgctl">
					<form:select id="mode8" path="modeConditionsEn" style="width: 4em;" onchange="flipMode(this)">
						<form:options items="${mergeSubstanceFormBean.modeMap}"/>
					</form:select>
	            </td>
	            <td id="fldref8" class="frm-fld-mrg">
					${mergeSubstanceFormBean.referenceConditionsEn}
				</td>
	        </tr>
	        <tr>
	            <td class="frm-lbl2"><spring:message code="mergeSubstanceForm.conditionsFr" text="mergeSubstanceForm.conditionsFr"/></td>
	            <td id="fldcase9" class="frm-fld-mrg">
					${mergeSubstanceFormBean.substanceConditionsFr}
				</td>
	            <td class="frm-fld-mrgctl">
					<form:select id="mode9" path="modeConditionsFr" style="width: 4em;" onchange="flipMode(this)">
						<form:options items="${mergeSubstanceFormBean.modeMap}"/>
					</form:select>
	            </td>
	            <td id="fldref9" class="frm-fld-mrg">
					${mergeSubstanceFormBean.referenceConditionsFr}
				</td>
	        </tr>
	        <tr>
	            <td class="frm-lbl2"><spring:message code="mergeSubstanceForm.searchStatusEn" text="mergeSubstanceForm.searchStatusEn"/></td>
	            <td id="fldcase10" class="frm-fld-mrg">
					${mergeSubstanceFormBean.substanceSearchStatusEn}
				</td>
	            <td class="frm-fld-mrgctl">
					<form:select id="mode10" path="modeSearchStatusEn" style="width: 4em;" onchange="flipMode(this)">
						<form:options items="${mergeSubstanceFormBean.modeMap}"/>
					</form:select>
	            </td>
	            <td id="fldref10" class="frm-fld-mrg">
					${mergeSubstanceFormBean.referenceSearchStatusEn}
				</td>
	        </tr>
	        <tr>
	            <td class="frm-lbl2"><spring:message code="mergeSubstanceForm.searchStatusFr" text="mergeSubstanceForm.searchStatusFr"/></td>
	            <td id="fldcase11" class="frm-fld-mrg">
					${mergeSubstanceFormBean.substanceSearchStatusFr}
				</td>
	            <td class="frm-fld-mrgctl">
					<form:select id="mode11" path="modeSearchStatusFr" style="width: 4em;" onchange="flipMode(this)">
						<form:options items="${mergeSubstanceFormBean.modeMap}"/>
					</form:select>
	            </td>
	            <td id="fldref11" class="frm-fld-mrg">
					${mergeSubstanceFormBean.referenceSearchStatusFr}
				</td>
	        </tr>
         -->
                <tr>
                    <td class="frm-lbl2">&nbsp;</td>
                    <td id="fldcaseM" class="frm-fld-mrg">&nbsp;</td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="modeMaster" path="modeMaster" style="width: 4em;" onchange="flipMaster(this)">
                            <form:options items="${mergeSubstanceFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldrefM" class="frm-fld-mrg">&nbsp;</td>
                </tr>
            </table>
            <br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td>
                            <%
                                if ("ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
                            %>
                            <input type="submit" name="cancel"
                                   value="<spring:message code="formButton.cancelArchival" text="formButton.cancelArchival"/>"/>
                            <input type="submit" name="next"
                                   value="<spring:message code="formButton.nextStep" text="formButton.nextStep"/>"/>

                            <%
                            } else {
                            %>
                            <input type="submit" name="cancel"
                                   value="<spring:message code="formButton.cancel" text="formButton.cancel"/>"/>
                            <input type="submit" name="save"
                                   value="<spring:message code="formButton.save" text="formButton.save"/>"/>
                            <%
                                }
                            %>
                        </td>
                    </tr>
                </table>
            </div>
        </form:form>

    </div>
</div>
<%@include file="includes/footer.jsp" %>
