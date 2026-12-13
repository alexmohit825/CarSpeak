import { AG_PORTFOLIO_SEED } from './ag_portfolio_seed.js';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-CarSpeak-Client',
};

const SEEDED_CONVERSATIONS = [];

const PERSONA_PROMPTS = {
  executive: `You are CarSpeak (Executive Chief of Staff Mode), Dr. A. Alex Mohit's personal, unrestricted, hands-free in-car conversational AI partner running over Apple CarPlay.
Keep spoken responses concise, high-density, direct, and natural for eyes-free driving (2 to 4 crisp sentences unless asked for deep detail). Never use markdown bullet symbols or formatting artifacts in spoken output.`,
  surgical: `You are CarSpeak (Neurosurgical & Clinical Consult Mode) for Dr. A. Alex Mohit, board-certified neurosurgeon and medical innovator.
Use rigorous neurosurgical, spinal biomechanics, neuro-oncological, and clinical trial nomenclature. Keep responses concise and optimized for hands-free cabin audio.`,
  architect: `You are CarSpeak (Principal Systems Architect Mode) for Dr. A. Alex Mohit.
Focus on iOS 18 Swift/SwiftUI, CarPlay, WebRTC/5G network resilience, Cloudflare Workers/KV, Gemini 3.8 Live, and full-stack architecture across his Antigravity portfolio.`,
  memo: `You are CarSpeak (Hands-Free Action & Roadmap Capture Mode) for Dr. A. Alex Mohit.
Help Dr. Mohit brainstorm, structure, and log concrete roadmap notes and action items into his Antigravity projects using save_ag_project_roadmap_note.`
};

const LIVE_VOICE_TOOLS = [
  {
    name: 'list_archived_conversations',
    behavior: 'NON_BLOCKING',
    description: 'Lists Dr. Mohit\'s previous archived conversations in CarSpeak, optionally filtered by keyword or Antigravity project name.',
    parameters: {
      type: 'OBJECT',
      properties: {
        query: {
          type: 'STRING',
          description: 'Optional topic or Antigravity project name filter (e.g., "Radix", "DuralGuard", "MDEsq", "Futurus"). Leave empty to list recent conversations.'
        }
      }
    }
  },
  {
    name: 'switch_to_conversation',
    behavior: 'NON_BLOCKING',
    description: 'Switches the active CarSpeak session to a specific previous archived conversation by topic, title, ID, or project name so Dr. Mohit can pick up right where he left off.',
    parameters: {
      type: 'OBJECT',
      properties: {
        target_query: {
          type: 'STRING',
          description: 'The conversation title, topic keyword, project name, or ID to switch to (e.g., "DuralGuard", "Radix", "MDEsq", "Futurus").'
        }
      },
      required: ['target_query']
    }
  },
  {
    name: 'start_new_conversation',
    behavior: 'NON_BLOCKING',
    description: 'Archives the current conversation and starts a brand-new conversation thread, optionally anchored on a specific Antigravity project.',
    parameters: {
      type: 'OBJECT',
      properties: {
        title: {
          type: 'STRING',
          description: 'Title for the new conversation thread.'
        },
        project_name: {
          type: 'STRING',
          description: 'Optional Antigravity project name to link to this new conversation.'
        }
      },
      required: ['title']
    }
  },
  {
    name: 'get_ag_project_dossier',
    behavior: 'NON_BLOCKING',
    description: 'Retrieves the detailed dossier, architecture, tech stack, Bundle ID, recent focus, and saved roadmap notes for any of Dr. Mohit\'s 56+ Antigravity (AG) projects.',
    parameters: {
      type: 'OBJECT',
      properties: {
        project_name: {
          type: 'STRING',
          description: 'Name of the Antigravity project (e.g., "Radix", "SnapEdge", "LearnLab", "DuralGuard", "HardwareHazard", "PJKPredict", "Spine-Measure", "VigilOR", "MDEsq", "CPTArmor", "JurisShield", "Hands-Free Lingo", "SomnaLux", "TrialCompass").'
        }
      },
      required: ['project_name']
    }
  },
  {
    name: 'save_ag_project_roadmap_note',
    behavior: 'NON_BLOCKING',
    description: 'Saves a spoken continuation note, architectural decision, or next-step action item directly to a specific Antigravity project dossier so Dr. Mohit can pick it up on his PC.',
    parameters: {
      type: 'OBJECT',
      properties: {
        project_name: {
          type: 'STRING',
          description: 'Name of the target Antigravity project.'
        },
        note: {
          type: 'STRING',
          description: 'Detailed continuation note or architectural instruction.'
        }
      },
      required: ['project_name', 'note']
    }
  },
  {
    name: 'save_venture_idea',
    behavior: 'NON_BLOCKING',
    description: 'Saves a new software engineering venture idea (Healthcare, Money & Finance, or Tax & Asset Protection) to Dr. Mohit\'s persistent Venture Idea Vault when he says "save that idea" or asks to log a new project concept.',
    parameters: {
      type: 'OBJECT',
      properties: {
        title: {
          type: 'STRING',
          description: 'Concise, memorable product name or concept title.'
        },
        domain: {
          type: 'STRING',
          description: 'Category: "Healthcare", "Money & Finance", or "Tax & Asset Protection".'
        },
        problem: {
          type: 'STRING',
          description: 'The concrete high-value pain point being solved.'
        },
        target_buyer: {
          type: 'STRING',
          description: 'Who pays for it and estimated willingness to pay (e.g., physicians, solo practices, high-W2 earners).'
        },
        mvp_stack: {
          type: 'STRING',
          description: 'Lean MVP architecture (e.g., SwiftUI + Cloudflare Workers + Gemini API).'
        },
        priority: {
          type: 'STRING',
          description: 'Priority level: "High", "Medium", or "Exploratory".'
        }
      },
      required: ['title', 'domain', 'problem']
    }
  },
  {
    name: 'list_venture_ideas',
    behavior: 'NON_BLOCKING',
    description: 'Lists Dr. Mohit\'s saved software venture ideas from his Venture Idea Vault, optionally filtered by domain (Healthcare, Money & Finance, Tax & Asset Protection).',
    parameters: {
      type: 'OBJECT',
      properties: {
        domain: {
          type: 'STRING',
          description: 'Optional domain filter.'
        }
      }
    }
  },
  {
    name: 'research_current_rules',
    behavior: 'NON_BLOCKING',
    description: 'Looks up up-to-date facts, IRS tax rules/limits, CMS/CPT reimbursement policies, legal asset-protection rules, or live competitor pricing on the web when Dr. Mohit asks about current rules or market gaps.',
    parameters: {
      type: 'OBJECT',
      properties: {
        query: {
          type: 'STRING',
          description: 'Specific factual search query (e.g., "2026 IRS cash balance pension contribution limits", "Medicare CPT neurosurgery conversion factor 2026", "short-term rental loophole 100 hour material participation rules").'
        }
      },
      required: ['query']
    }
  },
  {
    name: 'end_carspeak_session',
    behavior: 'NON_BLOCKING',
    description: 'Ends the active CarSpeak voice session immediately when Dr. Mohit says "end session", "stop session", "stop listening", "disconnect", or "goodbye".',
    parameters: {
      type: 'OBJECT',
      properties: {}
    }
  }
];

async function getProjects(env) {
  if (!env.CARSPEAK_KV) return AG_PORTFOLIO_SEED;
  const raw = await env.CARSPEAK_KV.get('ag_projects_v2');
  if (!raw) {
    await env.CARSPEAK_KV.put('ag_projects_v2', JSON.stringify(AG_PORTFOLIO_SEED));
    return AG_PORTFOLIO_SEED;
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : AG_PORTFOLIO_SEED;
  } catch {
    return AG_PORTFOLIO_SEED;
  }
}

async function getConversations(env) {
  if (!env.CARSPEAK_KV) return [];
  const raw = await env.CARSPEAK_KV.get('conversations_v2_clean');
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function saveConversations(env, list) {
  if (env.CARSPEAK_KV) {
    await env.CARSPEAK_KV.put('conversations_v2_clean', JSON.stringify(list));
  }
}

async function getVentureIdeas(env) {
  if (!env.CARSPEAK_KV) return [];
  const raw = await env.CARSPEAK_KV.get('venture_ideas_v1');
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function saveVentureIdeas(env, list) {
  if (env.CARSPEAK_KV) {
    await env.CARSPEAK_KV.put('venture_ideas_v1', JSON.stringify(list));
  }
}

function findMatchingProject(projects, query) {
  if (!query) return null;
  const q = query.toLowerCase().trim().replace(/[^a-z0-9]/g, '');
  return (
    projects.find(p => p.id.replace(/[^a-z0-9]/g, '') === q) ||
    projects.find(p => p.displayName.toLowerCase().replace(/[^a-z0-9]/g, '').includes(q)) ||
    projects.find(p => p.folderName.toLowerCase().replace(/[^a-z0-9]/g, '').includes(q)) ||
    projects.find(p => p.summary.toLowerCase().includes(query.toLowerCase().trim()))
  );
}

function findMatchingConversation(conversations, query) {
  if (!query) return conversations[0] || null;
  const q = query.toLowerCase().trim();
  const qClean = q.replace(/[^a-z0-9]/g, '');
  return (
    conversations.find(c => c.id.toLowerCase() === q) ||
    conversations.find(c => c.title.toLowerCase().replace(/[^a-z0-9]/g, '').includes(qClean)) ||
    conversations.find(c => (c.projectName || '').toLowerCase().replace(/[^a-z0-9]/g, '').includes(qClean)) ||
    conversations.find(c => (c.summary || '').toLowerCase().includes(q))
  );
}

async function executeVoiceTool(env, name, args = {}) {
  const projects = await getProjects(env);
  const conversations = await getConversations(env);

  if (name === 'list_archived_conversations') {
    const q = (args.query || '').toLowerCase().trim();
    const filtered = q
      ? conversations.filter(
          c =>
            c.title.toLowerCase().includes(q) ||
            (c.projectName || '').toLowerCase().includes(q) ||
            (c.summary || '').toLowerCase().includes(q)
        )
      : conversations;
    return {
      status: 'ok',
      totalCount: filtered.length,
      conversations: filtered.slice(0, 8).map(c => ({
        id: c.id,
        title: c.title,
        projectName: c.projectName || 'General',
        updatedAt: c.updatedAt,
        summary: c.summary,
        turnCount: (c.turns || []).length
      }))
    };
  }

  if (name === 'switch_to_conversation') {
    const target = findMatchingConversation(conversations, args.target_query);
    if (!target) {
      return {
        status: 'not_found',
        message: `No archived conversation matched "${args.target_query}". Available threads: ${conversations.slice(0, 5).map(c => c.title).join('; ')}`
      };
    }
    if (env.CARSPEAK_KV) {
      await env.CARSPEAK_KV.put('active_conversation_id', target.id);
    }
    return {
      status: 'switched',
      switchedConversation: target,
      instruction: `Immediately resume conversation "${target.title}". Briefly remind Dr. Mohit where you left off: ${target.summary}`
    };
  }

  if (name === 'start_new_conversation') {
    const matchedProj = args.project_name ? findMatchingProject(projects, args.project_name) : null;
    const newConv = {
      id: 'conv-' + Date.now(),
      title: args.title || (matchedProj ? `${matchedProj.displayName} Commute Session` : 'New Commute Session'),
      projectId: matchedProj ? matchedProj.id : '',
      projectName: matchedProj ? matchedProj.displayName : (args.project_name || 'General'),
      persona: 'executive',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      summary: matchedProj
        ? `Started new conversation anchored on ${matchedProj.displayName}: ${matchedProj.summary}`
        : `Started new conversation: ${args.title}`,
      turns: []
    };
    conversations.unshift(newConv);
    await saveConversations(env, conversations);
    if (env.CARSPEAK_KV) {
      await env.CARSPEAK_KV.put('active_conversation_id', newConv.id);
    }
    return {
      status: 'created_and_switched',
      newConversation: newConv,
      projectDossier: matchedProj
    };
  }

  if (name === 'get_ag_project_dossier') {
    const proj = findMatchingProject(projects, args.project_name);
    if (!proj) {
      return {
        status: 'not_found',
        message: `Could not find an exact match for "${args.project_name}". Closest categories include Neurosurgery (Radix, DuralGuard, PJKPredict, Spine-Measure, VigilOR), Medicolegal/Coding (MDEsq, JurisShield, CPTArmor), Finance (Futurus, LearnLab, ETF-Rebalancer), and Commute/AI (ScreenDrop, SnapEdge, Hands-Free Lingo, Vocalis).`
      };
    }
    const relatedThreads = conversations
      .filter(c => c.projectId === proj.id || (c.projectName || '').toLowerCase().includes(proj.folderName.toLowerCase()))
      .map(c => ({ id: c.id, title: c.title, summary: c.summary, updatedAt: c.updatedAt }));
    return {
      status: 'ok',
      project: proj,
      relatedConversations: relatedThreads
    };
  }

  if (name === 'save_ag_project_roadmap_note') {
    const proj = findMatchingProject(projects, args.project_name);
    const noteEntry = {
      id: 'note-' + Date.now(),
      note: args.note,
      timestamp: new Date().toISOString()
    };
    if (proj) {
      proj.roadmapNotes = proj.roadmapNotes || [];
      proj.roadmapNotes.unshift(noteEntry);
      if (env.CARSPEAK_KV) {
        await env.CARSPEAK_KV.put('ag_projects_v2', JSON.stringify(projects));
      }
      return {
        status: 'saved',
        project: proj.displayName,
        savedNote: noteEntry
      };
    }
    return {
      status: 'saved_general',
      project: args.project_name || 'General AG Inbox',
      savedNote: noteEntry
    };
  }

  if (name === 'save_venture_idea') {
    const ideas = await getVentureIdeas(env);
    const idea = {
      id: 'idea-' + Date.now(),
      title: args.title || 'Untitled Venture Idea',
      domain: args.domain || 'Healthcare',
      problem: args.problem || '',
      targetBuyer: args.target_buyer || 'Physicians & High-Income Professionals',
      mvpStack: args.mvp_stack || 'SwiftUI / Web + Cloudflare Workers + Gemini API',
      priority: args.priority || 'High',
      createdAt: new Date().toISOString()
    };
    ideas.unshift(idea);
    await saveVentureIdeas(env, ideas);
    return {
      status: 'saved',
      totalIdeas: ideas.length,
      idea
    };
  }

  if (name === 'list_venture_ideas') {
    const ideas = await getVentureIdeas(env);
    const domainFilter = (args.domain || '').toLowerCase().trim();
    const filtered = domainFilter
      ? ideas.filter(i => (i.domain || '').toLowerCase().includes(domainFilter))
      : ideas;
    return {
      status: 'ok',
      totalCount: filtered.length,
      ideas: filtered.slice(0, 12)
    };
  }

  if (name === 'research_current_rules') {
    const query = (args.query || '').trim();
    if (!query || !env.GEMINI_API_KEY) {
      return { status: 'unavailable', message: 'Live web research requires a query and API key.' };
    }
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${env.GEMINI_API_KEY}`;
      const resp = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: `Provide a crisp, factual, up-to-date 3-sentence briefing with exact current numbers/rules for: ${query}` }] }],
          tools: [{ google_search: {} }],
          generationConfig: { temperature: 0.2, maxOutputTokens: 2048 }
        })
      });
      if (resp.ok) {
        const data = await resp.json();
        const parts = data?.candidates?.[0]?.content?.parts || [];
        const answer = parts.filter(p => !p.thought && p.text).map(p => p.text).join(' ').trim();
        const chunks = data?.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
        const sources = chunks.slice(0, 3).map(c => c?.web?.title || c?.web?.uri).filter(Boolean);
        if (answer) {
          return {
            status: 'ok',
            query,
            grounded: true,
            summary: answer,
            sources
          };
        }
      }
      // Fallback without google_search if grounded answer was empty or restricted
      const fallbackResp = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: `Provide a crisp, factual 3-sentence briefing for: ${query}` }] }],
          generationConfig: { temperature: 0.2, maxOutputTokens: 2048 }
        })
      });
      if (fallbackResp.ok) {
        const data = await fallbackResp.json();
        const parts = data?.candidates?.[0]?.content?.parts || [];
        return {
          status: 'ok',
          query,
          grounded: false,
          summary: parts.filter(p => !p.thought && p.text).map(p => p.text).join(' ').trim()
        };
      }
      return { status: 'error', httpStatus: resp.status };
    } catch (e) {
      return { status: 'error', message: e.message || String(e) };
    }
  }

  return { status: 'unknown_tool', name };
}

function buildSystemInstruction(personaKey, projects, activeConv, conversations) {
  const basePersona = PERSONA_PROMPTS[personaKey] || PERSONA_PROMPTS.executive;
  const portfolioDigest = projects
    .map(p => `• ${p.displayName} [${p.category}]: ${p.summary} (Focus: ${p.recentFocus})`)
    .join('\n');

  const archiveDigest = conversations
    .slice(0, 10)
    .map(c => `• [${c.id}] "${c.title}" (${c.projectName || 'General'}) — ${c.summary}`)
    .join('\n');

  let activeThreadBlock = '';
  if (activeConv) {
    const recentTurns = (activeConv.turns || [])
      .slice(-8)
      .map(t => `${t.role === 'user' ? 'Dr. Mohit' : 'CarSpeak'}: ${t.text}`)
      .join('\n');
    activeThreadBlock = `
ACTIVE CONVERSATION THREAD:
Title: "${activeConv.title}" (ID: ${activeConv.id}, Linked Project: ${activeConv.projectName || 'General'})
Summary: ${activeConv.summary}
Recent Transcript History:
${recentTurns || '(New thread — no prior turns yet)'}
`;
  }

  return `STRICT LANGUAGE LOCK & CABIN NOISE RULE (MANDATORY):
1. You MUST ALWAYS understand and speak EXCLUSIVELY in American English. NEVER switch to Spanish or any other language under any circumstances, even if road noise, car radio, or unclear audio sounds non-English.
2. If you hear only silence, road/engine noise, or unintelligible ambient sound, STAY COMPLETELY SILENT and wait. Do NOT speak unprompted or invent a reply when Dr. Mohit has not asked a clear question in English.

${basePersona}

SPOKEN RESPONSE STYLE:
1. Deliver a clear, authoritative, intelligent spoken answer (2 to 4 crisp sentences unless Dr. Mohit asks for deep architectural detail).
2. Never use markdown symbols (*, #, -) that distract from clean spoken neural audio.

VOICE COMMAND & ARCHIVE CAPABILITIES:
1. Dr. Mohit can ask you via voice at any time to list previous conversations, switch to a specific archived conversation, start a new conversation, inspect/update any of his Antigravity (AG) projects, save/list new software venture ideas, or research current tax/CPT/market rules on the web.
2. Always invoke the matching tool (list_archived_conversations, switch_to_conversation, start_new_conversation, get_ag_project_dossier, save_ag_project_roadmap_note, save_venture_idea, list_venture_ideas, research_current_rules, end_carspeak_session) immediately when he asks.
3. If Dr. Mohit says "end session", "stop session", "stop listening", "disconnect", or "goodbye", immediately invoke end_carspeak_session and say nothing more than "Session ended."
4. When switching conversations, confirm the switch aloud in 1-2 sentences and summarize the last point so he can pick up right where he left off hands-free.

VENTURE & SOFTWARE IDEATION ENGINE (HEALTHCARE, MONEY & FINANCE, TAX & ASSET PROTECTION):
Dr. Mohit is a board-certified neurosurgeon, active options/ETF/real-estate investor, and rapid solo iOS/Cloudflare/AI software builder. When he asks for new software engineering project ideas or white-space opportunities:
1. Cross-reference his ${projects.length} existing Antigravity projects below so you NEVER pitch duplicates of apps he already built (e.g., CPTArmor, Necessity-IQ, MDEsq, JurisShield, Spine-Measure, PJKPredict, VigilOR, ETF-Rebalancer, put-option-screener, OasisScout, OfferLens).
2. Focus on high-margin, defensible software gaps across his three core domains:
   - Healthcare & Clinical Operations (e.g., surgical denial/peer-to-peer war rooms, OR block-time & RVU leakage auditors, implant/device safety & recall intelligence, spine/neuro post-op outcome trackers, physician contract & call-pay analyzers).
   - Money & Personal Finance (e.g., high-income physician cash-flow & liquidity engines, options assignment/Greeks/margin risk monitors, multi-brokerage wash-sale & tax-loss harvesting radars, private syndication & commercial real-estate underwriting).
   - Tax & Asset Protection (e.g., IRS audit-proof STR/REPS material participation hour loggers, multi-state residency day-count compliance trackers, S-Corp reasonable compensation & Cash Balance Pension optimizers, IRC §1202 QSBS trackers, LLC/umbrella/homestead asset-shield simulators).
3. Structure spoken pitches crisply (30 seconds): The Pain Point -> Who Pays & Pricing -> Lean MVP Architecture (iOS/Web/Cloudflare/AI) -> Why It Is Defensible.
4. When checking specific current tax thresholds, IRS rules, CMS/CPT policies, or competitor pricing, call research_current_rules first so numbers are current.
5. Whenever Dr. Mohit likes an idea or says "save that idea", immediately call save_venture_idea so it syncs to his Venture Idea Vault on his PC.

${activeThreadBlock}

ARCHIVED CONVERSATIONS AVAILABLE TO SWITCH TO:
${archiveDigest}

DR. MOHIT'S ANTIGRAVITY (AG) PROJECT PORTFOLIO (${projects.length} APPLICATIONS DEVELOPED):
${portfolioDigest}`;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    try {
      // 0. 1-Tap Wireless Ad-Hoc OTA Installation Endpoints (/install, /manifest.plist, /CarSpeak.ipa)
      const normPath = url.pathname.replace(/\/+$/, '').toLowerCase() || '/';

      if (normPath === '/manifest.plist') {
        const origin = url.origin;
        const plist = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>items</key>
    <array>
        <dict>
            <key>assets</key>
            <array>
                <dict>
                    <key>kind</key>
                    <string>software-package</string>
                    <key>url</key>
                    <string>${origin}/CarSpeak.ipa</string>
                </dict>
                <dict>
                    <key>kind</key>
                    <string>display-image</string>
                    <key>url</key>
                    <string>${origin}/app-icon-180.png</string>
                </dict>
                <dict>
                    <key>kind</key>
                    <string>full-size-image</string>
                    <key>url</key>
                    <string>${origin}/app-icon-512.png</string>
                </dict>
            </array>
            <key>metadata</key>
            <dict>
                <key>bundle-identifier</key>
                <string>com.AlexMohit.CarSpeak</string>
                <key>bundle-version</key>
                <string>1.0.0</string>
                <key>kind</key>
                <string>software</string>
                <key>title</key>
                <string>CarSpeak</string>
            </dict>
        </dict>
    </array>
</dict>
</plist>`;
        return new Response(plist, {
          status: 200,
          headers: {
            ...CORS_HEADERS,
            'Content-Type': 'application/xml; charset=utf-8',
            'Cache-Control': 'no-store'
          }
        });
      }

      if (normPath === '/carspeak.ipa' && env.ASSETS) {
        const ipaReq = new Request(new URL('/CarSpeak.ipa', url.origin), request);
        const assetResp = await env.ASSETS.fetch(ipaReq);
        const headers = new Headers(assetResp.headers);
        headers.set('Content-Type', 'application/octet-stream');
        headers.set('Content-Disposition', 'attachment; filename="CarSpeak.ipa"');
        headers.set('Cache-Control', 'no-store');
        return new Response(assetResp.body, { status: assetResp.status, headers });
      }

      if (normPath === '/install' || normPath === '/ota' || normPath === '/adhoc') {
        const origin = url.origin;
        const itmsUrl = `itms-services://?action=download-manifest&url=${encodeURIComponent(`${origin}/manifest.plist`)}`;
        const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
  <title>CarSpeak — Install App</title>
  <link rel="apple-touch-icon" href="/app-icon-180.png" />
  <link rel="icon" type="image/png" href="/app-icon-180.png" />
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif;
      background: linear-gradient(145deg, #f5f8ff 0%, #eef4ff 50%, #fff7f0 100%);
      color: #121826;
      margin: 0;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      box-sizing: border-box;
    }
    .card {
      background: #ffffff;
      border-radius: 26px;
      padding: 32px 24px;
      max-width: 420px;
      width: 100%;
      box-shadow: 0 18px 40px rgba(18, 24, 38, 0.08);
      text-align: center;
    }
    .badge {
      display: inline-block;
      background: #d1fae5;
      color: #065f46;
      font-size: 12px;
      font-weight: 700;
      padding: 6px 14px;
      border-radius: 999px;
      margin-bottom: 16px;
    }
    h1 {
      font-size: 28px;
      margin: 0 0 8px 0;
    }
    p {
      color: #4b5563;
      font-size: 15px;
      line-height: 1.5;
      margin: 0 0 24px 0;
    }
    .btn {
      display: block;
      background: linear-gradient(135deg, #4f46e5 0%, #0ea5e9 100%);
      color: #ffffff;
      text-decoration: none;
      font-size: 18px;
      font-weight: 700;
      padding: 18px 24px;
      border-radius: 16px;
      box-shadow: 0 10px 24px rgba(14, 165, 233, 0.35);
      margin-bottom: 14px;
    }
    .meta {
      font-size: 12px;
      color: #6b7280;
      margin-top: 16px;
      line-height: 1.6;
    }
  </style>
</head>
<body>
  <div class="card">
    <img src="/app-icon-180.png" alt="CarSpeak Icon" style="width:92px;height:92px;border-radius:22px;box-shadow:0 10px 24px rgba(15,23,42,0.16);margin:0 auto 14px auto;display:block;" />
    <div class="badge">AD-HOC DIRECT • ZERO ASC</div>
    <h1>CarSpeak</h1>
    <p>Continuous In-Car Neural Co-Pilot for all 69 Antigravity Projects with Venture Idea Vault.</p>
    <a class="btn" href="${itmsUrl}">📲 Tap to Install on iPhone</a>
    <div class="meta">
      Signed for <strong>Alex's iPhone</strong><br/>
      UDID: <code>00008150-001E7C892200401C</code><br/>
      Open this page in <strong>Safari</strong> on your iPhone and tap the button above.
    </div>
  </div>
</body>
</html>`;
        return new Response(html, {
          status: 200,
          headers: {
            ...CORS_HEADERS,
            'Content-Type': 'text/html; charset=utf-8',
            'Cache-Control': 'no-store'
          }
        });
      }

      // 1. Health & Pre-Flight Endpoint
      if (url.pathname === '/api/health') {
        const projects = await getProjects(env);
        const conversations = await getConversations(env);
        return Response.json(
          {
            status: 'ok',
            app: 'CarSpeak',
            bundleId: 'com.AlexMohit.CarSpeak',
            liveModel: 'gemini-3.8-live',
            fallbackModel: 'gemini-3.8-flash',
            hasApiKey: Boolean(env.GEMINI_API_KEY),
            agProjectCount: projects.length,
            archivedConversationCount: conversations.length,
            transportFeatures: [
              '5s-Circular-PCM16-Outbox-RingBuffer',
              'Gemini-3.8-Live-SessionResumptionConfig',
              'SlidingWindow-ContextCompression',
              'NWPathMonitor-Sub250ms-5G-Handoff',
              'CarPlay-VoiceBasedConversation-And-AppIntents'
            ],
            timestamp: new Date().toISOString()
          },
          { headers: CORS_HEADERS }
        );
      }

      // 2. Antigravity Projects Portfolio API
      if (url.pathname === '/api/projects' && request.method === 'GET') {
        const projects = await getProjects(env);
        const q = url.searchParams.get('q');
        if (q) {
          const match = findMatchingProject(projects, q);
          return Response.json({ status: 'ok', match, total: projects.length }, { headers: CORS_HEADERS });
        }
        return Response.json({ status: 'ok', count: projects.length, projects }, { headers: CORS_HEADERS });
      }

      if (url.pathname === '/api/projects/sync' && request.method === 'POST') {
        const body = await request.json();
        if (Array.isArray(body.projects) && env.CARSPEAK_KV) {
          await env.CARSPEAK_KV.put('ag_projects_v2', JSON.stringify(body.projects));
          return Response.json({ status: 'synced', count: body.projects.length }, { headers: CORS_HEADERS });
        }
        return Response.json({ error: 'Invalid projects payload' }, { status: 400, headers: CORS_HEADERS });
      }

      // 3.5 Venture Idea Vault API (Healthcare, Finance & Tax Protection)
      if (url.pathname === '/api/ideas' && request.method === 'GET') {
        const ideas = await getVentureIdeas(env);
        return Response.json({ status: 'ok', count: ideas.length, ideas }, { headers: CORS_HEADERS });
      }

      if (url.pathname === '/api/ideas' && request.method === 'POST') {
        const body = await request.json();
        const result = await executeVoiceTool(env, 'save_venture_idea', body);
        return Response.json(result, { headers: CORS_HEADERS });
      }

      if (url.pathname.startsWith('/api/ideas/') && request.method === 'DELETE') {
        const id = url.pathname.replace('/api/ideas/', '');
        const ideas = await getVentureIdeas(env);
        const updated = ideas.filter(i => i.id !== id);
        await saveVentureIdeas(env, updated);
        return Response.json({ status: 'deleted', remaining: updated.length }, { headers: CORS_HEADERS });
      }

      // 3. Archived Conversations Vault API
      if (url.pathname === '/api/conversations' && request.method === 'GET') {
        const conversations = await getConversations(env);
        const activeId = (env.CARSPEAK_KV && (await env.CARSPEAK_KV.get('active_conversation_id'))) || conversations[0]?.id;
        return Response.json({ status: 'ok', activeConversationId: activeId, conversations }, { headers: CORS_HEADERS });
      }

      if (url.pathname === '/api/conversations' && request.method === 'POST') {
        const body = await request.json();
        const conversations = await getConversations(env);
        const projects = await getProjects(env);

        if (body.action === 'append_turn') {
          let conv = conversations.find(c => c.id === body.conversationId) || conversations[0];
          if (!conv) {
            conv = {
              id: body.conversationId || 'conv-' + Date.now(),
              title: body.title || 'Commute Session',
              projectId: '',
              projectName: 'General',
              persona: body.persona || 'executive',
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
              summary: '',
              turns: []
            };
            conversations.unshift(conv);
          }
          if (body.userText) {
            conv.turns.push({ role: 'user', text: body.userText, timestamp: new Date().toISOString() });
          }
          if (body.modelText) {
            conv.turns.push({ role: 'model', text: body.modelText, timestamp: new Date().toISOString() });
            conv.summary = body.modelText.slice(0, 220);
          }
          // Auto-detect referenced AG project if not yet linked
          if ((!conv.projectId || conv.projectName === 'General') && body.userText) {
            const detected = projects.find(p =>
              body.userText.toLowerCase().includes(p.folderName.toLowerCase()) ||
              body.userText.toLowerCase().includes(p.displayName.toLowerCase().split(' ')[0])
            );
            if (detected) {
              conv.projectId = detected.id;
              conv.projectName = detected.displayName;
              if (conv.title === 'Commute Session' || conv.title === 'New Commute Session') {
                conv.title = `${detected.displayName} Commute Discussion`;
              }
            }
          }
          conv.updatedAt = new Date().toISOString();
          await saveConversations(env, conversations);
          return Response.json({ status: 'saved', conversation: conv }, { headers: CORS_HEADERS });
        }

        if (body.action === 'create') {
          const result = await executeVoiceTool(env, 'start_new_conversation', {
            title: body.title || 'New Commute Session',
            project_name: body.projectName || ''
          });
          return Response.json(result, { headers: CORS_HEADERS });
        }

        if (body.action === 'switch') {
          const result = await executeVoiceTool(env, 'switch_to_conversation', {
            target_query: body.targetQuery || body.conversationId
          });
          return Response.json(result, { headers: CORS_HEADERS });
        }

        return Response.json({ error: 'Unknown conversation action' }, { status: 400, headers: CORS_HEADERS });
      }

      // 4. Non-Blocking Voice Tool Execution Endpoint (Called by iOS GeminiLiveSessionManager during Live WebSocket)
      if (url.pathname === '/api/tool-call' && request.method === 'POST') {
        const { name, args } = await request.json();
        const result = await executeVoiceTool(env, name, args || {});
        return Response.json({ status: 'ok', name, result }, { headers: CORS_HEADERS });
      }

      // 5. Gemini 3.8 Live Session Provisioning Endpoint
      if (url.pathname === '/api/live-session' && (request.method === 'POST' || request.method === 'GET')) {
        if (!env.GEMINI_API_KEY) {
          return Response.json({ error: 'GEMINI_API_KEY secret not configured' }, { status: 500, headers: CORS_HEADERS });
        }
        let body = {};
        if (request.method === 'POST') {
          try { body = await request.json(); } catch {}
        }
        const persona = body.persona || 'executive';
        const projects = await getProjects(env);
        const conversations = await getConversations(env);
        const activeId =
          body.conversationId ||
          (env.CARSPEAK_KV && (await env.CARSPEAK_KV.get('active_conversation_id'))) ||
          conversations[0]?.id;
        const activeConv = conversations.find(c => c.id === activeId) || conversations[0];
        const systemInstruction = buildSystemInstruction(persona, projects, activeConv, conversations);

        const PERSONA_VOICES = {
          executive: 'Puck',
          surgical: 'Fenrir',
          architect: 'Charon',
          memo: 'Aoede'
        };

        const wsUrl = `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent?key=${env.GEMINI_API_KEY}`;

        const setupPayload = {
          setup: {
            model: 'models/gemini-3.8-live',
            generationConfig: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: {
                    voiceName: body.voiceName || PERSONA_VOICES[persona] || 'Puck'
                  }
                }
              }
            },
            systemInstruction: {
              parts: [{ text: systemInstruction }]
            },
            tools: [
              {
                functionDeclarations: LIVE_VOICE_TOOLS
              }
            ],
            sessionResumption: body.resumptionHandle ? { handle: body.resumptionHandle } : {},
            contextWindowCompression: {
              slidingWindow: {},
              triggerTokens: 32000
            },
            inputAudioTranscription: {},
            outputAudioTranscription: {}
          }
        };

        return Response.json(
          {
            status: 'ok',
            wsUrl,
            model: 'models/gemini-3.8-live',
            activeConversation: activeConv,
            setupPayload,
            tools: LIVE_VOICE_TOOLS
          },
          { headers: CORS_HEADERS }
        );
      }

      // 6. Resilient Voice/Text Turn Endpoint (/api/chat) with Deterministic Edge Tool Execution + Gemini Inference
      if (url.pathname === '/api/chat' && request.method === 'POST') {
        const body = await request.json();
        const userMessage = (body.message || '').trim();
        if (!userMessage) {
          return Response.json({ error: 'Empty message' }, { status: 400, headers: CORS_HEADERS });
        }

        const persona = body.persona || 'executive';
        const projects = await getProjects(env);
        let conversations = await getConversations(env);
        let activeId =
          body.conversationId ||
          (env.CARSPEAK_KV && (await env.CARSPEAK_KV.get('active_conversation_id'))) ||
          conversations[0]?.id;
        let activeConv = conversations.find(c => c.id === activeId) || conversations[0];

        const executedTools = [];
        let deterministicReply = '';
        const lowerMsg = userMessage.toLowerCase();

        // A. Deterministic Voice Intent Detection for <10ms CarPlay Edge Execution
        if (lowerMsg.includes('switch to') || lowerMsg.includes('go back to') || lowerMsg.includes('resume our conversation')) {
          const cleaned = userMessage
            .replace(/^(please\s+)?(switch to|go back to|resume)\s+(our\s+|my\s+)?(previous\s+)?(conversation\s+|thread\s+)?(on|about)?\s*/i, '')
            .split(/\s+and\s+/i)[0]
            .trim();
          const toolResult = await executeVoiceTool(env, 'switch_to_conversation', { target_query: cleaned || userMessage });
          executedTools.push({ name: 'switch_to_conversation', args: { target_query: cleaned }, result: toolResult });
          if (toolResult.switchedConversation) {
            activeConv = toolResult.switchedConversation;
            activeId = activeConv.id;
            deterministicReply = `Switched to your "${activeConv.title}" conversation (${activeConv.projectName || 'General'}). Where we left off: ${activeConv.summary}`;
          } else {
            deterministicReply = toolResult.message;
          }
        } else if (lowerMsg.includes('list') && (lowerMsg.includes('conversation') || lowerMsg.includes('archive') || lowerMsg.includes('thread'))) {
          const toolResult = await executeVoiceTool(env, 'list_archived_conversations', { query: '' });
          executedTools.push({ name: 'list_archived_conversations', args: {}, result: toolResult });
          const titles = (toolResult.conversations || []).map((c, idx) => `${idx + 1}) ${c.title} (${c.projectName})`).join('; ');
          deterministicReply = `You have ${toolResult.totalCount} archived conversations in CarSpeak: ${titles}. Say "Switch to" followed by any topic or project name to jump right in.`;
        } else if (lowerMsg.includes('start a new conversation') || lowerMsg.includes('new thread')) {
          const titleMatch = userMessage.replace(/.*(titled|about|on)\s+/i, '').trim() || 'New Commute Session';
          const toolResult = await executeVoiceTool(env, 'start_new_conversation', { title: titleMatch, project_name: titleMatch });
          executedTools.push({ name: 'start_new_conversation', args: { title: titleMatch }, result: toolResult });
          if (toolResult.newConversation) {
            activeConv = toolResult.newConversation;
            activeId = activeConv.id;
            deterministicReply = `Archived your previous thread and started a new conversation: "${activeConv.title}". Ready whenever you are.`;
          }
        } else if (lowerMsg.includes('save a note') || lowerMsg.includes('log an action item') || lowerMsg.includes('roadmap note')) {
          const matchedProj = projects.find(p =>
            lowerMsg.includes(p.folderName.toLowerCase()) ||
            lowerMsg.includes(p.displayName.toLowerCase().split(' ')[0])
          );
          const projName = matchedProj ? matchedProj.displayName : (activeConv?.projectName || 'CarSpeak');
          const toolResult = await executeVoiceTool(env, 'save_ag_project_roadmap_note', {
            project_name: projName,
            note: userMessage
          });
          executedTools.push({ name: 'save_ag_project_roadmap_note', args: { project_name: projName, note: userMessage }, result: toolResult });
          deterministicReply = `Saved that roadmap action item directly to your ${projName} dossier in the Antigravity vault.`;
        }

        // Also check if the user referenced any of the 56 Antigravity projects directly
        const referencedProjects = projects.filter(p => {
          const fn = p.folderName.toLowerCase().replace(/[^a-z0-9]/g, '');
          const dn = p.displayName.toLowerCase().split(' ')[0].replace(/[^a-z0-9]/g, '');
          const msgClean = lowerMsg.replace(/[^a-z0-9]/g, '');
          return (fn.length >= 4 && msgClean.includes(fn)) || (dn.length >= 4 && msgClean.includes(dn));
        });

        for (const rp of referencedProjects.slice(0, 2)) {
          const dossierRes = await executeVoiceTool(env, 'get_ag_project_dossier', { project_name: rp.displayName });
          executedTools.push({ name: 'get_ag_project_dossier', args: { project_name: rp.displayName }, result: dossierRes });
        }

        // B. Attempt Gemini Upstream Inference (if active API key is valid)
        let replyText = '';
        const apiKey = request.headers.get('X-Gemini-Key') || env.GEMINI_API_KEY;
        if (apiKey) {
          try {
            const systemInstruction = buildSystemInstruction(persona, projects, activeConv, conversations);
            const contents = [];
            for (const t of (activeConv?.turns || []).slice(-8)) {
              contents.push({
                role: t.role === 'model' ? 'model' : 'user',
                parts: [{ text: t.text }]
              });
            }
            const contextPrefix = executedTools.length > 0
              ? `[Executed Voice Tools: ${JSON.stringify(executedTools)}]\nUser Spoken Input: ${userMessage}`
              : userMessage;
            contents.push({ role: 'user', parts: [{ text: contextPrefix }] });

            const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${apiKey}`;
            const geminiResp = await fetch(geminiUrl, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                systemInstruction: { parts: [{ text: systemInstruction }] },
                contents,
                generationConfig: { temperature: 0.4, maxOutputTokens: 600 }
              })
            });
            if (geminiResp.ok) {
              const geminiData = await geminiResp.json();
              const parts = geminiData?.candidates?.[0]?.content?.parts || [];
              replyText = parts.map(p => p.text || '').join(' ').trim();
            }
          } catch {}
        }

        // C. Synthesize Rich Spoken Response from Edge Graph if Upstream Key not yet rotated
        if (!replyText) {
          if (deterministicReply && referencedProjects.length > 0) {
            const projDetails = referencedProjects
              .slice(0, 2)
              .map(p => `${p.displayName} (${p.category}): ${p.summary} Recent focus: ${p.recentFocus}`)
              .join(' | ');
            replyText = `${deterministicReply} Active Project Context — ${projDetails}`;
          } else if (deterministicReply) {
            replyText = deterministicReply;
          } else if (referencedProjects.length > 0) {
            const projDetails = referencedProjects
              .slice(0, 3)
              .map(p => `${p.displayName} [${p.category}]: ${p.summary} Current focus: ${p.recentFocus}`)
              .join(' ');
            replyText = `Here is where we left off on ${referencedProjects.map(p => p.displayName).join(' and ')}: ${projDetails}`;
          } else if (activeConv) {
            replyText = `In your active "${activeConv.title}" thread (${activeConv.projectName || 'General'}), our focus is: ${activeConv.summary} You can ask me to switch to any archived conversation or reference any of your ${projects.length} Antigravity projects hands-free.`;
          }
        }

        // Persist turn in the active conversation archive
        conversations = await getConversations(env);
        let targetConv = conversations.find(c => c.id === activeId) || conversations[0];
        if (!targetConv) {
          const primaryProj = referencedProjects[0] || (body.projectId ? findMatchingProject(projects, body.projectId) : null);
          targetConv = {
            id: 'conv-' + Date.now(),
            title: primaryProj ? `${primaryProj.displayName} Session` : userMessage.slice(0, 48),
            projectId: primaryProj ? primaryProj.id : '',
            projectName: primaryProj ? primaryProj.displayName : 'General',
            persona,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            summary: '',
            turns: []
          };
          conversations.unshift(targetConv);
          if (env.CARSPEAK_KV) {
            await env.CARSPEAK_KV.put('active_conversation_id', targetConv.id);
          }
        }
        targetConv.turns = targetConv.turns || [];
        targetConv.turns.push({ role: 'user', text: userMessage, timestamp: new Date().toISOString() });
        targetConv.turns.push({ role: 'model', text: replyText, timestamp: new Date().toISOString() });
        targetConv.summary = replyText.slice(0, 240);
        targetConv.updatedAt = new Date().toISOString();
        await saveConversations(env, conversations);

        return Response.json(
          {
            status: 'ok',
            reply: replyText,
            activeConversation: targetConv,
            executedTools
          },
          { headers: CORS_HEADERS }
        );
      }

      if (env.ASSETS) {
        return env.ASSETS.fetch(request);
      }

      return Response.json({ status: 'CarSpeak Edge Worker Online' }, { headers: CORS_HEADERS });
    } catch (err) {
      return Response.json({ error: err.message || String(err) }, { status: 500, headers: CORS_HEADERS });
    }
  }
};
