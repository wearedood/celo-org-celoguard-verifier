import { GoogleGenAI, Type } from "@google/genai";
import { AuditReport } from "../types";

const SYSTEM_INSTRUCTION = `
You are an expert Smart Contract Auditor specializing in the Celo EVM ecosystem. 
Your task is to analyze Solidity source code and generate a "Trust Score" (0-100) based on security best practices and Celo-specific compliance.

SCORING LOGIC:
- Start with 100 points.
- Deduct 15 points for each "Critical" vulnerability found.
- Deduct 10 points for each "High" vulnerability found.
- Add 5 bonus points (up to 100 max) for each Celo-specific compliance feature implemented.

SECURITY CHECKS (Vulnerabilities to flag):
1. Reentrancy: Check for state changes after external calls (Checks-Effects-Interactions pattern).
2. Integer Overflow/Underflow: Check if SafeMath is needed (Solidity <0.8.0) or used incorrectly.
3. Unchecked External Calls: Ensure return values of low-level calls are handled.
4. Access Control: Check for weak ownership protection or missing modifiers on sensitive functions.
5. Denial of Service (DoS): Look for unbounded loops or reliance on tx.origin.

CELO COMPLIANCE CHECKS:
1. Fee Currency Support: Does the contract support paying gas in cUSD/cEUR? (Abstract checks).
2. Mento Compatibility: Does it interact with Celo stablecoins (cUSD, cEUR, cREAL)?
3. Celo Registry/Governance: Does it interact with the Celo Registry or core contracts?

Analyze the provided code strictly and return the result in JSON.
`;

export const analyzeContract = async (sourceCode: string, apiKey: string): Promise<AuditReport> => {
  if (!apiKey) {
    throw new Error("API Key is missing.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `Analyze the following smart contract code:\n\n${sourceCode}`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          contractName: { type: Type.STRING, description: "Name of the main contract" },
          trustScore: { type: Type.NUMBER, description: "Calculated trust score from 0 to 100" },
          summary: { type: Type.STRING, description: "A brief 2-sentence summary of the audit" },
          securityChecks: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                name: { type: Type.STRING },
                severity: { type: Type.STRING, enum: ["Critical", "High", "Medium", "Low"] },
                status: { type: Type.STRING, enum: ["Pass", "Fail", "Warning"] },
                details: { type: Type.STRING, description: "Technical explanation of the finding" }
              }
            }
          },
          celoChecks: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                name: { type: Type.STRING },
                status: { type: Type.STRING, enum: ["Compliant", "Non-Compliant", "Partial"] },
                details: { type: Type.STRING, description: "Explanation of Celo-specific finding" }
              }
            }
          }
        },
        required: ["contractName", "trustScore", "summary", "securityChecks", "celoChecks"]
      }
    }
  });

  if (response.text) {
    return JSON.parse(response.text) as AuditReport;
  }
  
  throw new Error("Failed to generate audit report.");
};