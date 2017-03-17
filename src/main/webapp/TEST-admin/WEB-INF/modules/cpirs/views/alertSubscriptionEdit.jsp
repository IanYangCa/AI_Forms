<%@include file="includes/header.jsp" %>

<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="alertSubscriptionEdit">
        <h1><spring:message code="alertSubscription.header"/></h1>

        <span><spring:message code="general.form.mandatory.field" text="general.form.mandatory.field"/></span>

        <form:form action="${contextPath}/app/alertsubscription.htm"
                   modelAttribute="formBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">

            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <p><form:label for="prompt" path="prompt"
                           cssClass="formPrompt"><strong>${formBean.prompt}</strong></form:label></p>

            <table class="form-table">
                <tr>
                    <td class="frm-lbl"><span class="required"/>Notification Topic</td>
                    <td class="frm-fld">
                        <form:select id="selectedNotificationIds" path="selectedNotificationIds" multiple="multiple"
                                     cssStyle="height:250px; width:400px">
                            <form:options items="${formBean.notificationMap}"/>
                        </form:select>
                    </td>
                </tr>
                <tr>
                    <td class="frm-lbl">Description</td>
                    <td class="frm-fld"><form:textarea path="descriptionF" tabindex="3" cols="45" rows="5"
                                                       cssStyle="height:75px" disabled="disabled"/></td>
                </tr>
            </table>
            <br/><br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td><spring:message code="alertSubscription.confirm" text="alertSubscription.confirm"/>
                            <br/><br/>
                            <input type="submit" name="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="save"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>
                        </td>
                    </tr>
                </table>
            </div>
        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>
<script type="text/javascript">
    function setFocus() {
        $("#selectedNotificationIds").focus();
    }

</script>
