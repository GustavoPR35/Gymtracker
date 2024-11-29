package service;
import com.google.gson.Gson;
import com.azure.ai.vision.imageanalysis.*;
import com.azure.ai.vision.imageanalysis.models.*;
import com.azure.core.credential.KeyCredential;
import spark.Request;
import spark.Response;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class IAService {
    private static String endpoint = "https://ti2-visao.cognitiveservices.azure.com/";
    private static String key = "511ba7b7e2c34bf5bb02451639c3c4d4";
    private ImageAnalysisClient client;
    public IAService(){
        this.client = new ImageAnalysisClientBuilder()
        .endpoint(endpoint)
        .credential(new KeyCredential(key))
        .buildClient();
    }
    public Object analisarTabelaNutri(Request request, Response response){
        int portion = 0, energy = 0;
        double carbs = 0.0, protein = 0.0, fat = 0.0;
        String link = request.queryParams("imagem");
        ImageAnalysisResult result = client.analyzeFromUrl(
            link,
            Arrays.asList(VisualFeatures.READ),
            new ImageAnalysisOptions().setGenderNeutralCaption(true));
        List<String> lines = new ArrayList<>();
        for (DetectedTextLine line : result.getRead().getBlocks().get(0).getLines()) {	
            lines.add(line.getText());
        }
        
        for (int i = 0; i < lines.size(); i++) {
            String currentLine = lines.get(i).trim();

            if (currentLine.startsWith("Porção:")) {
                if (i + 1 < lines.size()) {
                    String nextLine = lines.get(i + 1).trim();
                    portion = Integer.parseInt(nextLine.replaceAll("\\D", ""));
                }
            } else if (currentLine.startsWith("Valor energético (kcal)")) {
                if (i + 1 < lines.size()) {
                    String nextLine = lines.get(i + 1).trim();
                    energy = Integer.parseInt(nextLine);
                }
            } else if (currentLine.startsWith("Carboidratos (g)")) {
                if (i + 1 < lines.size()) {
                    String nextLine = lines.get(i + 1).trim();
                    carbs = Double.parseDouble(nextLine.replace(",", "."));
                }
            } else if (currentLine.startsWith("Proteínas (g)")) {
                if (i + 1 < lines.size()) {
                    String nextLine = lines.get(i + 1).trim();
                    protein = Double.parseDouble(nextLine.replace(",", "."));
                }
            } else if (currentLine.startsWith("Gorduras totais (g)")) {
                if (i + 1 < lines.size()) {
                    String nextLine = lines.get(i + 1).trim();
                    fat = Double.parseDouble(nextLine.replace(",", "."));
                }
            }
        }
        if(portion != 100) {
            double scaleFactor = 100.0 / portion;
            portion = 100;
            energy = (int) Math.round(energy * scaleFactor);
            carbs = carbs * scaleFactor;
            protein = protein * scaleFactor;
            fat = fat * scaleFactor;
        }
        // Criando um mapa para serializar em JSON
        Map<String, Object> resultMap = new HashMap<>();
        resultMap.put("portion", portion);
        resultMap.put("calories", energy);
        resultMap.put("carbohydrates", carbs);
        resultMap.put("proteins", protein);
        resultMap.put("fats", fat);

        // Serializando o mapa para JSON
        Gson gson = new Gson();
        String jsonResponse = gson.toJson(resultMap);

        // Definindo o tipo de resposta como JSON
        response.type("application/json");
        return jsonResponse;
    }
}
