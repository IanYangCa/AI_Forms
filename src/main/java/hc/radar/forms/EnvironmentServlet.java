package hc.radar.forms;


import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.Map;

/**
 * Returns environment specific information in the form of a .js file.
 */
@WebServlet(name="environment",
        urlPatterns={"/js/environment.js"})
public class EnvironmentServlet extends HttpServlet {

    protected void doGet( HttpServletRequest request,
                          HttpServletResponse response)
            throws ServletException, IOException {

        StringBuffer fileBuffer = new StringBuffer();
        //fileBuffer.append("var radar_environment_name = \"" + System.getenv("RADAR_ENVIRONMENT") + "\";\n");
        //fileBuffer.append("var radar_submission_endpoint = \"" + System.getenv("RADAR_SUBMISSION_ENDPOINT") + "\";\n");
        //fileBuffer.append("var radar_cosmetic_endpoint = \"" + System.getenv("RADAR_COSMETIC_ENDPOINT") + "\";\n");
        fileBuffer.append("var radar_environment_name = \"" + "DEV" + "\";\n");
        fileBuffer.append("var radar_submission_endpoint = \"" + "http://localhost:8080/external/services/rest/submitXMLForm" + "\";\n");
        fileBuffer.append("var radar_cosmetic_endpoint = \"" + "http://localhost:8080/cosmetic-server/api/" + "\";\n");

        response.getWriter().write(fileBuffer.toString());
    }

}
