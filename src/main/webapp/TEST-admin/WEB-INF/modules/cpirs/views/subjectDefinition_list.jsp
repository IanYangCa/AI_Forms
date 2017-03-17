<%-- 
    Document   : subjectDefinition_list
    Author     : Cheng Wu
--%>

<%--
request.setAttribute("selectedMenu", CpirsUIConstants.SUBJECT_DEF_LIST);
--%>
<%@include file="includes/header.jsp" %>


<div class="content">
    <div class="display-table-container">

        <util:message/>
        <h1>
            <spring:message code="subject.definition.list"/>
        </h1>


        <display:table requestURI="subjectdefinition.htm" name="formBeanList"
                       id="formBean" partialList="false" size="10000"
                       sort="list" defaultsort="1" defaultorder="ascending" pagesize="10">
            <%@include file="includes/displayTagLanguageSelection.jsp" %>

            <display:setProperty name="basic.msg.empty_list">
                <div class="empty-list"><spring:message code="help.subjectDefinitionList.empty"/></div>
            </display:setProperty>
            <display:setProperty name="paging.banner.item_name"><spring:message code="item.subjectDefinition"/>
            </display:setProperty>
            <display:setProperty name="paging.banner.items_name"><spring:message code="item.subjectDefinitionList"/>
            </display:setProperty>

            <display:column
                    sortable="true"
                    titleKey="subject.definition.id">
                <a href="<%= request.getContextPath()%>/app/subjectdefinition.htm?id=${formBean.subjectDefinition.id}&amp;action=view">
                        ${formBean.subjectDefinition.id}</a>
            </display:column>
            <display:column property="subjectDefinition.enName"
                            sortable="true"
                            titleKey="subject.definition.enName"
                    />
            <display:column property="subjectDefinition.frName"
                            sortable="true"
                            titleKey="subject.definition.frName"
                    />
            <display:column property="effectiveDateStr"
                            sortable="false"
                            titleKey="subject.definition.effectiveDate"
                    />
            <display:column property="expiryDateStr"
                            sortable="false"
                            titleKey="subject.definition.expiryDate"
                    />
        </display:table>
    </div>

    <div class="button-container">
        <table>
            <tr>
                <td>
                    <a href="<%= request.getContextPath()%>/app/subjectdefinition.htm?action=new" id="addSubject"
                       title="<spring:message code="subject.definition.button.create"/>"><spring:message
                            code="subject.definition.button.create"/></a>
                </td>
                <td>
                    <a href="<%= request.getContextPath() %>/"
                       title="<spring:message code="formButton.close"/>"><spring:message code="formButton.close"/></a>
                </td>

            </tr>
        </table>
    </div>

</div>

<%@include file="includes/footer.jsp" %>
<script type="text/javascript">
    $(document).ready(function () {

        var firstLink = $("#formBean").find("td:first a");
        if (firstLink.length > 0) {
            firstLink.focus();
        }
        else {
            $("#addSubject").focus();
        }
    });
    function setFocus() {
    }
</script>	
