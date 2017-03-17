<%@ page import="hc.radar.app.controller.CaseArchiveWizardFormBean" %>

<% String mergeMode = null;
    String substanceIndex = "";
    String substanceListSize = "";

    mergeMode = (String) request.getSession().getAttribute("mode");
    CaseArchiveWizardFormBean temp = (CaseArchiveWizardFormBean) request.getSession().getAttribute("caseArchiveWizardFormBean");
    if (mergeMode == null) {
        mergeMode = "";
    }

    if (temp != null) {
        int temp1 = temp.getSubstanceIndex();
        substanceIndex = Integer.toString(temp1);

        temp1 = temp.getSubstanceListSize();
        substanceListSize = Integer.toString(temp1);

    }

    if (substanceIndex == null) {
        substanceIndex = "";
    }

    if (substanceListSize == null) {
        substanceListSize = "";
    }

%>

