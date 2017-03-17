<%@ page import="hc.radar.app.controller.CaseArchiveWizardFormBean" %>

<% String mergeMode = null;
    String contactIndex = "";
    String contactListSize = "";

    mergeMode = (String) request.getSession().getAttribute("mode");
    CaseArchiveWizardFormBean temp = (CaseArchiveWizardFormBean) request.getSession().getAttribute("caseArchiveWizardFormBean");

    if (mergeMode == null) {
        mergeMode = "";
    }

    if (temp != null) {
        int temp1 = temp.getContactIndex();
        contactIndex = Integer.toString(temp1);

        temp1 = temp.getContactListSize();
        contactListSize = Integer.toString(temp1);

    }

    if (contactIndex == null) {
        contactIndex = "";
    }

    if (contactListSize == null) {
        contactListSize = "";
    }

%>

