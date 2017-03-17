<%@include file="includes/header.jsp" %>

<div class="content">

    <c:set var="contextPath">
        <%= request.getContextPath()%>
    </c:set>

    <div id="pdfFormRegisterEdit">
        <h1>
            <c:if test="${action == CpirsUIConstants.EDIT}">
                <spring:message code="formRegistry.edit.title"/>
            </c:if>
            <c:if test="${action == CpirsUIConstants.NEW}">
                <spring:message code="formRegistry.add.title"/>
            </c:if>
        </h1>

        <span><spring:message code="general.form.mandatory.field" text="general.form.mandatory.field"/></span>

        <form:form action="${contextPath}/app/pdfformregister.htm"
                   modelAttribute="formBean"
                   name="frm"
                   method="post"
                   enctype="multipart/form-data"
                   onsubmit="return validate();">

            <form:errors path="*" cssClass="formError" htmlEscape="false"/>
            <p>
                <form:label for="prompt" path="prompt"
                            cssClass="formPrompt"><strong>${formBean.prompt}</strong></form:label>
            </p>

            <table class="form-table">
                <c:choose>
                    <c:when test="${action == CpirsUIConstants.NEW}">
                        <tr>
                            <td class="frm-lbl">
                                <span class="required"/>
                                <spring:message code="formRegistry.formId"/>
                            </td>
                            <td class="frm-fld"><form:input path="formId" tabindex="1"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message code="formRegistry.description"/></td>
                            <td class="frm-fld"><form:input path="descriptionE" tabindex="2" size="50"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message code="formRegistry.descriptionF"/></td>
                            <td class="frm-fld"><form:input path="descriptionF" tabindex="3" size="50"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl">
                                <span class="required"/>
                                <spring:message code="formRegistry.status"/>
                            </td>
                            <td class="frm-fld">
                                <form:select path="status" items="${statusMap}" tabindex="4" multiple="false"
                                             style="width:160px"/>
                            </td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message code="formRegistry.comments"/></td>
                            <td class="frm-fld"><form:textarea path="commentsE" tabindex="5"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message code="formRegistry.commentsF"/></td>
                            <td class="frm-fld"><form:textarea path="commentsF" tabindex="6"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl">
                                <span class="required"/>
                                <spring:message code="formRegistry.programme"/>
                            </td>
                            <td class="frm-fld">
                                <form:select path="programmeId">
                                    <form:options items="${formBean.programmeMap}"/>
                                </form:select>
                            </td>
                        </tr>
                    </c:when>
                    <c:otherwise>
                        <form:input path="id" id="id" type="hidden"/>
                        <tr>
                            <td class="frm-lbl">
                                <span class="required"/>
                                <spring:message code="formRegistry.formId"/>
                            </td>
                            <td class="frm-fld"><form:input path="formId" tabindex="1"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message code="formRegistry.description"/></td>
                            <td class="frm-fld"><form:input path="descriptionE" tabindex="2" size="50"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message code="formRegistry.descriptionF"/></td>
                            <td class="frm-fld"><form:input path="descriptionF" tabindex="3" size="50"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl">
                                <span class="required"/>
                                <spring:message code="formRegistry.status"/>
                            </td>
                            <td class="frm-fld">
                                <form:select path="status" items="${statusMap}" tabindex="4" multiple="false"
                                             style="width:160px"/>
                            </td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message code="formRegistry.comments"/></td>
                            <td class="frm-fld"><form:textarea path="commentsE" tabindex="5"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl"><spring:message code="formRegistry.commentsF"/></td>
                            <td class="frm-fld"><form:textarea path="commentsF" tabindex="6"/></td>
                        </tr>
                        <tr>
                            <td class="frm-lbl">
                                <span class="required"/>
                                <spring:message code="formRegistry.programme"/>
                            </td>
                            <td class="frm-fld">
                                <form:select path="programmeId">
                                    <form:options items="${formBean.programmeMap}"/>
                                </form:select>
                            </td>
                        </tr>
                    </c:otherwise>
                </c:choose>
            </table>
            <br/><br/>

            <div class="button-container alignCenter">
                <table>
                    <tr>
                        <td>
                            <c:if test="${action == CpirsUIConstants.EDIT}">
                                <spring:message code="caseEdit.form.prompt.edit"
                                                text="caseEdit.form.prompt.edit"/></span>
                            </c:if>
                            <c:if test="${action == CpirsUIConstants.NEW}">
                                <spring:message code="formRegistry.prompt.add"/>
                            </c:if>

                            <br/><br/>
                            <input type="submit" name="cancel"
                                   value="<spring:message code="formButton.no" text="formButton.no"/>"/>
                            <input type="submit" name="save"
                                   value="<spring:message code="formButton.yes" text="formButton.yes"/>"/>

                    </tr>
                    </td>
                </table>
            </div>
        </form:form>
    </div>
</div>
<%@include file="includes/footer.jsp" %>
