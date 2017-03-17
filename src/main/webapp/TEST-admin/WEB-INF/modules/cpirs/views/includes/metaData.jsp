<%----------------------------------------------------------------------------->
< This is a partial page that inserts the appropriate meta tags into the page's
< head section.
< Expected request attributes:
<   ApplicationGlobals.META_SUBJECT -(optional)the String to be used in a second
<                                    dc.subject meta tag.
<   titleKey  -key to the resource String that will be included as the title
<              meta tag.
<-------------------------------------------------------------------------- --%>


	<meta name="dc.title" content="<spring:message code='meta.title' />" />
	<meta name="dc.description" content="<spring:message code='meta_description' />" />
	<meta name="description" content="<spring:message code='meta_description' />" />
	<meta name="keywords" content="<spring:message code='meta_keywords' />" />
	<meta name="dc.subject" scheme="gchccv" content="<spring:message code='meta_subject' />" />
	<meta name="dc.creator" content="<spring:message code='meta_creator' />" />
	<meta name="dc.contributor" content="<spring:message code='meta_contributor' />" />
	<meta name="dc.type" content="<spring:message code='meta_type' />" />
	<meta name="owner" content="<spring:message code='meta_owner' />" />
	<meta name="dcterms.issued" scheme="W3CDTF" content="<spring:message code='dcterms_issued' />" />
	<meta name="dcterms.modified" scheme="W3CDTF" content="<spring:message code='dcterms_modified' />" />
	<meta name="review_date" content="<spring:message code='meta_review_date' />" />
	<meta name="meta_date" content="<spring:message code='meta_date' />" />

