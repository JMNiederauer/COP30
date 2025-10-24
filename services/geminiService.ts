
import { GoogleGenAI, Type } from "@google/genai";
import { FlowchartData } from "../types";

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        title: {
            type: Type.STRING,
            description: "A concise title for the entire flowchart or mind map."
        },
        nodes: {
            type: Type.ARRAY,
            description: "A flat list of all nodes in the flowchart.",
            items: {
                type: Type.OBJECT,
                properties: {
                    id: {
                        type: Type.STRING,
                        description: "A unique identifier for the node (e.g., 'node-1')."
                    },
                    label: {
                        type: Type.STRING,
                        description: "The text content of the node."
                    },
                    type: {
                        type: Type.STRING,
                        description: "The category of the node. Possible values: 'main_topic', 'header', 'sub_topic', 'speaker_suggestion', 'organizational_note', 'action_item'."
                    },
                    parentId: {
                        type: Type.STRING,
                        description: "The 'id' of the parent node. The root node's parentId should be null.",
                        nullable: true
                    }
                },
                required: ["id", "label", "type", "parentId"]
            }
        }
    },
    required: ["title", "nodes"]
};

export async function generateFlowchartData(text: string): Promise<FlowchartData> {
  const prompt = `
You are an expert in process visualization and data structuring. Analyze the following text and convert it into a structured JSON object representing a hierarchical flowchart or mind map.

The JSON object must conform to the provided schema.
- Create a logical hierarchy from the text. Use 'main_topic' or 'header' for top-level concepts.
- Use 'sub_topic' for points belonging to a main topic.
- Group similar items, like the list of speakers, under a collective 'header' node (e.g., "Speaker Suggestions").
- Classify each piece of information into the most appropriate 'type'.
- Ensure every node has a unique 'id' and the 'parentId' correctly links to its parent's 'id'. The ultimate root nodes should have a 'parentId' of null.

Here is the text to analyze:
---
${text}
---
  `;

  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: responseSchema,
        },
    });

    const responseText = response.text;
    const parsedJson = JSON.parse(responseText);

    // Basic validation
    if (!parsedJson.title || !Array.isArray(parsedJson.nodes)) {
        throw new Error("Invalid data structure received from API.");
    }

    return parsedJson as FlowchartData;
  } catch (error) {
    console.error("Error generating flowchart data:", error);
    throw new Error("Failed to generate flowchart from the provided text. The model may have returned an invalid format.");
  }
}
