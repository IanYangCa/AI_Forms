<%@include file="includes/header.jsp" %>
<div class="content">
    <h1><spring:message code="alert.view.header"/></h1>
    <table class="form-table">
        <tr>
            <td class="frm-lbl"><spring:message code="alert.name.label"/></td>
            <td class="frm-fld">${fn:escapeXml(formBean.alertName)}</td>
        </tr>
        <tr>
            <td class="frm-lbl"><spring:message code="alert.description.label"/></td>
            <td class="frm-fld">${fn:escapeXml(formBean.description)}</td>
        </tr>
    </table>
    <br/><br/>

    <div class="button-container alignCenter">
        <table>
            <tr>
                <td>
                    <a href="<%= request.getContextPath()%>/app/alertsubscription.htm?${CpirsUIConstants.ID}=${formBean.id}&amp;${CpirsUIConstants.ACTION}=${CpirsUIConstants.UNSUBSCRIBE}"
                       id="unsubscribe" title="<spring:message code="formButton.unsubscribe"/>"><spring:message
                            code="formButton.unsubscribe"/></a></td>
                <td><a href="<%= request.getContextPath()%>/app/mytimer.htm"
                       title="<spring:message code="formButton.back"/>"><spring:message code="formButton.back"/></a>
                </td>
            </tr>
        </table>
    </div>
</div>
<%@include file="includes/footer.jsp" %>
<script type="text/javascript">
    function setFocus() {
        $("#unsubscribe").focus();
    }

</script>