<%@include file="includes/header.jsp" %>

<script type="text/javascript">
    function validate() {
        return true;
    }
    function setFocus() {

    }

    function goBack() {
        window.history.back();
    }
</script>
<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="downloadJavaWebStartForm">
        <h1><spring:message code="downloadJavaWebStartForm.formHeader" text="downloadJavaWebStartForm.formHeader"/></h1>
        <form:form action="${contextPath}/app/caseedit_productspecification.htm"
                   modelAttribute="downloadJavaWebStartFormBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">

            <form:errors path="*" cssClass="formError" htmlEscape="false"/>

            <spring:message code="downloadJavaWebStartForm.javaWebStartNotFound.description"
                            text="downloadJavaWebStartForm.javaWebStartNotFound.description"/>
            <br/>
            <spring:message code="downloadJavaWebStartForm.javaWebStartNotFound.description2"
                            text="downloadJavaWebStartForm.javaWebStartNotFound.description2"/>

            <br/><br/><br/>
            <a href="http://java.sun.com/PluginBrowserCheck"
               onClick="window.open(this.href,'child','scrollbars,width=650,height=600');return false"><spring:message
                    code="downloadJavaWebStartForm.link" text="downloadJavaWebStartForm.link"/></a>

            <br/><br/><br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td>
                            <input type="button" onClick="goBack()"
                                   value="<spring:message code="viewIngredientForm.back" text="viewIngredientForm.back"/>">
                        </td>
                    </tr>
                </table>
            </div>

        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>

