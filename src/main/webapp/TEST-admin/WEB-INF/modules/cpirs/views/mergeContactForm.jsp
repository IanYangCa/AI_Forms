<%@ page import="hc.radar.app.util.CategoryHelper" %>
<%@ page import="hc.radar.app.controller.MergeContactFormBean" %>

<%@include file="includes/header.jsp" %>
<%@include file="archiveWizard_ContactIndexDisplay.jsp" %>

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
        modeControls.push(document.getElementById("mode5"));
        modeControls.push(document.getElementById("mode6"));
        modeControls.push(document.getElementById("mode7"));
        modeControls.push(document.getElementById("mode8"));
        modeControls.push(document.getElementById("mode9"));
        modeControls.push(document.getElementById("mode10"));
        modeControls.push(document.getElementById("mode11"));
        modeControls.push(document.getElementById("mode12"));
        modeControls.push(document.getElementById("mode13"));
        modeControls.push(document.getElementById("mode14"));
        modeControls.push(document.getElementById("mode15"));
        modeControls.push(document.getElementById("mode16"));
        modeControls.push(document.getElementById("mode18"));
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

<% MergeContactFormBean mergeContactFormBean = (MergeContactFormBean) request.getSession().getAttribute("mergeContactFormBean");
    CategoryHelper categoryHelper = (CategoryHelper) request.getSession().getAttribute("categoryHelper");
%>

<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="mergeContactForm">


        <form:form action="${contextPath}/app/merge_contact.htm"
                   modelAttribute="mergeContactFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">

            <%--
            <div class="form-required-msg"><spring:message code="label.fields.mandatory" /></div>
             --%>
            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <form:input path="caseId" id="caseId" type="hidden"/>
            <form:input path="caseNo" id="caseNo" type="hidden"/>
            <form:input path="contactId" id="contactId" type="hidden"/>
            <form:input path="referenceId" id="referenceId" type="hidden"/>
            <form:input path="navMode" id="navMode" type="hidden"/>

            <form:input path="contactBusinessName" id="contactBusinessName" type="hidden"/>
            <form:input path="contactAlternateBusinessName" id="contactAlternateBusinessName" type="hidden"/>
            <form:input path="contactName" id="contactName" type="hidden"/>
            <form:input path="contactTitle" id="contactTitle" type="hidden"/>
            <form:input path="contactAddress" id="contactAddress" type="hidden"/>
            <form:input path="contactCity" id="contactCity" type="hidden"/>
            <form:input path="contactPostalCode" id="contactPostalCode" type="hidden"/>
            <form:input path="contactOrganizationIdentifier" id="contactOrganizationIdentifier" type="hidden"/>
            <form:input path="contactProvinceRegion" id="contactProvinceRegion" type="hidden"/>
            <form:input path="contactCountry" id="contactCountry" type="hidden"/>
            <form:input path="contactContactInfo1" id="contactContactInfo1" type="hidden"/>
            <form:input path="contactContactInfo2" id="contactContactInfo2" type="hidden"/>
            <form:input path="contactContactInfo3" id="contactContactInfo3" type="hidden"/>
            <form:input path="contactContactInfo4" id="contactContactInfo4" type="hidden"/>
            <form:input path="contactContactInfo5" id="contactContactInfo5" type="hidden"/>
            <form:input path="contactContactInfoType1" id="contactContactInfoType1" type="hidden"/>
            <form:input path="contactContactInfoType2" id="contactContactInfoType2" type="hidden"/>
            <form:input path="contactContactInfoType3" id="contactContactInfoType3" type="hidden"/>
            <form:input path="contactContactInfoType4" id="contactContactInfoType4" type="hidden"/>
            <form:input path="contactContactInfoType5" id="contactContactInfoType5" type="hidden"/>
            <form:input path="contactContactContext" id="contactContactContext" type="hidden"/>
            <form:input path="contactLanguage" id="contactLanguage" type="hidden"/>

            <form:input path="referenceBusinessName" id="referenceBusinessName" type="hidden"/>
            <form:input path="referenceAlternateBusinessName" id="referenceAlternateBusinessName" type="hidden"/>
            <form:input path="referenceName" id="referenceName" type="hidden"/>
            <form:input path="referenceTitle" id="referenceTitle" type="hidden"/>
            <form:input path="referenceAddress" id="referenceAddress" type="hidden"/>
            <form:input path="referenceCity" id="referenceCity" type="hidden"/>
            <form:input path="referencePostalCode" id="referencePostalCode" type="hidden"/>
            <form:input path="referenceProvinceRegion" id="referenceProvinceRegion" type="hidden"/>
            <form:input path="referenceCountry" id="referenceCountry" type="hidden"/>
            <form:input path="referenceContactInfo1" id="referenceContactInfo1" type="hidden"/>
            <form:input path="referenceContactInfo2" id="referenceContactInfo2" type="hidden"/>
            <form:input path="referenceContactInfo3" id="referenceContactInfo3" type="hidden"/>
            <form:input path="referenceContactInfo4" id="referenceContactInfo4" type="hidden"/>
            <form:input path="referenceContactInfo5" id="referenceContactInfo5" type="hidden"/>
            <form:input path="referenceContactInfoType1" id="referenceContactInfoType1" type="hidden"/>
            <form:input path="referenceContactInfoType2" id="referenceContactInfoType2" type="hidden"/>
            <form:input path="referenceContactInfoType3" id="referenceContactInfoType3" type="hidden"/>
            <form:input path="referenceContactInfoType4" id="referenceContactInfoType4" type="hidden"/>
            <form:input path="referenceContactInfoType5" id="referenceContactInfoType5" type="hidden"/>
            <form:input path="referenceContactContext" id="referenceContactContext" type="hidden"/>
            <form:input path="referenceLanguage" id="referenceLanguage" type="hidden"/>
            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${mergeContactFormBean.prompt }</strong></form:label>
            </p>

            <%
                if ("ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode) || "LINK_ARCHIVE_WIZARD".equalsIgnoreCase(mergeMode)) {
            %>
            <h1><spring:message code="mergeContactForm.archiveMode.pageTitle"
                                text="mergeContactForm.archiveMode.pageTitle"/></h1>
            <%
            } else {
            %>
            <h1><spring:message code="mergeContactForm.pageTitle" text="mergeContactForm.pageTitle"/></h1>
            <%
                }
            %>

            <% if (mergeMode.compareToIgnoreCase("ARCHIVE_WIZARD") == 0 || mergeMode.compareToIgnoreCase("LINK_ARCHIVE_WIZARD") == 0) {
            %>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseContactForm.prompt.archivingText"
                                                         text="archiveWizard_CaseContactForm.prompt.archivingText"/></span>
            <span class="caseEditPrompt"><%= contactIndex%> </span>
            <span class="caseEditPrompt"><spring:message code="archiveWizard_CaseContactForm.prompt.of"
                                                         text="archiveWizard_CaseContactForm.prompt.of"/></span>
            <span class="caseEditPrompt"><%=contactListSize%> </span>
            <%} %>
            <table class="form-table">
                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeContactForm.caseNo"
                                                         text="mergeContactForm.caseNo"/></td>
                    <td class="frm-fld-mrg">
                            ${mergeContactFormBean.caseNo}
                    </td>
                    <td class="frm-fld-mrgctl">
                    </td>
                    <td class="frm-fld-mrg">
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeContactForm.programName"/>:</td>
                    <td class="frm-fld-mrg">${mergeContactFormBean.programName}</td>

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
                        <spring:message code="mergeContactForm.contactColumn" text="mergeContactForm.contactColumn"/>
                    </td>
                    <td class="frm-fld-mrgctl">
                    </td>
                    <td class="frm-fld-mrg">
                        <spring:message code="mergeContactForm.referenceColumn"
                                        text="mergeContactForm.referenceColumn"/>
                    </td>
                </tr>
                <tr>
                    <td colspan="4">
                        <hr/>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeContactForm.businessName"
                                                         text="mergeContactForm.businessName"/></td>
                    <td id="fldcase1" class="frm-fld-mrg">
                            ${mergeContactFormBean.contactBusinessName}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode1" path="modeBusinessName" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeContactFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref1" class="frm-fld-mrg">
                            ${mergeContactFormBean.referenceBusinessName}
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeContactForm.alternateBusinessName"
                                                         text="mergeContactForm.alternateBusinessName"/></td>
                    <td id="fldcase2" class="frm-fld-mrg">
                            ${mergeContactFormBean.contactAlternateBusinessName}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode2" path="modeAlternateBusinessName" style="width: 4em;"
                                     onchange="flipMode(this)">
                            <form:options items="${mergeContactFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref2" class="frm-fld-mrg">
                            ${mergeContactFormBean.referenceAlternateBusinessName}
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeContactForm.organizationIdentifier"
                                                         text="mergeContactForm.organizationIdentifier"/></td>
                    <td id="fldcase18" class="frm-fld-mrg">
                            ${mergeContactFormBean.contactOrganizationIdentifier}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode18" path="modeOrganizationIdentifier" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeContactFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref18" class="frm-fld-mrg">
                            ${mergeContactFormBean.referenceOrganizationIdentifier}
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeContactForm.name"
                                                         text="mergeContactForm.name"/></td>
                    <td id="fldcase3" class="frm-fld-mrg">
                            ${mergeContactFormBean.contactName}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode3" path="modeName" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeContactFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref3" class="frm-fld-mrg">
                            ${mergeContactFormBean.referenceName}
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeContactForm.title"
                                                         text="mergeContactForm.title"/></td>
                    <td id="fldcase4" class="frm-fld-mrg">
                            ${mergeContactFormBean.contactTitle}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode4" path="modeTitle" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeContactFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref4" class="frm-fldmrg">
                            ${mergeContactFormBean.referenceTitle}
                    </td>
                </tr>


                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeContactForm.address"
                                                         text="mergeContactForm.address"/></td>
                    <td id="fldcase5" class="frm-fld-mrg">
                            ${mergeContactFormBean.contactAddress}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode5" path="modeAddress" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeContactFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref5" class="frm-fld-mrg">
                            ${mergeContactFormBean.referenceAddress}
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeContactForm.city"
                                                         text="mergeContactForm.city"/></td>
                    <td id="fldcase6" class="frm-fld-mrg">
                            ${mergeContactFormBean.contactCity}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode6" path="modeCity" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeContactFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref6" class="frm-fld-mrg">
                            ${mergeContactFormBean.referenceCity}
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeContactForm.postalCode"
                                                         text="mergeContactForm.postalCode"/></td>
                    <td id="fldcase7" class="frm-fld-mrg">
                            ${mergeContactFormBean.contactPostalCode}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode7" path="modePostalCode" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeContactFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref7" class="frm-fld-mrg">
                            ${mergeContactFormBean.referencePostalCode}
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeContactForm.provinceRegion"
                                                         text="mergeContactForm.provinceRegion"/></td>
                    <td id="fldcase8" class="frm-fld-mrg">
                            ${mergeContactFormBean.contactProvinceRegion}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode8" path="modeProvinceRegion" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeContactFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref8" class="frm-fld-mrg">
                            ${mergeContactFormBean.referenceProvinceRegion}
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeContactForm.country"
                                                         text="mergeContactForm.country"/></td>
                    <td id="fldcase9" class="frm-fld-mrg">
                            ${mergeContactFormBean.contactCountry}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode9" path="modeCountry" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeContactFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref9" class="frm-fld-mrg">
                            ${mergeContactFormBean.referenceCountry}
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeContactForm.contactInfo1"
                                                         text="mergeContactForm.contactInfo1"/></td>
                    <td id="fldcase10" class="frm-fld-mrg">
                        <category:display
                                categoryId="${mergeContactFormBean.contactContactInfoType1}"/> ${mergeContactFormBean.contactContactInfo1}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode10" path="modeContactInfo1" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeContactFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref10" class="frm-fld-mrg">
                        <category:display
                                categoryId="${mergeContactFormBean.referenceContactInfoType1}"/> ${mergeContactFormBean.referenceContactInfo1}
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeContactForm.contactInfo2"
                                                         text="mergeContactForm.contactInfo2"/></td>
                    <td id="fldcase11" class="frm-fld-mrg">
                        <category:display
                                categoryId="${mergeContactFormBean.contactContactInfoType2}"/> ${mergeContactFormBean.contactContactInfo2}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode11" path="modeContactInfo2" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeContactFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref11" class="frm-fld-mrg">
                        <category:display
                                categoryId="${mergeContactFormBean.referenceContactInfoType2}"/> ${mergeContactFormBean.referenceContactInfo2}
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeContactForm.contactInfo3"
                                                         text="mergeContactForm.contactInfo3"/></td>
                    <td id="fldcase12" class="frm-fld-mrg">
                        <category:display
                                categoryId="${mergeContactFormBean.contactContactInfoType3}"/> ${mergeContactFormBean.contactContactInfo3}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode12" path="modeContactInfo3" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeContactFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref12" class="frm-fld-mrg">
                        <category:display
                                categoryId="${mergeContactFormBean.referenceContactInfoType3}"/> ${mergeContactFormBean.referenceContactInfo3}
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeContactForm.contactInfo4"
                                                         text="mergeContactForm.contactInfo4"/></td>
                    <td id="fldcase13" class="frm-fld-mrg">
                        <category:display
                                categoryId="${mergeContactFormBean.contactContactInfoType4}"/> ${mergeContactFormBean.contactContactInfo4}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode13" path="modeContactInfo4" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeContactFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref13" class="frm-fld-mrg">
                        <category:display
                                categoryId="${mergeContactFormBean.referenceContactInfoType4}"/> ${mergeContactFormBean.referenceContactInfo4}
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeContactForm.contactInfo5"
                                                         text="mergeContactForm.contactInfo5"/></td>
                    <td id="fldcase14" class="frm-fld-mrg">
                        <category:display
                                categoryId="${mergeContactFormBean.contactContactInfoType5}"/> ${mergeContactFormBean.contactContactInfo5}
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode14" path="modeContactInfo5" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeContactFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref14" class="frm-fld-mrg">
                        <category:display
                                categoryId="${mergeContactFormBean.referenceContactInfoType5}"/> ${mergeContactFormBean.referenceContactInfo5}
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeContactForm.context"
                                                         text="mergeContactForm.context"/></td>
                    <td id="fldcase15" class="frm-fld-mrg">
                        <category:display categoryId="${mergeContactFormBean.contactContactContext}"/>
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode15" path="modeContactContext" style="width: 4em;"
                                     onchange="flipMode(this)">
                            <form:options items="${mergeContactFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref15" class="frm-fld-mrg">
                        <category:display categoryId="${mergeContactFormBean.referenceContactContext}"/>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl2"><spring:message code="mergeContactForm.language"
                                                         text="mergeContactForm.language"/></td>
                    <td id="fldcase16" class="frm-fld-mrg">
                        <category:display categoryId="${mergeContactFormBean.contactLanguage}"/>
                    </td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="mode16" path="modeLanguage" style="width: 4em;" onchange="flipMode(this)">
                            <form:options items="${mergeContactFormBean.modeMap}"/>
                        </form:select>
                    </td>
                    <td id="fldref16" class="frm-fld-mrg">
                        <category:display categoryId="${mergeContactFormBean.referenceLanguage}"/>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl2">&nbsp;</td>
                    <td id="fldcaseM" class="frm-fld-mrg">&nbsp;</td>
                    <td class="frm-fld-mrgctl">
                        <form:select id="modeMaster" path="modeMaster" style="width: 4em;" onchange="flipMaster(this)">
                            <form:options items="${mergeContactFormBean.modeMap}"/>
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
