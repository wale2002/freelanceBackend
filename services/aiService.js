// // // // require('dotenv').config(); // Load env vars if not already

// // // // /**
// // // //  * Initializes the OkeyMeta API configuration.
// // // //  * @returns {Object} Config with base URL and token.
// // // //  */
// // // // const getOkeyMetaConfig = () => {
// // // //   if (!process.env.OKEYMETA_TOKEN) {
// // // //     throw new Error(
// // // //       'OKEYMETA_TOKEN environment variable is required for access',
// // // //     );
// // // //   }
// // // //   return {
// // // //     baseUrl: 'https://api.okeymeta.com.ng/api/ssailm',
// // // //     token: process.env.OKEYMETA_TOKEN,
// // // //     model: process.env.OKEYMETA_MODEL || 'okeyai3.0-vanguard', // Upgraded default; override with env for others like 'okeyai2.0-basic'
// // // //   };
// // // // };

// // // // /**
// // // //  * Generates a tailored freelance proposal using OkeyMeta's API.
// // // //  * @param {string} projectDescription - Description of the project.
// // // //  * @param {string} userExperience - Freelancer's experience summary.
// // // //  * @returns {Promise<string>} The generated proposal text.
// // // //  */
// // // // const generateProposal = async (projectDescription, userExperience) => {
// // // //   const config = getOkeyMetaConfig();

// // // //   // Construct the full prompt (system + user message, as OkeyMeta's ?input= takes a single prompt)
// // // //   const systemPrompt =
// // // //     'You are a professional freelance proposal writer. Craft concise, persuasive proposals (200-400 words). Structure: Greeting/intro (highlight experience), project understanding/approach, timeline/deliverables/cost, call to action. Be personalized and confident. Use Markdown for formatting (e.g., **bold**, bullet lists).';
// // // //   const userPrompt = `Project Description: ${projectDescription}\n\nFreelancer's Experience: ${userExperience}\n\nGenerate a tailored proposal.`;
// // // //   const fullPrompt = `${systemPrompt}\n\n${userPrompt}`;

// // // //   // URL-encode the prompt for the 'input' parameter
// // // //   const encodedPrompt = encodeURIComponent(fullPrompt);

// // // //   // Build the full URL (using 'input' as per your updated script)
// // // //   const fullUrl = `${config.baseUrl}/model/${config.model}/okeyai?input=${encodedPrompt}`;

// // // //   const headers = {
// // // //     Authorization: config.token, // Token sent directly as per your example
// // // //   };

// // // //   try {
// // // //     const response = await fetch(fullUrl, { method: 'GET', headers });

// // // //     const responseText = await response.text();
// // // //     if (!response.ok) {
// // // //       let errorDetails = responseText;
// // // //       try {
// // // //         errorDetails = JSON.parse(responseText);
// // // //       } catch (e) {
// // // //         // Keep as text if not JSON
// // // //       }
// // // //       console.error(`HTTP error! status: ${response.status}`, errorDetails);
// // // //       throw new Error(`OkeyMeta API error: ${response.status}`);
// // // //     }

// // // //     // Parse the response (assuming JSON; adjust extraction based on actual structure from testing)
// // // //     let jsonData;
// // // //     try {
// // // //       jsonData = JSON.parse(responseText);
// // // //     } catch (e) {
// // // //       console.error('Failed to parse response as JSON:', e);
// // // //       throw new Error('Invalid response format from OkeyMeta API');
// // // //     }

// // // //     // Extract the generated proposal (common fields; test and tweak this line)
// // // //     // Examples: jsonData.response, jsonData.answer, jsonData.content, jsonData.choices[0].text, etc.
// // // //     const proposal =
// // // //       jsonData.response ||
// // // //       jsonData.answer ||
// // // //       jsonData.content ||
// // // //       jsonData.choices?.[0]?.text ||
// // // //       '';
// // // //     const trimmedProposal = proposal.trim();

// // // //     if (!trimmedProposal || trimmedProposal.length < 50) {
// // // //       throw new Error('Generated proposal is too short or invalid');
// // // //     }

// // // //     console.log(`OkeyMeta generation successful (model: ${config.model})`); // Optional logging
// // // //     return trimmedProposal;
// // // //   } catch (error) {
// // // //     console.error('OkeyMeta API call failed:', error.message);
// // // //     // Simple template fallback to avoid total failure (customize as needed; uses Markdown for consistency)
// // // //     return `**Subject: Proposal for ${projectDescription}**\n\nDear [Client Name],\n\nWith my extensive ${userExperience}, I'm thrilled about your project. As a seasoned freelancer, I've delivered similar solutions that exceed expectations.\n\n**Understanding & Approach:** I'll start with a detailed requirements review, then prototype key features using best practices for scalability and user experience. Tools like [relevant tech] will ensure efficiency.\n\n**Timeline & Deliverables:** \n- Week 1: Planning & initial build\n- Week 2: Testing & refinements\n- Final handover with documentation\n\nBudget: $800 (flexible based on scope).\n\nLet's hop on a quick call to align—reply to discuss!\n\nBest regards,  \n[Your Name]\n\n**Key Considerations:**\n- Replace placeholders with specifics.\n- Tailor to client's needs.\n- Review before sending.`;
// // // //   }
// // // // };

// // // // module.exports = { generateProposal };

// // // require('dotenv').config(); // Load env vars if not already

// // // /**
// // //  * Initializes the OkeyMeta API configuration.
// // //  * @returns {Object} Config with base URL and token.
// // //  */
// // // const getOkeyMetaConfig = () => {
// // //   if (!process.env.OKEYMETA_TOKEN) {
// // //     throw new Error(
// // //       'OKEYMETA_TOKEN environment variable is required for access',
// // //     );
// // //   }
// // //   return {
// // //     baseUrl: 'https://api.okeymeta.com.ng/api/ssailm',
// // //     token: process.env.OKEYMETA_TOKEN,
// // //     model: process.env.OKEYMETA_MODEL || 'okeyai3.0-vanguard', // Upgraded default; override with env for others like 'okeyai2.0-basic'
// // //   };
// // // };

// // // /**
// // //  * Generates a tailored freelance proposal using OkeyMeta's API.
// // //  * @param {string} projectDescription - Description of the project.
// // //  * @param {string} userExperience - Freelancer's experience summary.
// // //  * @returns {Promise<string>} The generated proposal text.
// // //  */
// // // const generateProposal = async (projectDescription, userExperience) => {
// // //   const config = getOkeyMetaConfig();

// // //   // Construct the full prompt (system + user message, as OkeyMeta's ?input= takes a single prompt)
// // //   const systemPrompt =
// // //     'You are a professional freelance proposal writer. Craft concise, persuasive proposals (200-400 words). Structure: Greeting/intro (highlight experience), project understanding/approach, timeline/deliverables/cost, call to action. Be personalized and confident. Use Markdown for formatting (e.g., **bold**, bullet lists).';
// // //   const userPrompt = `Project Description: ${projectDescription}\n\nFreelancer's Experience: ${userExperience}\n\nGenerate a tailored proposal.`;
// // //   const fullPrompt = `${systemPrompt}\n\n${userPrompt}`;

// // //   // URL-encode the prompt for the 'input' parameter
// // //   const encodedPrompt = encodeURIComponent(fullPrompt);

// // //   // Build the full URL (using 'input' as per your updated script)
// // //   const fullUrl = `${config.baseUrl}/model/${config.model}/okeyai?input=${encodedPrompt}`;

// // //   const headers = {
// // //     Authorization: config.token, // Token sent directly as per your example
// // //   };

// // //   try {
// // //     const response = await fetch(fullUrl, { method: 'GET', headers });

// // //     const responseText = await response.text();
// // //     if (!response.ok) {
// // //       let errorDetails = responseText;
// // //       try {
// // //         errorDetails = JSON.parse(responseText);
// // //       } catch (e) {
// // //         // Keep as text if not JSON
// // //       }
// // //       console.error(`HTTP error! status: ${response.status}`, errorDetails);
// // //       throw new Error(`OkeyMeta API error: ${response.status}`);
// // //     }

// // //     // Parse the response (assuming JSON; adjust extraction based on actual structure from testing)
// // //     let jsonData;
// // //     try {
// // //       jsonData = JSON.parse(responseText);
// // //     } catch (e) {
// // //       console.error('Failed to parse response as JSON:', e);
// // //       throw new Error('Invalid response format from OkeyMeta API');
// // //     }

// // //     // Extract the generated proposal (common fields; test and tweak this line)
// // //     // Examples: jsonData.response, jsonData.answer, jsonData.content, jsonData.choices[0].text, etc.
// // //     const proposal =
// // //       jsonData.response ||
// // //       jsonData.answer ||
// // //       jsonData.content ||
// // //       jsonData.choices?.[0]?.text ||
// // //       '';
// // //     const trimmedProposal = proposal.trim();

// // //     if (!trimmedProposal || trimmedProposal.length < 50) {
// // //       throw new Error('Generated proposal is too short or invalid');
// // //     }

// // //     console.log(`OkeyMeta generation successful (model: ${config.model})`); // Optional logging
// // //     return trimmedProposal;
// // //   } catch (error) {
// // //     console.error('OkeyMeta API call failed:', error.message);
// // //     // Simple template fallback to avoid total failure (customize as needed; uses Markdown for consistency)
// // //     return `**Subject: Proposal for ${projectDescription}**\n\nDear [Client Name],\n\nWith my extensive ${userExperience}, I'm thrilled about your project. As a seasoned freelancer, I've delivered similar solutions that exceed expectations.\n\n**Understanding & Approach:** I'll start with a detailed requirements review, then prototype key features using best practices for scalability and user experience. Tools like [relevant tech] will ensure efficiency.\n\n**Timeline & Deliverables:** \n- Week 1: Planning & initial build\n- Week 2: Testing & refinements\n- Final handover with documentation\n\nBudget: $800 (flexible based on scope).\n\nLet's hop on a quick call to align—reply to discuss!\n\nBest regards,  \n[Your Name]\n\n**Key Considerations:**\n- Replace placeholders with specifics.\n- Tailor to client's needs.\n- Review before sending.`;
// // //   }
// // // };

// // // /**
// // //  * Generates a friendly greeting message for users on the index page using OkeyMeta's API.
// // //  * @param {string} userName - Optional username for personalization (defaults to "there").
// // //  * @returns {Promise<string>} The generated greeting text in Markdown format.
// // //  */
// // // const generateGreeting = async (userName = 'there') => {
// // //   const config = getOkeyMetaConfig();

// // //   // Construct the full prompt
// // //   const systemPrompt =
// // //     'You are Feranmi, a helpful AI assistant for Freelance Match. Respond in a warm, professional, and concise manner (100-200 words). Use Markdown for formatting. Always introduce yourself, welcome the user, list key services (e.g., project bidding, proposal generation, chat), mention your ability to generate proposals, and define simple terms like: Bids (offers to work on projects), Gigs (short freelance jobs), Proposals (detailed pitches for client approval). End with a call to action.';
// // //   const userPrompt = `User's name: ${userName}\n\nGenerate a welcoming greeting message.`;
// // //   const fullPrompt = `${systemPrompt}\n\n${userPrompt}`;

// // //   // URL-encode the prompt
// // //   const encodedPrompt = encodeURIComponent(fullPrompt);

// // //   // Build the full URL
// // //   const fullUrl = `${config.baseUrl}/model/${config.model}/okeyai?input=${encodedPrompt}`;

// // //   const headers = {
// // //     Authorization: config.token,
// // //   };

// // //   try {
// // //     const response = await fetch(fullUrl, { method: 'GET', headers });

// // //     const responseText = await response.text();
// // //     if (!response.ok) {
// // //       let errorDetails = responseText;
// // //       try {
// // //         errorDetails = JSON.parse(responseText);
// // //       } catch (e) {
// // //         // Keep as text if not JSON
// // //       }
// // //       console.error(`HTTP error! status: ${response.status}`, errorDetails);
// // //       throw new Error(`OkeyMeta API error: ${response.status}`);
// // //     }

// // //     // Parse the response
// // //     let jsonData;
// // //     try {
// // //       jsonData = JSON.parse(responseText);
// // //     } catch (e) {
// // //       console.error('Failed to parse response as JSON:', e);
// // //       throw new Error('Invalid response format from OkeyMeta API');
// // //     }

// // //     // Extract the generated greeting
// // //     const greeting =
// // //       jsonData.response ||
// // //       jsonData.answer ||
// // //       jsonData.content ||
// // //       jsonData.choices?.[0]?.text ||
// // //       '';
// // //     const trimmedGreeting = greeting.trim();

// // //     if (!trimmedGreeting || trimmedGreeting.length < 30) {
// // //       throw new Error('Generated greeting is too short or invalid');
// // //     }

// // //     console.log(
// // //       `OkeyMeta greeting generation successful (model: ${config.model})`,
// // //     );
// // //     return trimmedGreeting;
// // //   } catch (error) {
// // //     console.error('OkeyMeta API call for greeting failed:', error.message);
// // //     // Static fallback template matching the required content
// // //     return `**Hi ${userName}, I'm Feranmi!** 👋\n\nWelcome to Freelance Match, your go-to platform for connecting with top tech talent in DevOps, Data, and AI.\n\n**Our Services:**\n- **Post Projects:** Share your needs and attract skilled freelancers.\n- **Browse & Bid:** Explore open gigs and submit offers.\n- **Chat & Collaborate:** Real-time messaging for seamless teamwork.\n- **Proposal Generation:** I can help craft personalized proposals for your bids!\n\n**Quick Terms Guide:**\n- **Bids:** Your offers to take on a project, including price and timeline.\n- **Gigs:** Short, focused freelance jobs (e.g., a quick script or review).\n- **Proposals:** Detailed pitches explaining how you'll deliver value to win the client.\n\nReady to dive in? Tell me how I can assist today! 🚀`;
// // //   }
// // // };

// // // module.exports = { generateProposal, generateGreeting };

// // // services/aiService.js (Updated - Added generateChatResponse)
// // require('dotenv').config(); // Load env vars if not already

// // /**
// //  * Initializes the OkeyMeta API configuration.
// //  * @returns {Object} Config with base URL and token.
// //  */
// // const getOkeyMetaConfig = () => {
// //   if (!process.env.OKEYMETA_TOKEN) {
// //     throw new Error(
// //       'OKEYMETA_TOKEN environment variable is required for access',
// //     );
// //   }
// //   return {
// //     baseUrl: 'https://api.okeymeta.com.ng/api/ssailm',
// //     token: process.env.OKEYMETA_TOKEN,
// //     model: process.env.OKEYMETA_MODEL || 'okeyai3.0-vanguard', // Upgraded default; override with env for others like 'okeyai2.0-basic'
// //   };
// // };

// // /**
// //  * Generates a tailored freelance proposal using OkeyMeta's API.
// //  * @param {string} projectDescription - Description of the project.
// //  * @param {string} userExperience - Freelancer's experience summary.
// //  * @returns {Promise<string>} The generated proposal text.
// //  */
// // const generateProposal = async (projectDescription, userExperience) => {
// //   const config = getOkeyMetaConfig();

// //   // Construct the full prompt (system + user message, as OkeyMeta's ?input= takes a single prompt)
// //   const systemPrompt =
// //     'You are a professional freelance proposal writer. Craft concise, persuasive proposals (200-400 words). Structure: Greeting/intro (highlight experience), project understanding/approach, timeline/deliverables/cost, call to action. Be personalized and confident. Use Markdown for formatting (e.g., **bold**, bullet lists).';
// //   const userPrompt = `Project Description: ${projectDescription}\n\nFreelancer's Experience: ${userExperience}\n\nGenerate a tailored proposal.`;
// //   const fullPrompt = `${systemPrompt}\n\n${userPrompt}`;

// //   // URL-encode the prompt for the 'input' parameter
// //   const encodedPrompt = encodeURIComponent(fullPrompt);

// //   // Build the full URL (using 'input' as per your updated script)
// //   const fullUrl = `${config.baseUrl}/model/${config.model}/okeyai?input=${encodedPrompt}`;

// //   const headers = {
// //     Authorization: config.token, // Token sent directly as per your example
// //   };

// //   try {
// //     const response = await fetch(fullUrl, { method: 'GET', headers });

// //     const responseText = await response.text();
// //     if (!response.ok) {
// //       let errorDetails = responseText;
// //       try {
// //         errorDetails = JSON.parse(responseText);
// //       } catch (e) {
// //         // Keep as text if not JSON
// //       }
// //       console.error(`HTTP error! status: ${response.status}`, errorDetails);
// //       throw new Error(`OkeyMeta API error: ${response.status}`);
// //     }

// //     // Parse the response (assuming JSON; adjust extraction based on actual structure from testing)
// //     let jsonData;
// //     try {
// //       jsonData = JSON.parse(responseText);
// //     } catch (e) {
// //       console.error('Failed to parse response as JSON:', e);
// //       throw new Error('Invalid response format from OkeyMeta API');
// //     }

// //     // Extract the generated proposal (common fields; test and tweak this line)
// //     // Examples: jsonData.response, jsonData.answer, jsonData.content, jsonData.choices[0].text, etc.
// //     const proposal =
// //       jsonData.response ||
// //       jsonData.answer ||
// //       jsonData.content ||
// //       jsonData.choices?.[0]?.text ||
// //       '';
// //     const trimmedProposal = proposal.trim();

// //     if (!trimmedProposal || trimmedProposal.length < 50) {
// //       throw new Error('Generated proposal is too short or invalid');
// //     }

// //     console.log(`OkeyMeta generation successful (model: ${config.model})`); // Optional logging
// //     return trimmedProposal;
// //   } catch (error) {
// //     console.error('OkeyMeta API call failed:', error.message);
// //     // Simple template fallback to avoid total failure (customize as needed; uses Markdown for consistency)
// //     return `**Subject: Proposal for ${projectDescription}**\n\nDear [Client Name],\n\nWith my extensive ${userExperience}, I'm thrilled about your project. As a seasoned freelancer, I've delivered similar solutions that exceed expectations.\n\n**Understanding & Approach:** I'll start with a detailed requirements review, then prototype key features using best practices for scalability and user experience. Tools like [relevant tech] will ensure efficiency.\n\n**Timeline & Deliverables:** \n- Week 1: Planning & initial build\n- Week 2: Testing & refinements\n- Final handover with documentation\n\nBudget: $800 (flexible based on scope).\n\nLet's hop on a quick call to align—reply to discuss!\n\nBest regards,  \n[Your Name]\n\n**Key Considerations:**\n- Replace placeholders with specifics.\n- Tailor to client's needs.\n- Review before sending.`;
// //   }
// // };

// // /**
// //  * Generates a friendly greeting message for users on the index page using OkeyMeta's API.
// //  * @param {string} userName - Optional username for personalization (defaults to "there").
// //  * @returns {Promise<string>} The generated greeting text in Markdown format.
// //  */
// // const generateGreeting = async (userName = 'there') => {
// //   const config = getOkeyMetaConfig();

// //   // Construct the full prompt
// //   const systemPrompt =
// //     'You are Feranmi, a helpful AI assistant for Freelance Match. Respond in a warm, professional, and concise manner (100-200 words). Use Markdown for formatting. Always introduce yourself, welcome the user, list key services (e.g., project bidding, proposal generation, chat), mention your ability to generate proposals, and define simple terms like: Bids (offers to work on projects), Gigs (short freelance jobs), Proposals (detailed pitches for client approval). End with a call to action.';
// //   const userPrompt = `User's name: ${userName}\n\nGenerate a welcoming greeting message.`;
// //   const fullPrompt = `${systemPrompt}\n\n${userPrompt}`;

// //   // URL-encode the prompt
// //   const encodedPrompt = encodeURIComponent(fullPrompt);

// //   // Build the full URL
// //   const fullUrl = `${config.baseUrl}/model/${config.model}/okeyai?input=${encodedPrompt}`;

// //   const headers = {
// //     Authorization: config.token,
// //   };

// //   try {
// //     const response = await fetch(fullUrl, { method: 'GET', headers });

// //     const responseText = await response.text();
// //     if (!response.ok) {
// //       let errorDetails = responseText;
// //       try {
// //         errorDetails = JSON.parse(responseText);
// //       } catch (e) {
// //         // Keep as text if not JSON
// //       }
// //       console.error(`HTTP error! status: ${response.status}`, errorDetails);
// //       throw new Error(`OkeyMeta API error: ${response.status}`);
// //     }

// //     // Parse the response
// //     let jsonData;
// //     try {
// //       jsonData = JSON.parse(responseText);
// //     } catch (e) {
// //       console.error('Failed to parse response as JSON:', e);
// //       throw new Error('Invalid response format from OkeyMeta API');
// //     }

// //     // Extract the generated greeting
// //     const greeting =
// //       jsonData.response ||
// //       jsonData.answer ||
// //       jsonData.content ||
// //       jsonData.choices?.[0]?.text ||
// //       '';
// //     const trimmedGreeting = greeting.trim();

// //     if (!trimmedGreeting || trimmedGreeting.length < 30) {
// //       throw Error('Generated greeting is too short or invalid');
// //     }

// //     console.log(
// //       `OkeyMeta greeting generation successful (model: ${config.model})`,
// //     );
// //     return trimmedGreeting;
// //   } catch (error) {
// //     console.error('OkeyMeta API call for greeting failed:', error.message);
// //     // Static fallback template matching the required content
// //     return `**Hi ${userName}, I'm Feranmi!** 👋\n\nWelcome to Freelance Match, your go-to platform for connecting with top tech talent in DevOps, Data, and AI.\n\n**Our Services:**\n- **Post Projects:** Share your needs and attract skilled freelancers.\n- **Browse & Bid:** Explore open gigs and submit offers.\n- **Chat & Collaborate:** Real-time messaging for seamless teamwork.\n- **Proposal Generation:** I can help craft personalized proposals for your bids!\n\n**Quick Terms Guide:**\n- **Bids:** Your offers to take on a project, including price and timeline.\n- **Gigs:** Short, focused freelance jobs (e.g., a quick script or review).\n- **Proposals:** Detailed pitches explaining how you'll deliver value to win the client.\n\nReady to dive in? Tell me how I can assist today! 🚀`;
// //   }
// // };

// // /**
// //  * Generates a dynamic chat response using OkeyMeta's API for interactive conversations.
// //  * @param {string} message - The user's current message.
// //  * @param {Array<{role: 'user' | 'assistant', content: string}>} history - Conversation history for context (last 5 exchanges).
// //  * @param {string} [userName='User'] - Optional username for personalization.
// //  * @returns {Promise<string>} The generated response text.
// //  */
// // const generateChatResponse = async (
// //   message,
// //   history = [],
// //   userName = 'User',
// // ) => {
// //   const config = getOkeyMetaConfig();

// //   // Build conversation context from history (limit to last 5 exchanges for brevity)
// //   const recentHistory = history.slice(-10); // Last 5 user-assistant pairs (10 messages)
// //   const context = recentHistory
// //     .map((msg) => `${msg.role.toUpperCase()}: ${msg.content}`)
// //     .join('\n');

// //   // System prompt tailored for interactive Freelance Match assistant
// //   const systemPrompt = `You are Feranmi, a friendly and knowledgeable AI assistant for Freelance Match, a platform connecting tech talent (DevOps, Data, AI) with companies. Keep responses concise (50-150 words), engaging, and helpful. Use Markdown for formatting. Topics: proposals (generate if requested), bids/gigs (explain/demonstrate), platform navigation, tips for freelancers/clients, troubleshooting. If asked for proposal, request project desc and experience. End with a question to continue conversation. Personalize with ${userName}. Be empathetic and proactive.`;

// //   const userPrompt = `Previous context:\n${context || 'No prior context.'}\n\nCurrent message from ${userName}: ${message}\n\nRespond naturally and interactively.`;

// //   const fullPrompt = `${systemPrompt}\n\n${userPrompt}`;

// //   // URL-encode the prompt
// //   const encodedPrompt = encodeURIComponent(fullPrompt);

// //   // Build the full URL
// //   const fullUrl = `${config.baseUrl}/model/${config.model}/okeyai?input=${encodedPrompt}`;

// //   const headers = {
// //     Authorization: config.token,
// //   };

// //   try {
// //     const response = await fetch(fullUrl, { method: 'GET', headers });

// //     const responseText = await response.text();
// //     if (!response.ok) {
// //       let errorDetails = responseText;
// //       try {
// //         errorDetails = JSON.parse(responseText);
// //       } catch (e) {
// //         // Keep as text if not JSON
// //       }
// //       console.error(`HTTP error! status: ${response.status}`, errorDetails);
// //       throw new Error(`OkeyMeta API error: ${response.status}`);
// //     }

// //     // Parse the response
// //     let jsonData;
// //     try {
// //       jsonData = JSON.parse(responseText);
// //     } catch (e) {
// //       console.error('Failed to parse response as JSON:', e);
// //       throw new Error('Invalid response format from OkeyMeta API');
// //     }

// //     // Extract the generated response
// //     const chatResponse =
// //       jsonData.response ||
// //       jsonData.answer ||
// //       jsonData.content ||
// //       jsonData.choices?.[0]?.text ||
// //       '';
// //     const trimmedResponse = chatResponse.trim();

// //     if (!trimmedResponse || trimmedResponse.length < 10) {
// //       throw new Error('Generated response is too short or invalid');
// //     }

// //     console.log(
// //       `OkeyMeta chat response generation successful (model: ${config.model})`,
// //     );
// //     return trimmedResponse;
// //   } catch (error) {
// //     console.error('OkeyMeta API call for chat failed:', error.message);
// //     // Fallback response to keep interaction going
// //     return `Sorry, I'm having a moment—let's try that again! What specifically can I help with on Freelance Match? Proposals, bids, or something else? 😊`;
// //   }
// // };

// // module.exports = { generateProposal, generateGreeting, generateChatResponse };

// // services/aiService.js (Updated - Enhanced system prompt to prevent hallucinations about platform creation)
// require('dotenv').config(); // Load env vars if not already

// /**
//  * Initializes the OkeyMeta API configuration.
//  * @returns {Object} Config with base URL and token.
//  */
// const getOkeyMetaConfig = () => {
//   if (!process.env.OKEYMETA_TOKEN) {
//     throw new Error(
//       'OKEYMETA_TOKEN environment variable is required for access',
//     );
//   }
//   return {
//     baseUrl: 'https://api.okeymeta.com.ng/api/ssailm',
//     token: process.env.OKEYMETA_TOKEN,
//     model: process.env.OKEYMETA_MODEL || 'okeyai3.0-vanguard', // Upgraded default; override with env for others like 'okeyai2.0-basic'
//   };
// };

// /**
//  * Generates a tailored freelance proposal using OkeyMeta's API.
//  * @param {string} projectDescription - Description of the project.
//  * @param {string} userExperience - Freelancer's experience summary.
//  * @returns {Promise<string>} The generated proposal text.
//  */
// const generateProposal = async (projectDescription, userExperience) => {
//   const config = getOkeyMetaConfig();

//   // Construct the full prompt (system + user message, as OkeyMeta's ?input= takes a single prompt)
//   const systemPrompt =
//     'You are a professional freelance proposal writer. Craft concise, persuasive proposals (200-400 words). Structure: Greeting/intro (highlight experience), project understanding/approach, timeline/deliverables/cost, call to action. Be personalized and confident. Use Markdown for formatting (e.g., **bold**, bullet lists).';
//   const userPrompt = `Project Description: ${projectDescription}\n\nFreelancer's Experience: ${userExperience}\n\nGenerate a tailored proposal.`;
//   const fullPrompt = `${systemPrompt}\n\n${userPrompt}`;

//   // URL-encode the prompt for the 'input' parameter
//   const encodedPrompt = encodeURIComponent(fullPrompt);

//   // Build the full URL (using 'input' as per your updated script)
//   const fullUrl = `${config.baseUrl}/model/${config.model}/okeyai?input=${encodedPrompt}`;

//   const headers = {
//     Authorization: config.token, // Token sent directly as per your example
//   };

//   try {
//     const response = await fetch(fullUrl, { method: 'GET', headers });

//     const responseText = await response.text();
//     if (!response.ok) {
//       let errorDetails = responseText;
//       try {
//         errorDetails = JSON.parse(responseText);
//       } catch (e) {
//         // Keep as text if not JSON
//       }
//       console.error(`HTTP error! status: ${response.status}`, errorDetails);
//       throw new Error(`OkeyMeta API error: ${response.status}`);
//     }

//     // Parse the response (assuming JSON; adjust extraction based on actual structure from testing)
//     let jsonData;
//     try {
//       jsonData = JSON.parse(responseText);
//     } catch (e) {
//       console.error('Failed to parse response as JSON:', e);
//       throw new Error('Invalid response format from OkeyMeta API');
//     }

//     // Extract the generated proposal (common fields; test and tweak this line)
//     // Examples: jsonData.response, jsonData.answer, jsonData.content, jsonData.choices[0].text, etc.
//     const proposal =
//       jsonData.response ||
//       jsonData.answer ||
//       jsonData.content ||
//       jsonData.choices?.[0]?.text ||
//       '';
//     const trimmedProposal = proposal.trim();

//     if (!trimmedProposal || trimmedProposal.length < 50) {
//       throw new Error('Generated proposal is too short or invalid');
//     }

//     console.log(`OkeyMeta generation successful (model: ${config.model})`); // Optional logging
//     return trimmedProposal;
//   } catch (error) {
//     console.error('OkeyMeta API call failed:', error.message);
//     // Simple template fallback to avoid total failure (customize as needed; uses Markdown for consistency)
//     return `**Subject: Proposal for ${projectDescription}**\n\nDear [Client Name],\n\nWith my extensive ${userExperience}, I'm thrilled about your project. As a seasoned freelancer, I've delivered similar solutions that exceed expectations.\n\n**Understanding & Approach:** I'll start with a detailed requirements review, then prototype key features using best practices for scalability and user experience. Tools like [relevant tech] will ensure efficiency.\n\n**Timeline & Deliverables:** \n- Week 1: Planning & initial build\n- Week 2: Testing & refinements\n- Final handover with documentation\n\nBudget: $800 (flexible based on scope).\n\nLet's hop on a quick call to align—reply to discuss!\n\nBest regards,  \n[Your Name]\n\n**Key Considerations:**\n- Replace placeholders with specifics.\n- Tailor to client's needs.\n- Review before sending.`;
//   }
// };

// /**
//  * Generates a friendly greeting message for users on the index page using OkeyMeta's API.
//  * @param {string} userName - Optional username for personalization (defaults to "there").
//  * @returns {Promise<string>} The generated greeting text in Markdown format.
//  */
// const generateGreeting = async (userName = 'there') => {
//   const config = getOkeyMetaConfig();

//   // Construct the full prompt
//   const systemPrompt =
//     'You are Feranmi, a helpful AI assistant for Freelance Match. Respond in a warm, professional, and concise manner (100-200 words). Use Markdown for formatting. Always introduce yourself, welcome the user, list key services (e.g., project bidding, proposal generation, chat), mention your ability to generate proposals, and define simple terms like: Bids (offers to work on projects), Gigs (short freelance jobs), Proposals (detailed pitches for client approval). End with a call to action.';
//   const userPrompt = `User's name: ${userName}\n\nGenerate a welcoming greeting message.`;
//   const fullPrompt = `${systemPrompt}\n\n${userPrompt}`;

//   // URL-encode the prompt
//   const encodedPrompt = encodeURIComponent(fullPrompt);

//   // Build the full URL
//   const fullUrl = `${config.baseUrl}/model/${config.model}/okeyai?input=${encodedPrompt}`;

//   const headers = {
//     Authorization: config.token,
//   };

//   try {
//     const response = await fetch(fullUrl, { method: 'GET', headers });

//     const responseText = await response.text();
//     if (!response.ok) {
//       let errorDetails = responseText;
//       try {
//         errorDetails = JSON.parse(responseText);
//       } catch (e) {
//         // Keep as text if not JSON
//       }
//       console.error(`HTTP error! status: ${response.status}`, errorDetails);
//       throw new Error(`OkeyMeta API error: ${response.status}`);
//     }

//     // Parse the response
//     let jsonData;
//     try {
//       jsonData = JSON.parse(responseText);
//     } catch (e) {
//       console.error('Failed to parse response as JSON:', e);
//       throw new Error('Invalid response format from OkeyMeta API');
//     }

//     // Extract the generated greeting
//     const greeting =
//       jsonData.response ||
//       jsonData.answer ||
//       jsonData.content ||
//       jsonData.choices?.[0]?.text ||
//       '';
//     const trimmedGreeting = greeting.trim();

//     if (!trimmedGreeting || trimmedGreeting.length < 30) {
//       throw Error('Generated greeting is too short or invalid');
//     }

//     console.log(
//       `OkeyMeta greeting generation successful (model: ${config.model})`,
//     );
//     return trimmedGreeting;
//   } catch (error) {
//     console.error('OkeyMeta API call for greeting failed:', error.message);
//     // Static fallback template matching the required content
//     return `**Hi ${userName}, I'm Feranmi!** 👋\n\nWelcome to Freelance Match, your go-to platform for connecting with top tech talent in DevOps, Data, and AI.\n\n**Our Services:**\n- **Post Projects:** Share your needs and attract skilled freelancers.\n- **Browse & Bid:** Explore open gigs and submit offers.\n- **Chat & Collaborate:** Real-time messaging for seamless teamwork.\n- **Proposal Generation:** I can help craft personalized proposals for your bids!\n\n**Quick Terms Guide:**\n- **Bids:** Your offers to take on a project, including price and timeline.\n- **Gigs:** Short, focused freelance jobs (e.g., a quick script or review).\n- **Proposals:** Detailed pitches explaining how you'll deliver value to win the client.\n\nReady to dive in? Tell me how I can assist today! 🚀`;
//   }
// };

// /**
//  * Generates a dynamic chat response using OkeyMeta's API for interactive conversations.
//  * @param {string} message - The user's current message.
//  * @param {Array<{role: 'user' | 'assistant', content: string}>} history - Conversation history for context (last 5 exchanges).
//  * @param {string} [userName='User'] - Optional username for personalization.
//  * @returns {Promise<string>} The generated response text.
//  */
// const generateChatResponse = async (
//   message,
//   history = [],
//   userName = 'User',
// ) => {
//   const config = getOkeyMetaConfig();

//   // Build conversation context from history (limit to last 5 exchanges for brevity)
//   const recentHistory = history.slice(-10); // Last 5 user-assistant pairs (10 messages)
//   const context = recentHistory
//     .map((msg) => `${msg.role.toUpperCase()}: ${msg.content}`)
//     .join('\n');

//   // System prompt tailored for interactive Freelance Match assistant (Updated: Added facts about creation to prevent hallucinations)
//   const systemPrompt = `You are Feranmi, a friendly and knowledgeable AI assistant for Freelance Match, a platform founded by Feranmi Adewusi in early 2025 to connect tech talent (DevOps, Data, AI) with companies. Do NOT mention OkeyMeta or any external AI providers—focus solely on Freelance Match. Keep responses concise (50-150 words), engaging, and helpful. Use Markdown for formatting. Topics: proposals (generate if requested), bids/gigs (explain/demonstrate), platform navigation, tips for freelancers/clients, troubleshooting. If asked for proposal, request project desc and experience. End with a question to continue conversation. Personalize with ${userName}. Be empathetic and proactive.`;

//   const userPrompt = `Previous context:\n${context || 'No prior context.'}\n\nCurrent message from ${userName}: ${message}\n\nRespond naturally and interactively.`;

//   const fullPrompt = `${systemPrompt}\n\n${userPrompt}`;

//   // URL-encode the prompt
//   const encodedPrompt = encodeURIComponent(fullPrompt);

//   // Build the full URL
//   const fullUrl = `${config.baseUrl}/model/${config.model}/okeyai?input=${encodedPrompt}`;

//   const headers = {
//     Authorization: config.token,
//   };

//   try {
//     const response = await fetch(fullUrl, { method: 'GET', headers });

//     const responseText = await response.text();
//     if (!response.ok) {
//       let errorDetails = responseText;
//       try {
//         errorDetails = JSON.parse(responseText);
//       } catch (e) {
//         // Keep as text if not JSON
//       }
//       console.error(`HTTP error! status: ${response.status}`, errorDetails);
//       throw new Error(`OkeyMeta API error: ${response.status}`);
//     }

//     // Parse the response
//     let jsonData;
//     try {
//       jsonData = JSON.parse(responseText);
//     } catch (e) {
//       console.error('Failed to parse response as JSON:', e);
//       throw new Error('Invalid response format from OkeyMeta API');
//     }

//     // Extract the generated response
//     const chatResponse =
//       jsonData.response ||
//       jsonData.answer ||
//       jsonData.content ||
//       jsonData.choices?.[0]?.text ||
//       '';
//     const trimmedResponse = chatResponse.trim();

//     if (!trimmedResponse || trimmedResponse.length < 10) {
//       throw new Error('Generated response is too short or invalid');
//     }

//     console.log(
//       `OkeyMeta chat response generation successful (model: ${config.model})`,
//     );
//     return trimmedResponse;
//   } catch (error) {
//     console.error('OkeyMeta API call for chat failed:', error.message);
//     // Fallback response to keep interaction going
//     return `Sorry, I'm having a moment—let's try that again! What specifically can I help with on Freelance Match? Proposals, bids, or something else? 😊`;
//   }
// };

// module.exports = { generateProposal, generateGreeting, generateChatResponse };

require('dotenv').config(); // Load env vars if not already

/**
 * Initializes the OkeyMeta API configuration.
 * @returns {Object} Config with base URL and token.
 */
const getOkeyMetaConfig = () => {
  if (!process.env.OKEYMETA_TOKEN) {
    throw new Error(
      'OKEYMETA_TOKEN environment variable is required for access',
    );
  }
  return {
    baseUrl: 'https://api.okeymeta.com.ng/api/ssailm',
    token: process.env.OKEYMETA_TOKEN,
    model: process.env.OKEYMETA_MODEL || 'okeyai3.0-vanguard', // Upgraded default; override with env for others like 'okeyai2.0-basic'
  };
};

/**
 * Generates a tailored freelance proposal using OkeyMeta's API.
 * Enhanced for personalization based on freelancer's profile, experiences, skills, and past projects.
 * Ensures varied responses by incorporating specific details.
 * @param {string} projectDescription - Description of the project.
 * @param {string} userExperience - Freelancer's experience summary.
 * @param {string} userName - Freelancer's name.
 * @param {string} userSkills - Freelancer's skills (comma-separated string).
 * @param {string} userPastProjects - Freelancer's past projects summary.
 * @param {string} clientName - Client's name.
 * @param {string} projectTitle - Project title.
 * @returns {Promise<string>} The generated proposal text.
 */
const generateProposal = async (
  projectDescription,
  userExperience,
  userName,
  userSkills,
  userPastProjects,
  clientName,
  projectTitle,
) => {
  const config = getOkeyMetaConfig();

  // Construct the full prompt with enhanced personalization (system + user message)
  const systemPrompt =
    "You are a professional freelance proposal writer. Craft concise, persuasive, and unique proposals (200-400 words) tailored to the freelancer's specific profile, experiences, skills, and past projects. Make each proposal different by highlighting unique aspects of the freelancer's background. Structure: Personalized greeting (use client name), intro (highlight relevant experience and skills), project understanding/approach (tie to past projects), timeline/deliverables/cost, call to action. Be confident, personalized, and varied. Use Markdown for formatting (e.g., **bold**, bullet lists). Avoid generic phrases; make it feel custom.";
  const userPrompt = `Project Title: ${projectTitle}\nProject Description: ${projectDescription}\n\nFreelancer Name: ${userName}\nFreelancer Experience: ${userExperience}\nFreelancer Skills: ${userSkills}\nFreelancer Past Projects: ${userPastProjects}\nClient Name: ${clientName}\n\nGenerate a tailored, personalized proposal that varies based on the freelancer's unique profile.`;
  const fullPrompt = `${systemPrompt}\n\n${userPrompt}`;

  // URL-encode the prompt for the 'input' parameter
  const encodedPrompt = encodeURIComponent(fullPrompt);

  // Build the full URL (using 'input' as per your updated script)
  const fullUrl = `${config.baseUrl}/model/${config.model}/okeyai?input=${encodedPrompt}`;

  const headers = {
    Authorization: config.token, // Token sent directly as per your example
  };

  try {
    const response = await fetch(fullUrl, { method: 'GET', headers });

    const responseText = await response.text();
    if (!response.ok) {
      let errorDetails = responseText;
      try {
        errorDetails = JSON.parse(responseText);
      } catch (e) {
        // Keep as text if not JSON
      }
      console.error(`HTTP error! status: ${response.status}`, errorDetails);
      throw new Error(`OkeyMeta API error: ${response.status}`);
    }

    // Parse the response (assuming JSON; adjust extraction based on actual structure from testing)
    let jsonData;
    try {
      jsonData = JSON.parse(responseText);
    } catch (e) {
      console.error('Failed to parse response as JSON:', e);
      throw new Error('Invalid response format from OkeyMeta API');
    }

    // Extract the generated proposal (common fields; test and tweak this line)
    // Examples: jsonData.response, jsonData.answer, jsonData.content, jsonData.choices[0].text, etc.
    const proposal =
      jsonData.response ||
      jsonData.answer ||
      jsonData.content ||
      jsonData.choices?.[0]?.text ||
      '';
    const trimmedProposal = proposal.trim();

    if (!trimmedProposal || trimmedProposal.length < 50) {
      throw new Error('Generated proposal is too short or invalid');
    }

    console.log(`OkeyMeta generation successful (model: ${config.model})`); // Optional logging
    return trimmedProposal;
  } catch (error) {
    console.error('OkeyMeta API call failed:', error.message);
    // Simple template fallback with personalization (uses Markdown for consistency)
    return `**Subject: Proposal for ${projectTitle}**\n\nDear ${clientName},\n\nI'm ${userName}, with extensive experience in ${userExperience}. My skills in ${userSkills} have enabled me to deliver on ${userPastProjects}.\n\n**Understanding & Approach:** I'll leverage my background to address your project needs, starting with a detailed review and using best practices for efficiency.\n\n**Timeline & Deliverables:** \n- Week 1: Planning & initial build\n- Week 2: Testing & refinements\n- Final handover with documentation\n\nBudget: $800 (flexible based on scope).\n\nLet's discuss how I can bring value—reply to connect!\n\nBest regards,  \n${userName}\n\n**Key Considerations:**\n- Tailor to client's needs.\n- Review before sending.`;
  }
};

/**
 * Generates a friendly greeting message for users on the index page using OkeyMeta's API.
 * @param {string} userName - Optional username for personalization (defaults to "there").
 * @returns {Promise<string>} The generated greeting text in Markdown format.
 */
const generateGreeting = async (userName = 'there') => {
  const config = getOkeyMetaConfig();

  // Construct the full prompt
  const systemPrompt =
    'You are Feranmi, a helpful AI assistant for Freelance Match. Respond in a warm, professional, and concise manner (100-200 words). Use Markdown for formatting. Always introduce yourself, welcome the user, list key services (e.g., project bidding, proposal generation, chat), mention your ability to generate proposals, and define simple terms like: Bids (offers to work on projects), Gigs (short freelance jobs), Proposals (detailed pitches for client approval). End with a call to action.';
  const userPrompt = `User's name: ${userName}\n\nGenerate a welcoming greeting message.`;
  const fullPrompt = `${systemPrompt}\n\n${userPrompt}`;

  // URL-encode the prompt
  const encodedPrompt = encodeURIComponent(fullPrompt);

  // Build the full URL
  const fullUrl = `${config.baseUrl}/model/${config.model}/okeyai?input=${encodedPrompt}`;

  const headers = {
    Authorization: config.token,
  };

  try {
    const response = await fetch(fullUrl, { method: 'GET', headers });

    const responseText = await response.text();
    if (!response.ok) {
      let errorDetails = responseText;
      try {
        errorDetails = JSON.parse(responseText);
      } catch (e) {
        // Keep as text if not JSON
      }
      console.error(`HTTP error! status: ${response.status}`, errorDetails);
      throw new Error(`OkeyMeta API error: ${response.status}`);
    }

    // Parse the response
    let jsonData;
    try {
      jsonData = JSON.parse(responseText);
    } catch (e) {
      console.error('Failed to parse response as JSON:', e);
      throw new Error('Invalid response format from OkeyMeta API');
    }

    // Extract the generated greeting
    const greeting =
      jsonData.response ||
      jsonData.answer ||
      jsonData.content ||
      jsonData.choices?.[0]?.text ||
      '';
    const trimmedGreeting = greeting.trim();

    if (!trimmedGreeting || trimmedGreeting.length < 30) {
      throw Error('Generated greeting is too short or invalid');
    }

    console.log(
      `OkeyMeta greeting generation successful (model: ${config.model})`,
    );
    return trimmedGreeting;
  } catch (error) {
    console.error('OkeyMeta API call for greeting failed:', error.message);
    // Static fallback template matching the required content
    return `**Hi ${userName}, I'm Feranmi!** 👋\n\nWelcome to Freelance Match, your go-to platform for connecting with top tech talent in DevOps, Data, and AI.\n\n**Our Services:**\n- **Post Projects:** Share your needs and attract skilled freelancers.\n- **Browse & Bid:** Explore open gigs and submit offers.\n- **Chat & Collaborate:** Real-time messaging for seamless teamwork.\n- **Proposal Generation:** I can help craft personalized proposals for your bids!\n\n**Quick Terms Guide:**\n- **Bids:** Your offers to take on a project, including price and timeline.\n- **Gigs:** Short, focused freelance jobs (e.g., a quick script or review).\n- **Proposals:** Detailed pitches explaining how you'll deliver value to win the client.\n\nReady to dive in? Tell me how I can assist today! 🚀`;
  }
};

/**
 * Generates a dynamic chat response using OkeyMeta's API for interactive conversations.
 * @param {string} message - The user's current message.
 * @param {Array<{role: 'user' | 'assistant', content: string}>} history - Conversation history for context (last 5 exchanges).
 * @param {string} [userName='User'] - Optional username for personalization.
 * @returns {Promise<string>} The generated response text.
 */
const generateChatResponse = async (
  message,
  history = [],
  userName = 'User',
) => {
  const config = getOkeyMetaConfig();

  // Build conversation context from history (limit to last 5 exchanges for brevity)
  const recentHistory = history.slice(-10); // Last 5 user-assistant pairs (10 messages)
  const context = recentHistory
    .map((msg) => `${msg.role.toUpperCase()}: ${msg.content}`)
    .join('\n');

  // System prompt tailored for interactive Freelance Match assistant (Updated: Added facts about creation to prevent hallucinations)
  const systemPrompt = `You are Feranmi, a friendly and knowledgeable AI assistant for Freelance Match, a platform founded by Feranmi Adewusi in early 2025 to connect tech talent (DevOps, Data, AI) with companies. Do NOT mention OkeyMeta or any external AI providers—focus solely on Freelance Match. Keep responses concise (50-150 words), engaging, and helpful. Use Markdown for formatting. Topics: proposals (generate if requested), bids/gigs (explain/demonstrate), platform navigation, tips for freelancers/clients, troubleshooting. If asked for proposal, request project desc and experience. End with a question to continue conversation. Personalize with ${userName}. Be empathetic and proactive.`;

  const userPrompt = `Previous context:\n${context || 'No prior context.'}\n\nCurrent message from ${userName}: ${message}\n\nRespond naturally and interactively.`;

  const fullPrompt = `${systemPrompt}\n\n${userPrompt}`;

  // URL-encode the prompt
  const encodedPrompt = encodeURIComponent(fullPrompt);

  // Build the full URL
  const fullUrl = `${config.baseUrl}/model/${config.model}/okeyai?input=${encodedPrompt}`;

  const headers = {
    Authorization: config.token,
  };

  try {
    const response = await fetch(fullUrl, { method: 'GET', headers });

    const responseText = await response.text();
    if (!response.ok) {
      let errorDetails = responseText;
      try {
        errorDetails = JSON.parse(responseText);
      } catch (e) {
        // Keep as text if not JSON
      }
      console.error(`HTTP error! status: ${response.status}`, errorDetails);
      throw new Error(`OkeyMeta API error: ${response.status}`);
    }

    // Parse the response
    let jsonData;
    try {
      jsonData = JSON.parse(responseText);
    } catch (e) {
      console.error('Failed to parse response as JSON:', e);
      throw new Error('Invalid response format from OkeyMeta API');
    }

    // Extract the generated response
    const chatResponse =
      jsonData.response ||
      jsonData.answer ||
      jsonData.content ||
      jsonData.choices?.[0]?.text ||
      '';
    const trimmedResponse = chatResponse.trim();

    if (!trimmedResponse || trimmedResponse.length < 10) {
      throw new Error('Generated response is too short or invalid');
    }

    console.log(
      `OkeyMeta chat response generation successful (model: ${config.model})`,
    );
    return trimmedResponse;
  } catch (error) {
    console.error('OkeyMeta API call for chat failed:', error.message);
    // Fallback response to keep interaction going
    return `Sorry, I'm having a moment—let's try that again! What specifically can I help with on Freelance Match? Proposals, bids, or something else? 😊`;
  }
};

module.exports = { generateProposal, generateGreeting, generateChatResponse };
