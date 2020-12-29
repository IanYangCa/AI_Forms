package hc.radar.forms;


import java.io.IOException;

import javax.naming.InitialContext;
import javax.naming.NamingException;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

/**
 * Returns environment specific information in the form of a .js file.
 */
@WebServlet(name="environment",
        urlPatterns={"/js/environment.js"})
public class EnvironmentServlet extends HttpServlet {

    private static final long serialVersionUID = 3920606689698156258L;

    protected void doGet( HttpServletRequest request,
                          HttpServletResponse response)
            throws ServletException, IOException {

        StringBuffer fileBuffer = new StringBuffer();
        fileBuffer.append("var radar_environment_name = \"" + System.getenv("RADAR_ENVIRONMENT") + "\";\n");
        InitialContext initCtx;
        try
        {
            initCtx = new InitialContext();
            if(System.getenv("RADAR_SUBMISSION_ENDPOINT") == null) {
                fileBuffer.append("var radar_submission_endpoint = \"" + initCtx.lookup("java:comp/env/RADAR_web/" + "radar_submission_endpoint") + "\";\n");
            } else {
                fileBuffer.append("var radar_submission_endpoint = \"" + System.getenv("RADAR_SUBMISSION_ENDPOINT") + "\";\n");
            }
        }
        catch (NamingException e)
        {
            // TODO Auto-generated catch block
            e.printStackTrace();
        }
        fileBuffer.append("var radar_cosmetic_endpoint = \"" + System.getenv("RADAR_COSMETIC_ENDPOINT") + "\";\n");
        fileBuffer.append("var radar_french_url = \"" + System.getenv("RADAR_FRENCH_URL") + "\";\n");   
        fileBuffer.append("var radar_english_url = \"" + System.getenv("RADAR_ENGLISH_URL") + "\";\n");
        response.getWriter().write(fileBuffer.toString());
    }

}
