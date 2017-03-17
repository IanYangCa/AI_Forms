<%--
    Document   : categoryForm
    Author     : C. Ly, A. HasanexpiredDate
    Update     : J. Lepage
--%>
<%--
<script type="text/javascript" src="<%=request.getContextPath() %>/resources/js/jquery-1.10.2.min.js"></script>
 --%>


<script type="text/javascript">
    $(document).ready(function () {
        $('#caseProgrammeId').change(function () {
            changeUserList($('#caseProgrammeId'), true);
        });
        $(function () {
            setFocus();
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
    });
    function caseProgramChange() {
        $(function () {
            var htmlChkboxs = "";
            $.each(function (key, value) {
                htmlChkboxs = htmlChkboxs + "<input type=\"checkbox\" name=\"caseProgrammeId\" cssClass=\"mod_sel\" value=\"" + key + "\">" + value + "  ";
            });
            $('#caseAssignUserIdBlk').html(htmlChkboxs);

        });
    }

    function setFocus() {
        document.getElementById("selectedButton").focus();
    }

    function changeUserList(dropDownX, optional) {
        /*
         changeUserList($('#caseProgrammeId'),true);});
         */
        var programmeId = $('#caseProgrammeId').val();
        var dropDown = dropDownX.get(0);
        var language = 'en';
        var servletUrl = '<%= request.getContextPath()%>/ProgramList?language=' + language;
        $.ajax({
            url: servletUrl,
            async: false,
            dataType: 'json',
            success: function (options) {
                var htmlChkboxs = "";
                $.each(options, function (key, value) {
                    htmlChkboxs = htmlChkboxs + "<input type=\"checkbox\" name=\"caseProgrammeId\"  cssClass=\"mod_sel\" value=\"" + key + "\"  >" + value + "  ";
                });
                $('#caseAssignUserIdBlk').html(htmlChkboxs);
                dropDown.length = 0;
            }
        });
    }


</script>
<%
    String slocale = RequestContextUtils.getLocale(request).toString();
    request.setAttribute("selectedMenu", "category.htm?action=new");
%>
<%@include file="includes/header.jsp" %>
<% request.removeAttribute("selectedMenu"); %>
<c:set var="sameOrder"><spring:message code="categoryForm.sameOrder"/></c:set>
<c:set var="toTheEnd"><spring:message code="categoryForm.toTheEnd"/></c:set>
<c:set var="expiredDate"><spring:message code="categoryForm.expiredDate"/></c:set>
<c:set var="languageSuffixPropertyName">${((isLocaleFrench)?'Fr':'En')}</c:set>

<div class="content">
    <div id="categoryForm">

        <c:if test="${action == CpirsUIConstants.NEW}">
            <h1><spring:message code="categoryForm.formHeader.new"/></h1>
        </c:if>
        <c:if test="${action == CpirsUIConstants.UPDATE}">
            <h1><spring:message code="categoryForm.formHeader.edit"/></h1>
        </c:if>

        <h4 align="left">
            <font size="2"><spring:message code="categoryForm.root"/>${categoryPath}</font>
        </h4>
        <span><spring:message code="general.form.mandatory.field" text="general.form.mandatory.field"/></span>
        </br>
        <span><spring:message code="general.form.date.format" text="general.form.date.format"/></span>
        </br>
        <form:form title="Category Form" action="category.htm">
            <form:hidden path="id"/>
            <form:hidden path="parentId"/>
            <table border="0" cellpadding="0" cellspacing="0" class="form-table">


                <tr>
                    <td class="frm-lbl"><span class="required"/><spring:message code="categoryForm.selectPrograms"
                                                                                text="categoryForm.selectPrograms"/>:
                    </td>
                    <div id="caseProgrammeId">

                        <td class="frm-fld">
                            <form:checkbox path="programAll" tabindex="3" cssClass="all_sel"/> <label for=:programAll>
                            <spring:message code="categoryForm.programAll"/></label><br>
                            <form:checkboxes items="${categoryFormBean.caseProgrammeMap}" cssClass="mod_sel"
                                             path="caseProgrammeId" delimiter="<br>"/><br/><br/>
                        </td>
                    </div>

                    </td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="error"><form:errors path="programs_Name"/></div>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl"><span class="required"/><spring:message code="categoryForm.nameE"/>:</td>
                    <td class="frm-fld"><form:input path="nameE" maxlength="500" tabindex="3" size="80"/></td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="error"><form:errors path="nameE"/></div>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl"><span class="required"/><spring:message code="categoryForm.nameF"/>:</td>
                    <td class="frm-fld"><form:input path="nameF" tabindex="4" maxlength="500" size="80"/></td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="error"><form:errors path="nameF"/></div>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="categoryForm.expiredDate"/></td>
                    <td class="frm-fld"><form:input path="expiredDate" tabindex="5" cssClass="datePickerPlaceholderClass"/></td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="error"><form:errors path="expiredDate"/></div>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl"><spring:message code="categoryForm.expiredReasonE"/>:</td>
                    <td class="frm-fld"><form:textarea path="expiredReasonE" tabindex="6" rows="3" cols="80"/></td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="help-text"><spring:message code="categoryForm.helpText.255chars"/></div>
                    </td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="error"><form:errors path="expiredReasonE"/></div>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="categoryForm.expiredReasonF"/>:</td>
                    <td class="frm-fld"><form:textarea path="expiredReasonF" tabindex="7" rows="3" cols="80"/></td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="help-text"><spring:message code="categoryForm.helpText.255chars"/></div>
                    </td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="error"><form:errors path="expiredReasonF"/></div>
                    </td>
                </tr>

                <c:if test="${(command.systemFlag == 1)}">
                    <td class="frm-lbl"><spring:message code="categoryForm.systemFlag"/>:</td>
                    <td class="frm-fld">
                        <input class="checkbox" type="checkbox" name="systemFlagStr" id="systemFlagStr" tabindex="8"
                               checked
                                <%=request.getParameter("systemFlagStr") != null ? "checked" : ""%> />
                    </td>
                </c:if>

                <c:if test="${(command.systemFlag != 1)}">
                    <tr>
                        <td class="frm-lbl"><spring:message code="categoryForm.systemFlag"/>:</td>
                        <td class="frm-fld">
                            <input class="checkbox" type="checkbox" name="systemFlagStr" id="systemFlagStr" tabindex="8"
                                    <%=request.getParameter("systemFlagStr") != null ? "checked" : ""%> />
                        </td>
                    </tr>
                </c:if>

                <tr>
                    <td class="frm-lbl"><spring:message code="categoryForm.systemCommentE"/>:</td>
                    <td class="frm-fld"><form:textarea path="systemCommentE" tabindex="9" rows="3" cols="80"/></td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="help-text"><spring:message code="categoryForm.helpText.255chars"/></div>
                    </td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="error"><form:errors path="systemCommentE"/></div>
                    </td>
                </tr>

                <tr>
                    <td class="frm-lbl"><spring:message code="categoryForm.systemCommentF"/>:</td>
                    <td class="frm-fld"><form:textarea path="systemCommentF" tabindex="10" rows="3" cols="80"/></td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="help-text"><spring:message code="categoryForm.helpText.255chars"/></div>
                    </td>
                </tr>
                <tr>
                    <td></td>
                    <td>
                        <div class="error"><form:errors path="systemCommentF"/></div>
                    </td>
                </tr>
            </table>

            <div class="button-container alignCenter">
                <input type="hidden" name="${CpirsUIConstants.ACTION}" value="${action}">

                <table>
                    <tr>
                        <td>
                            <c:if test="${action == CpirsUIConstants.NEW}">
                                <spring:message code="categoryForm.prompt.add" text="categoryForm.prompt.add"/></span>
                            </c:if>
                            <c:if test="${action == CpirsUIConstants.UPDATE}">
                                <spring:message code="caseEdit.form.prompt.edit"
                                                text="caseEdit.form.prompt.edit"/></span>
                        </td>
                        </c:if>
                        <td>
                            <c:if test="${action == CpirsUIConstants.NEW}">
                                <input type="button"
                                       onclick="window.location='category.htm?${CpirsUIConstants.ID}=${parentID}&${CpirsUIConstants.ACTION}=${CpirsUIConstants.LIST}';"
                                       tabindex="11" value="<spring:message code="formButton.no"/>"
                                       title="<spring:message code="formButton.no"/>"/>
                            </c:if>
                            <c:if test="${action == CpirsUIConstants.UPDATE}">
                                <input type="button"
                                       onclick="window.location='category.htm?${CpirsUIConstants.ID}=${command.parentId}&${CpirsUIConstants.ACTION}=${CpirsUIConstants.LIST}';"
                                       tabindex="12" value="<spring:message code="formButton.no"/>"
                                       title="<spring:message code="formButton.no"/>"/>
                            </c:if>
                        </td>
                        <td>
                            <input type="submit" name="save" tabindex="13"
                                   value="<spring:message code="formButton.yes"/>"
                                   title="<spring:message code="formButton.yes"/>"/>
                        </td>
                        <td>
                            <c:if test="${action == CpirsUIConstants.NEW}">
                                <input type="button" tabindex="14" name="clear"
                                       onclick="window.location='category.htm?${CpirsUIConstants.ACTION}=${CpirsUIConstants.NEW}';"
                                       tabindex="14" title="<spring:message code="formButton.clear"/>"
                                       value="<spring:message code="formButton.clear"/>"/>
                            </c:if>
                            <c:if test="${action == CpirsUIConstants.UPDATE}">
                                <input type="button" tabindex="14" name="clear"
                                       onclick="window.location='category.htm?${CpirsUIConstants.URL_EDIT}&amp;${CpirsUIConstants.ID}=${command.id}${editURLParam}';"
                                       tabindex="14" title="<spring:message code="formButton.clear"/>"
                                       value="<spring:message code="formButton.clear"/>"/>
                            </c:if>
                        </td>
                    </tr>
                </table>

            </div>

        </form:form></div>
</div>

<%@include file="includes/footer.jsp" %>
