<%
    boolean isLocaleFrench = true;
    request.setAttribute("isLocaleFrench", new Boolean(isLocaleFrench));
%>
<jsp:forward page="index.htm"/>