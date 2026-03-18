package com.productcatalogbe.service;

import java.io.File;
import java.io.IOException;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.productcatalogbe.model.Document;
import com.productcatalogbe.repository.DocumentRepository;

@Service
public class DocumentService {

    @Autowired
    private AiService aiService;

    @Autowired
    private RagService ragService;

    @Autowired
    private DocumentRepository documentRepository;

    public String ask(Long productId, String question) {
        String vectorLiteral = aiService.getVectorLiteral(question);

        List<Document> documents = documentRepository.findSimilar(productId, vectorLiteral);

        String context = documents.stream()
                .map(doc -> doc.getContent())
                .collect(Collectors.joining("\n\n"));

        return aiService.ask(question, context);
    }

    public void updateDocument(Long productId, File pdfFile) {
        List<String> texts = chunkDocument(pdfFile);
        updateDocumentChunks(productId, texts);
    }

    public List<String> chunkDocument(File pdfFile) {
        try {
            String text = ragService.extractText(pdfFile);

            return ragService.chunkText(text);
        } catch (IOException e) {
            e.printStackTrace();
        }
        return null;
    }

    private void updateDocumentChunks(Long productId, List<String> chunks) {
        for (String chunk : chunks) {
            String vectorLiteral = aiService.getVectorLiteral(chunk);

            Document document = new Document();
            document.setProductId(productId);
            document.setContent(chunk);

            Document newDocument = documentRepository.save(document);

            documentRepository.updateEmbedding(newDocument.getId(), vectorLiteral);
        }
    }

    public void deleteDocumentsByProductId(Long productId) {
        documentRepository.deleteByProductId(productId);
    }
}
