package com.productcatalogbe.service;

import java.util.Arrays;
import java.util.List;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.document.MetadataMode;
import org.springframework.ai.embedding.EmbeddingResponse;
import org.springframework.ai.openai.OpenAiEmbeddingModel;
import org.springframework.ai.openai.OpenAiEmbeddingOptions;
import org.springframework.ai.openai.api.OpenAiApi;
import org.springframework.ai.retry.RetryUtils;
import org.springframework.stereotype.Service;

@Service
public class AiService {

        private final OpenAiApi openAiApi;
        private final OpenAiEmbeddingModel embeddingModel;
        private final ChatClient chatClient;

        public AiService(
                        OpenAiApi openAiApi, ChatClient.Builder chatClientBuilder) {
                this.openAiApi = openAiApi;

                this.embeddingModel = new OpenAiEmbeddingModel(
                                this.openAiApi,
                                MetadataMode.EMBED,
                                OpenAiEmbeddingOptions.builder()
                                                .model("text-embedding-ada-002")
                                                .user("user-6")
                                                .build(),
                                RetryUtils.DEFAULT_RETRY_TEMPLATE);

                this.chatClient = chatClientBuilder.build();
        }

        public float[] getEmbedding(String query) {
                EmbeddingResponse embeddingResponse = embeddingModel
                                .embedForResponse(List.of(query));

                return embeddingResponse.getResult().getOutput();
        }

        public String getVectorLiteral(String query) {
                float[] embedding = getEmbedding(query);

                String vectorLiteral = Arrays.toString(embedding).replaceAll("\\s+", "");
                vectorLiteral = "[" + vectorLiteral.substring(1, vectorLiteral.length() - 1) + "]";

                return vectorLiteral;
        }

        public String ask(String question, String context) {
                String systemPrompt = "You are a product assistant."
                                + "Answer the user's question using only the provided PDF context."
                                + "If the answer is not in the context, say 'I don't know'.";

                String message = """
                                Context:
                                %s

                                Question:
                                %s
                                """.formatted(context, question);

                System.out.println(message);

                return chatClient.prompt()
                                .system(systemPrompt)
                                .user(message)
                                .call()
                                .content();
        }
}