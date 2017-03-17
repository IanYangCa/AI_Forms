<div id="div_programmeQuickSearch">

    <div class="left-div"><spring:message code="caseSearchForm.caseQuickSearchProgramme"
                                          text="caseSearchForm.caseQuickSearchProgramme"/></div>
    <div class="divMargin">
        <form:select id="caseQuickSearchProgrammeId" path="caseQuickSearchProgrammeId" style="width: 25em;"
                     tabindex="4">
            <% User loggedInUserStr1 = CpirsHelper.getLoggedInUser();
                List<Role> rolesList = loggedInUserStr1.getRoles();
                for (Role role : rolesList) {
                    if (role.getRoleId() != null && role.getRoleId().equals(CpirsServiceConstants.ROLE_ID_SU)) {
            %>

            <option value=""></option>
            <%
                    }
                }
            %>

            <form:options items="${caseSearchFormBeanQuick.caseQuickSearchProgrammeMap}"/>
        </form:select>
    </div>
</div>
