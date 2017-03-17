<%@ page import="hc.radar.app.controller.CaseArchiveWizardFormBean" %>

<% String mergeMode = null;
    String productIndex = "";
    String productListSize = "";

    mergeMode = (String) request.getSession().getAttribute("mode");
    CaseArchiveWizardFormBean temp = (CaseArchiveWizardFormBean) request.getSession().getAttribute("caseArchiveWizardFormBean");
    if (mergeMode == null) {
        mergeMode = "";
    }

    if (temp != null) {
        int temp1 = temp.getProductIndex();
        productIndex = Integer.toString(temp1);

        temp1 = temp.getProductListSize();
        productListSize = Integer.toString(temp1);

    }

    if (productIndex == null) {
        productIndex = "";
    }

    if (productListSize == null) {
        productListSize = "";
    }

%>

