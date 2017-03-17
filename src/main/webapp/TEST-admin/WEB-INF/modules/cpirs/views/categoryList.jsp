<%-- 
    Document   : categoryList
    Author     : C. Ly, A. Hasan
--%>

<%
    request.setAttribute("selectedMenu", CpirsUIConstants.USL_CATEGORY_LIST_ALL);
%>
<%@include file="includes/header.jsp" %>
<script type="text/javascript">
    function setFocus() {
        //nothing to focus;
    }
</script>

<script type="text/javascript" src="<%=request.getContextPath() %>/resources/js/jquery-1.10.2.min.js"></script>

<script type="text/javascript">
    function setFocus() {
    }

    $(document).ready(function () {

        $('#caseProgrammeBlk').change(function (e) {
            if (e && e.target.className === "mod_sel") {
                $(".all_sel").attr("checked", false);
            } else {
                if ($(".all_sel:first").is(':checked')) {
                    $(".mod_sel").attr('checked', true);
                }
            }
            document.myform.submit();
        });

    });

</script>

<% request.removeAttribute("selectedMenu");%>

<c:set var="programs_Name"><spring:message code="categoryForm.programs_Name"/></c:set>
<c:set var="nameE"><spring:message code="categoryForm.nameE"/></c:set>
<c:set var="nameF"><spring:message code="categoryForm.nameF"/></c:set>
<c:set var="systemFlag"><spring:message code="categoryForm.systemFlag"/></c:set>
<c:set var="systemFlagYes"><spring:message code="categoryForm.systemFlagYes"/></c:set>
<c:set var="expiredFlag"><spring:message code="categoryForm.expiredFlag"/></c:set>
<c:set var="expiredFlagYes"><spring:message code="categoryForm.expiredFlagYes"/></c:set>
<c:set var="expiredFlagNo"><spring:message code="categoryForm.expiredFlagNo"/></c:set>
<c:set var="expiredDate"><spring:message code="categoryForm.expiredDate"/></c:set>
<c:set var="subcategoriesLinkLabel"><spring:message code="displayTable.action.link.subcategories"/></c:set>
<c:set var="languageSuffixPropertyName">${((isLocaleFrench)?'Fr':'En')}</c:set>

<div class="content">


    <util:message/>
    <h1>
        <spring:message code="categoryForm.formHeader.list"/>
    </h1>
    <%--action="${contextPath}/app/categoryList.htm" --%>

    <form:form
            modelAttribute="categoryFormBean"
            name="myform"
            id="myform"
            method="post">

        <input type="hidden" name="parentId" value="${categoryFormBean.id}"/>

        <div style="float:left;"><b><spring:message code="categoryForm.selectPrograms"/>:</b><br>&nbsp;<br>&nbsp;<br>&nbsp;<br>&nbsp;<br>&nbsp;
        </div>
        <div id="caseProgrammeBlk" style="float:left;width:60%">
            <form:checkbox path="caseProgrammeId" cssClass="all_sel" value="-99999"/><label for=:programAll>
            <spring:message code="categoryForm.programAll"/></label><br><!-- value="9999", this value is used to keep checkBox "ALL" status only. controller would not process it -->
            <form:checkboxes items="${categoryFormBean.caseProgrammeMap}" cssClass="mod_sel" path="caseProgrammeId"
                             delimiter="<br>"/>
            <br/></br/>
        </div>
    </form:form>
</div>

<div class="content">
    <div class="doubleLineSpace">&nbsp;</div>
</div>
<div class="content">
    <div class="doubleLineSpace">&nbsp;</div>
</div>
<div class="content">
    <div class="doubleLineSpace">&nbsp;</div>
</div>
<div class="content">
    <div class="doubleLineSpace">&nbsp;</div>
</div>

<div class="content">
    <div class="display-table-container">
        <h4 align="left">
            <font size="2"><spring:message code="categoryForm.root"/>${categoryPath}</font>
        </h4>
        <%
            //  System.out.println( categoryForm.getId());
            System.out.println("test jsp");
        %>


        <display:table requestURI="category.htm" name="partialList.list"
                       id="category" partialList="false" size="10000" excludedParams="_caseProgrammeId caseProgrammeId"
                       sort="external" defaultsort="1" defaultorder="ascending" pagesize="10">
            <%@include file="includes/displayTagLanguageSelection.jsp" %>

            <display:setProperty name="basic.msg.empty_list">
                <div class="empty-list"><spring:message code="help.categoryList.empty"/></div>
            </display:setProperty>
            <display:setProperty name="paging.banner.item_name"><spring:message code="item.category"/>
            </display:setProperty>
            <display:setProperty name="paging.banner.items_name"><spring:message code="item.categories"/>
            </display:setProperty>


            <c:if test="${isLocaleFrench}">
                <display:column sortable="false" title="${CpirsUIConstants.SUB_CATEGORIES_F}">
                    <c:if test="${(isMaxCategoryLevel == false) or (category.parentId==-99)}">
                        <a href="category.htm?${CpirsUIConstants.ID}=${category.id}&${CpirsUIConstants.ACTION}=${CpirsUIConstants.LIST}">
                                ${subcategoriesLinkLabel}</a>
                    </c:if>
                </display:column>
            </c:if>

            <c:if test="${!isLocaleFrench}">
                <display:column sortable="false" title="${CpirsUIConstants.SUB_CATEGORIES}">
                    <c:if test="${(isMaxCategoryLevel == false) or (category.parentId==-99)}">
                        <a href="category.htm?${CpirsUIConstants.ID}=${category.id}&${CpirsUIConstants.ACTION}=${CpirsUIConstants.LIST}">
                                ${subcategoriesLinkLabel}</a>
                    </c:if>
                </display:column>
            </c:if>


            <display:column sortable="true" sortName="nameE" title="${nameE}">
                <a href="category.htm?${CpirsUIConstants.ID}=${category.id}&${CpirsUIConstants.ACTION}=${CpirsUIConstants.VIEW}">${category.nameE}</a>
            </display:column>

            <display:column sortable="true" sortName="nameF" title="${nameF}">
                <a href="category.htm?${CpirsUIConstants.ID}=${category.id}&${CpirsUIConstants.ACTION}=${CpirsUIConstants.VIEW}">${category.nameF}</a>
            </display:column>


            <display:column sortable="false" title="${systemFlag}">
                <c:if test="${(category.systemFlag == 1)}">
                    <a name="systemFlag">${systemFlagYes}</a>
                </c:if>
                <c:if test="${(category.systemFlag != 1)}">
                    <a name="systemFlag"></a>
                </c:if>
            </display:column>

            <display:column sortable="false" title="${expiredFlag}">
                <c:if test="${(category.expiredDate == null)}">
                    <a name="expiredFlag">${expiredFlagNo}</a>
                </c:if>
                <c:if test="${(category.expiredDate != null)}">
                    <a name="expiredFlag">${expiredFlagYes}</a>
                </c:if>
            </display:column>


            <display:column property="programs_Name" sortable="false" sortName="programs_Name"
                            title="${programs_Name}"/>
        </display:table>
    </div>
</div>
<div class="button-container">
    <table>
        <tr>
            <%--  <c:if test="${(expired == false)}"> --%>
            <c:if test="${(categoryExpired == false)}">
                <c:if test="${(categoryFormBean.programAmountSelect != 0) }">
                    <td>
                        <div><a href="category.htm?${CpirsUIConstants.ACTION}=${CpirsUIConstants.NEW}"
                                title="<spring:message code="categoryList.new"/>"><spring:message
                                code="categoryList.new"/></a></div>
                    </td>
                </c:if>
            </c:if>
            <td>
                <div>
                    <%-- Back button. --%>

                    <c:if test="${isSubCategory>0}">
                        <a href="category.htm?${CpirsUIConstants.ID}=${command.parentId}&${CpirsUIConstants.ACTION}=${CpirsUIConstants.LIST}"
                           title="<spring:message code="formButton.back"/>"><spring:message code="formButton.back"/></a>

                    </c:if>

                    <%-- Back button when no sub-categories exist. --%>
                    <%-- No Back button on the root category. <c:if test="${(category.parentId!=-99)}"> <c:if test="${childCategoriesCount==0}">
                    <c:if test="${allCategoriesCount!=0}">

                     <c:if test="${isSubCategory>0}">

                                      <a href="category.htm?${CpirsUIConstants.ID}=${command.parentId}&${CpirsUIConstants.ACTION}=${CpirsUIConstants.LIST}" title="<spring:message code="formButton.back"/>"><spring:message code="formButton.back"/></a>

                    </c:if>
                    --%>
                </div>
            </td>
        </tr>
    </table>
</div>

</div>

<%@include file="includes/footer.jsp" %>