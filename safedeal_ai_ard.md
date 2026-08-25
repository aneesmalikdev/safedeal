# Agent Requirement Document (ARD)
**Project:** AI-Powered Legal Contract Risk Assessor (Redliner)
**Primary Goal:** Ingest unstructured legal contracts, identify clause types, assess risks against a company playbook, and automatically draft safe redlines.

## Legal Review Pipeline

```mermaid
graph TD
    A[User Upload: PDF/DOCX] --> B[Agent 1: Ingestion<br>GPT-4o-mini]
    B --> C[Agent 2: Classifier<br>Claude 3.5 Haiku]
    C --> D[Agent 3: Risk Assessor<br>Claude 3.5 Sonnet]
    D <--> E[(Vector DB: Company Playbook)]
    D --> F[Agent 4: Redliner<br>Claude 3.5 Sonnet]
    F --> G[Final Output: Web Dashboard & Track Changes DOCX]
```

## 1. Architecture & Model Strategy
The system utilizes a multi-agent orchestration framework (e.g., LangGraph) to separate concerns, reduce hallucinations, and optimize cost/latency. 

| Agent Node | Core Responsibility | Recommended LLM | 
| :--- | :--- | :--- | 
| **1. Ingestion Agent** | Document parsing, structural cleaning, and contextual chunking. | GPT-4o-mini | 
| **2. Classifier Agent** | Categorizing clauses (e.g., Indemnity, Termination) into structured JSON. | Claude 3.5 Haiku | 
| **3. Risk Assessor** | Cross-referencing clauses against the vector database to flag risks. | Claude 3.5 Sonnet | 
| **4. Redliner Agent** | Drafting precise legal amendments based on fallback language. | Claude 3.5 Sonnet | 

## 2. Tools & Capabilities
To interact with the environment, the agents require the following tools:
*   **Document Loader & OCR Parser:** To handle large, unstructured PDFs and raw text.
*   **Vector Database Search (RAG):** To query the company playbook (e.g., using Pinecone or a similar vector store).
*   **DOCX Generator:** To programmatically apply text modifications as native MS Word "Track Changes."

## 3. The Playbook (Knowledge Base)
The risk assessment logic relies on a strictly defined company playbook retrieved via RAG. The playbook must contain:
*   **Strict Red-Flag Rules:** Absolute dealbreakers (e.g., "Never accept uncapped liability," "Governing law must be Delaware").
*   **Fallback Clauses:** Approved, standardized language that Agent 4 will use to overwrite risky clauses.

## 4. User Inputs & Outputs
*   **Input:** Users can paste raw text or upload standard legal files (PDF, DOCX) via a Next.js web interface.
*   **Output:** 
    *   An interactive **Web Dashboard** displaying the original text alongside the flagged risks and suggested rewrites.
    *   A downloadable **Word Document (.docx)** with the redlines natively applied as Track Changes for seamless legal workflow integration.

## 5. Memory & Human-in-the-Loop Feedback
*   **In-Session Review:** Users can "Approve," "Reject," or "Edit" the agent's redlines directly on the web dashboard before finalizing the document.
*   **Global Memory Toggle:** Users have a privacy-first toggle. When enabled, the agent remembers stylistic edits and rejected fallbacks to personalize future contract reviews. When disabled, the session remains perfectly isolated.

## 6. Tone, Persona & Guardrails
*   **Persona:** By default, the agent acts as a collaborative, neutral corporate counsel aiming to get the deal done safely. A UI toggle allows users to switch to a strict, aggressive litigator tone for high-stakes contracts.
*   **Strict Guardrails:**
    1.  **Zero Hallucination:** The agent must never invent legal precedents.
    2.  **No General Advice:** The agent must not provide legal advice outside the direct scope of the uploaded playbook.
    3.  **Mandatory Citations:** Every flagged risk or redline *must* explicitly cite the specific playbook rule that triggered it.

## 7. Evaluation & Success Metrics
Evaluation will be driven by LangSmith, testing against a "golden dataset" of 10 heavily vetted contracts. 
*   **Metric Focus:** Balanced F1-Score (an equal weighting of Precision and Recall). The agent must catch substantive risks without overwhelming the user with minor false alarms.
*   **A/B Prompt Testing:** LangSmith will trace trajectory paths and intermediate tool calls, not just final outputs, to ensure the multi-agent reasoning loop remains logically sound before production.
