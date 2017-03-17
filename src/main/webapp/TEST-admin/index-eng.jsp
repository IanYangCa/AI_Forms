<%
    boolean isLocaleFrench = false;
    request.setAttribute("isLocaleFrench", new Boolean(isLocaleFrench));
%>
<jsp:forward page="index.htm"/>